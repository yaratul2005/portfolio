<?php
/**
 * Contact Form API Endpoint
 * Handles form submission and sends email
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once __DIR__ . '/../includes/functions.php';

// Check if POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Get form data
$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

// Validate
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required';
}

if (empty($email)) {
    $errors[] = 'Email is required';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email address';
}

if (empty($message)) {
    $errors[] = 'Message is required';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit;
}

// Sanitize inputs
$name = sanitize_output($name);
$email = sanitize_output($email);
$message = sanitize_output($message);

// Prepare email (in production, use proper email library)
$to = 'contact@ratul.com'; // Change this to your email
$subject = "Contact Form Submission from {$name}";
$body = "Name: {$name}\nEmail: {$email}\n\nMessage:\n{$message}";
$headers = "From: {$email}\r\nReply-To: {$email}";

// Send email (commented out for development)
// $mailSent = mail($to, $subject, $body, $headers);

// For development, just log it
$mailSent = true;
error_log("Contact form submission: {$name} <{$email}> - {$message}");

if ($mailSent) {
    echo json_encode([
        'success' => true,
        'message' => 'Thank you for your message! I will get back to you soon.'
    ]);
} else {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error sending message. Please try again later.'
    ]);
}

?>



