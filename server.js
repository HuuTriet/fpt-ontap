/* =====================================================================
   FPT ÔN TẬP — PRODUCTION ZERO-LEAK SERVER & ANSWER KEY VAULT (Node.js)
   - Reads AES-256-GCM .fptv vaults strictly in Server RAM
   - ECDH P-256 key agreement + HttpOnly AES-GCM ticket cookie + HMAC proof
   - Encrypts all API payloads on the wire; keeps answer keys strictly server-side
   ===================================================================== */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const { URL } = require('url');
let ApiCore = null;
let checkLimit = null;

const ROOT = __dirname;

// Load local .env if present (gitignored)
const envPath = path.join(ROOT, '.env');
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.+?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const PORT = Number(process.env.PORT || 3000);
const VAULT_SECRET = process.env.FPT_VAULT_SECRET;
const SESSION_SECRET = process.env.FPT_SESSION_SECRET || VAULT_SECRET;

if (!VAULT_SECRET || VAULT_SECRET.length < 32) {
  console.error('❌ FATAL: Set strong FPT_VAULT_SECRET in .env or environment before starting server.');
  process.exit(1);
}

const VAULT_KEY = crypto.createHash('sha256').update(VAULT_SECRET).digest();
const SESSION_KEY = crypto.createHash('sha256').update('sess:' + SESSION_SECRET).digest();

const VAULT_CACHE = new Map();

function loadVault(name) {
  if (VAULT_CACHE.has(name)) return VAULT_CACHE.get(name);
  const fp = path.join(ROOT, 'vault_assets', name + '.fptv');
  if (!fs.existsSync(fp)) throw new Error('Vault missing: ' + name);
  const buf = fs.readFileSync(fp);
  if (buf.subarray(0, 4).toString('ascii') !== 'FPTV') throw new Error('Corrupt vault magic');
  const iv = buf.subarray(4, 16);
  const tag = buf.subarray(buf.length - 16);
  const enc = buf.subarray(16, buf.length - 16);
  const decipher = crypto.createDecipheriv('aes-256-gcm', VAULT_KEY, iv);
  decipher.setAuthTag(tag);
  const deflated = Buffer.concat([decipher.update(enc), decipher.final()]);
  const jsonStr = zlib.inflateRawSync(deflated).toString('utf8');
  const parsed = JSON.parse(jsonStr);
  VAULT_CACHE.set(name, parsed);
  return parsed;
}

function uaHash(ua) {
  return crypto.createHash('sha256').update(String(ua || '')).digest('hex').slice(0, 16);
}

function sealSessionCookie(obj) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', SESSION_KEY, iv);
  const enc = Buffer.concat([cipher.update(JSON.stringify(obj), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, enc]).toString('base64url');
}

function openSessionCookie(val) {
  try {
    const buf = Buffer.from(String(val || ''), 'base64url');
    if (buf.length < 32) return null;
    const iv = buf.subarray(0, 12);
    const tag = buf.subarray(12, 28);
    const enc = buf.subarray(28);
    const dec = crypto.createDecipheriv('aes-256-gcm', SESSION_KEY, iv);
    dec.setAuthTag(tag);
    const raw = Buffer.concat([dec.update(enc), dec.final()]).toString('utf8');
    return JSON.parse(raw);
  } catch (_) {
    return null;
  }
}

function encryptWirePayload(kWireBuf, obj) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', kWireBuf, iv);
  const enc = Buffer.concat([cipher.update(JSON.stringify(obj), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return { d: Buffer.concat([iv, enc, tag]).toString('base64') };
}

function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

function readJsonBody(req, maxBytes = 131072) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', c => {
      size += c.length;
      if (size > maxBytes) { req.destroy(); return reject(new Error('Payload too large')); }
      chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); }
      catch (_) { reject(new Error('Bad JSON')); }
    });
    req.on('error', reject);
  });
}

function getClientIP(req) {
  const xff = req.headers['x-forwarded-for'];
  return (xff ? String(xff).split(',')[0].trim() : req.socket.remoteAddress) || '0.0.0.0';
}

function applySecurityHeaders(res, isApi) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), geolocation=(), interest-cohort=()');
  if (isApi) {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

const server = http.createServer(async (req, res) => {
  try {
    const reqUrlObj = new URL(req.url, 'http://localhost');
    let pathname = decodeURIComponent(reqUrlObj.pathname);
    if (pathname === '/') pathname = '/index.html';

    // 1. Block ALL forbidden paths, raw JSON/PDF/TXT, vault files, source scripts
    if (ApiCore.isForbiddenPath(pathname)) {
      applySecurityHeaders(res, true);
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('403 Forbidden — Protected Server Data');
    }

    const ip = getClientIP(req);

    // 2. Secure API Namespace (/api/v1/*)
    if (pathname.startsWith('/api/v1/')) {
      applySecurityHeaders(res, true);
      if (ApiCore.isBotRequest(req.headers)) {
        res.writeHead(403, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({ error: 'Automated scraping blocked' }));
      }

      // Handshake endpoint (ECDH P-256 + HttpOnly AES-GCM Session Cookie)
      if (req.method === 'POST' && pathname === '/api/v1/handshake') {
        const ipRl = checkLimit(`hs:${ip}`, 30, 60000);
        if (!ipRl.allowed) {
          res.writeHead(429, { 'Retry-After': String(ipRl.retryAfterSec), 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Rate limit exceeded' }));
        }
        const body = await readJsonBody(req, 4096);
        const clientPub = Buffer.from(String(body.pub || ''), 'base64');
        if (clientPub.length !== 65 || clientPub[0] !== 4) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Invalid ECDH public key' }));
        }
        const ecdh = crypto.createECDH('prime256v1');
        ecdh.generateKeys();
        const shared = ecdh.computeSecret(clientPub);
        const srvPub = ecdh.getPublicKey(null, 'uncompressed');
        const sid = crypto.randomBytes(16).toString('hex');
        const salt = crypto.randomBytes(16);
        const exp = Date.now() + 2 * 3600 * 1000;
        const kWire = crypto.createHash('sha256').update(Buffer.concat([shared, salt, Buffer.from(sid, 'utf8')])).digest();

        const ticket = sealSessionCookie({
          sid,
          ua: uaHash(req.headers['user-agent']),
          exp,
          k: kWire.toString('base64')
        });
        const isHttps = req.headers['x-forwarded-proto'] === 'https';
        res.setHeader('Set-Cookie', `__fpt_s=${ticket}; HttpOnly; SameSite=Strict; Path=/; Max-Age=7200${isHttps ? '; Secure' : ''}`);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(JSON.stringify({
          srvPub: srvPub.toString('base64'),
          sid,
          salt: salt.toString('base64'),
          exp
        }));
      }

      // Authenticate all subsequent /api/v1/* calls via Cookie + HMAC-SHA256 Proof
      const cookies = parseCookies(req.headers.cookie);
      const sess = openSessionCookie(cookies.__fpt_s);
      if (!sess || sess.exp < Date.now() || sess.ua !== uaHash(req.headers['user-agent'])) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Session missing or expired' }));
      }
      const kWire = Buffer.from(sess.k, 'base64');
      const tsHeader = req.headers['x-fpt-ts'];
      const proofHeader = req.headers['x-fpt-proof'];
      const tsNum = Number(tsHeader || 0);
      if (!tsNum || Math.abs(Date.now() - tsNum) > 90000 || !proofHeader) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Invalid challenge timestamp' }));
      }
      const pathAndQuery = pathname + (reqUrlObj.search || '');
      const expectedProof = crypto.createHmac('sha256', kWire).update(`${tsHeader}|${pathAndQuery}`).digest();
      const gotProof = Buffer.from(String(proofHeader), 'base64');
      if (gotProof.length !== expectedProof.length || !crypto.timingSafeEqual(gotProof, expectedProof)) {
        res.writeHead(403, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'Signature mismatch' }));
      }

      // Per-IP global API limit + per-session route limits
      const globalRl = checkLimit(`api:${ip}`, 160, 60000);
      if (!globalRl.allowed) {
        res.writeHead(429, { 'Retry-After': String(globalRl.retryAfterSec), 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ error: 'IP rate limit exceeded' }));
      }

      const body = req.method === 'POST' ? await readJsonBody(req) : null;
      const result = await ApiCore.handleApiRoute({
        method: req.method,
        pathname,
        query: reqUrlObj.searchParams,
        body,
        sessionId: sess.sid,
        checkLimit,
        loadVault
      });

      const wireBody = encryptWirePayload(kWire, result.body);
      if (result.retryAfter) res.setHeader('Retry-After', String(result.retryAfter));
      res.writeHead(result.status, { 'Content-Type': 'application/json; charset=utf-8' });
      return res.end(JSON.stringify(wireBody));
    }

    // 3. Static Asset Serving (Strictly clean public HTML/CSS/UI-JS/Media ONLY!)
    const filePath = path.normalize(path.join(ROOT, pathname));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); return res.end('403 Forbidden');
    }

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        return res.end('404 Not Found');
      }
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      applySecurityHeaders(res, false);

      const range = req.headers.range;
      if (range && (ext === '.mp4' || ext === '.webm')) {
        const parts = range.replace(/bytes=/, '').split('-');
        const start = parseInt(parts[0], 10);
        const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
        res.writeHead(206, {
          'Content-Range': `bytes ${start}-${end}/${stats.size}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': end - start + 1,
          'Content-Type': contentType
        });
        return fs.createReadStream(filePath, { start, end }).pipe(res);
      }

      res.writeHead(200, {
        'Content-Length': stats.size,
        'Content-Type': contentType,
        'Accept-Ranges': 'bytes',
        'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
      });
      fs.createReadStream(filePath).pipe(res);
    });
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Server error' }));
  }
});

// Pre-warm server answer oracle & ESM ApiCore at boot to fail fast if key mismatch
(async () => {
  try {
    const mod = await import('./lib/api-core.mjs');
    ApiCore = mod.default;
    checkLimit = ApiCore.createRateLimiter();
    loadVault('_answers');
    if (require.main === module) {
      server.listen(PORT, () => {
        console.log(`🛡️  FPT Ôn Tập Protected Server đang chạy tại: http://localhost:${PORT}`);
        console.log(`🔐 AES-256-GCM Vault & ECDH API Security active (Raw /data & JSON blocked: 403).`);
      });
    }
  } catch (e) {
    console.error('❌ Failed to unlock server _answers.fptv — verify FPT_VAULT_SECRET:', e.message);
    process.exit(1);
  }
})();

module.exports = { server, loadVault };
