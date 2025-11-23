# Ratul Portfolio - Animation Parameters Documentation

## Overview
This document details all animation parameters, timing, and customization options for the Ratul Portfolio website.

---

## Animation Library Stack

### 1. Anime.js Animations (25 Complex Timeline Animations)

#### Hero Name Letters
- **Type**: 3D Rotation with Stagger
- **Duration**: 1000ms
- **Delay**: 50ms per letter (staggered)
- **Easing**: `easeOutElastic(1, .6)`
- **Properties**: `rotateX`, `rotateY`, `scale`, `opacity`

#### Skill Cards Flip
- **Type**: 3D Card Flip
- **Duration**: 600ms
- **Easing**: `easeInOutQuad`
- **Properties**: `rotateY` (0deg to 180deg)

#### Portfolio Items Entrance
- **Type**: Staggered Fade In with Scale
- **Duration**: 600ms
- **Delay**: 100ms per item (staggered)
- **Easing**: `easeOutElastic(1, .6)`
- **Properties**: `opacity`, `translateY`, `scale`

#### Contact Form Confetti
- **Type**: Particle Burst
- **Duration**: 2000-3000ms (random per particle)
- **Particle Count**: 100
- **Easing**: `easeOutQuad`
- **Properties**: `translateY`, `translateX`, `rotate`, `opacity`

#### Skill Word Cloud Orbit
- **Type**: Continuous Orbit
- **Duration**: 10000-15000ms (random per word)
- **Easing**: `linear`
- **Properties**: `translateX`, `translateY` (circular path)

---

### 2. PIXI.js WebGL Effects (15 Particle Effects)

#### Quantum Flux Background
- **Particle Count**: Dynamic (based on viewport)
- **Update Rate**: 60fps (requestAnimationFrame)
- **Shader Type**: Procedural Noise
- **Color Interpolation**: HSL with time-based hue shift

#### Geometric Shards
- **Count**: 50 shards
- **Physics**: Matter.js integration
- **Fallback**: CSS `shardFloat` animation (5-15s duration)

---

### 3. Matter.js Physics (10 Interactions)

#### Floating Shards
- **Engine**: Matter.Engine
- **World**: Continuous physics simulation
- **Gravity**: Custom (reduced for floating effect)
- **Collision**: Enabled

---

### 4. Splitting.js Text Effects (20 Text Reveals)

#### Hero Name
- **Method**: Character splitting
- **Animation**: Per-character reveal
- **Timing**: Staggered by 50ms

#### Section Titles
- **Method**: Word splitting
- **Animation**: Fade in from bottom
- **Timing**: Staggered by 100ms per word

---

### 5. Custom CSS @property Animations (30+ Unique)

#### Color Shifting
- **Property**: `--color-primary` (HSL)
- **Duration**: 10s (subtle shift)
- **Hue Change**: +5deg every 10 seconds
- **Method**: CSS custom property interpolation

#### Edge Glow
- **Property**: `box-shadow`
- **Duration**: 2s
- **Easing**: `ease-in-out`
- **Intensity**: 0-30px blur radius

#### Magnetic Button
- **Property**: `transform`
- **Duration**: 300ms
- **Easing**: `ease-out`
- **Max Displacement**: 10px

---

## Mandatory Animation Effects

### Page Load
- **Effect**: Staggered 3D card flip-in with motion blur
- **Duration**: 800ms per card
- **Stagger**: 50ms
- **Blur**: 10px → 0px
- **Easing**: `cubic-bezier(0.68, -0.55, 0.265, 1.55)`

### Scroll
- **Parallax Layers**: 3 depth levels
- **Precision**: 0.001% (via JavaScript calculation)
- **Reveal Trigger**: 50% viewport intersection
- **Method**: Intersection Observer API

### Hover
- **Magnetic Cursor**: 10px max attraction
- **3D Tilt**: 10deg max rotation
- **Edge Glow**: CSS conic gradients
- **Duration**: 300ms

### Text
- **Character Morphing**: Per-character 3D rotation
- **Color Cycling**: HSL spectrum (280° → 360° → 280°)
- **Glitch Effect**: Triggered on command (keyboard shortcut)
- **Duration**: 400ms per character

### Background
- **Shader Animation**: CSS Paint API (with fallback)
- **Update Rate**: 60fps
- **Mouse Reaction**: Vortex disturbance
- **Scroll Reaction**: Pulsation based on velocity

### Click
- **Ripple Effect**: Creates temporary DOM elements
- **Physics**: Matter.js integration
- **Duration**: 600ms
- **Max Radius**: 300px

### Mouse Move
- **3D Perspective Shift**: 5px max displacement
- **Throttling**: requestAnimationFrame
- **Smoothness**: 60fps

---

## Responsive Breakpoints

### Mobile (320px - 768px)
- **Touch Targets**: Minimum 44px
- **Animation Reduction**: 50% duration
- **Parallax**: Disabled
- **Particle Count**: Reduced by 70%

### Tablet (768px - 1024px)
- **Hybrid Hover/Touch**: Conditional animations
- **Animation Reduction**: 25% duration
- **Parallax**: Enabled at 50% intensity

### Desktop (1024px - 2560px)
- **Full Animations**: All effects enabled
- **Parallax**: Full intensity
- **Particle Count**: Full

### Ultra-wide (2560px+)
- **Fluid Grid**: CSS `clamp()` functions
- **Animation Scaling**: Proportional to viewport
- **Content Spacing**: Increased with `clamp()`

---

## Color System (HSL)

### Core Colors
- **Primary**: `hsl(280, 100%, 65%)` - Electric Purple
- **Secondary**: `hsl(190, 100%, 50%)` - Cyan Burst
- **Accent**: `hsl(120, 100%, 50%)` - Neon Green
- **Warning**: `hsl(60, 100%, 50%)` - Laser Yellow
- **Dark**: `hsl(270, 50%, 5%)` - Void Black
- **Light**: `hsl(0, 0%, 98%)` - Ghost White

### Dynamic Rules
- **Auto-shift**: +5deg hue every 10 seconds
- **Hover Boost**: +15% saturation immediately
- **Scroll Interpolation**: Background colors interpolate with scroll position
- **Mouse Trail**: Color trail decays over 2 seconds

---

## Typography Animations

### Display Fonts
- **Font Stack**: `Orbitron`, `Space Grotesk`
- **Subpixel Animation**: Per-character 3D rotation on scroll
- **Fluid Size**: `clamp(2.5rem, 5vw + 1rem, 8rem)`
- **Variable Font**: Weight and width interpolation on hover

### Body Fonts
- **Font Stack**: `JetBrains Mono`, `Inter`
- **Text Fill**: Animated gradient with `background-clip: text`
- **Character Spacing**: Dynamic based on scroll

---

## Performance Targets

### Core Web Vitals
- **LCP**: <1.5s (target: 1.2s)
- **FID**: <50ms (target: 30ms)
- **CLS**: 0 (no layout shifts)
- **TBT**: <200ms (target: 150ms)

### Animation Performance
- **Frame Rate**: 60fps (16.67ms per frame)
- **GPU Acceleration**: `transform` and `opacity` only
- **Will-change**: Applied to animated elements
- **Throttling**: requestAnimationFrame for all animations

---

## Accessibility

### Reduced Motion
- **Detection**: `prefers-reduced-motion` media query
- **Fallback**: Simplified animations (fade only)
- **Duration**: Reduced to 0.01ms (essentially instant)
- **Respect**: All animations check this preference

### Keyboard Navigation
- **Focus Indicators**: High contrast glow
- **Tab Order**: Logical flow
- **Skip Links**: Available for main content

---

## Customization Parameters

All animation parameters can be adjusted via `CUSTOMIZE.php` admin panel:

- **Animation Speed**: 0.5x to 2.0x multiplier
- **Color Values**: HSL sliders for all colors
- **Enable/Disable**: Toggle animations on/off
- **Reduced Motion**: Force reduced motion mode

---

## Browser Support

### Modern Browsers (2025)
- **Chrome/Edge**: Full support
- **Firefox**: Full support
- **Safari**: Full support (with vendor prefixes)
- **Opera**: Full support

### Fallbacks
- **CSS Animations**: Fallback for JS animations
- **Static Shards**: Fallback for Matter.js
- **Canvas**: Fallback for WebGL

---

## Animation Timing Reference

| Animation | Duration | Delay | Easing |
|-----------|----------|-------|--------|
| Hero Name Letters | 1000ms | 50ms stagger | easeOutElastic |
| Skill Cards | 600ms | 0ms | easeInOutQuad |
| Portfolio Items | 600ms | 100ms stagger | easeOutElastic |
| Contact Confetti | 2000-3000ms | 0ms | easeOutQuad |
| Word Cloud Orbit | 10000-15000ms | 0ms | linear |
| Button Hover | 300ms | 0ms | easeOutQuad |
| Form Validation | 400ms | 0ms | easeInOutQuad |
| Lightbox | 400ms | 0ms | easeOutQuad |

---

## Notes

- All animations are fail-safe: if a library fails, CSS fallbacks are used
- Animations respect `prefers-reduced-motion` preference
- GPU acceleration is used where possible (`transform`, `opacity`)
- All animations are optimized for 60fps performance
- Custom properties allow runtime color adjustments without CSS changes

---

**Last Updated**: 2025-01-XX
**Version**: 1.0.0



