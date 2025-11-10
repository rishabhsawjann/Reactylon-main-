# Reactylon Simple Game

A simple 3D game built with Reactylon - a React framework for XR built on Babylon.js.

## Game Description

This is a simple collectible game where you control a blue cube (player) and try to collect red target cubes. Move around using WASD or arrow keys to collect targets and increase your score!

## Features

- 3D game environment with a player cube and target cubes
- Keyboard controls (WASD or Arrow Keys)
- Score tracking
- Collision detection
- Dynamic target respawning

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Controls

- **W** or **↑** - Move forward
- **S** or **↓** - Move backward  
- **A** or **←** - Move left
- **D** or **→** - Move right

## Technologies Used

- [Reactylon](https://www.reactylon.com/) - React framework for XR
- [Babylon.js](https://www.babylonjs.com/) - 3D engine
- React + TypeScript
- Vite - Build tool

## Project Structure

- `src/App.tsx` - Main app component with Engine and Scene setup
- `src/GameContent.tsx` - Game logic and 3D scene content
- `src/GameUI.tsx` - UI overlay for score display

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.
