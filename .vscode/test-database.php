<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Database Connection Test</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 50px auto;
            padding: 20px;
            background: #f5f5f5;
        }
        .success {
            background: #d4edda;
            color: #155724;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        .error {
            background: #f8d7da;
            color: #721c24;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        .info {
            background: #d1ecf1;
            color: #0c5460;
            padding: 15px;
            border-radius: 5px;
            margin: 10px 0;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
            background: white;
        }
        th, td {
            padding: 12px;
            text-align: left;
            border: 1px solid #ddd;
        }
        th {
            background: #667eea;
            color: white;
        }
        h1 {
            color: #333;
        }
    </style>
</head>
<body>
    <h1>🔍 Database Connection Test</h1>

<?php
require_once 'config.php';

// Test 1: Check if config file is loaded
echo "<div class='info'>";
echo "<strong>Step 1:</strong> Config file loaded ✅<br>";
echo "Database Host: " . DB_HOST . "<br>";
echo "Database Name: " . DB_NAME . "<br>";
echo "Database User: " . DB_USER . "<br>";
echo "</div>";

// Test 2: Try to connect to database
try {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    if ($conn->connect_error) {
        throw new Exception($conn->connect_error);
    }
    
    echo "<div class='success'>";
    echo "<strong>Step 2:</strong> Database connection successful! ✅<br>";
    echo "MySQL Version: " . $conn->server_info;
    echo "</div>";
    
    // Test 3: Check if templates table exists
    $result = $conn->query("SHOW TABLES LIKE 'templates'");
    
    if ($result->num_rows > 0) {
        echo "<div class='success'>";
        echo "<strong>Step 3:</strong> Templates table exists ✅";
        echo "</div>";
        
        // Test 4: Count templates
        $countResult = $conn->query("SELECT COUNT(*) as total FROM templates");
        $count = $countResult->fetch_assoc()['total'];
        
        echo "<div class='success'>";
        echo "<strong>Step 4:</strong> Found {$count} templates in database ✅";
        echo "</div>";
        
        // Test 5: Display templates
        $templatesResult = $conn->query("SELECT id, name, image_url, link_url FROM templates");
        
        if ($templatesResult->num_rows > 0) {
            echo "<h2>📋 Templates in Database:</h2>";
            echo "<table>";
            echo "<tr><th>ID</th><th>Name</th><th>Image URL</th><th>Link URL</th></tr>";
            
            while ($row = $templatesResult->fetch_assoc()) {
                echo "<tr>";
                echo "<td>" . $row['id'] . "</td>";
                echo "<td>" . $row['name'] . "</td>";
                echo "<td>" . substr($row['image_url'], 0, 50) . "...</td>";
                echo "<td>" . substr($row['link_url'], 0, 50) . "...</td>";
                echo "</tr>";
            }
            
            echo "</table>";
        }
        
        // Test 6: Test API endpoint
        echo "<div class='info'>";
        echo "<strong>Step 5:</strong> Test your API endpoint:<br>";
        echo "Open this URL in a new tab: <a href='api.php' target='_blank'>api.php</a><br>";
        echo "You should see JSON data with all templates.";
        echo "</div>";
        
        echo "<div class='success'>";
        echo "<h2>✅ All Tests Passed!</h2>";
        echo "<p>Your database is working correctly. You can now run your main application.</p>";
        echo "<p><a href='index.html'>Go to Template Gallery →</a></p>";
        echo "</div>";
        
    } else {
        echo "<div class='error'>";
        echo "<strong>Step 3:</strong> Templates table NOT found ❌<br>";
        echo "Please import the database.sql file in phpMyAdmin.";
        echo "</div>";
    }
    
    $conn->close();
    
} catch (Exception $e) {
    echo "<div class='error'>";
    echo "<strong>❌ Database Connection Failed!</strong><br>";
    echo "Error: " . $e->getMessage() . "<br><br>";
    echo "<strong>Troubleshooting:</strong><br>";
    echo "1. Make sure MySQL is running in XAMPP/WAMP<br>";
    echo "2. Check if database credentials in config.php are correct<br>";
    echo "3. Import database.sql file in phpMyAdmin<br>";
    echo "</div>";
}
?>

</body>
</html>
