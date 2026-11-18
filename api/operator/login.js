const { sendJson, readJson, setSession, safeEqual, assertSameOrigin, rateLimit } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
  const rl = rateLimit(req, 'operator-login', { limit: 8, windowMs: 15 * 60 * 1000 });
  if (!rl.allowed) return sendJson(res, 429, { ok: false, error: 'Demasiados intentos. Intente más tarde.' });
  const configuredPin = process.env.OPERATOR_PIN || '';
  if (!configuredPin) return sendJson(res, 503, { ok: false, error: 'Acceso de operador no configurado.' });
  try {
    const body = await readJson(req);
    const pin = String(body.pin || '').trim();
    if (!safeEqual(pin, configuredPin)) return sendJson(res, 401, { ok: false, error: 'PIN inválido.' });
    setSession(res, { role: 'operator', subject: 'field-operator' });
    return sendJson(res, 200, { ok: true, role: 'operator' });
  } catch (_) {
    return sendJson(res, 400, { ok: false, error: 'Solicitud inválida.' });
  }
};
