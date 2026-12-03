const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'pamidordesign.co');
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
};

// Map Next.js routes to their full RSC Flight payload files
const RSC_ROUTES = {
  '/': 'index-70d1cf4ee1c3b8.html',
  '/art-lab': 'art-lab-25c981c716cae.html',
  '/shop': 'shop-5d047d8cb6fbc.html',
  '/privacy': 'privacy-3a67129b8c06e.html',
  '/terms': 'terms-5f494e7c83421.html',
  '/work/figcoms': 'work/figcoms-f10a9f7a31af98.html',
  '/work/imotion': 'work/imotion.html',
  '/work/israel-police': 'work/israel-police.html',
  '/work/rise': 'work/rise-284ea05753888.html',
};

function safeJoin(base, reqPath) {
  const clean = path.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  return path.join(base, clean);
}

/**
 * Resolve responsive /_img/...-<width>.webp requests to whatever width exists on disk.
 */
function resolveImgFallback(pathname) {
  // e.g. /_img/images/intro/intro-1-256.webp -> dir: _img/images/intro, base: intro-1
  const direct = safeJoin(ROOT, pathname);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;

  if (pathname.startsWith('/_img/')) {
    const parsed = path.posix.parse(pathname);
    const match = parsed.name.match(/^(.*)-(\d+)$/);
    const dir = safeJoin(ROOT, parsed.dir);
    if (match && fs.existsSync(dir)) {
      let prefix = match[1] + '-';
      // Map hero-full-* to hero-portrait-2-* so 1440px+ viewports show the hero portrait
      if (prefix === 'hero-full-') prefix = 'hero-portrait-2-';
      const candidates = fs.readdirSync(dir).filter(
        (f) => f.startsWith(prefix) && /\.(webp|png|jpg|jpeg)$/i.test(f)
      );
      if (candidates.length > 0) {
        return path.join(dir, candidates[0]);
      }
    }
  }

  // Fallback /images/foo.ext -> /_img/images/foo-<w>.webp
  if (pathname.startsWith('/images/')) {
    const parsed = path.posix.parse(pathname);
    const imgDir = safeJoin(ROOT, '/_img' + parsed.dir);
    if (fs.existsSync(imgDir)) {
      const prefix = parsed.name + '-';
      const candidates = fs.readdirSync(imgDir).filter(
        (f) => f.startsWith(prefix) && /\.(webp|png|jpg|jpeg)$/i.test(f)
      );
      if (candidates.length > 0) {
        return path.join(imgDir, candidates[0]);
      }
    }
  }

  return null;
}

function serveFile(req, res, filePath, overrideContentType) {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = overrideContentType || MIME_TYPES[ext] || 'application/octet-stream';

  const range = req.headers.range;
  if (range && ext === '.mp4') {
    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    const chunkSize = end - start + 1;
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': contentType,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(urlObj.pathname);
  if (pathname.length > 1 && pathname.endsWith('/')) {
    pathname = pathname.slice(0, -1);
  }

  // Handle Next.js Image Optimization endpoint
  if (pathname === '/_next/image') {
    const targetUrl = urlObj.searchParams.get('url');
    if (targetUrl) {
      const resolved = resolveImgFallback(targetUrl);
      if (resolved) return serveFile(req, res, resolved);
    }
    res.writeHead(404);
    return res.end('Image not found');
  }

  // Handle local API stubs
  if (pathname === '/api/lead' || pathname === '/api/subscribe') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ ok: true }));
  }

  // Handle Next.js RSC requests (?_rsc=... or RSC: 1 header)
  const isRsc = urlObj.searchParams.has('_rsc') || req.headers['rsc'] === '1';
  if (isRsc && RSC_ROUTES[pathname]) {
    const rscFile = safeJoin(ROOT, RSC_ROUTES[pathname]);
    if (fs.existsSync(rscFile)) {
      return serveFile(req, res, rscFile, 'text/x-component; charset=utf-8');
    }
  }

  // Exact static file match
  let filePath = safeJoin(ROOT, pathname === '/' ? 'index.html' : pathname);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    return serveFile(req, res, filePath);
  }

  // Image / _img resolution fallback
  const imgResolved = resolveImgFallback(pathname);
  if (imgResolved) {
    return serveFile(req, res, imgResolved);
  }

  // Route fallback for direct HTML visits (serve index.html if target is RSC-only stub)
  const htmlCandidate = safeJoin(ROOT, pathname + '.html');
  if (fs.existsSync(htmlCandidate) && fs.statSync(htmlCandidate).isFile()) {
    const head = fs.readFileSync(htmlCandidate, 'utf8').slice(0, 30);
    if (head.trimStart().startsWith('<!DOCTYPE') || head.trimStart().startsWith('<html')) {
      return serveFile(req, res, htmlCandidate, 'text/html; charset=utf-8');
    }
    // Otherwise serve index.html so Next.js hydrates
    return serveFile(req, res, safeJoin(ROOT, 'index.html'), 'text/html; charset=utf-8');
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found: ' + pathname);
});

server.listen(PORT, () => {
  console.log(`Pamidor local server listening at http://localhost:${PORT}`);
});
