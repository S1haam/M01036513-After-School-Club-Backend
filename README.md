# M01036513-After-School-Club-Backend

Student ID:M01036513

## Features

- Retrieves lesson information from MongoDB Atlas.
- Stores customer orders in the database.
- Updates lesson information and available spaces.
- Provides server-side searching by subject, location, price and availability.
- Calculates the total number of purchased spaces for individual lessons.
- Serves lesson images using static middleware.
- Logs incoming HTTP requests.
- Handles requests for unavailable resources.

## API Routes

- GET /lessons
- POST /orders
- PUT /lessons/:\_id
- GET /search/:searchTerm
- GET /enrolment/:lessonid

## Live Server

Render GET All Lessons:
https://m01036513-after-school-club-backend.onrender.com/lessons
