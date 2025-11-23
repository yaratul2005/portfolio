<?php
/**
 * Custom 404 Error Page
 * Suggests relevant pages based on URL
 */

http_response_code(404);

$requestedUrl = $_SERVER['REQUEST_URI'];
$suggestions = [];

// Analyze URL and suggest relevant pages
if (stripos($requestedUrl, 'portfolio') !== false || stripos($requestedUrl, 'project') !== false) {
    $suggestions[] = ['url' => '/#portfolio', 'title' => 'Portfolio', 'description' => 'View my portfolio projects'];
}

if (stripos($requestedUrl, 'skill') !== false || stripos($requestedUrl, 'service') !== false) {
    $suggestions[] = ['url' => '/#skills', 'title' => 'Skills', 'description' => 'View my skills matrix'];
    $suggestions[] = ['url' => '/#services', 'title' => 'Services', 'description' => 'Check out my services'];
}

if (stripos($requestedUrl, 'contact') !== false || stripos($requestedUrl, 'email') !== false) {
    $suggestions[] = ['url' => '/#contact', 'title' => 'Contact', 'description' => 'Get in touch with me'];
}

if (stripos($requestedUrl, 'blog') !== false || stripos($requestedUrl, 'post') !== false) {
    $suggestions[] = ['url' => '/#blog', 'title' => 'Blog', 'description' => 'Read my latest insights'];
}

// Default suggestions if none found
if (empty($suggestions)) {
    $suggestions = [
        ['url' => '/', 'title' => 'Home', 'description' => 'Go to homepage'],
        ['url' => '/#portfolio', 'title' => 'Portfolio', 'description' => 'View my work'],
        ['url' => '/#contact', 'title' => 'Contact', 'description' => 'Get in touch']
    ];
}

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 - Page Not Found | Ratul Portfolio</title>
    <link rel="stylesheet" href="/assets/css/main.css">
    <style>
        .error-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 2rem;
            text-align: center;
        }
        .error-code {
            font-size: clamp(4rem, 10vw, 12rem);
            font-weight: 900;
            color: hsl(280, 100%, 65%);
            margin-bottom: 1rem;
            font-family: var(--font-display);
        }
        .error-message {
            font-size: var(--text-2xl);
            margin-bottom: 2rem;
            color: var(--color-light-hsl);
        }
        .suggestions {
            max-width: 600px;
            margin: 2rem auto;
        }
        .suggestion-item {
            background: rgba(255, 255, 255, 0.05);
            padding: 1.5rem;
            margin-bottom: 1rem;
            border-radius: 8px;
            border: 2px solid rgba(255, 255, 255, 0.1);
            transition: all var(--transition-base);
        }
        .suggestion-item:hover {
            border-color: hsl(280, 100%, 65%);
            transform: translateY(-5px);
        }
        .suggestion-item a {
            color: var(--color-light-hsl);
            text-decoration: none;
            display: block;
        }
        .suggestion-item h3 {
            color: hsl(280, 100%, 65%);
            margin-bottom: 0.5rem;
        }
        .home-button {
            display: inline-block;
            padding: 1rem 2rem;
            background: hsl(280, 100%, 65%);
            color: var(--color-dark-hsl);
            text-decoration: none;
            border-radius: 50px;
            font-weight: 700;
            margin-top: 2rem;
            transition: all var(--transition-base);
        }
        .home-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 0 20px hsl(280, 100%, 65%);
        }
    </style>
</head>
<body>
    <div class="error-container">
        <div>
            <div class="error-code">404</div>
            <h1 class="error-message">Page Not Found</h1>
            <p style="color: rgba(255,255,255,0.7); margin-bottom: 2rem;">
                The page you're looking for doesn't exist or has been moved.
            </p>
            
            <?php if (!empty($suggestions)): ?>
                <div class="suggestions">
                    <h2 style="margin-bottom: 1rem; color: var(--color-light-hsl);">You might be looking for:</h2>
                    <?php foreach ($suggestions as $suggestion): ?>
                        <div class="suggestion-item">
                            <a href="<?php echo htmlspecialchars($suggestion['url']); ?>">
                                <h3><?php echo htmlspecialchars($suggestion['title']); ?></h3>
                                <p style="color: rgba(255,255,255,0.7); margin: 0;">
                                    <?php echo htmlspecialchars($suggestion['description']); ?>
                                </p>
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
            
            <a href="/" class="home-button">Go to Homepage</a>
        </div>
    </div>
</body>
</html>



