const http = require("http");

const PORT = 5000;

const server = http.createServer((req, res) => {
     if (req.url === "/") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Home Page</h1>
            <p>Welcome to our website.</p>

            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    }
     else if (req.url === "/about") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>About Page</h1>
            <p>This is the About Page.</p>

            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    }
     else if (req.url === "/contact") {

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <h1>Contact Page</h1>
            <p>Email: example@gmail.com</p>

            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    }
     else {

        res.writeHead(404, { "Content-Type": "text/html" });

        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The page you requested does not exist.</p>

            <a href="/">Go Back Home</a>
        `);

    }

});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});