const crypto = require('crypto');
const { sendJson, readJson, requireRole, assertSameOrigin } = require('../_lib/auth');
const { gasCall } = require('../_lib/gas');

const MAX_BYTES = 2_500_000;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!requireRole(req, ['admin'])) return sendJson(res, 401, { ok: false, error: 'No autorizado.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });

  try {
    const body = await readJson(req);
    const fileName = String(body.fileName || '').replace(/[\\/\0]/g, '_').slice(0, 180);
    const mimeType = String(body.mimeType || 'application/octet-stream').slice(0, 120);
    const base64 = String(body.base64 || '');
    const clientRef = String(body.clientRef || 'GENERAL').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80);
    if (!fileName || !base64) return sendJson(res, 400, { ok: false, error: 'Archivo incompleto.' });

    const bytes = Buffer.from(base64, 'base64');
    if (!bytes.length || bytes.length > MAX_BYTES) {
      return sendJson(res, 413, { ok: false, error: 'El archivo debe pesar máximo 2,5 MB.' });
    }
    const sha256 = crypto.createHash('sha256').update(bytes).digest('hex');
    const result = await gasCall('DOCUMENT_UPLOAD', { fileName, mimeType, base64, clientRef, sha256 });
    return sendJson(res, 200, { ok: true, sha256, driveUrl: result.driveUrl || '', fileId: result.fileId || '' });
  } catch (err) {
    return sendJson(res, err.statusCode || 502, { ok: false, error: 'No fue posible almacenar el archivo.' });
  }
};
