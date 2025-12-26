-- Create database
CREATE DATABASE IF NOT EXISTS template_gallery;
USE template_gallery;

-- Create templates table
CREATE TABLE IF NOT EXISTS templates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    link_url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample template data
INSERT INTO templates (name, image_url, link_url) VALUES
('Modern Portfolio', 'https://via.placeholder.com/300x200/4A90E2/ffffff?text=Modern+Portfolio', 'https://example.com/template1'),
('Business Landing', 'https://via.placeholder.com/300x200/7B68EE/ffffff?text=Business+Landing', 'https://example.com/template2'),
('E-commerce Store', 'https://via.placeholder.com/300x200/50C878/ffffff?text=E-commerce+Store', 'https://example.com/template3'),
('Blog Template', 'https://via.placeholder.com/300x200/FF6347/ffffff?text=Blog+Template', 'https://example.com/template4'),
('Agency Website', 'https://via.placeholder.com/300x200/FFD700/333333?text=Agency+Website', 'https://example.com/template5'),
('Restaurant Menu', 'https://via.placeholder.com/300x200/FF69B4/ffffff?text=Restaurant+Menu', 'https://example.com/template6');
