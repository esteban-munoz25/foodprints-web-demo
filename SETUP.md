# FoodPrints Hero App Setup Guide

## Prerequisites
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Quick Start

### Option 1: Using the batch file (Windows)
1. Double-click `start.bat`
2. Wait for dependencies to install
3. The app will automatically open in your browser

### Option 2: Manual setup
1. Open terminal/command prompt in this directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open your browser to `http://localhost:3000`

## Downloading Images (Optional)
The app currently uses external URLs for images. To use local assets:

1. Download the images from `src/assets/README.md`
2. Place them in the `src/assets/` folder
3. Uncomment the import lines in `src/components/Hero/Hero.jsx`
4. Update the image sources to use the imported assets

## Troubleshooting

### App won't start
- Ensure Node.js is installed: `node --version`
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Port already in use
- React will automatically find an available port
- Or specify a different port: `PORT=3001 npm start`

### Images not loading
- Check your internet connection (using external URLs)
- Or download images locally as described above

## Project Structure
```
foodprints-hero/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Hero/
│   │       ├── Hero.jsx
│   │       ├── Hero.css
│   │       └── index.js
│   ├── assets/
│   │   └── README.md
│   ├── App.jsx
│   ├── App.css
│   └── index.js
├── package.json
└── start.bat
```

## Available Scripts
- `npm start` - Runs the development server
- `npm build` - Builds the app for production
- `npm test` - Runs tests
- `npm eject` - Ejects from Create React App (irreversible)
