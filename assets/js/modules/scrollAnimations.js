/**
 * Scroll Animations Module
 * Parallax effects and reveal animations
 */

export class ScrollAnimations {
    constructor() {
        this.observers = [];
        this.init();
    }

    /**
     * Initialize scroll animations
     */
    init() {
        this.setupIntersectionObserver();
        this.setupParallaxEffects();
    }

    /**
     * Setup Intersection Observer for reveal animations
     */
    setupIntersectionObserver() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    this.animateReveal(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all sections
        const sections = document.querySelectorAll('section[data-section]');
        sections.forEach(section => {
            observer.observe(section);
        });
        
        this.observers.push(observer);
    }

    /**
     * Animate element reveal
     */
    animateReveal(element) {
        if (typeof anime !== 'undefined') {
            anime({
                targets: element,
                opacity: [0, 1],
                translateY: [50, 0],
                duration: 800,
                easing: 'easeOutQuad'
            });
        } else {
            element.style.animation = 'revealFromBottom 0.8s ease-out';
        }
    }

    /**
     * Setup parallax effects
     */
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            parallaxElements.forEach(element => {
                const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
                const yPos = -(scrollY * speed);
                element.style.transform = `translateY(${yPos}px)`;
            });
        });
    }
}



