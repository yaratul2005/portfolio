<?php
/**
 * Header Navigation
 */
?>

<header class="main-header" id="mainHeader">
    <nav class="main-nav" role="navigation" aria-label="Main navigation">
        <div class="nav-container">
            <a href="/" class="nav-logo" aria-label="Home">
                <span class="logo-text">Ratul</span>
                <span class="logo-glow"></span>
            </a>
            
            <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation" aria-expanded="false">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
            </button>
            
            <ul class="nav-menu" id="navMenu">
                <li class="nav-item">
                    <a href="#hero" class="nav-link <?php echo $current_page === 'index' ? 'active' : ''; ?>" data-nav="hero">Home</a>
                </li>
                <li class="nav-item">
                    <a href="#skills" class="nav-link" data-nav="skills">Skills</a>
                </li>
                <li class="nav-item">
                    <a href="#portfolio" class="nav-link" data-nav="portfolio">Portfolio</a>
                </li>
                <li class="nav-item">
                    <a href="#services" class="nav-link" data-nav="services">Services</a>
                </li>
                <li class="nav-item">
                    <a href="#blog" class="nav-link" data-nav="blog">Blog</a>
                </li>
                <li class="nav-item">
                    <a href="#contact" class="nav-link" data-nav="contact">Contact</a>
                </li>
            </ul>
        </div>
    </nav>
    
    <!-- Scroll Progress Bar -->
    <div class="scroll-progress" id="scrollProgress">
        <div class="progress-bar"></div>
    </div>
</header>



