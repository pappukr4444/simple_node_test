// server.js
const http = require('http');

const PORT = 5000; // change this to any port you want

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Welcome to the new Node.js server running on port ${PORT}\n`);
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}/`);
});
