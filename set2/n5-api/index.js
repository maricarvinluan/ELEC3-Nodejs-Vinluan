// Name: Maricar Vinluan
// Section: IV-BSIT A
// Activity: N5 - REST-style API
// Date: November 26, 2026

const http = require("http");

// Sample student records
let students = [
    { id: 1, name: "Juan Cruz", course: "BSIT" },
    { id: 2, name: "Maria Santos", course: "BSIT" },
    { id: 3, name: "Ana Reyes", course: "BSIT" }
];

let nextId = 4;

// Send JSON response
function sendJSON(res, status, data) {
    res.writeHead(status, {
        "Content-Type": "application/json"
    });
    res.end(JSON.stringify(data, null, 2));
}

// Read JSON request body
async function readBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// Create API server
const server = http.createServer(async (req, res) => {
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

        // POST new student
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

        // PUT update student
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

        // DELETE student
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

        return sendJSON(res, 404, {
            message: "Endpoint not found"
        });

    } catch (error) {
        return sendJSON(res, 400, {
            message: "Invalid request"
        });
    }
});

// Start server
server.listen(8000, () => {
    console.log("Name: Maricar Vinluan");
    console.log("Student API running at http://localhost:8000");
});