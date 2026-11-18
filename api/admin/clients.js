const { sendJson, requireRole } = require('../_lib/auth');
const { gasCall } = require('../_lib/gas');

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!requireRole(req, ['admin'])) return sendJson(res, 401, { ok: false, error: 'No autorizado.' });
  try {
    const result = await gasCall('OWNER_LIST');
    return sendJson(res, 200, { ok: true, clients: result.clients || [] });
  } catch (err) {
    return sendJson(res, err.statusCode || 502, { ok: false, error: 'No fue posible consultar propietarios.' });
  }
};
