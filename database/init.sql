-- Use the contact database
USE contact_db;

-- Create contacts table for storing contact form submissions
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create index on email for faster queries
CREATE INDEX idx_email ON contacts(email);

-- Create index on created_at for sorting
CREATE INDEX idx_created_at ON contacts(created_at);

-- Insert sample data for testing
INSERT INTO contacts (name, email, subject, message) VALUES
('John Doe', 'john@example.com', 'Test Subject', 'This is a test message'),
('Jane Smith', 'jane@example.com', 'Another Test', 'Another test message'),
('สมชาย ใจดี', 'somchai@example.com', 'ทดสอบภาษาไทย', 'ข้อความทดสอบภาษาไทย');

-- Grant necessary privileges
GRANT SELECT, INSERT, UPDATE, DELETE ON contact_db.* TO 'app_user'@'%';
FLUSH PRIVILEGES;
