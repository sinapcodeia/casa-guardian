const { sendJson, getSession } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  const session = getSession(req);
  if (!session) return sendJson(res, 200, { ok: true, authenticated: false, role: null });
  return sendJson(res, 200, {
    ok: true,
    authenticated: true,
    role: session.role,
    client: session.client || null,
    expiresAt: session.exp * 1000
  });
};
