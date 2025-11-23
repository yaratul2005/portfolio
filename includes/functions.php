<?php
/**
 * Core Functions
 * Helper functions for the Ratul website
 */

/**
 * Get site configuration
 */
function get_site_config() {
    $config_file = DATA_PATH . '/config.json';
    
    if (file_exists($config_file)) {
        $config = json_decode(file_get_contents($config_file), true);
    } else {
        // Default configuration
        $config = [
            'site_title' => 'Yaser Ahmmed Ratul | Digital Alchemist',
            'site_description' => 'Where human creativity meets AI-powered digital excellence. WordPress Architect, SEO Grandmaster, Meta Ads Warlock.',
            'site_url' => 'https://ratul.com',
            'author' => 'Yaser Ahmmed Ratul',
            'colors' => [
                'primary' => 'hsl(280, 100%, 65%)',
                'secondary' => 'hsl(190, 100%, 50%)',
                'accent' => 'hsl(120, 100%, 50%)',
                'warning' => 'hsl(60, 100%, 50%)',
                'dark' => 'hsl(270, 50%, 5%)',
                'light' => 'hsl(0, 0%, 98%)'
            ],
            'animations' => [
                'enabled' => true,
                'speed' => 1.0,
                'reduced_motion' => false
            ]
        ];
        
        // Create data directory if it doesn't exist
        if (!is_dir(DATA_PATH)) {
            mkdir(DATA_PATH, 0755, true);
        }
        
        // Save default config
        file_put_contents($config_file, json_encode($config, JSON_PRETTY_PRINT));
    }
    
    return $config;
}

/**
 * Generate dynamic meta tags
 */
function generate_meta_tags($config) {
    $tags = '';
    $schema = '';
    
    // Basic meta tags
    $tags .= '<meta name="description" content="' . htmlspecialchars($config['site_description']) . '">' . "\n";
    $tags .= '<meta name="author" content="' . htmlspecialchars($config['author']) . '">' . "\n";
    $tags .= '<meta name="keywords" content="WordPress, SEO, Meta Ads, Web Development, Digital Marketing, Portfolio">' . "\n";
    
    // Open Graph tags
    $tags .= '<meta property="og:title" content="' . htmlspecialchars($config['site_title']) . '">' . "\n";
    $tags .= '<meta property="og:description" content="' . htmlspecialchars($config['site_description']) . '">' . "\n";
    $tags .= '<meta property="og:url" content="' . htmlspecialchars($config['site_url']) . '">' . "\n";
    $tags .= '<meta property="og:type" content="website">' . "\n";
    $tags .= '<meta property="og:image" content="' . htmlspecialchars($config['site_url']) . '/assets/images/og-image.jpg">' . "\n";
    
    // Twitter Card
    $tags .= '<meta name="twitter:card" content="summary_large_image">' . "\n";
    $tags .= '<meta name="twitter:title" content="' . htmlspecialchars($config['site_title']) . '">' . "\n";
    $tags .= '<meta name="twitter:description" content="' . htmlspecialchars($config['site_description']) . '">' . "\n";
    
    // JSON-LD Schema
    $schema = '<script type="application/ld+json">' . "\n";
    $schema .= json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'Person',
        'name' => $config['author'],
        'jobTitle' => 'Digital Alchemist | WordPress Architect | SEO Grandmaster',
        'url' => $config['site_url'],
        'sameAs' => [
            // Add social media links here
        ],
        'knowsAbout' => [
            'WordPress Development',
            'SEO Optimization',
            'Meta Ads',
            'Web Design',
            'Digital Marketing'
        ]
    ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
    $schema .= "\n</script>\n";
    
    return [
        'tags' => $tags,
        'schema' => $schema
    ];
}

/**
 * Check if user prefers reduced motion
 */
function prefers_reduced_motion() {
    // This will be checked client-side, but we can set a default
    return isset($_COOKIE['reduced_motion']) && $_COOKIE['reduced_motion'] === 'true';
}

/**
 * Generate procedural skill badge SVG
 */
function generate_skill_badge($skill_name, $proficiency) {
    // Create hash from skill name for consistent colors
    $hash = md5($skill_name);
    $hue = hexdec(substr($hash, 0, 2)) % 360;
    $saturation = 70 + (hexdec(substr($hash, 2, 2)) % 30);
    $lightness = 50 + (hexdec(substr($hash, 4, 2)) % 20);
    
    // Shape based on hash
    $shape_type = hexdec(substr($hash, 6, 1)) % 4;
    
    $color = "hsl($hue, $saturation%, $lightness%)";
    
    $svg = '<svg class="skill-badge" width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">';
    
    switch ($shape_type) {
        case 0: // Circle
            $svg .= '<circle cx="50" cy="50" r="45" fill="' . $color . '" opacity="0.8"/>';
            break;
        case 1: // Hexagon
            $points = '50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5';
            $svg .= '<polygon points="' . $points . '" fill="' . $color . '" opacity="0.8"/>';
            break;
        case 2: // Square rotated
            $svg .= '<rect x="10" y="10" width="80" height="80" fill="' . $color . '" opacity="0.8" transform="rotate(45 50 50)"/>';
            break;
        case 3: // Star
            $star_points = '';
            for ($i = 0; $i < 10; $i++) {
                $angle = ($i * 36 - 90) * M_PI / 180;
                $radius = ($i % 2 === 0) ? 45 : 25;
                $x = 50 + $radius * cos($angle);
                $y = 50 + $radius * sin($angle);
                $star_points .= "$x,$y ";
            }
            $svg .= '<polygon points="' . trim($star_points) . '" fill="' . $color . '" opacity="0.8"/>';
            break;
    }
    
    // Proficiency ring
    $circumference = 2 * M_PI * 45;
    $offset = $circumference * (1 - $proficiency / 100);
    $svg .= '<circle cx="50" cy="50" r="45" fill="none" stroke="' . $color . '" stroke-width="3" stroke-dasharray="' . $circumference . '" stroke-dashoffset="' . $offset . '" transform="rotate(-90 50 50)"/>';
    
    // Skill initial
    $initial = strtoupper(substr($skill_name, 0, 1));
    $svg .= '<text x="50" y="60" font-size="32" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial, sans-serif">' . $initial . '</text>';
    
    $svg .= '</svg>';
    
    return $svg;
}

/**
 * Analyze project description for auto-tagging
 */
function analyze_project_mood($description) {
    $vibrant_keywords = ['colorful', 'vibrant', 'bold', 'energetic', 'dynamic', 'creative', 'artistic'];
    $corporate_keywords = ['business', 'corporate', 'professional', 'enterprise', 'formal', 'clean', 'minimal'];
    $edgy_keywords = ['edgy', 'bold', 'experimental', 'cutting-edge', 'innovative', 'unconventional', 'daring'];
    
    $description_lower = strtolower($description);
    
    $vibrant_score = 0;
    $corporate_score = 0;
    $edgy_score = 0;
    
    foreach ($vibrant_keywords as $keyword) {
        if (strpos($description_lower, $keyword) !== false) {
            $vibrant_score++;
        }
    }
    
    foreach ($corporate_keywords as $keyword) {
        if (strpos($description_lower, $keyword) !== false) {
            $corporate_score++;
        }
    }
    
    foreach ($edgy_keywords as $keyword) {
        if (strpos($description_lower, $keyword) !== false) {
            $edgy_score++;
        }
    }
    
    $tags = [];
    if ($vibrant_score > 0) $tags[] = 'vibrant';
    if ($corporate_score > 0) $tags[] = 'corporate';
    if ($edgy_score > 0) $tags[] = 'edgy';
    
    return empty($tags) ? ['all'] : $tags;
}

/**
 * Calculate SEO score
 */
function calculate_seo_score($content) {
    $score = 100;
    
    // Check meta description length
    $meta_length = strlen($content['meta_description'] ?? '');
    if ($meta_length < 120 || $meta_length > 160) {
        $score -= 10;
    }
    
    // Check title length
    $title_length = strlen($content['title'] ?? '');
    if ($title_length < 30 || $title_length > 60) {
        $score -= 10;
    }
    
    // Check keyword density (basic)
    $body_text = strtolower($content['body'] ?? '');
    $keyword = strtolower($content['keyword'] ?? '');
    if (!empty($keyword)) {
        $keyword_count = substr_count($body_text, $keyword);
        $word_count = str_word_count($body_text);
        $density = ($keyword_count / max($word_count, 1)) * 100;
        
        if ($density < 1 || $density > 3) {
            $score -= 15;
        }
    }
    
    // Check readability (Flesch Reading Ease approximation)
    $sentences = preg_split('/[.!?]+/', $body_text);
    $sentence_count = count(array_filter($sentences));
    $word_count = str_word_count($body_text);
    $avg_sentence_length = $word_count / max($sentence_count, 1);
    
    if ($avg_sentence_length > 20) {
        $score -= 10;
    }
    
    return max(0, min(100, $score));
}

/**
 * Get portfolio projects
 */
function get_portfolio_projects() {
    $projects_file = DATA_PATH . '/portfolio.json';
    
    if (file_exists($projects_file)) {
        return json_decode(file_get_contents($projects_file), true);
    }
    
    // Default projects
    $projects = [
        [
            'id' => 1,
            'title' => 'WordPress E-Commerce Platform',
            'description' => 'A vibrant and dynamic e-commerce solution with cutting-edge design',
            'image' => '/assets/images/portfolio/project1.jpg',
            'tags' => ['wordpress', 'ecommerce', 'vibrant'],
            'url' => '#'
        ],
        [
            'id' => 2,
            'title' => 'Corporate Business Website',
            'description' => 'Professional and clean corporate website for enterprise clients',
            'image' => '/assets/images/portfolio/project2.jpg',
            'tags' => ['wordpress', 'corporate', 'business'],
            'url' => '#'
        ],
        [
            'id' => 3,
            'title' => 'Experimental Art Portfolio',
            'description' => 'Edgy and innovative portfolio showcasing experimental design',
            'image' => '/assets/images/portfolio/project3.jpg',
            'tags' => ['design', 'edgy', 'experimental'],
            'url' => '#'
        ]
    ];
    
    // Auto-tag projects
    foreach ($projects as &$project) {
        if (empty($project['mood_tags'])) {
            $project['mood_tags'] = analyze_project_mood($project['description']);
        }
    }
    
    if (!is_dir(DATA_PATH)) {
        mkdir(DATA_PATH, 0755, true);
    }
    
    file_put_contents($projects_file, json_encode($projects, JSON_PRETTY_PRINT));
    
    return $projects;
}

/**
 * Get skills data
 */
function get_skills_data() {
    $skills_file = DATA_PATH . '/skills.json';
    
    if (file_exists($skills_file)) {
        return json_decode(file_get_contents($skills_file), true);
    }
    
    // Default skills
    $skills = [
        ['name' => 'WordPress', 'proficiency' => 95, 'category' => 'backend'],
        ['name' => 'PHP', 'proficiency' => 90, 'category' => 'backend'],
        ['name' => 'JavaScript', 'proficiency' => 85, 'category' => 'frontend'],
        ['name' => 'CSS', 'proficiency' => 90, 'category' => 'frontend'],
        ['name' => 'SEO', 'proficiency' => 95, 'category' => 'seo'],
        ['name' => 'Meta Ads', 'proficiency' => 90, 'category' => 'marketing'],
        ['name' => 'Figma', 'proficiency' => 85, 'category' => 'design'],
        ['name' => 'Adobe XD', 'proficiency' => 80, 'category' => 'design'],
        ['name' => 'MySQL', 'proficiency' => 85, 'category' => 'backend'],
        ['name' => 'HTML5', 'proficiency' => 95, 'category' => 'frontend'],
        ['name' => 'React', 'proficiency' => 75, 'category' => 'frontend'],
        ['name' => 'Vue.js', 'proficiency' => 70, 'category' => 'frontend'],
        ['name' => 'Node.js', 'proficiency' => 75, 'category' => 'backend'],
        ['name' => 'Git', 'proficiency' => 85, 'category' => 'backend'],
        ['name' => 'Docker', 'proficiency' => 70, 'category' => 'backend'],
        ['name' => 'Sass', 'proficiency' => 90, 'category' => 'frontend'],
        ['name' => 'TypeScript', 'proficiency' => 80, 'category' => 'frontend'],
        ['name' => 'Webpack', 'proficiency' => 75, 'category' => 'frontend'],
        ['name' => 'Google Analytics', 'proficiency' => 90, 'category' => 'seo'],
        ['name' => 'Google Ads', 'proficiency' => 85, 'category' => 'marketing'],
        ['name' => 'Content Marketing', 'proficiency' => 80, 'category' => 'marketing'],
        ['name' => 'Social Media Marketing', 'proficiency' => 85, 'category' => 'marketing'],
        ['name' => 'UI/UX Design', 'proficiency' => 85, 'category' => 'design'],
        ['name' => 'Brand Identity', 'proficiency' => 80, 'category' => 'design'],
        ['name' => 'Illustration', 'proficiency' => 75, 'category' => 'design'],
        ['name' => 'Animation', 'proficiency' => 80, 'category' => 'design'],
        ['name' => 'Video Editing', 'proficiency' => 70, 'category' => 'design'],
        ['name' => '3D Modeling', 'proficiency' => 65, 'category' => 'design'],
        ['name' => 'API Development', 'proficiency' => 80, 'category' => 'backend'],
        ['name' => 'REST APIs', 'proficiency' => 85, 'category' => 'backend'],
        ['name' => 'GraphQL', 'proficiency' => 70, 'category' => 'backend'],
        ['name' => 'MongoDB', 'proficiency' => 75, 'category' => 'backend'],
        ['name' => 'Redis', 'proficiency' => 70, 'category' => 'backend'],
        ['name' => 'AWS', 'proficiency' => 75, 'category' => 'backend'],
        ['name' => 'Linux', 'proficiency' => 80, 'category' => 'backend']
    ];
    
    if (!is_dir(DATA_PATH)) {
        mkdir(DATA_PATH, 0755, true);
    }
    
    file_put_contents($skills_file, json_encode($skills, JSON_PRETTY_PRINT));
    
    return $skills;
}

/**
 * Sanitize output
 */
function sanitize_output($string) {
    return htmlspecialchars($string, ENT_QUOTES, 'UTF-8');
}

/**
 * Get blog posts
 */
function get_blog_posts($limit = 10, $offset = 0) {
    $posts_file = DATA_PATH . '/blog.json';
    
    if (file_exists($posts_file)) {
        $all_posts = json_decode(file_get_contents($posts_file), true);
        return array_slice($all_posts, $offset, $limit);
    }
    
    // Default blog posts
    $posts = [
        [
            'id' => 1,
            'title' => 'The Future of WordPress Development',
            'excerpt' => 'Exploring the latest trends and technologies in WordPress development...',
            'date' => '2024-01-15',
            'tags' => ['WordPress', 'Development', 'Technology']
        ],
        [
            'id' => 2,
            'title' => 'SEO Mastery: Beyond Keywords',
            'excerpt' => 'Understanding modern SEO strategies that go beyond traditional keyword optimization...',
            'date' => '2024-01-10',
            'tags' => ['SEO', 'Marketing', 'Strategy']
        ]
    ];
    
    if (!is_dir(DATA_PATH)) {
        mkdir(DATA_PATH, 0755, true);
    }
    
    file_put_contents($posts_file, json_encode($posts, JSON_PRETTY_PRINT));
    
    return array_slice($posts, $offset, $limit);
}

?>



