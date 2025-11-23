<?php
/**
 * Blog API Endpoint
 * Returns blog posts as JSON with pagination
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../includes/functions.php';

// Get pagination parameters
$page = isset($_GET['page']) ? (int)$_GET['page'] : 0;
$limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 10;
$offset = $page * $limit;

// Get blog posts
$posts = get_blog_posts($limit, $offset);

// Return JSON
echo json_encode($posts, JSON_PRETTY_PRINT);

?>



