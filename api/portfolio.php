<?php
/**
 * Portfolio API Endpoint
 * Returns portfolio projects as JSON
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../includes/functions.php';

// Get portfolio projects
$projects = get_portfolio_projects();

// Filter by mood if provided
if (isset($_GET['mood']) && $_GET['mood'] !== 'all') {
    $mood = sanitize_output($_GET['mood']);
    $projects = array_filter($projects, function($project) use ($mood) {
        return isset($project['mood_tags']) && in_array($mood, $project['mood_tags']);
    });
}

// Return JSON
echo json_encode(array_values($projects), JSON_PRETTY_PRINT);

?>



