# Voice-to-Vegetable Short Code Web App

A lightweight, offline-capable web application that converts spoken vegetable names to short billing codes for small retail stores.

🌐 **Live Demo**: https://shortcodes.pages.dev *(will be your GitHub Pages URL)*

## ✨ Features

- 🎤 **Voice Recognition** - Browser's built-in speech API (no downloads!)
- 📱 **Works Offline** - Install as PWA, works without internet
- 🚀 **Instant** - <1 second response time
- 📦 **Tiny Size** - Just 42KB total
- 🌐 **Cross-Platform** - Android, iOS, tablets, desktop
- 🌙 **Dark Mode** - Automatic based on system preference
- 📲 **PWA Install** - Add to home screen like a native app
- 🔒 **No Backend** - All processing in browser

## 🚀 Quick Start

### Try It Now (30 Seconds!)

```bash
cd webapp
python3 -m http.server 8000
```

Open: http://localhost:8000

1. Allow microphone when prompted
2. Tap microphone button
3. Say "tomato"
4. See "TM" displayed!

## 📖 Documentation

- **[webapp/QUICKSTART_WEB.md](webapp/QUICKSTART_WEB.md)** - Get running in 30 seconds
- **[webapp/README.md](webapp/README.md)** - Full web app guide
- **[webapp/DEPLOYMENT.md](webapp/DEPLOYMENT.md)** - Deploy to production
- **[webapp/PERMISSION_FIX_SUMMARY.md](webapp/PERMISSION_FIX_SUMMARY.md)** - Microphone permission guide

## 🥬 Supported Vegetables (20)

| Vegetable | Code | Synonyms |
|-----------|------|----------|
| Tomato | TM | tomatoes, tamatar, thakkali |
| Onion | ON | onions, vengayam, pyaz, ulli |
| Potato | PT | potatoes, urulai, aloo |
| Carrot | CR | carrots, gajar |
| Cabbage | CB | muttaikose, bandh gobi |
| Cauliflower | CF | gobi, phool gobi |
| Beans | BN | green beans, avarakkai |
| Brinjal | BR | eggplant, baingan, kathirikkai |
| Beetroot | BT | beet, chukandar |
| Cucumber | CU | vellarikkai, kheera, kakdi |
| Drumstick | DR | murungakkai, sahjan, moringa |
| Ladyfinger | LF | okra, vendakkai, bhindi |
| Capsicum | CP | bell pepper, shimla mirch |
| Pumpkin | PU | poosanikai, kaddu, mathanga |
| Radish | RD | mooli, mullangi, muli |
| Spinach | SP | keerai, palak |
| Coriander | CO | cilantro, kothamalli, dhaniya |
| Ginger | GI | inji, adrak, allam |
| Garlic | GA | poondu, lehsun, vellulli |
| Green Chilli | GC | chilli, mirchi, milagai |

## 🎯 Use Cases

- **Small vegetable shops** - Fast billing entry
- **Grocery stores** - Voice-powered POS integration
- **Farmers markets** - Quick product coding
- **Retail counters** - Speed up checkout

## 🏗️ Project Structure

```
shortcodes/
├── webapp/
│   ├── index.html              # Main UI
│   ├── app.js                  # Voice recognition logic
│   ├── vegetables.js           # 20 vegetables + synonyms
│   ├── matcher.js              # Fuzzy matching algorithm
│   ├── styles.css              # Responsive design
│   ├── manifest.json           # PWA config
│   ├── service-worker.js       # Offline support
│   └── docs/                   # Documentation
├── README.md                   # This file
└── .gitignore                  # Git ignore file
```

## 🎨 Customization

### Add More Vegetables

Edit `webapp/vegetables.js`:

```javascript
{
    name: "mint",
    shortCode: "MT",
    synonyms: ["pudina", "mint leaves"]
}
```

### Change Colors

Edit `webapp/styles.css`:

```css
:root {
    --primary-color: #4CAF50;  /* Your brand color */
}
```

## 🔧 Technical Details

- **Speech Recognition**: Web Speech API (Google Cloud)
- **Offline**: Service Worker + Cache API
- **Permissions**: Microphone only
- **Browser Support**: Chrome 33+, Edge 79+, Samsung Internet
- **Framework**: Vanilla JavaScript (no dependencies!)

## 📱 Mobile Installation (PWA)

### Android (Chrome)
1. Open app in Chrome
2. Menu → "Install app"
3. Icon appears on home screen
4. Works offline!

### iOS (Safari)
1. Open in Safari
2. Share → "Add to Home Screen"
3. Limited functionality

## 🔒 Privacy & Security

- ✅ No data storage
- ✅ No analytics or tracking
- ✅ No backend server
- ⚠️ Audio sent to Google for recognition
- ✅ Microphone access only when button pressed

## 📄 License

Copyright 2026. All rights reserved.

## 🙏 Credits

- **Speech Recognition**: Google Web Speech API
- **Design**: Material Design principles

---

**Get Started**: Open `webapp/index.html` or deploy to GitHub Pages! 🚀
