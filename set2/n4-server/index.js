// Name: Maricar Vinluan
// Section: IV-BSIT A
// Activity: N4 - Basic HTTP Server
// Date: November 26, 2026

const http = require("http");

// Create HTTP server
const server = http.createServer((req, res) => {

    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {
        res.statusCode = 200;
        res.end(`
            <h1>Welcome to My Website</h1>
            <p>Name: Maricar Vinluan</p>
            <p>Section: IV-BSIT A</p>
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    } else if (req.url === "/about") {
        res.statusCode = 200;
        res.end(`
            <h1>About Me</h1>
            <p>I am Maricar Vinluan, a fourth-year
            BSIT student learning Node.js.</p>
            <a href="/">Home</a>
        `);

    } else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end(`
            <h1>Contact Page</h1>
            <p>Contact Person: Maricar Vinluan</p>
            <p>Section: IV-BSIT A</p>
            <a href="/">Home</a>
        `);

    } else {
        res.statusCode = 404;
        res.end(`
            <h1>404 - Page not found</h1>
            <p>The requested page does not exist.</p>
            <p>Website by Maricar Vinluan</p>
            <a href="/">Return to Home</a>
        `);
    }
});

// Start the server
server.listen(8000, () => {
    console.log("Name: Maricar Vinluan");
    console.log("Server running at http://localhost:8000");
});
