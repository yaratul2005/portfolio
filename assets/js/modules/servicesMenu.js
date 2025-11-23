/**
 * Services Menu Module
 * Circular menu with rotation and pricing calculator
 */

export class ServicesMenu {
    constructor() {
        this.servicesMenu = document.getElementById('servicesMenu');
        this.serviceSegments = document.querySelectorAll('.service-segment');
        this.pricingCalculator = document.getElementById('pricingCalculator');
        this.currentService = null;
        
        this.init();
    }

    /**
     * Initialize services menu
     */
    init() {
        this.setupCircularMenu();
        this.setupServiceSegments();
        this.initPricingCalculator();
        this.setupScrollRotation();
    }

    /**
     * Setup circular menu layout
     */
    setupCircularMenu() {
        if (!this.servicesMenu || !this.serviceSegments.length) return;
        
        const radius = 200;
        const angleStep = (Math.PI * 2) / this.serviceSegments.length;
        
        this.serviceSegments.forEach((segment, index) => {
            const angle = index * angleStep - Math.PI / 2; // Start from top
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            
            segment.style.transform = `translate(${x}px, ${y}px)`;
        });
    }

    /**
     * Setup service segment interactions
     */
    setupServiceSegments() {
        this.serviceSegments.forEach(segment => {
            segment.addEventListener('click', () => {
                const service = segment.getAttribute('data-service');
                this.selectService(service);
            });
            
            // Hover effect
            segment.addEventListener('mouseenter', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: segment,
                        scale: 1.15,
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
            
            segment.addEventListener('mouseleave', () => {
                if (typeof anime !== 'undefined') {
                    anime({
                        targets: segment,
                        scale: 1,
                        duration: 300,
                        easing: 'easeOutQuad'
                    });
                }
            });
        });
    }

    /**
     * Select a service
     */
    selectService(service) {
        this.currentService = service;
        
        // Update active state
        this.serviceSegments.forEach(seg => {
            seg.classList.remove('active');
            if (seg.getAttribute('data-service') === service) {
                seg.classList.add('active');
            }
        });
        
        // Update background shader (trigger different shader)
        document.documentElement.setAttribute('data-active-service', service);
        
        // Update pricing calculator
        this.updatePricingCalculator(service);
    }

    /**
     * Setup scroll-based rotation
     */
    setupScrollRotation() {
        let lastScrollY = window.scrollY;
        let rotation = 0;
        
        window.addEventListener('scroll', () => {
            const servicesSection = document.getElementById('services');
            if (!servicesSection) return;
            
            const rect = servicesSection.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible) {
                const currentScrollY = window.scrollY;
                const scrollDelta = currentScrollY - lastScrollY;
                rotation += scrollDelta * 0.1;
                
                if (this.servicesMenu) {
                    this.servicesMenu.style.transform = `rotate(${rotation}deg)`;
                }
                
                lastScrollY = currentScrollY;
            }
        });
    }

    /**
     * Initialize pricing calculator
     */
    initPricingCalculator() {
        if (!this.pricingCalculator) return;
        
        this.pricingCalculator.innerHTML = `
            <h3 class="calculator-title">Pricing Calculator</h3>
            <div class="calculator-form">
                <div class="calculator-field">
                    <label>Service Type</label>
                    <select id="calcService" class="calculator-select">
                        <option value="wordpress">WordPress Development</option>
                        <option value="seo">SEO Optimization</option>
                        <option value="ads">Meta Ads Management</option>
                        <option value="design">Web Design</option>
                        <option value="development">Custom Development</option>
                    </select>
                </div>
                <div class="calculator-field">
                    <label>Project Complexity</label>
                    <select id="calcComplexity" class="calculator-select">
                        <option value="simple">Simple</option>
                        <option value="medium">Medium</option>
                        <option value="complex">Complex</option>
                    </select>
                </div>
                <div class="calculator-field">
                    <label>Timeline (weeks)</label>
                    <input type="number" id="calcTimeline" class="calculator-input" value="4" min="1" max="52">
                </div>
                <div class="calculator-result">
                    <div class="result-label">Estimated Price</div>
                    <div class="result-value" id="calcResult">$0</div>
                </div>
            </div>
        `;
        
        // Setup calculator interactions
        const inputs = this.pricingCalculator.querySelectorAll('select, input');
        inputs.forEach(input => {
            input.addEventListener('change', () => {
                this.calculatePrice();
            });
        });
        
        this.calculatePrice();
    }

    /**
     * Calculate price based on inputs
     */
    calculatePrice() {
        const service = document.getElementById('calcService')?.value || 'wordpress';
        const complexity = document.getElementById('calcComplexity')?.value || 'medium';
        const timeline = parseInt(document.getElementById('calcTimeline')?.value || 4);
        
        // Base prices
        const basePrices = {
            wordpress: 2000,
            seo: 1500,
            ads: 1000,
            design: 2500,
            development: 3000
        };
        
        // Complexity multipliers
        const complexityMultipliers = {
            simple: 0.7,
            medium: 1.0,
            complex: 1.5
        };
        
        const basePrice = basePrices[service] || 2000;
        const multiplier = complexityMultipliers[complexity] || 1.0;
        const timelineMultiplier = Math.max(0.5, timeline / 4);
        
        const totalPrice = Math.round(basePrice * multiplier * timelineMultiplier);
        
        const resultElement = document.getElementById('calcResult');
        if (resultElement) {
            // Animate number change
            if (typeof anime !== 'undefined') {
                anime({
                    targets: resultElement,
                    scale: [1, 1.2, 1],
                    duration: 400,
                    easing: 'easeOutQuad'
                });
            }
            
            resultElement.textContent = `$${totalPrice.toLocaleString()}`;
        }
    }

    /**
     * Update pricing calculator for selected service
     */
    updatePricingCalculator(service) {
        const serviceSelect = document.getElementById('calcService');
        if (serviceSelect) {
            serviceSelect.value = service;
            this.calculatePrice();
        }
    }
}



