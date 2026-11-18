const { sendJson, readJson, setSession, verifyPassword, assertSameOrigin, rateLimit, normalizeClientForSession } = require('../_lib/auth');
const { gasCall } = require('../_lib/gas');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
  const rl = rateLimit(req, 'owner-login', { limit: 8, windowMs: 15 * 60 * 1000 });
  if (!rl.allowed) return sendJson(res, 429, { ok: false, error: 'Demasiados intentos. Intente más tarde.' });

  try {
    const body = await readJson(req);
    const identity = String(body.identity || '').trim().toLowerCase();
    const password = String(body.password || '');
    if (!identity || !password) return sendJson(res, 400, { ok: false, error: 'Correo/WhatsApp y contraseña son obligatorios.' });

    const result = await gasCall('OWNER_LOOKUP', { identity });
    if (!result.user || !verifyPassword(password, result.user.passwordRecord)) {
      return sendJson(res, 401, { ok: false, error: 'Credenciales inválidas.' });
    }
    const client = normalizeClientForSession(result.user.client);
    setSession(res, { role: 'owner', subject: client.id || client.email, client });
    return sendJson(res, 200, { ok: true, role: 'owner', client });
  } catch (err) {
    if (err.code === 'OWNER_NOT_FOUND') return sendJson(res, 401, { ok: false, error: 'Credenciales inválidas.' });
    const status = err.statusCode || 502;
    return sendJson(res, status, { ok: false, error: status === 503 ? 'Backend de propietarios no configurado.' : 'No fue posible validar el acceso.' });
  }
};
