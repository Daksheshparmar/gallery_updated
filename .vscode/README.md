# Template Gallery - Stage 3 (MySQL + PHP)

This project connects the template gallery to a MySQL database using PHP.

## Setup Instructions

### 1. Prerequisites
- XAMPP, WAMP, or MAMP installed (includes Apache, MySQL, and PHP)
- Web browser

### 2. Database Setup

1. Start Apache and MySQL from your control panel (XAMPP/WAMP/MAMP)
2. Open phpMyAdmin (usually at http://localhost/phpmyadmin)
3. Import the `database.sql` file or run the SQL commands manually
4. This will create the `template_gallery` database and populate it with sample data

### 3. Configuration

1. Open `config.php` and update the database credentials if needed:
   - DB_HOST: usually 'localhost'
   - DB_USER: usually 'root'
   - DB_PASS: your MySQL password (empty by default)
   - DB_NAME: 'template_gallery'

### 4. Running the Project

1. Copy all project files to your web server directory:
   - XAMPP: `C:\xampp\htdocs\template-gallery\`
   - WAMP: `C:\wamp64\www\template-gallery\`
   - MAMP: `/Applications/MAMP/htdocs/template-gallery/`

2. Open your browser and navigate to:
   - `http://localhost/template-gallery/`

### 5. Features

- Dynamic template loading from MySQL database
- Search functionality (filters templates by name)
- Responsive design
- Clean API structure

## File Structure

```
├── index.html          # Main HTML file
├── style.css           # Styling
├── script.js           # Frontend JavaScript (fetches from API)
├── api.php             # PHP API endpoint (returns JSON)
├── config.php          # Database configuration
├── database.sql        # Database setup script
└── README.md           # This file
```

## API Endpoint

**GET** `api.php`

Returns JSON:
```json
{
  "success": true,
  "count": 6,
  "templates": [
    {
      "id": 1,
      "name": "Modern Portfolio",
      "image": "https://...",
      "link": "https://..."
    }
  ]
}
```

## Troubleshooting

- **Database connection error**: Check MySQL is running and credentials in config.php
- **404 error**: Ensure files are in the correct web server directory
- **CORS error**: Make sure you're accessing via localhost, not file://
