# SocialLegendsPlay - Cyber Legends social

A futuristic cyberpunk-themed social website built with Polymer.js, featuring simulated slot games and neon-soaked aesthetics.

## 🌟 Features

- **Cyberpunk Design**: Dark navy background with neon cyan, pink, and turquoise accents
- **Glassmorphism Effects**: Frosted glass cards with backdrop blur effects
- **Age Verification**: 18+ age verification popup system
- **Game Modals**: Full-screen popup modals for slot games
- **Responsive Design**: Mobile-friendly layout
- **Polymer.js Components**: Custom web components for game cards
- **No Data Tracking**: Privacy-first approach with no cookies or tracking

## 🎮 Games Included

1. **Book of Gold: Multichance** - Ancient Egyptian themed slot
2. **Solar King** - Space-themed adventure slot
3. **5 Super Sevens & Fruits** - Classic fruit machine
4. **Legend of Cleopatra Megaways™** - Egyptian queen adventure
5. **Divine Dragon: Hold and Win** - Asian dragon themed slot
6. **Wolf Power: Hold and Win** - Nature-themed slot

## 🛠 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Framework**: Polymer.js 3.x
- **Styling**: Custom CSS with CSS Variables
- **Components**: Custom Web Components
- **Games**: Playson iframe integration

## 📁 Project Structure

```
/
├── index.html          # Main homepage
├── contact.html        # Contact page with neon form
├── terms.html          # Terms of Service
├── privacy.html        # Privacy Policy
├── styles.css          # Main stylesheet
├── script.js           # Main JavaScript functionality
├── components.js       # Polymer.js custom components
├── logo.svg            # Cyberpunk logo
├── favicon.svg         # Neon "S" favicon
└── package.json        # Project dependencies
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Install dependencies** (optional):
   ```bash
   npm install
   ```
3. **Serve the files** using any static file server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using Polymer CLI
   polymer serve
   ```
4. **Open** `http://localhost:8000` in your browser

## 🎨 Design Features

### Color Palette
- **Primary Background**: `#0a0a1a` (Deep navy)
- **Secondary Background**: `#1a1a2e` (Dark blue)
- **Neon Cyan**: `#00ffff`
- **Neon Pink**: `#ff00ff`
- **Neon Turquoise**: `#40e0d0`
- **Neon Blue**: `#0080ff`

### Animations
- **Grid Movement**: Animated background grid
- **Neon Flicker**: Random text shadow effects
- **Hover Effects**: Card lift and glow effects
- **Button Pulse**: CTA button pulsing animation
- **Glassmorphism**: Backdrop blur effects

## 🔒 Privacy & Legal

- **No Data Collection**: No cookies, tracking, or personal data storage
- **Age Verification**: 18+ requirement with local session storage
- **Simulation Only**: All games are for entertainment purposes
- **No Real Money**: No actual gambling or monetary transactions

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: Full cyberpunk experience with all effects
- **Tablet**: Adapted layout with maintained aesthetics
- **Mobile**: Touch-friendly interface with optimized modals

## 🎯 Key Components

### Age Verification Modal
- Appears on first visit
- Blocks access until age confirmed
- Local session storage (no server data)

### Game Cards
- Polymer.js custom components
- Glassmorphism design
- Hover animations
- Click to open modal

### Game Modals
- Full-screen iframe integration
- Neon-styled headers
- Close button functionality
- Responsive design

## 🔧 Customization

### Adding New Games
1. Add game data to `games` array in `script.js`
2. Include image URL and iframe source
3. Games will automatically appear in the grid

### Styling Changes
- Modify CSS variables in `:root` selector
- Update color values for different themes
- Adjust animation timings in keyframes

## 📄 License

This project is for demonstration purposes. Game content belongs to Playson.

## 🤝 Contributing

This is a static website project. For modifications:
1. Edit the relevant HTML/CSS/JS files
2. Test in multiple browsers
3. Ensure responsive design works
4. Verify age verification functionality

---

**© 2025 SocialLegendsPlay - Cyber-glow powered** ⚡
# purplegame
# purplegame
