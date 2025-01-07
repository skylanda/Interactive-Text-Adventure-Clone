# Text Adventure Game

A modern, interactive text adventure game built with Next.js and Firebase. Players navigate through different scenes using both text commands and voice commands to interact with the game world, and track their progress with detailed statistics.

## Features

- Interactive text-based gameplay
- Voice command support
- Real-time command processing
- Personal and global statistics tracking
- User authentication
- Dark/Light theme support

## Prerequisites

Before you begin, ensure you have installed:

- Node.js (v18 or higher)
- npm (v9 or higher)

## Installation

1. Clone the repository

```bash
git clone https://git.cardiff.ac.uk/c21045965/group7.git
cd group7
```

2. Install dependencies

```bash
npm install
```

## Running the Application

1. Start the development server

```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:3000`

## Testing

Run the test suite:

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:ci
```

## Project Structure

```
group7/
├── src/
│   ├── app/                    # Next.js pages and routing
│   │   ├── about/             # About page
│   │   ├── achievements/      # Achievements page
│   │   ├── login/            # Login page
│   │   ├── signup/           # Signup page
│   │   └── statistics/       # Statistics page
│   ├── authentication/        # Authentication related components
│   ├── components/           # React components
│   │   ├── achievements/     # Achievement components
│   │   ├── auth/            # Auth components
│   │   ├── home/            # Home page components
│   │   ├── navbar/          # Navigation components
│   │   ├── statistics/      # Statistics components
│   │   └── ui/             # Shared UI components
│   ├── lib/                 # Utility functions and hooks
│   │   ├── functions/      # Business logic functions
│   │   ├── hooks/         # Custom React hooks
│   │   └── theme/         # Theme configuration
│   └── firebase.ts        # Firebase configuration
└── public/               # Static files
```

## Developers

- Ali Al Kindi
- Abdullah Ali
- Zain Munshi
- Ethan Cartwright
- Devdhur Akash Singh - Landa

Built with ❤️ by Group 7
