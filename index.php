<?php
/**
 * Ratul - Futuristic Portfolio Website
 * Main Entry Point
 * 
 * @author Yaser Ahmmed Ratul
 * @version 1.0.0
 */

// Start output buffering with compression
if (function_exists('ob_gzhandler')) {
    ob_start('ob_gzhandler');
} else {
    ob_start();
}

// Set error reporting for production (adjust for development)
error_reporting(E_ALL);
ini_set('display_errors', 0);
ini_set('log_errors', 1);

// Define constants
define('ROOT_PATH', __DIR__);
define('ASSETS_PATH', ROOT_PATH . '/assets');
define('INCLUDES_PATH', ROOT_PATH . '/includes');
define('API_PATH', ROOT_PATH . '/api');
define('DATA_PATH', ROOT_PATH . '/data');

// Autoloader for classes
spl_autoload_register(function ($class) {
    $file = INCLUDES_PATH . '/classes/' . str_replace('\\', '/', $class) . '.php';
    if (file_exists($file)) {
        require_once $file;
    }
});

// Load core functions
require_once INCLUDES_PATH . '/functions.php';

// Get current page (for navigation highlighting)
$current_page = basename($_SERVER['PHP_SELF'], '.php');

// Load configuration
$config = get_site_config();

// Generate dynamic meta tags
$meta = generate_meta_tags($config);

?>
<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    
    <!-- Dynamic Meta Tags -->
    <?php echo $meta['tags']; ?>
    
    <!-- Preload Critical Resources -->
    <link rel="preload" href="/assets/fonts/orbitron-variable.woff2" as="font" type="font/woff2" crossorigin fetchpriority="high">
    <link rel="preload" href="/assets/fonts/space-grotesk-variable.woff2" as="font" type="font/woff2" crossorigin fetchpriority="high">
    <link rel="preload" href="/assets/css/main.css" as="style" fetchpriority="high">
    <link rel="preload" href="/assets/js/main.js" as="script" fetchpriority="high">
    
    <!-- DNS Prefetch -->
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="/assets/css/main.css">
    <link rel="stylesheet" href="/assets/css/animations.css">
    
    <!-- Favicon (animated sequence) -->
    <link rel="icon" type="image/png" href="/assets/images/favicon.png">
    
    <!-- PWA Manifest -->
    <link rel="manifest" href="/manifest.json">
    <meta name="theme-color" content="#8B00FF">
    
    <!-- Schema.org JSON-LD -->
    <?php echo $meta['schema']; ?>
    
    <title><?php echo htmlspecialchars($config['site_title']); ?></title>
</head>
<body class="quantum-flux-bg" data-reduced-motion="<?php echo prefers_reduced_motion() ? 'true' : 'false'; ?>">
    
    <!-- Quantum Flux Background Engine -->
    <div class="quantum-flux-engine" id="quantumFluxEngine">
        <canvas class="flux-canvas" id="fluxCanvas"></canvas>
        <div class="geometric-shards" id="geometricShards"></div>
        <div class="volumetric-fog" id="volumetricFog"></div>
    </div>
    
    <!-- Mouse Trail Container -->
    <div class="mouse-trail" id="mouseTrail"></div>
    
    <!-- Main Navigation -->
    <?php include INCLUDES_PATH . '/header.php'; ?>
    
    <!-- Main Content -->
    <main id="mainContent" class="main-content">
        
        <!-- Hero Section (100vh) -->
        <section id="hero" class="hero-section" data-section="hero">
            <div class="hero-container">
                <h1 class="hero-name" id="heroName" data-splitting>
                    <span class="letter-wrapper">Y</span><span class="letter-wrapper">a</span><span class="letter-wrapper">s</span><span class="letter-wrapper">e</span><span class="letter-wrapper">r</span>
                    <span class="letter-spacer"></span>
                    <span class="letter-wrapper">A</span><span class="letter-wrapper">h</span><span class="letter-wrapper">m</span><span class="letter-wrapper">m</span><span class="letter-wrapper">e</span><span class="letter-wrapper">d</span>
                    <span class="letter-spacer"></span>
                    <span class="letter-wrapper">R</span><span class="letter-wrapper">a</span><span class="letter-wrapper">t</span><span class="letter-wrapper">u</span><span class="letter-wrapper">l</span>
                </h1>
                
                <div class="hero-title-wrapper">
                    <h2 class="hero-title" id="heroTitle">
                        <span class="typewriter-text"></span>
                        <span class="typewriter-cursor">|</span>
                    </h2>
                </div>
                
                <div class="skill-word-cloud" id="skillWordCloud"></div>
                
                <div class="hero-cta">
                    <button class="cta-button magnetic-button" id="heroCTA" data-magnetic="true">
                        <span class="button-text">Explore My Work</span>
                        <span class="button-glow"></span>
                    </button>
                </div>
            </div>
        </section>
        
        <!-- Skills Matrix (3D Grid) -->
        <section id="skills" class="skills-section" data-section="skills">
            <div class="section-container">
                <h2 class="section-title" data-splitting>Skills Matrix</h2>
                <div class="skills-filter" id="skillsFilter">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="frontend">Frontend</button>
                    <button class="filter-btn" data-filter="backend">Backend</button>
                    <button class="filter-btn" data-filter="design">Design</button>
                    <button class="filter-btn" data-filter="seo">SEO</button>
                    <button class="filter-btn" data-filter="marketing">Marketing</button>
                </div>
                <div class="skills-grid" id="skillsGrid"></div>
            </div>
        </section>
        
        <!-- Portfolio Showcase -->
        <section id="portfolio" class="portfolio-section" data-section="portfolio">
            <div class="section-container">
                <h2 class="section-title" data-splitting>Portfolio Showcase</h2>
                <div class="portfolio-filter" id="portfolioFilter">
                    <button class="filter-btn active" data-filter="all">All</button>
                    <button class="filter-btn" data-filter="vibrant">Vibrant</button>
                    <button class="filter-btn" data-filter="corporate">Corporate</button>
                    <button class="filter-btn" data-filter="edgy">Edgy</button>
                </div>
                <div class="portfolio-hex-grid" id="portfolioGrid"></div>
            </div>
        </section>
        
        <!-- Services Alcove -->
        <section id="services" class="services-section" data-section="services">
            <div class="section-container">
                <h2 class="section-title" data-splitting>Services Alcove</h2>
                <div class="services-circular-menu" id="servicesMenu">
                    <div class="service-segment" data-service="wordpress">
                        <div class="segment-icon">W</div>
                        <div class="segment-label">WordPress</div>
                    </div>
                    <div class="service-segment" data-service="seo">
                        <div class="segment-icon">S</div>
                        <div class="segment-label">SEO</div>
                    </div>
                    <div class="service-segment" data-service="ads">
                        <div class="segment-icon">A</div>
                        <div class="segment-label">Meta Ads</div>
                    </div>
                    <div class="service-segment" data-service="design">
                        <div class="segment-icon">D</div>
                        <div class="segment-label">Design</div>
                    </div>
                    <div class="service-segment" data-service="development">
                        <div class="segment-icon">C</div>
                        <div class="segment-label">Development</div>
                    </div>
                </div>
                <div class="pricing-calculator" id="pricingCalculator"></div>
            </div>
        </section>
        
        <!-- Contact Portal -->
        <section id="contact" class="contact-section" data-section="contact">
            <div class="section-container">
                <h2 class="section-title" data-splitting>Contact Portal</h2>
                <form class="holographic-form" id="contactForm" novalidate>
                    <div class="form-field">
                        <input type="text" id="contactName" name="name" required autocomplete="name">
                        <label for="contactName" class="floating-label">Your Name</label>
                        <span class="field-glow"></span>
                    </div>
                    <div class="form-field">
                        <input type="email" id="contactEmail" name="email" required autocomplete="email">
                        <label for="contactEmail" class="floating-label">Your Email</label>
                        <span class="field-glow"></span>
                    </div>
                    <div class="form-field">
                        <textarea id="contactMessage" name="message" rows="5" required></textarea>
                        <label for="contactMessage" class="floating-label">Your Message</label>
                        <span class="field-glow"></span>
                    </div>
                    <button type="submit" class="submit-button" id="submitButton">
                        <span class="button-text">Send Message</span>
                        <span class="button-loader"></span>
                    </button>
                    <div class="form-message" id="formMessage"></div>
                </form>
            </div>
        </section>
        
        <!-- Blog/Insights -->
        <section id="blog" class="blog-section" data-section="blog">
            <div class="section-container">
                <h2 class="section-title" data-splitting>Quantum Feed</h2>
                <div class="blog-posts" id="blogPosts"></div>
                <button class="load-more-btn" id="loadMoreBtn">Load More</button>
            </div>
        </section>
        
    </main>
    
    <!-- Footer -->
    <?php include INCLUDES_PATH . '/footer.php'; ?>
    
    <!-- Lightbox Modal -->
    <div class="lightbox-modal" id="lightboxModal">
        <button class="lightbox-close" id="lightboxClose">&times;</button>
        <div class="lightbox-content" id="lightboxContent"></div>
    </div>
    
    <!-- Scripts -->
    <script src="/assets/js/libs/anime.min.js" defer></script>
    <script src="/assets/js/libs/pixi.min.js" defer></script>
    <script src="/assets/js/libs/matter.min.js" defer></script>
    <script src="/assets/js/libs/splitting.min.js" defer></script>
    <script type="module" src="/assets/js/main.js"></script>
    
    <!-- Konami Code Handler -->
    <script>
        // Secret Konami code: ↑↑↓↓←→←→BA
        (function() {
            let konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
            let konamiIndex = 0;
            
            document.addEventListener('keydown', function(e) {
                if (e.keyCode === konamiCode[konamiIndex]) {
                    konamiIndex++;
                    if (konamiIndex === konamiCode.length) {
                        // Launch full-screen shader mode
                        document.body.classList.add('shader-mode-active');
                        konamiIndex = 0;
                    }
                } else {
                    konamiIndex = 0;
                }
            });
        })();
    </script>
    
</body>
</html>

<?php
// End output buffering
ob_end_flush();
?>

