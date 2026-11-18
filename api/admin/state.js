const { sendJson, readJson, requireRole, assertSameOrigin } = require('../_lib/auth');
const { gasCall } = require('../_lib/gas');

const ALLOWED_KEYS = new Set(['schedule', 'vault']);

module.exports = async function handler(req, res) {
  if (!requireRole(req, ['admin'])) return sendJson(res, 401, { ok: false, error: 'No autorizado.' });
  try {
    if (req.method === 'GET') {
      const key = String(req.query?.key || '');
      if (!ALLOWED_KEYS.has(key)) return sendJson(res, 400, { ok: false, error: 'Clave de estado inválida.' });
      const result = await gasCall('ADMIN_STATE_GET', { key });
      return sendJson(res, 200, { ok: true, value: result.value ?? null });
    }
    if (req.method === 'POST') {
      if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
      const body = await readJson(req);
      const key = String(body.key || '');
      if (!ALLOWED_KEYS.has(key)) return sendJson(res, 400, { ok: false, error: 'Clave de estado inválida.' });
      const encoded = JSON.stringify(body.value ?? null);
      if (Buffer.byteLength(encoded, 'utf8') > 750000) return sendJson(res, 413, { ok: false, error: 'Estado demasiado grande.' });
      await gasCall('ADMIN_STATE_PUT', { key, value: body.value ?? null });
      return sendJson(res, 200, { ok: true });
    }
    return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  } catch (err) {
    return sendJson(res, err.statusCode || 502, { ok: false, error: 'No fue posible sincronizar el estado administrativo.' });
  }
};
