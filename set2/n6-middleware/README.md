# N6 – Middleware and API Testing

**Name:** Maricar Untalan Vinluan  
**Section:** IV-BSIT A  
**Course:** ELEC 3 – Node.js

## Description

This activity extends the Student REST API from N5 by adding custom logger and JSON middleware.

## Middleware

- **Logger Middleware** – Logs the HTTP method, URL, date, and time of every incoming request.
- **JSON Middleware** – Automatically sets the Content-Type header to application/json.
- Both middleware functions use next() to continue to the route handler.

## How to Run

Run `node index.js` in the terminal.

Server URL: `http://localhost:8000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/1 | Get a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/4 | Update a student |
| DELETE | /api/students/4 | Delete a student |

## API Testing

The API endpoints were tested using the REST Client extension in Visual Studio Code. The requests are included in the requests.http file.

The screenshots folder contains the API responses and terminal logger output.

## Written Answer

N6_answers.pdf contains the explanation of middleware and the request-response cycle.