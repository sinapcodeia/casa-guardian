const crypto = require('crypto');

const COOKIE_NAME = 'cg_session';
const SESSION_TTL_SECONDS = 60 * 60 * 8;
const PBKDF2_ITERATIONS = 210000;
const PBKDF2_KEYLEN = 32;

const attempts = new Map();

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

function base64url(input) {
  return Buffer.from(input).toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function fromBase64url(input) {
  const normalized = input.replace(/-/g, '+').replace(/_/g, '/');
  const pad = '='.repeat((4 - (normalized.length % 4)) % 4);
  return Buffer.from(normalized + pad, 'base64').toString('utf8');
}

function sessionSecret() {
  const secret = process.env.SESSION_SECRET || '';
  if (secret.length < 32) throw new Error('SESSION_SECRET_MISSING');
  return secret;
}

function signPayload(payload) {
  const body = base64url(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', sessionSecret()).update(body).digest('base64url');
  return `${body}.${sig}`;
}

function verifyToken(token) {
  try {
    if (!token || !token.includes('.')) return null;
    const [body, sig] = token.split('.');
    const expected = crypto.createHmac('sha256', sessionSecret()).update(body).digest('base64url');
    if (!safeEqual(sig, expected)) return null;
    const payload = JSON.parse(fromBase64url(body));
    if (!payload.exp || Date.now() >= payload.exp * 1000) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  return header.split(';').reduce((acc, pair) => {
    const idx = pair.indexOf('=');
    if (idx === -1) return acc;
    const key = pair.slice(0, idx).trim();
    const value = pair.slice(idx + 1).trim();
    if (key) acc[key] = decodeURIComponent(value);
    return acc;
  }, {});
}

function getSession(req) {
  const cookies = parseCookies(req);
  return verifyToken(cookies[COOKIE_NAME]);
}

function setSession(res, { role, subject, client = null }) {
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    v: 1,
    role,
    sub: subject,
    iat: now,
    exp: now + SESSION_TTL_SECONDS
  };
  if (client) payload.client = client;
  const token = signPayload(payload);
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_SECONDS}${secure}`);
}

function clearSession(res) {
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`);
}

function safeEqual(a, b) {
  const aa = Buffer.from(String(a || ''));
  const bb = Buffer.from(String(b || ''));
  if (aa.length !== bb.length) return false;
  return crypto.timingSafeEqual(aa, bb);
}

function makePasswordRecord(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, PBKDF2_ITERATIONS, PBKDF2_KEYLEN, 'sha256').toString('hex');
  return { salt, hash, iterations: PBKDF2_ITERATIONS };
}

function verifyPassword(password, record) {
  if (!record || !record.salt || !record.hash) return false;
  const iterations = Number(record.iterations || PBKDF2_ITERATIONS);
  const hash = crypto.pbkdf2Sync(password, record.salt, iterations, PBKDF2_KEYLEN, 'sha256').toString('hex');
  return safeEqual(hash, record.hash);
}

function assertSameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const requestHost = req.headers['x-forwarded-host'] || req.headers.host;
    return originHost === requestHost;
  } catch (_) {
    return false;
  }
}

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (Array.isArray(fwd) ? fwd[0] : String(fwd || '').split(',')[0]).trim() || req.socket?.remoteAddress || 'unknown';
}

function rateLimit(req, scope, { limit = 8, windowMs = 10 * 60 * 1000 } = {}) {
  const key = `${scope}:${getClientIp(req)}`;
  const now = Date.now();
  const item = attempts.get(key);
  if (!item || now > item.resetAt) {
    attempts.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  item.count += 1;
  if (item.count > limit) return { allowed: false, retryAfterMs: item.resetAt - now };
  return { allowed: true, remaining: Math.max(0, limit - item.count) };
}

function requireRole(req, roles) {
  const session = getSession(req);
  if (!session || !roles.includes(session.role)) return null;
  return session;
}

function normalizeClientForSession(client) {
  if (!client) return null;
  return {
    id: String(client.id || ''),
    fullName: String(client.fullName || ''),
    email: String(client.email || ''),
    phone: String(client.phone || ''),
    residenceLocation: String(client.residenceLocation || ''),
    propertyZone: String(client.propertyZone || ''),
    propertyType: String(client.propertyType || ''),
    registeredAt: String(client.registeredAt || ''),
    digitalCertificateHash: String(client.digitalCertificateHash || ''),
    status: String(client.status || '')
  };
}

function validatePasswordStrength(password) {
  const p = String(password || '');
  if (p.length < 10) return 'La contraseña debe tener mínimo 10 caracteres.';
  if (!/[a-z]/.test(p) || !/[A-Z]/.test(p) || !/\d/.test(p)) {
    return 'La contraseña debe incluir mayúscula, minúscula y número.';
  }
  return null;
}

module.exports = {
  sendJson,
  readJson,
  getSession,
  setSession,
  clearSession,
  safeEqual,
  makePasswordRecord,
  verifyPassword,
  assertSameOrigin,
  rateLimit,
  requireRole,
  normalizeClientForSession,
  validatePasswordStrength
};
