/**
 * Quantum Flux Engine
 * Procedural shader background with real-time effects
 */

export class QuantumFluxEngine {
    constructor() {
        this.canvas = document.getElementById('fluxCanvas');
        this.ctx = null;
        this.animationFrame = null;
        this.mouseX = 0;
        this.mouseY = 0;
        this.scrollVelocity = 0;
        this.lastScrollY = window.scrollY;
        this.time = 0;
        
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.init();
    }

    /**
     * Initialize the canvas and start animation
     */
    init() {
        if (!this.ctx) return;
        
        this.resize();
        this.setupEventListeners();
        this.animate();
        
        // Initialize geometric shards
        this.initGeometricShards();
        
        // Initialize volumetric fog
        this.initVolumetricFog();
    }

    /**
     * Resize canvas to match window
     */
    resize() {
        if (!this.canvas) return;
        
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();
        
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        
        if (this.ctx) {
            this.ctx.scale(dpr, dpr);
        }
    }

    /**
     * Setup event listeners for mouse and scroll
     */
    setupEventListeners() {
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX / window.innerWidth;
            this.mouseY = e.clientY / window.innerHeight;
            
            // Update CSS custom property for fog
            document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        });

        // Track scroll velocity
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            this.scrollVelocity = Math.abs(currentScrollY - this.lastScrollY);
            this.lastScrollY = currentScrollY;
            
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                this.scrollVelocity = 0;
            }, 100);
        });

        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    /**
     * Handle resize event
     */
    handleResize() {
        this.resize();
    }

    /**
     * Main animation loop
     * Creates procedural noise patterns
     */
    animate() {
        if (!this.ctx) return;
        
        this.time += 0.01;
        
        const width = this.canvas.width / (window.devicePixelRatio || 1);
        const height = this.canvas.height / (window.devicePixelRatio || 1);
        
        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);
        
        // Create gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, width, height);
        const hue = (this.time * 10 + 280) % 360;
        gradient.addColorStop(0, `hsla(${hue}, 100%, 65%, 0.1)`);
        gradient.addColorStop(0.5, `hsla(${(hue + 60) % 360}, 100%, 50%, 0.1)`);
        gradient.addColorStop(1, `hsla(${(hue + 120) % 360}, 100%, 50%, 0.1)`);
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, width, height);
        
        // Draw procedural noise
        this.drawNoise(width, height);
        
        // Draw vortex effect based on mouse position
        this.drawVortex(width, height);
        
        // Continue animation
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    /**
     * Draw procedural noise pattern
     */
    drawNoise(width, height) {
        if (!this.ctx) return;
        
        const imageData = this.ctx.createImageData(width, height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
            const x = (i / 4) % width;
            const y = Math.floor((i / 4) / width);
            
            // Perlin noise approximation
            const noise = this.simplexNoise(
                x * 0.01 + this.time,
                y * 0.01 + this.time,
                this.time * 0.1
            );
            
            const hue = (280 + noise * 60) % 360;
            const alpha = (noise * 0.1 + 0.05) * (1 + this.scrollVelocity * 0.01);
            
            data[i] = this.hslToRgb(hue, 100, 65).r;
            data[i + 1] = this.hslToRgb(hue, 100, 65).g;
            data[i + 2] = this.hslToRgb(hue, 100, 65).b;
            data[i + 3] = Math.min(255, alpha * 255);
        }
        
        this.ctx.putImageData(imageData, 0, 0);
    }

    /**
     * Draw vortex effect at mouse position
     */
    drawVortex(width, height) {
        if (!this.ctx) return;
        
        const centerX = this.mouseX * width;
        const centerY = this.mouseY * height;
        const radius = 100 + this.scrollVelocity * 2;
        
        this.ctx.save();
        this.ctx.translate(centerX, centerY);
        this.ctx.rotate(this.time * 2);
        
        for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2;
            const r = radius * (1 + Math.sin(this.time * 2 + i) * 0.3);
            const x = Math.cos(angle) * r;
            const y = Math.sin(angle) * r;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 3, 0, Math.PI * 2);
            this.ctx.fillStyle = `hsla(${(280 + i * 10) % 360}, 100%, 65%, 0.6)`;
            this.ctx.fill();
        }
        
        this.ctx.restore();
    }

    /**
     * Simplified Simplex Noise function
     */
    simplexNoise(x, y, z) {
        // Simplified noise function
        return (
            Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) *
            Math.cos(x * 4.1234 + y * 9.3456 + z * 2.3456) *
            43758.5453
        ) % 1;
    }

    /**
     * Convert HSL to RGB
     */
    hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;
        
        let r, g, b;
        
        if (s === 0) {
            r = g = b = l;
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };
            
            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;
            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }
        
        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }

    /**
     * Initialize geometric shards with Matter.js physics
     */
    initGeometricShards() {
        const shardsContainer = document.getElementById('geometricShards');
        if (!shardsContainer) return;
        
        // Check if Matter.js is available
        if (typeof Matter === 'undefined') {
            // Fallback: create static shards with CSS animations
            this.createStaticShards(shardsContainer);
            return;
        }
        
        // Create physics engine
        const engine = Matter.Engine.create();
        const world = engine.world;
        
        // Create shards
        for (let i = 0; i < 50; i++) {
            const shard = document.createElement('div');
            shard.className = 'geometric-shard';
            shard.style.cssText = `
                position: absolute;
                width: ${20 + Math.random() * 30}px;
                height: ${20 + Math.random() * 30}px;
                background: hsla(${280 + Math.random() * 60}, 100%, 65%, 0.3);
                clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
            `;
            shardsContainer.appendChild(shard);
        }
        
        // Run physics engine
        Matter.Engine.run(engine);
    }

    /**
     * Create static shards with CSS animations (fallback)
     */
    createStaticShards(container) {
        for (let i = 0; i < 50; i++) {
            const shard = document.createElement('div');
            shard.className = 'geometric-shard';
            shard.style.cssText = `
                position: absolute;
                width: ${20 + Math.random() * 30}px;
                height: ${20 + Math.random() * 30}px;
                background: hsla(${280 + Math.random() * 60}, 100%, 65%, 0.3);
                clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: shardFloat ${5 + Math.random() * 10}s infinite ease-in-out;
                animation-delay: ${Math.random() * 5}s;
            `;
            container.appendChild(shard);
        }
    }

    /**
     * Initialize volumetric fog effect
     */
    initVolumetricFog() {
        const fog = document.getElementById('volumetricFog');
        if (!fog) return;
        
        // Fog is handled via CSS with backdrop-filter
        // Position updates are handled in setupEventListeners
    }

    /**
     * Cleanup on destroy
     */
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
    }
}



