import http from 'node:http';
const PORT = 8000;
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello, from server! `);
})
server.listen(PORT, () => console.log(`Server is running on port ${PORT}`));