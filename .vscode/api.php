<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'config.php';

// Get database connection
$conn = getDBConnection();

// Fetch all templates
$sql = "SELECT id, name, image_url, link_url FROM templates ORDER BY created_at DESC";
$result = $conn->query($sql);

$templates = [];

if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $templates[] = [
            'id' => (int)$row['id'],
            'name' => $row['name'],
            'image' => $row['image_url'],
            'link' => $row['link_url']
        ];
    }
}

// Return JSON response
echo json_encode([
    'success' => true,
    'count' => count($templates),
    'templates' => $templates
]);

$conn->close();
?>
