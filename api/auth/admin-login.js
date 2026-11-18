const { sendJson, readJson, setSession, safeEqual, assertSameOrigin, rateLimit } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
  const rl = rateLimit(req, 'admin-login', { limit: 6, windowMs: 15 * 60 * 1000 });
  if (!rl.allowed) return sendJson(res, 429, { ok: false, error: 'Demasiados intentos. Intente más tarde.' });

  const configuredEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const configuredPassword = process.env.ADMIN_PASSWORD || '';
  if (!configuredEmail || !configuredPassword) {
    return sendJson(res, 503, { ok: false, error: 'Acceso administrativo no configurado en el servidor.' });
  }

  try {
    const body = await readJson(req);
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!safeEqual(email, configuredEmail) || !safeEqual(password, configuredPassword)) {
      return sendJson(res, 401, { ok: false, error: 'Credenciales inválidas.' });
    }
    setSession(res, { role: 'admin', subject: configuredEmail });
    return sendJson(res, 200, { ok: true, role: 'admin' });
  } catch (_) {
    return sendJson(res, 400, { ok: false, error: 'Solicitud inválida.' });
  }
};
