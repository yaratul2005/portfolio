# Setup Guide - Ratul Portfolio

## Quick Start

### 1. Download Required Libraries

The following JavaScript libraries need to be downloaded and placed in `assets/js/libs/`:

#### Anime.js
```bash
# Download from: https://animejs.com/
# Or use CDN: https://cdn.jsdelivr.net/npm/animejs@3.2.1/lib/anime.min.js
# Save as: assets/js/libs/anime.min.js
```

#### PIXI.js
```bash
# Download from: https://pixijs.com/
# Or use CDN: https://cdn.jsdelivr.net/npm/pixi.js@7.3.2/dist/pixi.min.js
# Save as: assets/js/libs/pixi.min.js
```

#### Matter.js
```bash
# Download from: https://brm.io/matter-js/
# Or use CDN: https://cdn.jsdelivr.net/npm/matter-js@0.19.0/build/matter.min.js
# Save as: assets/js/libs/matter.min.js
```

#### Splitting.js
```bash
# Download from: https://splitting.js.org/
# Or use CDN: https://cdn.jsdelivr.net/npm/splitting@1.0.6/dist/splitting.min.js
# Save as: assets/js/libs/splitting.min.js
```

### 2. Download Fonts

Place the following fonts in `assets/fonts/`:

- **Orbitron** (Variable font): https://fonts.google.com/specimen/Orbitron
- **Space Grotesk** (Variable font): https://fonts.google.com/specimen/Space+Grotesk
- **JetBrains Mono**: https://fonts.google.com/specimen/JetBrains+Mono
- **Inter**: https://fonts.google.com/specimen/Inter

Or use Google Fonts CDN (already configured in `index.php`).

### 3. Create Required Images

#### Favicon
- Create a 32x32 PNG favicon
- Save as: `assets/images/favicon.png`
- For animated favicon, create a sequence of 32 frames

#### Portfolio Images
- Add portfolio project images to `assets/images/portfolio/`
- Recommended size: 1920x1080px
- Formats: WebP or JPG
- Name them: `project1.jpg`, `project2.jpg`, etc.

#### PWA Icons
Create icons in the following sizes and save to `assets/images/icons/`:
- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`

#### Open Graph Image
- Create a 1200x630px image for social media sharing
- Save as: `assets/images/og-image.jpg`

### 4. Configure Database (Optional)

If you want to use MySQL instead of JSON files:

1. Create a database
2. Update connection settings in `includes/functions.php`
3. Create tables (see `database.sql` if provided)

### 5. Set Permissions

```bash
# Linux/Mac
chmod 755 data
chmod 644 data/*.json
chmod 755 assets
chmod 644 assets/**/*

# Windows (PowerShell)
# Permissions are usually fine by default
```

### 6. Update Configuration

1. Edit `data/config.json` or use `CUSTOMIZE.php`
2. Update email in `api/contact.php` (line with `$to = 'contact@ratul.com';`)
3. Change admin password in `CUSTOMIZE.php` (line with `$password = 'ratul2025';`)

### 7. Test the Site

1. Open `index.php` in your browser
2. Check browser console for errors
3. Test all sections and animations
4. Verify API endpoints are working

## Troubleshooting

### Libraries Not Loading
- Check file paths in `index.php`
- Verify files exist in `assets/js/libs/`
- Check browser console for 404 errors

### Animations Not Working
- Verify libraries are loaded
- Check browser console for JavaScript errors
- Ensure JavaScript is enabled
- Check `prefers-reduced-motion` setting

### API Endpoints Returning Errors
- Check file permissions
- Verify JSON files exist in `/data/`
- Check PHP error logs
- Ensure `.htaccess` is working

### Colors Not Updating
- Clear browser cache
- Check `data/config.json` permissions
- Verify CSS custom properties are supported

## Production Checklist

- [ ] Change admin password in `CUSTOMIZE.php`
- [ ] Update email address in `api/contact.php`
- [ ] Enable HTTPS (uncomment in `.htaccess`)
- [ ] Add real portfolio images
- [ ] Create PWA icons
- [ ] Test on multiple browsers
- [ ] Optimize images (WebP/AVIF)
- [ ] Set up proper email sending (SMTP)
- [ ] Configure database (if using)
- [ ] Set up error logging
- [ ] Test all forms and API endpoints
- [ ] Verify SEO meta tags
- [ ] Test mobile responsiveness
- [ ] Check Core Web Vitals

## CDN Alternative

If you prefer to use CDN instead of local files, update `index.php`:

```html
<!-- Replace local script tags with CDN -->
<script src="https://cdn.jsdelivr.net/npm/animejs@3.2.1/lib/anime.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/pixi.js@7.3.2/dist/pixi.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/matter-js@0.19.0/build/matter.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/splitting@1.0.6/dist/splitting.min.js" defer></script>
```

## Support

For issues or questions, refer to:
- `README.md` - General documentation
- `PROMPT.md` - Animation parameters
- Code comments - Inline documentation

---

**Note**: This is a production-ready template. Customize content, images, and colors to match your brand.



