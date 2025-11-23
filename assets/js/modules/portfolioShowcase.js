/**
 * Portfolio Showcase Module
 * Hexagonal grid with lightbox and filtering
 */

export class PortfolioShowcase {
    constructor() {
        this.portfolioGrid = document.getElementById('portfolioGrid');
        this.filterButtons = document.querySelectorAll('.portfolio-filter .filter-btn');
        this.lightboxModal = document.getElementById('lightboxModal');
        this.lightboxContent = document.getElementById('lightboxContent');
        this.lightboxClose = document.getElementById('lightboxClose');
        this.projects = [];
        this.currentFilter = 'all';
        
        this.init();
    }

    /**
     * Initialize portfolio showcase
     */
    async init() {
        await this.loadProjects();
        this.renderProjects();
        this.setupFilters();
        this.setupLightbox();
    }

    /**
     * Load projects from API
     */
    async loadProjects() {
        try {
            const response = await fetch('/api/portfolio.php');
            this.projects = await response.json();
        } catch (error) {
            console.error('Error loading projects:', error);
            this.projects = this.getDefaultProjects();
        }
    }

    /**
     * Get default projects
     */
    getDefaultProjects() {
        return [
            {
                id: 1,
                title: 'WordPress E-Commerce Platform',
                description: 'A vibrant and dynamic e-commerce solution',
                image: '/assets/images/portfolio/project1.jpg',
                tags: ['wordpress', 'ecommerce'],
                mood_tags: ['vibrant']
            }
        ];
    }

    /**
     * Render projects in grid
     */
    renderProjects() {
        if (!this.portfolioGrid) return;
        
        this.portfolioGrid.innerHTML = '';
        
        const filteredProjects = this.currentFilter === 'all'
            ? this.projects
            : this.projects.filter(project => 
                project.mood_tags && project.mood_tags.includes(this.currentFilter)
            );
        
        filteredProjects.forEach((project, index) => {
            const item = this.createProjectItem(project, index);
            this.portfolioGrid.appendChild(item);
        });
        
        // Animate items in
        this.animateItemsIn();
    }

    /**
     * Create project item element
     */
    createProjectItem(project, index) {
        const item = document.createElement('div');
        item.className = 'portfolio-item';
        item.setAttribute('data-project-id', project.id);
        item.setAttribute('data-index', index);
        
        // Unique entrance animation based on project ID hash
        const animationDelay = (project.id % 10) * 0.1;
        
        item.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="portfolio-image" loading="lazy">
            <div class="portfolio-overlay">
                <h3 class="portfolio-title">${project.title}</h3>
                <div class="portfolio-tags">
                    ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        `;
        
        // Add unique animation
        item.style.animationDelay = `${animationDelay}s`;
        
        // Click handler
        item.addEventListener('click', () => {
            this.openLightbox(project);
        });
        
        return item;
    }

    /**
     * Animate items in with unique animations
     */
    animateItemsIn() {
        const items = this.portfolioGrid.querySelectorAll('.portfolio-item');
        
        items.forEach((item, index) => {
            const projectId = parseInt(item.getAttribute('data-project-id'));
            const hash = projectId % 4;
            
            // Different animation based on hash
            const animations = [
                'fadeInUp',
                'fadeInDown',
                'fadeInLeft',
                'fadeInRight'
            ];
            
            if (typeof anime !== 'undefined') {
                anime({
                    targets: item,
                    opacity: [0, 1],
                    translateY: [50, 0],
                    scale: [0.8, 1],
                    delay: index * 100,
                    duration: 600,
                    easing: 'easeOutElastic(1, .6)'
                });
            } else {
                item.style.animation = `${animations[hash]} 0.6s ease-out ${index * 0.1}s both`;
            }
        });
    }

    /**
     * Setup filter buttons
     */
    setupFilters() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                this.currentFilter = button.getAttribute('data-filter');
                this.renderProjects();
            });
        });
    }

    /**
     * Setup lightbox
     */
    setupLightbox() {
        if (this.lightboxClose) {
            this.lightboxClose.addEventListener('click', () => {
                this.closeLightbox();
            });
        }
        
        if (this.lightboxModal) {
            this.lightboxModal.addEventListener('click', (e) => {
                if (e.target === this.lightboxModal) {
                    this.closeLightbox();
                }
            });
            
            // Close on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.lightboxModal.classList.contains('active')) {
                    this.closeLightbox();
                }
            });
        }
    }

    /**
     * Open lightbox with project details
     */
    openLightbox(project) {
        if (!this.lightboxModal || !this.lightboxContent) return;
        
        this.lightboxContent.innerHTML = `
            <div class="lightbox-project">
                <img src="${project.image}" alt="${project.title}" class="lightbox-image">
                <div class="lightbox-info">
                    <h2 class="lightbox-title">${project.title}</h2>
                    <p class="lightbox-description">${project.description}</p>
                    <div class="lightbox-tags">
                        ${project.tags.map(tag => `<span class="lightbox-tag">${tag}</span>`).join('')}
                    </div>
                    ${project.url ? `<a href="${project.url}" class="lightbox-link" target="_blank">View Project</a>` : ''}
                </div>
            </div>
        `;
        
        this.lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animate in
        if (typeof anime !== 'undefined') {
            anime({
                targets: this.lightboxContent,
                opacity: [0, 1],
                scale: [0.8, 1],
                duration: 400,
                easing: 'easeOutQuad'
            });
        }
    }

    /**
     * Close lightbox
     */
    closeLightbox() {
        if (!this.lightboxModal) return;
        
        if (typeof anime !== 'undefined') {
            anime({
                targets: this.lightboxContent,
                opacity: [1, 0],
                scale: [1, 0.8],
                duration: 300,
                easing: 'easeInQuad',
                complete: () => {
                    this.lightboxModal.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        } else {
            this.lightboxModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}



