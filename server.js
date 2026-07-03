import http from 'node:http';

const PORT = 8000;

const server = http.createServer((req, res) => {
    res.end('Hello World server is running');
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
