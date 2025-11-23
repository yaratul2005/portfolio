<?php
/**
 * Skills API Endpoint
 * Returns skills data as JSON
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../includes/functions.php';

// Get skills data
$skills = get_skills_data();

// Return JSON
echo json_encode($skills, JSON_PRETTY_PRINT);

?>



