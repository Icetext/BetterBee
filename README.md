# BetterBee 🐝

A gamified habit tracking application built on the Internet Computer with social features, achievements, and customization options.

## Overview

BetterBee helps users build and maintain positive habits through gamification, social accountability, and personalization. Track your habits, earn rewards, join communities (Hives), and customize your experience.

## Features

### 🔐 Authentication
- Secure Internet Identity integration
- Privacy-focused authentication system

### ✅ Habit Tracking
- Create and manage personal habits
- Daily habit completion logging
- Visual habit tracking with streaks

### 🏆 Gamification System
- Unlock achievements for milestones
- Earn Honey points for habit completions
- Celebratory animations and feedback

### 🛍️ Virtual Store
- **Dashboard Themes**: Color palettes, backgrounds, and seasonal themes
- **Profile Flair**: Frames, banners, titles, and badges
- **Avatar Customization**: Skins, hats, accessories, and clothing
- **App-Wide Customization**: Custom icons and sound packs
- **Social Items**: Gifts, boosts, and reaction packs

### 👤 User Profiles
- Customizable profile with display name and bio
- Equip and manage purchased items
- Preview customizations before equipping
- Track join date and total Honey points

### 🏘️ Hives (Communities)
- Create and join public/private communities
- Chat with hive members
- Share progress and motivation

## Tech Stack

### Backend
- **Language**: Motoko
- **Platform**: Internet Computer (ICP)
- **Authentication**: Internet Identity

### Frontend
- **Framework**: React + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Query (TanStack Query)

## Project Structure

```
BetterBee/
├── backend/                 # Motoko smart contracts
│   ├── main.mo             # Main canister logic
│   ├── migration.mo        # Data migration utilities
│   └── authorization/      # Access control
│       └── access-control.mo
├── frontend/               # React application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── index.html
│   └── tailwind.config.js
└── spec.md                 # Project specification
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- DFX SDK (Internet Computer SDK)
- Internet Identity for authentication

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR-USERNAME/BetterBee.git
   cd BetterBee
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Start the local Internet Computer replica**
   ```bash
   dfx start --clean --background
   ```

4. **Deploy the canisters**
   ```bash
   dfx deploy
   ```

5. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```

6. **Access the application**
   - Open your browser to the URL shown in the terminal (typically `http://localhost:5173`)

## Development

### Backend Development
- Backend code is in the `backend/` directory
- Written in Motoko
- Deploy changes with `dfx deploy backend`

### Frontend Development
- Frontend code is in the `frontend/` directory
- React + TypeScript with Vite
- Hot reload enabled during development
- Run `npm run dev` in the frontend directory

### Building for Production

```bash
# Build frontend
cd frontend
npm run build

# Deploy to Internet Computer
dfx deploy --network ic
```

## Features in Detail

### Habit Management
- Create habits with names and descriptions
- Mark habits complete once per day
- Unmark completions if needed
- View all active habits in a clean interface

### Achievement System
- Predefined achievements with unlock criteria
- Automatic detection and awarding
- Visual celebrations when unlocked
- Track all earned achievements

### Store System
- Browse items by category
- Purchase with earned Honey points
- Preview items before buying
- Instant application of purchased items

### Profile Customization
- Equip/unequip owned items
- Single item per category enforcement
- Real-time preview of changes
- Persistent customization preferences

### Hive Communities
- Create public or private hives
- Join existing communities
- Real-time chat functionality
- Member management

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is available for educational and personal use.

## Acknowledgments

- Built on the Internet Computer
- Developed with caffeine.ai assistance
- Inspired by habit tracking and gamification principles

## Contact

For questions or feedback, please open an issue on GitHub.

---

**Happy Habit Building! 🐝✨**
