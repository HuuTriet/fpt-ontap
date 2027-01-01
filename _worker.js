/* =====================================================================
   FPT ÔN TẬP — CLOUDFLARE PAGES ADVANCED WORKER (_worker.js)
   Mirrors server.js security boundary on Cloudflare Edge Network (Workers)
   Required Worker Secrets: FPT_VAULT_SECRET, FPT_SESSION_SECRET
   ===================================================================== */
import ApiCore from './lib/api-core.mjs';

const te = new TextEncoder();
const td = new TextDecoder();
const VAULT_CACHE = new Map();
const checkLimit = ApiCore.createRateLimiter();

function b64ToBytes(b64) {
  const bin = atob(b64);
  const u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return u;
}
function bytesToB64(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}
function b64uEncode(bytes) {
  return bytesToB64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64uDecode(str) {
  const pad = str.replace(/-/g, '+').replace(/_/g, '/');
  return b64ToBytes(pad + '='.repeat((4 - (pad.length % 4)) % 4));
}

async function sha256(data) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', typeof data === 'string' ? te.encode(data) : data));
}

async function importAesKey(raw32, usages) {
  return crypto.subtle.importKey('raw', raw32, 'AES-GCM', false, usages);
}

async function decryptVaultBlob(bytes, secret) {
  if (td.decode(bytes.subarray(0, 4)) !== 'FPTV') throw new Error('Invalid FPTV header');
  const iv = bytes.subarray(4, 16);
  const cipherTag = bytes.subarray(16); // In Web Crypto AES-GCM, ciphertext includes trailing 16B tag
  const keyHash = await sha256(secret);
  const aesKey = await importAesKey(keyHash, ['decrypt']);
  const deflated = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, aesKey, cipherTag);
  const decompressed = await new Response(
    new Blob([deflated]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  ).text();
  return JSON.parse(decompressed);
}

async function sealTicket(obj, sessSecret) {
  const key = await importAesKey(await sha256('sess:' + sessSecret), ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + enc.length);
  out.set(iv, 0);
  out.set(enc, 12);
  return b64uEncode(out);
}

async function openTicket(val, sessSecret) {
  try {
    const buf = b64uDecode(val);
    if (buf.length < 28) return null;
    const key = await importAesKey(await sha256('sess:' + sessSecret), ['decrypt']);
    const dec = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.subarray(0, 12) }, key, buf.subarray(12));
    return JSON.parse(td.decode(dec));
  } catch (_) {
    return null;
  }
}

async function encryptWire(kWireBytes, obj) {
  const key = await importAesKey(kWireBytes, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const enc = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(obj))));
  const out = new Uint8Array(12 + enc.length);
  out.set(iv, 0);
  out.set(enc, 12);
  return { d: bytesToB64(out) };
}

function parseCookies(header) {
  const out = {};
  for (const part of String(header || '').split(';')) {
    const idx = part.indexOf('=');
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}

function withSecHeaders(resp, isApi) {
  const h = new Headers(resp.headers);
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('X-Frame-Options', 'DENY');
  h.set('Referrer-Policy', 'no-referrer');
  h.set('Permissions-Policy', 'camera=(), geolocation=(), interest-cohort=()');
  if (isApi) {
    h.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    h.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  }
  return new Response(resp.body, { status: resp.status, statusText: resp.statusText, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === '/') pathname = '/index.html';

    // 1. Strict 403 block on private/raw/vault paths over public HTTP
    if (ApiCore.isForbiddenPath(pathname)) {
      return withSecHeaders(new Response('403 Forbidden — Protected Server Data', { status: 403 }), true);
    }

    const vaultSecret = env.FPT_VAULT_SECRET;
    const sessSecret = env.FPT_SESSION_SECRET || vaultSecret;

    if (pathname.startsWith('/api/v1/')) {
      if (!vaultSecret) {
        return withSecHeaders(Response.json({ error: 'Server missing FPT_VAULT_SECRET' }, { status: 500 }), true);
      }
      if (ApiCore.isBotRequest(request.headers)) {
        return withSecHeaders(Response.json({ error: 'Automated scraping blocked' }, { status: 403 }), true);
      }

      const ip = request.headers.get('CF-Connecting-IP') || '0.0.0.0';
      const uaBytes = await sha256(request.headers.get('user-agent') || '');
      const uaSig = Array.from(uaBytes.slice(0, 8)).map(b => b.toString(16).padStart(2, '0')).join('');

      // Handshake
      if (request.method === 'POST' && pathname === '/api/v1/handshake') {
        const ipRl = checkLimit(`hs:${ip}`, 30, 60000);
        if (!ipRl.allowed) return withSecHeaders(Response.json({ error: 'Rate limit' }, { status: 429 }), true);

        const body = await request.json().catch(() => ({}));
        const cPubBytes = b64ToBytes(String(body.pub || ''));
        if (cPubBytes.length !== 65 || cPubBytes[0] !== 4) {
          return withSecHeaders(Response.json({ error: 'Invalid ECDH key' }, { status: 400 }), true);
        }

        const cPubKey = await crypto.subtle.importKey('raw', cPubBytes, { name: 'ECDH', namedCurve: 'P-256' }, false, []);
        const srvPair = await crypto.subtle.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveBits']);
        const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: cPubKey }, srvPair.privateKey, 256));
        const srvPubRaw = new Uint8Array(await crypto.subtle.exportKey('raw', srvPair.publicKey));

        const sid = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(b => b.toString(16).padStart(2, '0')).join('');
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const exp = Date.now() + 2 * 3600 * 1000;
        const sidBytes = te.encode(sid);
        const mix = new Uint8Array(shared.length + salt.length + sidBytes.length);
        mix.set(shared, 0); mix.set(salt, shared.length); mix.set(sidBytes, shared.length + salt.length);
        const kWire = await sha256(mix);

        const ticket = await sealTicket({ sid, ua: uaSig, exp, k: bytesToB64(kWire) }, sessSecret);
        const resp = Response.json({ srvPub: bytesToB64(srvPubRaw), sid, salt: bytesToB64(salt), exp });
        resp.headers.set('Set-Cookie', `__fpt_s=${ticket}; HttpOnly; SameSite=Strict; Path=/; Max-Age=7200${url.protocol === 'https:' ? '; Secure' : ''}`);
        return withSecHeaders(resp, true);
      }

      // Authenticate subsequent /api/v1/* requests
      const cookies = parseCookies(request.headers.get('cookie'));
      const sess = cookies.__fpt_s ? await openTicket(cookies.__fpt_s, sessSecret) : null;
      if (!sess || sess.exp < Date.now() || sess.ua !== uaSig) {
        return withSecHeaders(Response.json({ error: 'Unauthorized' }, { status: 401 }), true);
      }
      const kWire = b64ToBytes(sess.k);
      const tsHeader = request.headers.get('x-fpt-ts');
      const proofHeader = request.headers.get('x-fpt-proof');
      const tsNum = Number(tsHeader || 0);
      if (!tsNum || Math.abs(Date.now() - tsNum) > 90000 || !proofHeader) {
        return withSecHeaders(Response.json({ error: 'Invalid challenge' }, { status: 403 }), true);
      }

      const hmacKey = await crypto.subtle.importKey('raw', kWire, { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
      const gotSig = b64ToBytes(proofHeader);
      const sigOk = await crypto.subtle.verify('HMAC', hmacKey, gotSig, te.encode(`${tsHeader}|${pathname}${url.search}`));
      if (!sigOk) return withSecHeaders(Response.json({ error: 'Signature mismatch' }, { status: 403 }), true);

      const loadVault = async name => {
        if (VAULT_CACHE.has(name)) return VAULT_CACHE.get(name);
        const assetResp = await env.ASSETS.fetch(new Request(new URL('/vault_assets/' + name + '.fptv', url.origin)));
        if (!assetResp.ok) throw new Error('Vault missing: ' + name);
        const bytes = new Uint8Array(await assetResp.arrayBuffer());
        const parsed = await decryptVaultBlob(bytes, vaultSecret);
        VAULT_CACHE.set(name, parsed);
        return parsed;
      };

      const body = request.method === 'POST' ? await request.json().catch(() => ({})) : null;
      const result = await ApiCore.handleApiRoute({
        method: request.method,
        pathname,
        query: url.searchParams,
        body,
        sessionId: sess.sid,
        checkLimit,
        loadVault
      });
      const encWire = await encryptWire(kWire, result.body);
      const resp = Response.json(encWire, { status: result.status });
      if (result.retryAfter) resp.headers.set('Retry-After', String(result.retryAfter));
      return withSecHeaders(resp, true);
    }

    // Serve static frontend UI cleanly via Cloudflare Pages ASSETS
    const assetResp = await env.ASSETS.fetch(request);
    return withSecHeaders(assetResp, false);
  }
};
