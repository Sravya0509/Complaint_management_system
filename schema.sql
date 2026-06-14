CREATE DATABASE IF NOT EXISTS student_complaint_system;
USE student_complaint_system;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'faculty') NOT NULL,
    branch VARCHAR(50) NULL -- NULL for admin, Required for faculty
);

CREATE TABLE IF NOT EXISTS complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_email VARCHAR(100) NOT NULL,
    student_roll VARCHAR(50) NOT NULL,
    student_branch VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('Pending', 'Seen', 'In Progress', 'Completed') DEFAULT 'Pending',
    resolved_by VARCHAR(100) NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    -- Removed faculty_id generic assignment, logic will filter by branch
);

-- Default Admin (Password: admin123) - You should change this hash in production
-- hash for 'admin123' using werkzeug or similar is needed, but for initial setup I'll use a placeholder or insert via python script to ensure correct hashing.
