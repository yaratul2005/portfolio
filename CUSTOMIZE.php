<?php
/**
 * Customization Admin Panel
 * Allows tweaking colors and animations without coding
 */

// Simple authentication (replace with proper auth in production)
session_start();
$password = 'ratul2025'; // Change this!

if (isset($_POST['login'])) {
    if ($_POST['password'] === $password) {
        $_SESSION['authenticated'] = true;
    } else {
        $error = 'Incorrect password';
    }
}

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: CUSTOMIZE.php');
    exit;
}

if (!isset($_SESSION['authenticated'])) {
    ?>
    <!DOCTYPE html>
    <html>
    <head>
        <title>Login - Customization Panel</title>
        <style>
            body {
                font-family: system-ui, sans-serif;
                display: flex;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                background: #1a0a1a;
                color: #fff;
            }
            .login-form {
                background: rgba(255,255,255,0.1);
                padding: 2rem;
                border-radius: 8px;
                border: 2px solid #8B00FF;
            }
            input {
                padding: 0.5rem;
                margin: 0.5rem 0;
                width: 100%;
                border: 2px solid #8B00FF;
                background: rgba(0,0,0,0.5);
                color: #fff;
                border-radius: 4px;
            }
            button {
                padding: 0.5rem 1rem;
                background: #8B00FF;
                color: #fff;
                border: none;
                border-radius: 4px;
                cursor: pointer;
                width: 100%;
            }
        </style>
    </head>
    <body>
        <div class="login-form">
            <h2>Customization Panel Login</h2>
            <?php if (isset($error)) echo "<p style='color:red;'>$error</p>"; ?>
            <form method="POST">
                <input type="password" name="password" placeholder="Password" required>
                <button type="submit" name="login">Login</button>
            </form>
        </div>
    </body>
    </html>
    <?php
    exit;
}

// Handle save
if (isset($_POST['save'])) {
    require_once __DIR__ . '/includes/functions.php';
    
    $config = get_site_config();
    
    // Update colors - convert HSL sliders to HSL strings
    if (isset($_POST['colors'])) {
        $colorKeys = ['primary', 'secondary', 'accent', 'warning', 'dark', 'light'];
        foreach ($colorKeys as $key) {
            if (isset($_POST['colors'][$key . '_h']) && 
                isset($_POST['colors'][$key . '_s']) && 
                isset($_POST['colors'][$key . '_l'])) {
                $h = (int)$_POST['colors'][$key . '_h'];
                $s = (int)$_POST['colors'][$key . '_s'];
                $l = (int)$_POST['colors'][$key . '_l'];
                $config['colors'][$key] = "hsl($h, $s%, $l%)";
            }
        }
    }
    
    // Update animations
    if (isset($_POST['animations'])) {
        $config['animations']['enabled'] = isset($_POST['animations']['enabled']);
        if (isset($_POST['animations']['speed'])) {
            $config['animations']['speed'] = (float)$_POST['animations']['speed'];
        }
        $config['animations']['reduced_motion'] = isset($_POST['animations']['reduced_motion']);
    }
    
    // Save config
    $config_file = __DIR__ . '/data/config.json';
    if (!is_dir(__DIR__ . '/data')) {
        mkdir(__DIR__ . '/data', 0755, true);
    }
    file_put_contents($config_file, json_encode($config, JSON_PRETTY_PRINT));
    
    $success = 'Settings saved successfully!';
}

require_once __DIR__ . '/includes/functions.php';
$config = get_site_config();

?>
<!DOCTYPE html>
<html>
<head>
    <title>Customization Panel - Ratul Portfolio</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: system-ui, sans-serif;
            background: #1a0a1a;
            color: #fff;
            padding: 2rem;
        }
        .container {
            max-width: 1200px;
            margin: 0 auto;
        }
        h1 { margin-bottom: 2rem; color: #8B00FF; }
        .section {
            background: rgba(255,255,255,0.05);
            padding: 2rem;
            margin-bottom: 2rem;
            border-radius: 8px;
            border: 2px solid rgba(255,255,255,0.1);
        }
        .section h2 {
            margin-bottom: 1rem;
            color: #8B00FF;
        }
        .form-group {
            margin-bottom: 1.5rem;
        }
        label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        input[type="text"],
        input[type="number"],
        select {
            width: 100%;
            padding: 0.75rem;
            background: rgba(0,0,0,0.5);
            border: 2px solid #8B00FF;
            border-radius: 4px;
            color: #fff;
            font-size: 1rem;
        }
        input[type="range"] {
            width: 100%;
        }
        .range-value {
            display: inline-block;
            margin-left: 1rem;
            color: #8B00FF;
            font-weight: 600;
        }
        button {
            padding: 0.75rem 2rem;
            background: #8B00FF;
            color: #fff;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 1rem;
            font-weight: 600;
        }
        button:hover {
            background: #9B10FF;
        }
        .success {
            background: rgba(120,255,120,0.2);
            border: 2px solid #78FF78;
            padding: 1rem;
            border-radius: 4px;
            margin-bottom: 2rem;
        }
        .logout {
            float: right;
            background: #ff4444;
        }
        .logout:hover {
            background: #ff6666;
        }
        .color-preview {
            width: 50px;
            height: 50px;
            border-radius: 4px;
            display: inline-block;
            margin-left: 1rem;
            border: 2px solid rgba(255,255,255,0.3);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Customization Panel <a href="?logout" class="logout">Logout</a></h1>
        
        <?php if (isset($success)): ?>
            <div class="success"><?php echo $success; ?></div>
        <?php endif; ?>
        
        <form method="POST">
            <!-- Colors Section -->
            <div class="section">
                <h2>Color Customization</h2>
                
                <?php
                $colorNames = [
                    'primary' => 'Primary (Electric Purple)',
                    'secondary' => 'Secondary (Cyan Burst)',
                    'accent' => 'Accent (Neon Green)',
                    'warning' => 'Warning (Laser Yellow)',
                    'dark' => 'Dark (Void Black)',
                    'light' => 'Light (Ghost White)'
                ];
                
                foreach ($colorNames as $key => $label):
                    $currentColor = $config['colors'][$key] ?? 'hsl(280, 100%, 65%)';
                    // Extract HSL values
                    preg_match('/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/', $currentColor, $matches);
                    $h = $matches[1] ?? 280;
                    $s = $matches[2] ?? 100;
                    $l = $matches[3] ?? 65;
                ?>
                    <div class="form-group">
                        <label>
                            <?php echo $label; ?>
                            <span class="color-preview" style="background: <?php echo $currentColor; ?>"></span>
                        </label>
                        <div>
                            <label>Hue: <input type="range" name="colors[<?php echo $key; ?>_h]" min="0" max="360" value="<?php echo $h; ?>" oninput="updateColorPreview(this, '<?php echo $key; ?>')"> <span class="range-value"><?php echo $h; ?></span></label>
                            <label>Saturation: <input type="range" name="colors[<?php echo $key; ?>_s]" min="0" max="100" value="<?php echo $s; ?>" oninput="updateColorPreview(this, '<?php echo $key; ?>')"> <span class="range-value"><?php echo $s; ?>%</span></label>
                            <label>Lightness: <input type="range" name="colors[<?php echo $key; ?>_l]" min="0" max="100" value="<?php echo $l; ?>" oninput="updateColorPreview(this, '<?php echo $key; ?>')"> <span class="range-value"><?php echo $l; ?>%</span></label>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
            
            <!-- Animations Section -->
            <div class="section">
                <h2>Animation Settings</h2>
                
                <div class="form-group">
                    <label>
                        Enable Animations
                        <input type="checkbox" name="animations[enabled]" value="1" <?php echo ($config['animations']['enabled'] ?? true) ? 'checked' : ''; ?>>
                    </label>
                </div>
                
                <div class="form-group">
                    <label>
                        Animation Speed
                        <input type="range" name="animations[speed]" min="0.5" max="2" step="0.1" value="<?php echo $config['animations']['speed'] ?? 1.0; ?>" oninput="this.nextElementSibling.textContent = this.value + 'x'">
                        <span class="range-value"><?php echo $config['animations']['speed'] ?? 1.0; ?>x</span>
                    </label>
                </div>
                
                <div class="form-group">
                    <label>
                        Respect Reduced Motion
                        <input type="checkbox" name="animations[reduced_motion]" value="1" <?php echo ($config['animations']['reduced_motion'] ?? false) ? 'checked' : ''; ?>>
                    </label>
                </div>
            </div>
            
            <button type="submit" name="save">Save Settings</button>
        </form>
    </div>
    
    <script>
        function updateColorPreview(input, key) {
            const formGroup = input.closest('.form-group');
            const h = formGroup.querySelector('[name*="_h"]').value;
            const s = formGroup.querySelector('[name*="_s"]').value;
            const l = formGroup.querySelector('[name*="_l"]').value;
            const color = `hsl(${h}, ${s}%, ${l}%)`;
            formGroup.querySelector('.color-preview').style.background = color;
        }
    </script>
</body>
</html>

