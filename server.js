const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8765;
const DIR = __dirname;

const server = http.createServer((req, res) => {
  const filePath = path.join(DIR, req.url === '/' ? '/shopping-list.html' : req.url);
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200);
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Serving at http://localhost:${PORT}`));
