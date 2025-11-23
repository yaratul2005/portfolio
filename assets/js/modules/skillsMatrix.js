/**
 * Skills Matrix Module
 * 3D grid with flip cards and filtering
 */

export class SkillsMatrix {
    constructor() {
        this.skillsGrid = document.getElementById('skillsGrid');
        this.filterButtons = document.querySelectorAll('.skills-filter .filter-btn');
        this.skills = [];
        this.currentFilter = 'all';
        
        this.init();
    }

    /**
     * Initialize skills matrix
     */
    async init() {
        await this.loadSkills();
        this.renderSkills();
        this.setupFilters();
        this.setupCardInteractions();
    }

    /**
     * Load skills data from API
     */
    async loadSkills() {
        try {
            const response = await fetch('/api/skills.php');
            this.skills = await response.json();
        } catch (error) {
            console.error('Error loading skills:', error);
            // Fallback: use default skills
            this.skills = this.getDefaultSkills();
        }
    }

    /**
     * Get default skills if API fails
     */
    getDefaultSkills() {
        return [
            { name: 'WordPress', proficiency: 95, category: 'backend' },
            { name: 'PHP', proficiency: 90, category: 'backend' },
            { name: 'JavaScript', proficiency: 85, category: 'frontend' },
            { name: 'CSS', proficiency: 90, category: 'frontend' },
            { name: 'SEO', proficiency: 95, category: 'seo' },
            { name: 'Meta Ads', proficiency: 90, category: 'marketing' }
        ];
    }

    /**
     * Render skills in grid
     */
    renderSkills() {
        if (!this.skillsGrid) return;
        
        this.skillsGrid.innerHTML = '';
        
        const filteredSkills = this.currentFilter === 'all' 
            ? this.skills 
            : this.skills.filter(skill => skill.category === this.currentFilter);
        
        filteredSkills.forEach((skill, index) => {
            const card = this.createSkillCard(skill, index);
            this.skillsGrid.appendChild(card);
        });
        
        // Animate cards in
        this.animateCardsIn();
    }

    /**
     * Create a skill card element
     */
    createSkillCard(skill, index) {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.setAttribute('data-category', skill.category);
        card.setAttribute('data-index', index);
        
        // Generate badge SVG (will be done server-side, but we can create a placeholder)
        const badgeSVG = this.generateBadgeSVG(skill.name, skill.proficiency);
        
        card.innerHTML = `
            <div class="skill-card-front">
                ${badgeSVG}
                <div class="skill-name">${skill.name}</div>
            </div>
            <div class="skill-card-back">
                <div class="skill-proficiency">${skill.proficiency}%</div>
                <div class="skill-category">${skill.category}</div>
            </div>
        `;
        
        return card;
    }

    /**
     * Generate badge SVG (client-side fallback)
     */
    generateBadgeSVG(skillName, proficiency) {
        // Hash for consistent colors
        let hash = 0;
        for (let i = 0; i < skillName.length; i++) {
            hash = skillName.charCodeAt(i) + ((hash << 5) - hash);
        }
        
        const hue = Math.abs(hash) % 360;
        const color = `hsl(${hue}, 100%, 65%)`;
        
        return `
            <svg class="skill-badge" width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="${color}" opacity="0.8"/>
                <text x="50" y="60" font-size="32" font-weight="bold" fill="white" text-anchor="middle">${skillName[0]}</text>
            </svg>
        `;
    }

    /**
     * Animate cards in with stagger
     */
    animateCardsIn() {
        const cards = this.skillsGrid.querySelectorAll('.skill-card');
        
        if (typeof anime !== 'undefined') {
            anime({
                targets: cards,
                opacity: [0, 1],
                scale: [0.8, 1],
                rotateY: [-90, 0],
                delay: anime.stagger(50),
                duration: 600,
                easing: 'easeOutElastic(1, .6)'
            });
        } else {
            // Fallback CSS animation
            cards.forEach((card, index) => {
                card.style.animation = `cardFlipIn 0.6s ease-out ${index * 0.05}s both`;
            });
        }
    }

    /**
     * Setup filter buttons
     */
    setupFilters() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active state
                this.filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Update filter
                this.currentFilter = button.getAttribute('data-filter');
                
                // Animate filter change
                this.animateFilterChange();
                
                // Re-render skills
                setTimeout(() => {
                    this.renderSkills();
                }, 300);
            });
        });
    }

    /**
     * Animate filter change
     */
    animateFilterChange() {
        const cards = this.skillsGrid.querySelectorAll('.skill-card');
        
        if (typeof anime !== 'undefined') {
            anime({
                targets: cards,
                opacity: [1, 0],
                scale: [1, 0.8],
                rotateY: [0, 90],
                duration: 300,
                easing: 'easeInQuad'
            });
        }
    }

    /**
     * Setup card flip interactions
     */
    setupCardInteractions() {
        // Use event delegation for dynamic cards
        if (this.skillsGrid) {
            this.skillsGrid.addEventListener('click', (e) => {
                const card = e.target.closest('.skill-card');
                if (card) {
                    this.flipCard(card);
                }
            });
            
            // Hover glow effect
            this.skillsGrid.addEventListener('mouseenter', (e) => {
                const card = e.target.closest('.skill-card');
                if (card) {
                    this.addGlowEffect(card);
                }
            }, true);
            
            this.skillsGrid.addEventListener('mouseleave', (e) => {
                const card = e.target.closest('.skill-card');
                if (card) {
                    this.removeGlowEffect(card);
                }
            }, true);
        }
    }

    /**
     * Flip a skill card
     */
    flipCard(card) {
        card.classList.toggle('flipped');
        
        if (typeof anime !== 'undefined') {
            anime({
                targets: card,
                rotateY: card.classList.contains('flipped') ? 180 : 0,
                duration: 600,
                easing: 'easeInOutQuad'
            });
        }
    }

    /**
     * Add glow effect on hover
     */
    addGlowEffect(card) {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Calculate distance from mouse to card center
        document.addEventListener('mousemove', this.updateGlowPosition);
    }

    /**
     * Remove glow effect
     */
    removeGlowEffect(card) {
        document.removeEventListener('mousemove', this.updateGlowPosition);
    }

    /**
     * Update glow position based on mouse
     */
    updateGlowPosition = (e) => {
        const cards = document.querySelectorAll('.skill-card:hover');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const dx = e.clientX - centerX;
            const dy = e.clientY - centerY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const intensity = Math.max(0, 1 - distance / 200);
            
            card.style.setProperty('--glow-intensity', intensity);
        });
    }
}



