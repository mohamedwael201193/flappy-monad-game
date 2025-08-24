import { useEffect, useRef, useState } from 'react'
import { usePrivy } from '@privy-io/react-auth'
import Phaser from 'phaser'
import { gsap } from 'gsap'
import GameOverModal from './GameOverModal'

const GameContainer = ({ onBackToMenu }) => {
  const gameRef = useRef(null)
  const phaserGameRef = useRef(null)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const { user, authenticated } = usePrivy()

  useEffect(() => {
    // Load best score from localStorage
    const savedBestScore = localStorage.getItem('flappyMonadBestScore')
    if (savedBestScore) {
      setBestScore(parseInt(savedBestScore))
    }
  }, [])

  useEffect(() => {
    if (!gameRef.current) return

    const config = {
      type: Phaser.AUTO,
      width: window.innerWidth,
      height: window.innerHeight,
      parent: gameRef.current,
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 800 },
          debug: false
        }
      },
      scene: {
        preload: preload,
        create: create,
        update: update
      },
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
      }
    }

    let player
    let pipes
    let ground
    let background
    let gameStarted = false
    let gameEnded = false
    let currentScore = 0
    let scoreText
    let startText
    let cursors

    function preload() {
      // Load game assets
      this.load.image('sky', '/src/assets/background/sky_gradient.png')
      this.load.image('ground', '/src/assets/background/ground_strip.png')
      this.load.image('midground', '/src/assets/background/mid_ground.png')
      this.load.image('pipe-top', '/src/assets/pipes/pipe_top.png')
      this.load.image('pipe-bottom', '/src/assets/pipes/pipe_bottom.png')
      
      // Load player sprites
      this.load.image('player-up', '/src/assets/characters/player_flap_up.png')
      this.load.image('player-mid', '/src/assets/characters/player_flap_mid.png')
      this.load.image('player-down', '/src/assets/characters/player_flap_down.png')
      
      // Load UI elements
      this.load.image('restart', '/src/assets/ui/restart_button.png')
      this.load.image('tap-banner', '/src/assets/ui/tap_to_fly_banner.png')
      
      // Load score numbers
      for (let i = 0; i <= 9; i++) {
        this.load.image(`score-${i}`, `/src/assets/ui/score_${i}.png`)
      }
    }

    function create() {
      // Create background
      background = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, 'sky')
      background.setOrigin(0, 0)
      
      // Create midground
      const midground = this.add.tileSprite(0, this.scale.height - 200, this.scale.width, 200, 'midground')
      midground.setOrigin(0, 0)
      
      // Create ground
      ground = this.physics.add.staticGroup()
      const groundSprite = this.add.tileSprite(0, this.scale.height - 100, this.scale.width, 100, 'ground')
      groundSprite.setOrigin(0, 0)
      ground.add(groundSprite)
      this.physics.add.existing(groundSprite, true)

      // Create player
      player = this.physics.add.sprite(100, this.scale.height / 2, 'player-mid')
      player.setScale(0.8)
      player.setBounce(0.2)
      player.setCollideWorldBounds(false)

      // Create pipes group
      pipes = this.physics.add.group()

      // Create score text
      scoreText = this.add.text(this.scale.width / 2, 50, '0', {
        fontSize: '48px',
        fill: '#ffffff',
        fontFamily: 'Arial Black',
        stroke: '#000000',
        strokeThickness: 4
      })
      scoreText.setOrigin(0.5, 0)

      // Create start text
      startText = this.add.text(this.scale.width / 2, this.scale.height / 2 + 100, 'Tap or Press SPACE to Start!', {
        fontSize: '32px',
        fill: '#ffffff',
        fontFamily: 'Arial Black',
        stroke: '#000000',
        strokeThickness: 4
      })
      startText.setOrigin(0.5, 0.5)

      // Input handling
      cursors = this.input.keyboard.createCursorKeys()
      this.input.keyboard.on('keydown-SPACE', flap)
      this.input.on('pointerdown', flap)

      // Collisions
      this.physics.add.collider(player, ground, gameOverHandler, null, this)
      this.physics.add.overlap(player, pipes, gameOverHandler, null, this)

      // Start pipe spawning timer
      this.time.addEvent({
        delay: 2000,
        callback: spawnPipes,
        callbackScope: this,
        loop: true
      })

      // Animate player floating
      gsap.to(player, {
        y: player.y - 20,
        duration: 1,
        yoyo: true,
        repeat: -1,
        ease: "power2.inOut"
      })
    }

    function update() {
      if (!gameStarted || gameEnded) return

      // Scroll background
      background.tilePositionX += 1

      // Remove off-screen pipes and update score
      pipes.children.entries.forEach(pipe => {
        if (pipe.x < -pipe.width) {
          if (!pipe.scored && pipe.texture.key === 'pipe-top') {
            currentScore++
            setScore(currentScore)
            scoreText.setText(currentScore)
            pipe.scored = true
          }
          pipe.destroy()
        }
      })

      // Check if player fell off screen
      if (player.y > this.scale.height + 100) {
        gameOverHandler.call(this)
      }
    }

    function flap() {
      if (!gameStarted) {
        gameStarted = true
        startText.setVisible(false)
        gsap.killTweensOf(player)
        return
      }

      if (gameEnded) return

      player.setVelocityY(-400)
      
      // Animate flap
      gsap.to(player, {
        rotation: -0.3,
        duration: 0.1,
        yoyo: true,
        repeat: 1
      })
    }

    function spawnPipes() {
      if (!gameStarted || gameEnded) return

      const gap = 200
      const minY = 100
      const maxY = this.scale.height - 300
      const pipeY = Phaser.Math.Between(minY, maxY)

      // Top pipe
      const topPipe = pipes.create(this.scale.width, pipeY - gap / 2, 'pipe-top')
      topPipe.setOrigin(0.5, 1)
      topPipe.body.setSize(topPipe.width - 20, topPipe.height)
      topPipe.setVelocityX(-200)

      // Bottom pipe
      const bottomPipe = pipes.create(this.scale.width, pipeY + gap / 2, 'pipe-bottom')
      bottomPipe.setOrigin(0.5, 0)
      bottomPipe.body.setSize(bottomPipe.width - 20, bottomPipe.height)
      bottomPipe.setVelocityX(-200)
    }

    function gameOverHandler() {
      if (gameEnded) return
      
      gameEnded = true
      this.physics.pause()
      
      // Update best score
      if (currentScore > bestScore) {
        setBestScore(currentScore)
        localStorage.setItem('flappyMonadBestScore', currentScore.toString())
      }
      
      setGameOver(true)
    }

    // Create game
    phaserGameRef.current = new Phaser.Game(config)

    // Cleanup
    return () => {
      if (phaserGameRef.current) {
        phaserGameRef.current.destroy(true)
        phaserGameRef.current = null
      }
    }
  }, [bestScore])

  const restartGame = () => {
    setGameOver(false)
    setScore(0)
    
    if (phaserGameRef.current) {
      phaserGameRef.current.destroy(true)
    }
    
    // Restart the game by re-triggering the useEffect
    setTimeout(() => {
      window.location.reload()
    }, 100)
  }

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div ref={gameRef} className="w-full h-full" />
      
      {/* Back button */}
      <button
        onClick={onBackToMenu}
        className="absolute top-4 left-4 z-50 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-lg transition-all duration-300"
      >
        ← Back to Menu
      </button>

      {/* Game Over Modal */}
      {gameOver && (
        <GameOverModal
          score={score}
          bestScore={bestScore}
          onRestart={restartGame}
          onBackToMenu={onBackToMenu}
          user={user}
          authenticated={authenticated}
        />
      )}
    </div>
  )
}

export default GameContainer

