<?php
/**
 * SEO Score API Endpoint
 * Calculates SEO score for content
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../includes/functions.php';

// Get content data
$content = json_decode(file_get_contents('php://input'), true);

if (!$content) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request']);
    exit;
}

// Calculate SEO score
$score = calculate_seo_score($content);

// Return result
echo json_encode([
    'success' => true,
    'score' => $score,
    'grade' => $this->getGrade($score)
]);

function getGrade($score) {
    if ($score >= 90) return 'A+';
    if ($score >= 80) return 'A';
    if ($score >= 70) return 'B';
    if ($score >= 60) return 'C';
    return 'D';
}

?>



