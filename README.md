# ELEC3-Nodejs-Vinluan

## Student Information

- **Name:** Maricar Untalan Vinluan
- **Section:** IV-BSIT A
- **Course:** ELEC 3 – Node.js
- **Activity Sets:** Set 1 and Set 2

## About the Repository

This repository contains my self-paced learning activities in ELEC 3 – Node.js. These activities cover project setup, package management, modular programming, file management, HTTP servers, REST APIs, middleware, and API testing using Node.js.

## Requirements

- Node.js
- npm
- Git
- Visual Studio Code
- REST Client extension for API testing

---

# Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Project Setup and Package Management | [View Activity](set1/n1-setup) |
| N2 | Modular Calculator | [View Activity](set1/n2-calculator) |
| N3 | File Manager | [View Activity](set1/n3-file-manager) |

## N1 – Project Setup and Package Management

This activity demonstrates how to initialize a Node.js project, install regular and development dependencies, and configure an npm start script.

### How to Run

From the repository root:

```bash
cd set1/n1-setup
npm install
npm start
```

### Written Answers

[View N1 Written Answers](set1/n1-setup/N1.ANSWERS.ELEC3.docx)

### Screenshots

**Node.js and npm Version Check**

![Version Check](set1/n1-setup/screenshots/version-check.png)

**Package Configuration**

![Package JSON](set1/n1-setup/screenshots/package-json.png)

**Program Output**

![NPM Start](set1/n1-setup/screenshots/npm-start..png)

---

## N2 – Modular Calculator

This activity demonstrates modular programming using separate JavaScript files for mathematical operations and result formatting. It also uses command-line arguments and error handling.

### How to Run

From the repository root:

```bash
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js multiply 12 8
node index.js divide 12 8
node index.js average 12 8
```

### Error Handling

```bash
node index.js divide 12 0
node index.js unknown 12 8
```

### Screenshots

**Calculator Operations**

![Calculator Output](set1/n2-calculator/screenshots/calculator-output.png)

**Error Handling**

![Error Handling](set1/n2-calculator/screenshots/List%20and%20Error%20Handling.png)

---

## N3 – File Manager

This activity demonstrates file management using the built-in fs and path modules of Node.js. The program allows users to create, read, update, delete, and list text files.

### How to Run

From the repository root:

```bash
cd set1/n3-file-manager
node index.js create demo.txt "Hello Node.js"
node index.js read demo.txt
node index.js update demo.txt "Learning file management"
node index.js list
node index.js delete demo.txt
```

### Error Handling

```bash
node index.js read missing.txt
node index.js delete missing.txt
```

### Screenshots

**File Manager Operations**

![File Manager Output](set1/n3-file-manager/screenshots/List%20and%20Error%20Handling.png)

**Error Handling**

![File Manager Errors](set1/n3-file-manager/screenshots/errors.png)

---

# Set 2 Activities

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | [View Activity](set2/n4-server) |
| N5 | Student REST API | [View Activity](set2/n5-api) |
| N6 | Middleware and API Testing | [View Activity](set2/n6-middleware) |

## N4 – Basic HTTP Server

This activity demonstrates how to create a basic HTTP server using Node.js. It handles different routes and displays appropriate responses and status codes.

### How to Run

From the repository root:

```bash
cd set2/n4-server
node index.js
```

### Screenshots

**Home Page**

![Home Page](set2/n4-server/screenshots/Home%20Page.png)

**About Page**

![About Page](set2/n4-server/screenshots/About%20page.png)

**Contact Page**

![Contact Page](set2/n4-server/screenshots/contact%20page.png)

**Page Not Found Response**

![Page Not Found](set2/n4-server/screenshots/page%20not%20found.png)

---

## N5 – Student REST API

This activity demonstrates how to create a Student REST API using Node.js. It allows users to manage student records through different HTTP methods.

### How to Run

From the repository root:

```bash
cd set2/n5-api
node index.js
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Retrieve all students |
| GET | /api/students/:id | Retrieve a student by ID |
| POST | /api/students | Add a new student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

### Screenshots

**Get All Students**

![Get Students](set2/n5-api/screenshots/get%20students.png)

**Get Student by ID**

![Get Student by ID](set2/n5-api/screenshots/get%20student%20id.png)

**Add Student**

![Add Student](set2/n5-api/screenshots/post%2Cadd%20student.png)

**Update Student**

![Update Student](set2/n5-api/screenshots/put%20student.png)

**Delete Student**

![Delete Student](set2/n5-api/screenshots/delete%20student.png)

**Student Not Found**

![Student Not Found](set2/n5-api/screenshots/student%20%20not%20found.png)

---

## N6 – Middleware and API Testing

This activity extends the Student REST API by implementing custom logger and JSON middleware. It demonstrates how middleware processes incoming requests before they reach the route handler.

### How to Run

From the repository root:

```bash
cd set2/n6-middleware
node index.js
```

Server URL:

```text
http://localhost:8000
```

### Middleware

- **Logger Middleware** – Displays the HTTP method, URL, date, and time of every incoming request in the terminal.
- **JSON Middleware** – Sets the Content-Type header to application/json.
- **next()** – Passes the request to the next middleware or route handler.

### API Testing

The API endpoints were tested using the REST Client extension in Visual Studio Code.

The `requests.http` file contains the requests used to test the API.

### Screenshots

**GET All Students**

![GET All Students](set2/n6-middleware/screenshots/get-all-students.png)

**GET Single Student**

![GET Single Student](set2/n6-middleware/screenshots/get-single-student.png)

**POST Student**

![POST Student](set2/n6-middleware/screenshots/post-student.png)

**PUT Student**

![PUT Student](set2/n6-middleware/screenshots/put-student.png)

**DELETE Student**

![DELETE Student](set2/n6-middleware/screenshots/delete-student.png)

**Logger Middleware Output**

![Logger Output](set2/n6-middleware/screenshots/logger-output.png)

### Written Answer

[View N6 Written Answers](set2/n6-middleware/N6_answers.pdf)

### API Requests

[View N6 HTTP Requests](set2/n6-middleware/requests.http)

---

# Learning Outcomes

Through these activities, I learned how to:

- Initialize and manage a Node.js project.
- Install regular and development dependencies using npm.
- Create and use custom JavaScript modules.
- Process command-line arguments.
- Perform mathematical operations and handle errors.
- Manage files using the fs and path modules.
- Create an HTTP server and handle different routes.
- Build a REST API using GET, POST, PUT, and DELETE methods.
- Implement custom middleware using next().
- Test API endpoints using REST Client.
- Use Git and GitHub for version control and project management.

---

# Author

**Maricar Untalan Vinluan**

IV-BSIT A

ELEC 3 – Node.js