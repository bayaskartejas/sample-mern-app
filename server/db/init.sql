DROP DATABASE IF EXISTS cpac_db;
CREATE DATABASE cpac_db;
USE cpac_db;

CREATE TABLE students(
    uid INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(20),
    email VARCHAR(50),
    password VARCHAR(100),
    mobile CHAR(10),
    city VARCHAR(20)
);

INSERT INTO students(name,email,password,mobile,city) VALUES
('anil','anil@gmail.com','anil','9876543210','pune'),
('mukesh','mukesh@gmail.com','mukesh','9876543211','mumbai');