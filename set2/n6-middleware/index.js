
// Name: Maricar Untalan Vinluan
// Section: IV-BSIT A
// Activity: N6 - Middleware and API Testing
// Date: November 26, 2026

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Juan Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSIT" },
    { id: 3, name: "Ana Reyes", course: "BSIT" }
];

let nextId = 4;

// Logger middleware
function logger(req, res, next) {
    console.log(
        `${new Date().toLocaleString()} - ${req.method} ${req.url}`
    );
    next();
}

// JSON middleware
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json");
    next();
}

// Send JSON response
function sendJSON(res, status, data) {
    res.statusCode = status;
    res.end(JSON.stringify(data, null, 2));
}

// Read request body
async function readBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Handle API requests
async function handleRequest(req, res) {
    const method = req.method;
    const url = req.url;

    const match = url.match(/^\/api\/students\/(\d+)$/);
    const id = match ? Number(match[1]) : null;

    try {

        // GET all students
        if (method === "GET" && url === "/api/students") {
            return sendJSON(res, 200, students);
        }

        // GET student by ID
        if (method === "GET" && match) {
            const student = students.find(s => s.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            return sendJSON(res, 200, student);
        }

        // POST - Add student
        if (method === "POST" && url === "/api/students") {
            const data = await readBody(req);

            if (!data || !data.name || !data.course) {
                return sendJSON(res, 400, {
                    message: "Name and course are required"
                });
            }

            const student = {
                id: nextId++,
                name: data.name,
                course: data.course
            };

            students.push(student);

            return sendJSON(res, 201, student);
        }

        // PUT - Update student
        if (method === "PUT" && match) {
            const student = students.find(s => s.id === id);

            if (!student) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            const data = await readBody(req);

            if (!data || !data.name || !data.course) {
                return sendJSON(res, 400, {
                    message: "Name and course are required"
                });
            }

            student.name = data.name;
            student.course = data.course;

            return sendJSON(res, 200, student);
        }

        // DELETE - Remove student
        if (method === "DELETE" && match) {
            const index = students.findIndex(s => s.id === id);

            if (index === -1) {
                return sendJSON(res, 404, {
                    message: "Student not found"
                });
            }

            students.splice(index, 1);

            return sendJSON(res, 200, {
                message: "Student deleted successfully"
            });
        }

        // Invalid endpoint
        return sendJSON(res, 404, {
            message: "Endpoint not found"
        });

    } catch (error) {
        return sendJSON(res, 400, {
            message: "Invalid request"
        });
    }
}

// Execute middleware before handling requests
const server = http.createServer((req, res) => {
    logger(req, res, () => {
        jsonMiddleware(req, res, () => {
            handleRequest(req, res);
        });
    });
});

// Start the server
server.listen(8000, () => {
    console.log("Name: Maricar Untalan Vinluan");
    console.log("Section: IV-BSIT A");
    console.log("N6 - Middleware and API Testing");
    console.log("Server running at http://localhost:8000");
});
