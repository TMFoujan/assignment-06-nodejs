const http = require("http");

const PORT = 5000;

const server = http.createServer((req, res) => {
    res.end("Server is running...");
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});