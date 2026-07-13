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

});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});