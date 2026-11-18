const { sendJson, clearSession, assertSameOrigin } = require('../_lib/auth');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
  clearSession(res);
  return sendJson(res, 200, { ok: true });
};
