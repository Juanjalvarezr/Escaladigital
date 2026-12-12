const http = require('http');
const fs = require('fs');
const path = require('path');

// Keep event loop alive
setInterval(() => {}, 1000 * 60 * 60);

process.on('uncaughtException', (err) => {
  console.error('[StaticServer] Uncaught exception:', err);
});

process.on('unhandledRejection', (reason) => {
  console.error('[StaticServer] Unhandled rejection:', reason);
});

const PORT = Number(process.env.PORT) || 3000;
const BUILD_DIR = path.join(__dirname, '..', 'build');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.map': 'application/json',
};

const server = http.createServer((req, res) => {
  req.on('error', (err) => {
    console.warn('[StaticServer] Request error:', err.message);
  });
  res.on('error', (err) => {
    console.warn('[StaticServer] Response error:', err.message);
  });

  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(BUILD_DIR, urlPath);

  try {
    if (urlPath !== '/' && fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      const stream = fs.createReadStream(filePath);
      stream.on('error', (err) => {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
      stream.pipe(res);
      return;
    }
  } catch (err) {
    console.warn('[StaticServer] Error checking file:', err.message);
  }

  // SPA fallback to index.html
  const indexPath = path.join(BUILD_DIR, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    const stream = fs.createReadStream(indexPath);
    stream.on('error', (err) => {
      if (!res.headersSent) res.writeHead(500);
      res.end();
    });
    stream.pipe(res);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Build not found. Run npm run build first.');
  }
});

server.on('clientError', (err, socket) => {
  if (err.code === 'ECONNRESET' || !socket.writable) return;
  socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[StaticServer] Escala Digital running permanently on http://localhost:${PORT}`);
});
