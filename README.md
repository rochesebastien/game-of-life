# Conway's Game Of Life

![Image Description](docs/readme_cover.jpg)

Welcome to the "Game of Life" project, developed using React. This project implements the cellular automaton known as the "Game of Life", invented by mathematician John Horton Conway.

# Table of Contents

1. Project Overview
2. Features
3. Prerequisites
4. Installation
5. Usage
6. Project Structure


# Project Overview
[![](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://fr.react.dev/)
[![](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://wikipedia.org/wiki/JavaScript)
[![](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)](https://www.npmjs.com/)
[![](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)


The "Game of Life" is a cellular automaton where cells live or die based on simple rules. This project uses React for the user interface and Vite for bundling, offering a fast and modern development experience.

# Features
- Infinite Board: The canvas has no borders, cells can live anywhere.
- Zoom & Pan: Wheel or pinch to zoom, middle click drag / two fingers to move around.
- Interactive Grid: Left click to paint living cells, right click to erase them.
- Start/Pause: Control the evolution of the grid with start and pause buttons.
- Adjustable Speed: Change the speed of the generation evolution.
- Reset: Reset the grid to its initial state.
- Idle mode: After 3 seconds without any input, the interface fades out and leaves the board alone.

## Controls

| Action | Mouse / keyboard | Touch |
| --- | --- | --- |
| Paint cells | left click, drag to paint | one finger (draw mode) |
| Erase cells | right click, drag to erase | one finger, starting on a living cell |
| Brush size | ctrl + wheel | |
| Play / pause | space | play button |
| Move the world | middle click drag, arrow keys, or "move" mode | one finger (move mode), two fingers |
| Zoom | wheel, `+` / `-` keys, zoom buttons | pinch |
| Back to the origin at 100% | `0` key or the zoom percentage button | zoom percentage button |

# Prerequisites

- Node.js 22.12 or higher (24 LTS recommended — see `.nvmrc`, run `nvm use`)
- npm or yarn

# Installation

1. Clone the repository:

```bash
git clone https://github.com/rochesebastien/game-of-life.git
# ---
cd game-of-life
```

2. Install dependencies:
```bash
npm install
# or 
yarn install
```

# Usage
Start the development server:


```bash
npm run dev
# or
yarn dev
```
Open your browser and go to http://localhost:5173.

# Project Structure
```
game-of-life/
├── public/                 # Static files (images/icons/audio)
├── src/
│   ├── components/                                # React components
│   │   │   ├── Component                          # Component folder
│   │   │   │   │── Component.jsx                  # Component JSX file
│   │   │   │   │── Component.css                  # Component CSS file
│   │   │   ├── ...                                # ...
│   ├── pages/                                     # Pages folder
│   │   │   ├── Page                               # Page folder
│   │   │   │   │── Page.jsx                       # Page JSX file
│   │   │   │   │── Page.css                       # Page CSS file
│   │   │   ├── ...                                # ...
│   ├── styles/                                    # Basic CSS styles
│   ├── App.jsx                                    # Layout Rooter
│   ├── main.jsx                                   # Application entry point
├── index.html                                     
├── vite.config.js                                 
├── package.json                                   # Node Dependencies
└── README.md             
```

---
2024 - Roche Sébastien
