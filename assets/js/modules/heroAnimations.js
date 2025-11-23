/**
 * Hero Section Animations
 * 3D letter rotations, typewriter effect, skill word cloud
 */

export class HeroAnimations {
    constructor() {
        this.heroName = document.getElementById('heroName');
        this.heroTitle = document.getElementById('heroTitle');
        this.skillWordCloud = document.getElementById('skillWordCloud');
        this.skills = [];
        
        this.init();
    }

    /**
     * Initialize hero animations
     */
    init() {
        // Initialize Splitting.js for text effects
        if (typeof Splitting !== 'undefined' && this.heroName) {
            Splitting({ target: this.heroName, by: 'chars' });
        }
        
        // Animate hero name letters
        this.animateHeroName();
        
        // Start typewriter effect
        this.startTypewriter();
        
        // Create skill word cloud
        this.createSkillWordCloud();
        
        // Setup 3D letter rotations on scroll
        this.setupLetterRotations();
    }

    /**
     * Animate hero name with 3D letter rotations
     */
    animateHeroName() {
        if (!this.heroName) return;
        
        const letters = this.heroName.querySelectorAll('.letter-wrapper, .char');
        
        // Use Anime.js if available
        if (typeof anime !== 'undefined') {
            anime({
                targets: letters,
                rotateX: [0, 360],
                rotateY: [0, 360],
                scale: [0.8, 1],
                opacity: [0, 1],
                delay: anime.stagger(50),
                duration: 1000,
                easing: 'easeOutElastic(1, .6)'
            });
        } else {
            // Fallback CSS animation
            letters.forEach((letter, index) => {
                letter.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
            });
        }
    }

    /**
     * Start typewriter effect for hero title
     */
    startTypewriter() {
        if (!this.heroTitle) return;
        
        const titles = [
            'Digital Alchemist',
            'WordPress Architect',
            'SEO Grandmaster',
            'Meta Ads Warlock',
            'Mockup Sorcerer'
        ];
        
        let currentTitleIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        
        const typewriter = () => {
            const currentTitle = titles[currentTitleIndex];
            const typewriterText = this.heroTitle.querySelector('.typewriter-text');
            
            if (!typewriterText) return;
            
            if (isDeleting) {
                typewriterText.textContent = currentTitle.substring(0, currentCharIndex - 1);
                currentCharIndex--;
            } else {
                typewriterText.textContent = currentTitle.substring(0, currentCharIndex + 1);
                currentCharIndex++;
            }
            
            let typeSpeed = isDeleting ? 50 : 100;
            
            if (!isDeleting && currentCharIndex === currentTitle.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && currentCharIndex === 0) {
                isDeleting = false;
                currentTitleIndex = (currentTitleIndex + 1) % titles.length;
                typeSpeed = 500;
            }
            
            setTimeout(typewriter, typeSpeed);
        };
        
        typewriter();
    }

    /**
     * Create animated skill word cloud
     */
    createSkillWordCloud() {
        if (!this.skillWordCloud) return;
        
        // Skill list
        this.skills = [
            'WordPress', 'PHP', 'JavaScript', 'CSS', 'SEO', 'Meta Ads',
            'Figma', 'Adobe XD', 'MySQL', 'HTML5', 'React', 'Vue.js',
            'Node.js', 'Git', 'Docker', 'Sass', 'TypeScript', 'Webpack',
            'Google Analytics', 'UI/UX Design', 'Brand Identity', 'Animation'
        ];
        
        // Create skill words
        this.skills.forEach((skill, index) => {
            const word = document.createElement('div');
            word.className = 'skill-word';
            word.textContent = skill;
            word.style.cssText = `
                position: absolute;
                left: ${50 + Math.cos((index / this.skills.length) * Math.PI * 2) * 40}%;
                top: ${50 + Math.sin((index / this.skills.length) * Math.PI * 2) * 40}%;
                font-size: ${14 + Math.random() * 8}px;
                color: hsla(${280 + Math.random() * 60}, 100%, 65%, 0.8);
            `;
            
            this.skillWordCloud.appendChild(word);
            
            // Animate orbit
            this.animateSkillOrbit(word, index);
        });
    }

    /**
     * Animate skill word in orbit
     */
    animateSkillOrbit(word, index) {
        if (typeof anime !== 'undefined') {
            const radius = 150 + Math.random() * 100;
            const angle = (index / this.skills.length) * Math.PI * 2;
            
            anime({
                targets: word,
                translateX: [
                    { value: Math.cos(angle) * radius },
                    { value: Math.cos(angle + Math.PI * 2) * radius }
                ],
                translateY: [
                    { value: Math.sin(angle) * radius },
                    { value: Math.sin(angle + Math.PI * 2) * radius }
                ],
                duration: 10000 + Math.random() * 5000,
                easing: 'linear',
                loop: true
            });
        } else {
            // Fallback: CSS animation
            const duration = 10 + Math.random() * 5;
            word.style.animation = `letterFloat ${duration}s infinite ease-in-out`;
        }
    }

    /**
     * Setup 3D letter rotations on scroll
     */
    setupLetterRotations() {
        if (!this.heroName) return;
        
        const letters = this.heroName.querySelectorAll('.letter-wrapper, .char');
        
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const maxScroll = 500;
            const scrollPercent = Math.min(scrollY / maxScroll, 1);
            
            letters.forEach((letter, index) => {
                const rotation = scrollPercent * 360 * (index % 2 === 0 ? 1 : -1);
                letter.style.transform = `perspective(500px) rotateX(${rotation}deg) rotateY(${rotation * 0.5}deg)`;
            });
        });
    }
}



