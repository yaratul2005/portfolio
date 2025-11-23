/**
 * Navigation Module
 * Handles mobile menu, smooth scrolling, active states
 */

export class Navigation {
    constructor() {
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isMenuOpen = false;
        
        this.init();
    }

    /**
     * Initialize navigation
     */
    init() {
        this.setupMobileMenu();
        this.setupActiveStates();
        this.setupSmoothScroll();
    }

    /**
     * Setup mobile menu toggle
     */
    setupMobileMenu() {
        if (!this.navToggle || !this.navMenu) return;
        
        this.navToggle.addEventListener('click', () => {
            this.toggleMenu();
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && 
                !this.navMenu.contains(e.target) && 
                !this.navToggle.contains(e.target)) {
                this.closeMenu();
            }
        });
        
        // Close menu when clicking a link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    this.closeMenu();
                }
            });
        });
    }

    /**
     * Toggle mobile menu
     */
    toggleMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        
        if (this.navMenu) {
            this.navMenu.classList.toggle('active', this.isMenuOpen);
        }
        
        if (this.navToggle) {
            this.navToggle.setAttribute('aria-expanded', this.isMenuOpen);
            
            // Animate hamburger
            const lines = this.navToggle.querySelectorAll('.hamburger-line');
            if (this.isMenuOpen) {
                lines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                lines[0].style.transform = '';
                lines[1].style.opacity = '';
                lines[2].style.transform = '';
            }
        }
    }

    /**
     * Close mobile menu
     */
    closeMenu() {
        this.isMenuOpen = false;
        
        if (this.navMenu) {
            this.navMenu.classList.remove('active');
        }
        
        if (this.navToggle) {
            this.navToggle.setAttribute('aria-expanded', 'false');
            
            const lines = this.navToggle.querySelectorAll('.hamburger-line');
            lines[0].style.transform = '';
            lines[1].style.opacity = '';
            lines[2].style.transform = '';
        }
    }

    /**
     * Setup active navigation states based on scroll position
     */
    setupActiveStates() {
        const sections = document.querySelectorAll('[data-section]');
        
        const updateActiveNav = () => {
            const scrollY = window.scrollY + 100;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('data-section');
                
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    // Remove active from all links
                    this.navLinks.forEach(link => {
                        link.classList.remove('active');
                    });
                    
                    // Add active to current section link
                    const activeLink = document.querySelector(`[data-nav="${sectionId}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        };
        
        window.addEventListener('scroll', updateActiveNav);
        updateActiveNav(); // Initial check
    }

    /**
     * Setup smooth scroll for anchor links
     */
    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    
                    if (target) {
                        const headerHeight = 80;
                        const targetPosition = target.offsetTop - headerHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}



