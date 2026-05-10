const http = require('http');
const fs = require('fs');
const path = require('path');
const base = __dirname;

const mime = {
  'html': 'text/html; charset=utf-8',
  'js': 'application/javascript',
  'glb': 'model/gltf-binary',
  'gltf': 'model/gltf+json',
  'wasm': 'application/wasm',
  'css': 'text/css'
};

http.createServer((req, res) => {
  let file = path.join(base, req.url === '/' ? 'index.html' : req.url);
  let ext = file.split('.').pop();
  try {
    let data = fs.readFileSync(file);
    res.writeHead(200, {
      'Content-Type': mime[ext] || 'application/octet-stream',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(data);
    console.log(`200 ${req.url}`);
  } catch (e) {
    res.writeHead(404);
    res.end('404 Not Found');
    console.log(`404 ${req.url}`);
  }
}).listen(8765, () => {
  console.log('Server running at http://localhost:8765');
});
