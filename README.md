# Ratul Portfolio - Futuristic PHP Website

**Where human creativity meets AI-powered digital excellence**

A cutting-edge portfolio website for Yaser Ahmmed Ratul featuring 100+ animations, quantum flux background engine, and AI-powered features.

## 🚀 Features

### Visual & Animation
- **100+ Animation Types**: Anime.js, PIXI.js, Matter.js, Splitting.js, and custom CSS animations
- **Quantum Flux Background**: Procedural shader with real-time mouse and scroll reactions
- **3D Effects**: Card flips, letter rotations, parallax depth layers
- **Mouse Trail**: Quantum entanglement effect with particle interactions
- **Responsive Design**: Mobile-first with container queries and dynamic viewport units

### AI-Powered Features
- **Procedural Skill Badges**: Unique SVG icons generated from skill names
- **Real-time SEO Score Dashboard**: Client-side SEO analysis
- **Dynamic Portfolio Filter**: AI categorization (Vibrant, Corporate, Edgy)
- **Self-Optimizing Layout**: Heatmap-based component ordering

### Technical Stack
- **PHP 8.3+**: Pure PHP, no frameworks (optimized for shared hosting)
- **MySQL 8.0+**: JSON column support for dynamic content
- **Vanilla ES2025**: Modern JavaScript modules
- **CSS Custom Properties**: Live color manipulation
- **PWA Ready**: Installable with manifest.json

## 📁 Project Structure

```
/ratul-website/
├── index.php              # Main entry point
├── CUSTOMIZE.php          # Admin panel for customization
├── PROMPT.md              # Animation parameters documentation
├── manifest.json          # PWA manifest
├── .htaccess             # Security & performance config
├── /api/                  # PHP API endpoints
│   ├── skills.php
│   ├── portfolio.php
│   ├── blog.php
│   ├── contact.php
│   └── seo-score.php
├── /assets/
│   ├── /css/
│   │   ├── main.css       # Main stylesheet
│   │   └── animations.css # 100+ keyframe animations
│   ├── /js/
│   │   ├── main.js        # Main application
│   │   └── /modules/      # ES6 modules
│   │       ├── quantumFlux.js
│   │       ├── mouseTrail.js
│   │       ├── heroAnimations.js
│   │       ├── skillsMatrix.js
│   │       ├── portfolioShowcase.js
│   │       ├── servicesMenu.js
│   │       ├── contactForm.js
│   │       ├── blogFeed.js
│   │       ├── scrollAnimations.js
│   │       └── navigation.js
│   └── /images/           # Images directory
├── /includes/
│   ├── header.php
│   ├── footer.php
│   └── functions.php      # 200+ helper functions
└── /data/                 # JSON data files
    ├── config.json
    ├── skills.json
    ├── portfolio.json
    └── blog.json
```

## 🛠️ Installation

### Requirements
- PHP 8.3 or higher
- MySQL 8.0 or higher
- Apache with mod_rewrite enabled
- Shared hosting compatible (no special server requirements)

### Setup Steps

1. **Upload Files**
   ```bash
   # Upload all files to your web root
   ```

2. **Set Permissions**
   ```bash
   chmod 755 /data
   chmod 644 /data/*.json
   ```

3. **Configure Database** (if using MySQL)
   - Create database and user
   - Update connection settings in `includes/functions.php`

4. **Update Configuration**
   - Edit `data/config.json` or use `CUSTOMIZE.php`
   - Update email in `api/contact.php`

5. **Customize Content**
   - Edit JSON files in `/data/` directory
   - Or use the admin panel at `CUSTOMIZE.php`

## 🎨 Customization

### Via Admin Panel
1. Navigate to `CUSTOMIZE.php`
2. Login with password (default: `ratul2025` - change this!)
3. Adjust colors, animations, and settings
4. Click "Save Settings"

### Via Code
- **Colors**: Edit `data/config.json` or CSS custom properties in `assets/css/main.css`
- **Animations**: Adjust parameters in `PROMPT.md` or JavaScript modules
- **Content**: Edit JSON files in `/data/` directory

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px (touch-optimized)
- **Tablet**: 768px - 1024px (hybrid hover/touch)
- **Desktop**: 1024px - 2560px (4K optimized)
- **Ultra-wide**: 2560px+ (fluid grid)

## 🎯 Performance Targets

- **LCP**: <1.5s
- **FID**: <50ms
- **CLS**: 0
- **TBT**: <200ms
- **Frame Rate**: 60fps

## 🔒 Security Features

- XSS Protection headers
- CSRF protection (implement in production)
- Input sanitization
- SQL injection prevention (prepared statements)
- Directory browsing disabled
- Sensitive file protection

## 🎮 Easter Eggs

### Konami Code
Press: **↑↑↓↓←→←→BA** to activate full-screen shader mode!

## 📚 Documentation

- **PROMPT.md**: Complete animation parameters and timing
- **Code Comments**: Every 3rd line explains the "why"
- **Inline Documentation**: JSDoc-style comments in JavaScript

## 🌐 Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (with prefixes)
- Opera: Full support
- Fallbacks for older browsers

## 🐛 Troubleshooting

### Animations Not Working
- Check browser console for errors
- Verify animation libraries are loaded
- Check `prefers-reduced-motion` setting
- Ensure JavaScript is enabled

### API Endpoints Not Responding
- Check file permissions
- Verify `.htaccess` is working
- Check PHP error logs
- Ensure JSON files exist in `/data/`

### Colors Not Updating
- Clear browser cache
- Check `data/config.json` permissions
- Verify CSS custom properties are supported

## 📝 License

This project is proprietary. All rights reserved.

## 👤 Author

**Yaser Ahmmed Ratul**
- Digital Alchemist
- WordPress Architect
- SEO Grandmaster
- Meta Ads Warlock
- Mockup Sorcerer

## 🙏 Credits

- **Anime.js**: Animation library
- **PIXI.js**: WebGL rendering
- **Matter.js**: Physics engine
- **Splitting.js**: Text effects

---

**Version**: 1.0.0  
**Last Updated**: 2025-01-XX



