Humes App

Description
Humes App is a full-stack mobile application developed using Flutter, Node.js, Express.js, and MySQL. The application allows users to register, log in, browse products, manage categories, and perform cart operations through a responsive and user-friendly interface. The project demonstrates the integration of a Flutter frontend with a Node.js backend using RESTful APIs to enable seamless communication between the application and the database.
A major focus of this project is the implementation of REST APIs, which act as the bridge between the frontend and backend. The APIs handle user authentication, product management, category management, and cart operations while ensuring efficient data exchange and maintainable application architecture.

Features
User registration and login functionality
Product listing and management
Category creation and management
Shopping cart management
Complete CRUD (Create, Read, Update, Delete) operations
RESTful API integration between frontend and backend
MySQL database connectivity
Structured backend architecture using Express.js
API testing using Postman
Responsive Flutter user interface
REST API Implementation

This project extensively utilizes REST APIs to enable communication between the Flutter application and the backend server. API endpoints were developed for:

User authentication and registration
Retrieving product information
Managing product categories
Adding items to the cart
Updating cart quantities
Removing items from the cart

The REST API architecture helped separate frontend and backend responsibilities, making the application more scalable, maintainable, and easier to test.

Technologies Used
Frontend
Flutter
Dart
Backend
Node.js
Express.js
Database
MySQL
Tools & Technologies
REST APIs
Postman
Git & GitHub
MySQL Workbench
VS Code
Android Studio
Database Structure

The application uses MySQL as its relational database management system. The database contains tables for:

Users
Products
Categories
Cart

These tables are connected through appropriate relationships to support user and product management functionalities.

Setup Instructions
Backend Setup

Navigate to the backend folder:

cd CRUD_API

Install dependencies:

npm install
Configure MySQL database credentials in the server configuration.

Start the server:

node server.js
Frontend Setup

Navigate to the Flutter project folder:

cd Humes_App

Install Flutter dependencies:

flutter pub get

Run the application:

flutter run
Learning Outcomes

During the development of this project, I gained practical experience in:

Designing and implementing RESTful APIs
Connecting Flutter applications with backend services
Developing CRUD operations using Node.js and Express.js
Managing relational databases with MySQL
Testing APIs using Postman
Organizing full-stack applications using clean project structure
Handling frontend-backend communication efficiently
Understanding real-world software engineering practices and application architecture