const {
  sendJson, readJson, setSession, makePasswordRecord, assertSameOrigin,
  rateLimit, normalizeClientForSession, validatePasswordStrength
} = require('../_lib/auth');
const { gasCall } = require('../_lib/gas');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Método no permitido.' });
  if (!assertSameOrigin(req)) return sendJson(res, 403, { ok: false, error: 'Origen no autorizado.' });
  const rl = rateLimit(req, 'owner-register', { limit: 5, windowMs: 30 * 60 * 1000 });
  if (!rl.allowed) return sendJson(res, 429, { ok: false, error: 'Demasiados registros desde este origen.' });

  try {
    const b = await readJson(req);
    const fullName = String(b.fullName || '').trim();
    const phone = String(b.phone || '').trim();
    const email = String(b.email || '').trim().toLowerCase();
    const residenceLocation = String(b.location || '').trim();
    const propertyZone = String(b.propertyZone || '').trim();
    const propertyType = String(b.propertyType || '').trim();
    const password = String(b.password || '');

    if (fullName.length < 3 || fullName.length > 120 || !/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(fullName)) return sendJson(res, 400, { ok: false, error: 'Nombre inválido.' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return sendJson(res, 400, { ok: false, error: 'Correo inválido.' });
    if (!/^(\+?57)?3\d{9}$/.test(phone.replace(/[\s-]/g, ''))) return sendJson(res, 400, { ok: false, error: 'WhatsApp inválido.' });
    if (!residenceLocation || !propertyZone || !propertyType) return sendJson(res, 400, { ok: false, error: 'Faltan datos del inmueble.' });
    if ([residenceLocation, propertyZone, propertyType].some(v => v.length > 120 || /[<>]/.test(v))) return sendJson(res, 400, { ok: false, error: 'Datos del inmueble inválidos.' });
    const pwdError = validatePasswordStrength(password);
    if (pwdError) return sendJson(res, 400, { ok: false, error: pwdError });

    const passwordRecord = makePasswordRecord(password);
    const result = await gasCall('OWNER_REGISTER', {
      client: { fullName, phone, email, residenceLocation, propertyZone, propertyType },
      passwordRecord
    });
    const client = normalizeClientForSession(result.client);
    setSession(res, { role: 'owner', subject: client.id || client.email, client });
    return sendJson(res, 200, { ok: true, role: 'owner', client, hash: client.digitalCertificateHash });
  } catch (err) {
    if (err.code === 'OWNER_EXISTS') return sendJson(res, 409, { ok: false, error: 'Ya existe un propietario registrado con ese correo o teléfono.' });
    const status = err.statusCode || 502;
    return sendJson(res, status, { ok: false, error: status === 503 ? 'Backend de propietarios no configurado.' : 'No fue posible completar el registro.' });
  }
};
