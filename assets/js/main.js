/**
 * Main JavaScript - Ratul Portfolio
 * ES2025 Modules with Vanilla JS
 */

// Import modules
import { QuantumFluxEngine } from './modules/quantumFlux.js';
import { MouseTrail } from './modules/mouseTrail.js';
import { HeroAnimations } from './modules/heroAnimations.js';
import { SkillsMatrix } from './modules/skillsMatrix.js';
import { PortfolioShowcase } from './modules/portfolioShowcase.js';
import { ServicesMenu } from './modules/servicesMenu.js';
import { ContactForm } from './modules/contactForm.js';
import { BlogFeed } from './modules/blogFeed.js';
import { ScrollAnimations } from './modules/scrollAnimations.js';
import { Navigation } from './modules/navigation.js';

/**
 * Main Application Class
 * Initializes all modules and coordinates interactions
 */
class RatulApp {
    constructor() {
        this.modules = {};
        this.init();
    }

    /**
     * Initialize the application
     * Check for reduced motion preference and load modules
     */
    init() {
        // Check for reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document.body.setAttribute('data-reduced-motion', prefersReducedMotion);

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.loadModules());
        } else {
            this.loadModules();
        }
    }

    /**
     * Load all application modules
     * Initialize each module with error handling
     */
    loadModules() {
        try {
            // Initialize background engine
            this.modules.quantumFlux = new QuantumFluxEngine();
            
            // Initialize mouse trail
            this.modules.mouseTrail = new MouseTrail();
            
            // Initialize navigation
            this.modules.navigation = new Navigation();
            
            // Initialize scroll animations
            this.modules.scrollAnimations = new ScrollAnimations();
            
            // Initialize hero section
            this.modules.hero = new HeroAnimations();
            
            // Initialize skills matrix
            this.modules.skills = new SkillsMatrix();
            
            // Initialize portfolio
            this.modules.portfolio = new PortfolioShowcase();
            
            // Initialize services
            this.modules.services = new ServicesMenu();
            
            // Initialize contact form
            this.modules.contact = new ContactForm();
            
            // Initialize blog feed
            this.modules.blog = new BlogFeed();
            
            // Setup global event listeners
            this.setupGlobalListeners();
            
            console.log('Ratul Portfolio initialized successfully');
        } catch (error) {
            console.error('Error initializing Ratul Portfolio:', error);
            // Fail-safe: ensure site remains functional
            this.enableFallbackMode();
        }
    }

    /**
     * Setup global event listeners
     */
    setupGlobalListeners() {
        // Handle window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Recalculate layouts on resize
                if (this.modules.quantumFlux) {
                    this.modules.quantumFlux.handleResize();
                }
            }, 250);
        });

        // Handle scroll progress
        window.addEventListener('scroll', () => {
            this.updateScrollProgress();
        });

        // Handle smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

        // Handle CTA button click
        const heroCTA = document.getElementById('heroCTA');
        if (heroCTA) {
            heroCTA.addEventListener('click', () => {
                const portfolioSection = document.getElementById('portfolio');
                if (portfolioSection) {
                    portfolioSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        }
    }

    /**
     * Update scroll progress bar
     */
    updateScrollProgress() {
        const scrollProgress = document.getElementById('scrollProgress');
        if (!scrollProgress) return;

        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;

        const progressBar = scrollProgress.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.style.width = `${Math.min(100, Math.max(0, scrollPercent))}%`;
        }
    }

    /**
     * Enable fallback mode if modules fail
     */
    enableFallbackMode() {
        console.warn('Running in fallback mode');
        // Basic functionality should still work
        // CSS animations will handle most visual effects
    }
}

// Initialize the application
const app = new RatulApp();

// Export for potential external use
export default RatulApp;



