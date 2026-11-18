async function gasCall(action, payload = {}) {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL || '';
  const secret = process.env.BACKEND_SHARED_SECRET || '';
  if (!url || !secret) {
    const err = new Error('BACKEND_NOT_CONFIGURED');
    err.statusCode = 503;
    throw err;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, _sharedSecret: secret, ...payload }),
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`BACKEND_HTTP_${response.status}`);
    const data = await response.json();
    if (data.status === 'error') {
      const err = new Error(data.message || 'BACKEND_ERROR');
      err.code = data.code;
      throw err;
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { gasCall };
