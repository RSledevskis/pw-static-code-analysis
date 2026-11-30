// Minimal static file server for the demo application in ./app.
// Uses only Node.js built-ins, so the project needs no extra dependency to serve it.
// Playwright starts it automatically through the `webServer` option in playwright.config.ts.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';

const PORT = Number(process.env.PORT ?? 3000);
const APP_DIR = resolve(import.meta.dirname, '..', 'app');

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url ?? '/', `http://localhost:${PORT}`);
  const relativePath = pathname === '/' ? 'index.html' : pathname;
  const filePath = normalize(join(APP_DIR, relativePath));

  // Refuse paths that escape the app directory (e.g. /../package.json).
  if (!filePath.startsWith(APP_DIR)) {
    response.writeHead(403).end('Forbidden');
    return;
  }

  try {
    const body = await readFile(filePath);
    const contentType = CONTENT_TYPES[extname(filePath)] ?? 'application/octet-stream';
    response.writeHead(200, { 'Content-Type': contentType }).end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Task Board is running at http://localhost:${PORT}`);
});
