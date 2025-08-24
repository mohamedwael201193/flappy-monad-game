# Flappy Monad Game

A high-quality, full-screen web game inspired by Flappy Bird but featuring a Monad-themed design with meme art and assets.

## 🎮 Features

- **Full-screen responsive gameplay** optimized for desktop and mobile
- **Monad-themed design** with custom purple bee Pepe frog character
- **Smooth animations** powered by GSAP
- **Blockchain integration** with Privy authentication
- **Global leaderboard** integration with Monad Games ID
- **Score persistence** with local storage
- **Modern tech stack** using React, Vite, and Phaser 3

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with Vite
- **Game Engine**: Phaser 3
- **Animation Library**: GSAP (GreenSock)
- **Styling**: Tailwind CSS
- **Authentication**: Privy (Web3 wallet integration)
- **Blockchain**: Ethereum/Monad integration
- **Build Tool**: Vite
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mohamedwael201193/flappy-monad-game.git
cd flappy-monad-game
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
pnpm run build
```

The built files will be in the `dist` directory.

## 🎯 How to Play

1. Click **"Start Game"** to begin
2. **Tap** or press **SPACE** to make the character flap
3. Navigate through the pipes without hitting them
4. Try to achieve the highest score possible!
5. Sign in with your Web3 wallet to submit scores to the global leaderboard

## 🔧 Configuration

### Privy Integration

The game uses Privy for Web3 authentication with the following configuration:
- **App ID**: `cmem3tg5c00qyl40cyibkjncp`
- **Cross App ID**: `cmd8euall0037le0my79qpz42`

### Leaderboard Integration

Scores can be submitted to the Monad Games ID leaderboard:
- **API Endpoint**: `https://monad-games-id-site.vercel.app/leaderboard`
- **Smart Contract**: `0xceCBFF203C8B6044F52CE23D914A1bfD997541A4`
- **Game ID**: `0`

## 📁 Project Structure

```
flappy-monad-game/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Game assets (characters, pipes, backgrounds, UI)
│   │   ├── characters/    # Player sprites
│   │   ├── pipes/         # Pipe sprites
│   │   ├── background/    # Background images
│   │   └── ui/           # UI elements and score numbers
│   ├── components/        # React components
│   │   ├── GameContainer.jsx    # Main game logic with Phaser
│   │   ├── AuthButton.jsx       # Privy authentication
│   │   ├── Leaderboard.jsx      # Global leaderboard
│   │   └── GameOverModal.jsx    # Game over screen
│   ├── App.jsx           # Main application component
│   ├── App.css           # Tailwind CSS styles
│   └── main.jsx          # Application entry point
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
└── README.md            # This file
```

## 🎨 Assets

All game assets are included in the `src/assets` directory:
- **Characters**: Player sprites for different flap states
- **Pipes**: Top and bottom pipe sprites
- **Background**: Sky gradient, ground, and midground layers
- **UI**: Score numbers, buttons, and game over screen

## 🌐 Deployment

The game can be deployed to any static hosting service:

### Vercel
```bash
pnpm run build
# Deploy the dist folder to Vercel
```

### Netlify
```bash
pnpm run build
# Deploy the dist folder to Netlify
```

### GitHub Pages
```bash
pnpm run build
# Push the dist folder to gh-pages branch
```

## 🔗 Web3 Integration

### Wallet Connection
- Supports MetaMask, Coinbase Wallet, Rainbow, and other Web3 wallets
- Uses Privy for seamless authentication
- Embedded wallet creation for users without existing wallets

### Score Submission
- Authenticated users can submit scores to the blockchain
- Scores are verified server-side for security
- Integration with Monad Games ID leaderboard system

## 🎮 Game Mechanics

- **Physics**: Arcade physics with gravity and collision detection
- **Scoring**: Points awarded for each pipe successfully passed
- **Difficulty**: Randomized pipe gaps and positions
- **Animations**: Smooth character flapping and UI transitions
- **Responsive**: Adapts to different screen sizes and orientations

## 🐛 Troubleshooting

### Common Issues

1. **Game assets not loading**: Ensure all files in `src/assets` are present
2. **Privy authentication errors**: Check App ID configuration
3. **Leaderboard not loading**: Verify API endpoint accessibility
4. **Build errors**: Clear node_modules and reinstall dependencies

### Development

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Check for TypeScript errors
pnpm run type-check

# Lint code
pnpm run lint
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🎯 Hackathon Ready

This project is designed for hackathon submissions with:
- ✅ Complete gameplay implementation
- ✅ Web3 integration
- ✅ Modern tech stack
- ✅ Responsive design
- ✅ Professional code structure
- ✅ Comprehensive documentation

## 📞 Support

For questions or support, please open an issue on GitHub or contact the development team.

---

**Happy Gaming! 🎮✨**

