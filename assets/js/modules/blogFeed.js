/**
 * Blog Feed Module
 * Quantum feed with infinite scroll and reading progress
 */

export class BlogFeed {
    constructor() {
        this.blogPosts = document.getElementById('blogPosts');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        this.posts = [];
        this.currentPage = 0;
        this.postsPerPage = 6;
        this.isLoading = false;
        
        this.init();
    }

    /**
     * Initialize blog feed
     */
    async init() {
        await this.loadPosts();
        this.renderPosts();
        this.setupInfiniteScroll();
        this.setupReadingProgress();
    }

    /**
     * Load blog posts from API
     */
    async loadPosts() {
        try {
            const response = await fetch(`/api/blog.php?page=${this.currentPage}&limit=${this.postsPerPage}`);
            const newPosts = await response.json();
            this.posts = [...this.posts, ...newPosts];
            this.currentPage++;
        } catch (error) {
            console.error('Error loading blog posts:', error);
            this.posts = this.getDefaultPosts();
        }
    }

    /**
     * Get default posts
     */
    getDefaultPosts() {
        return [
            {
                id: 1,
                title: 'The Future of WordPress Development',
                excerpt: 'Exploring the latest trends and technologies in WordPress development...',
                date: '2024-01-15',
                tags: ['WordPress', 'Development', 'Technology']
            }
        ];
    }

    /**
     * Render blog posts
     */
    renderPosts() {
        if (!this.blogPosts) return;
        
        const startIndex = (this.currentPage - 1) * this.postsPerPage;
        const endIndex = startIndex + this.postsPerPage;
        const postsToRender = this.posts.slice(startIndex, endIndex);
        
        postsToRender.forEach((post, index) => {
            const postElement = this.createPostElement(post, startIndex + index);
            this.blogPosts.appendChild(postElement);
        });
        
        // Animate posts in
        this.animatePostsIn();
        
        // Check if more posts available
        if (endIndex >= this.posts.length) {
            if (this.loadMoreBtn) {
                this.loadMoreBtn.style.display = 'none';
            }
        }
    }

    /**
     * Create post element
     */
    createPostElement(post, index) {
        const postDiv = document.createElement('article');
        postDiv.className = 'blog-post';
        postDiv.setAttribute('data-post-id', post.id);
        
        const date = new Date(post.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        postDiv.innerHTML = `
            <h3 class="blog-post-title">${post.title}</h3>
            <div class="blog-post-meta">
                <span class="post-date">${formattedDate}</span>
            </div>
            <p class="blog-post-excerpt">${post.excerpt}</p>
            <div class="blog-post-tags">
                ${post.tags.map(tag => `<span class="blog-tag">${tag}</span>`).join('')}
            </div>
        `;
        
        // Stagger animation delay
        postDiv.style.animationDelay = `${index * 0.1}s`;
        
        return postDiv;
    }

    /**
     * Animate posts in with stagger
     */
    animatePostsIn() {
        const posts = this.blogPosts.querySelectorAll('.blog-post');
        const newPosts = Array.from(posts).slice(-this.postsPerPage);
        
        if (typeof anime !== 'undefined') {
            anime({
                targets: newPosts,
                opacity: [0, 1],
                translateY: [50, 0],
                delay: anime.stagger(100),
                duration: 600,
                easing: 'easeOutQuad'
            });
        } else {
            newPosts.forEach((post, index) => {
                post.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
            });
        }
    }

    /**
     * Setup infinite scroll
     */
    setupInfiniteScroll() {
        if (!this.loadMoreBtn) return;
        
        this.loadMoreBtn.addEventListener('click', async () => {
            if (this.isLoading) return;
            
            this.isLoading = true;
            this.loadMoreBtn.textContent = 'Loading...';
            this.loadMoreBtn.disabled = true;
            
            // Show skeleton screens
            this.showSkeletonScreens();
            
            await this.loadPosts();
            this.renderPosts();
            
            this.isLoading = false;
            this.loadMoreBtn.textContent = 'Load More';
            this.loadMoreBtn.disabled = false;
        });
        
        // Intersection Observer for auto-load
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.isLoading) {
                    this.loadMoreBtn.click();
                }
            });
        }, {
            threshold: 0.5
        });
        
        observer.observe(this.loadMoreBtn);
    }

    /**
     * Show skeleton loading screens
     */
    showSkeletonScreens() {
        for (let i = 0; i < this.postsPerPage; i++) {
            const skeleton = document.createElement('div');
            skeleton.className = 'blog-post skeleton';
            skeleton.innerHTML = `
                <div class="skeleton-line" style="width: 80%; height: 24px; background: rgba(255,255,255,0.1); margin-bottom: 16px; border-radius: 4px;"></div>
                <div class="skeleton-line" style="width: 60%; height: 16px; background: rgba(255,255,255,0.1); margin-bottom: 16px; border-radius: 4px;"></div>
                <div class="skeleton-line" style="width: 100%; height: 16px; background: rgba(255,255,255,0.1); margin-bottom: 8px; border-radius: 4px;"></div>
                <div class="skeleton-line" style="width: 90%; height: 16px; background: rgba(255,255,255,0.1); border-radius: 4px;"></div>
            `;
            this.blogPosts.appendChild(skeleton);
        }
    }

    /**
     * Setup reading progress bar
     */
    setupReadingProgress() {
        const blogSection = document.getElementById('blog');
        if (!blogSection) return;
        
        // Create progress bar
        const progressBar = document.createElement('div');
        progressBar.className = 'reading-progress';
        progressBar.innerHTML = '<div class="reading-progress-bar"></div>';
        blogSection.appendChild(progressBar);
        
        const progressBarFill = progressBar.querySelector('.reading-progress-bar');
        
        // Update progress on scroll
        window.addEventListener('scroll', () => {
            const rect = blogSection.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            
            if (rect.top < windowHeight && rect.bottom > 0) {
                const scrollTop = window.scrollY;
                const sectionTop = blogSection.offsetTop;
                const sectionHeight = blogSection.offsetHeight;
                const scrollPercent = Math.min(100, ((scrollTop - sectionTop + windowHeight) / sectionHeight) * 100);
                
                if (progressBarFill) {
                    progressBarFill.style.width = `${Math.max(0, scrollPercent)}%`;
                }
            }
        });
    }
}



