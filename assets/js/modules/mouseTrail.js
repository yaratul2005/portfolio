/**
 * Mouse Trail with Quantum Entanglement Effect
 * Particles that change color when close to each other
 */

export class MouseTrail {
    constructor() {
        this.container = document.getElementById('mouseTrail');
        this.particles = [];
        this.maxParticles = 20;
        this.mouseX = 0;
        this.mouseY = 0;
        this.animationFrame = null;
        
        if (!this.container) return;
        
        this.init();
    }

    /**
     * Initialize mouse trail
     */
    init() {
        this.setupEventListeners();
        this.animate();
    }

    /**
     * Setup mouse move listener
     */
    setupEventListeners() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
            this.addParticle(e.clientX, e.clientY);
        });
    }

    /**
     * Add a new particle at mouse position
     */
    addParticle(x, y) {
        // Limit particle count
        if (this.particles.length >= this.maxParticles) {
            const oldest = this.particles.shift();
            if (oldest.element) {
                oldest.element.remove();
            }
        }
        
        const particle = {
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            life: 1.0,
            decay: 0.02 + Math.random() * 0.03,
            size: 4 + Math.random() * 4,
            hue: 280 + Math.random() * 60,
            element: null
        };
        
        // Create DOM element
        const element = document.createElement('div');
        element.className = 'trail-particle';
        element.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${particle.size}px;
            height: ${particle.size}px;
            border-radius: 50%;
            background: hsla(${particle.hue}, 100%, 65%, 1);
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: all 0.1s ease-out;
        `;
        
        this.container.appendChild(element);
        particle.element = element;
        
        this.particles.push(particle);
    }

    /**
     * Main animation loop
     */
    animate() {
        // Update and check entanglement
        this.updateParticles();
        this.checkEntanglement();
        
        // Continue animation
        this.animationFrame = requestAnimationFrame(() => this.animate());
    }

    /**
     * Update particle positions and life
     */
    updateParticles() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const particle = this.particles[i];
            
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Apply friction
            particle.vx *= 0.95;
            particle.vy *= 0.95;
            
            // Update life
            particle.life -= particle.decay;
            
            // Update element
            if (particle.element) {
                particle.element.style.left = `${particle.x}px`;
                particle.element.style.top = `${particle.y}px`;
                particle.element.style.opacity = particle.life;
                particle.element.style.transform = `translate(-50%, -50%) scale(${particle.life})`;
            }
            
            // Remove dead particles
            if (particle.life <= 0) {
                if (particle.element) {
                    particle.element.remove();
                }
                this.particles.splice(i, 1);
            }
        }
    }

    /**
     * Check for particle entanglement
     * When particles are close, they change each other's color
     */
    checkEntanglement() {
        const entanglementDistance = 50;
        
        for (let i = 0; i < this.particles.length; i++) {
            for (let j = i + 1; j < this.particles.length; j++) {
                const p1 = this.particles[i];
                const p2 = this.particles[j];
                
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < entanglementDistance) {
                    // Entangle: mix colors
                    const avgHue = (p1.hue + p2.hue) / 2;
                    const newHue = (avgHue + 30) % 360;
                    
                    p1.hue = newHue;
                    p2.hue = newHue;
                    
                    // Update colors
                    if (p1.element) {
                        p1.element.style.background = `hsla(${newHue}, 100%, 65%, ${p1.life})`;
                    }
                    if (p2.element) {
                        p2.element.style.background = `hsla(${newHue}, 100%, 65%, ${p2.life})`;
                    }
                }
            }
        }
    }

    /**
     * Cleanup on destroy
     */
    destroy() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        
        this.particles.forEach(particle => {
            if (particle.element) {
                particle.element.remove();
            }
        });
        
        this.particles = [];
    }
}



