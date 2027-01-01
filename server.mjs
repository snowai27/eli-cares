#!/usr/bin/env node
/**
 * Eli-Cares Contact API server (zero external dependencies).
 * Accepts POST /api/contact from https://eli-cares.com and forwards via Resend
 * to info@eli-cares.com with reply_to set to the visitor's email.
 */
import http from 'node:http';

const PORT = Number(process.env.PORT || 3000);
const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
const MAIL_FROM = process.env.MAIL_FROM || 'Eli-Cares Website <contact@send.eli-cares.com>';
const MAIL_TO = process.env.MAIL_TO || 'info@eli-cares.com';
const ALLOWED_ORIGINS = new Set(
  (process.env.ALLOWED_ORIGINS || 'https://eli-cares.com,https://www.eli-cares.com')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
);

const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderControls(str) {
  return String(str).replace(/[\r\n]+/g, ' ').trim();
}

function getClientIp(req) {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const prev = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, prev);
    return true;
  }
  prev.push(now);
  rateBuckets.set(ip, prev);
  // Periodic cleanup to prevent unbounded growth
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets) {
      if (v.every((ts) => now - ts >= RATE_WINDOW_MS)) rateBuckets.delete(k);
    }
  }
  return false;
}

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
  res.setHeader('Access-Control-Max-Age', '86400');
}

function sendJson(res, statusCode, body) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readJsonBody(req) {
  let total = 0;
  const chunks = [];
  for await (const chunk of req) {
    total += chunk.length;
    if (total > MAX_BODY_BYTES) {
      throw Object.assign(new Error('Payload too large'), { statusCode: 413 });
    }
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error('Invalid JSON'), { statusCode: 400 });
  }
}

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];
  setCorsHeaders(req, res);

  if (req.method === 'GET' && (urlPath === '/health' || urlPath === '/')) {
    sendJson(res, 200, { ok: true, service: 'eli-cares-contact-api' });
    return;
  }

  if (req.method === 'OPTIONS' && urlPath === '/api/contact') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'POST' && urlPath === '/api/contact') {
    const origin = req.headers.origin;
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      sendJson(res, 403, { ok: false, error: 'Origin not allowed' });
      return;
    }

    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      sendJson(res, 429, { ok: false, error: 'Too many requests. Please try again later.' });
      return;
    }

    let data;
    try {
      data = await readJsonBody(req);
    } catch (err) {
      sendJson(res, err.statusCode || 400, { ok: false, error: err.message });
      return;
    }

    // Honeypot check: silently accept bot submissions without sending mail
    if (typeof data.website === 'string' && data.website.trim() !== '') {
      sendJson(res, 200, { ok: true });
      return;
    }

    const name = stripHeaderControls(data.name || '');
    const email = stripHeaderControls(data.email || '');
    const message = String(data.message || '').trim();
    const lang = ['nl', 'en', 'es'].includes(data.lang) ? data.lang : 'nl';

    if (!name || name.length > 120) {
      sendJson(res, 400, { ok: false, error: 'Invalid name' });
      return;
    }
    if (!email || email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sendJson(res, 400, { ok: false, error: 'Invalid email' });
      return;
    }
    if (!message || message.length > 4000) {
      sendJson(res, 400, { ok: false, error: 'Invalid message' });
      return;
    }

    if (!RESEND_API_KEY) {
      console.error('[contact] RESEND_API_KEY is not configured');
      sendJson(res, 503, { ok: false, error: 'Email service not configured' });
      return;
    }

    const langLabels = { nl: 'Nederlands', en: 'English', es: 'Español' };
    const subject = `Eli-Cares contactformulier — ${name}`;
    const textBody = [
      `Nieuw bericht via eli-cares.com (${langLabels[lang]})`,
      '',
      `Naam: ${name}`,
      `E-mail: ${email}`,
      '',
      'Bericht:',
      message,
    ].join('\n');

    const htmlBody = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1A1714; max-width: 600px; line-height: 1.5;">
        <div style="background: #EDE0CD; padding: 18px 24px; border-radius: 12px 12px 0 0; border-bottom: 2px solid #CCBAE0;">
          <h2 style="margin: 0; color: #684761; font-size: 20px;">Nieuw bericht via eli-cares.com</h2>
          <p style="margin: 4px 0 0; color: #6F5368; font-size: 13px;">Taal: ${escapeHtml(langLabels[lang])}</p>
        </div>
        <div style="background: #F1F1E5; padding: 20px 24px; border-radius: 0 0 12px 12px;">
          <p style="margin: 0 0 8px;"><strong>Naam:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 0 0 16px;"><strong>E-mail:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #684761;">${escapeHtml(email)}</a></p>
          <div style="background: #FFFFFF; border: 1px solid #CCBAE0; border-radius: 10px; padding: 14px 16px; white-space: pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
    `.trim();

    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: MAIL_FROM,
          to: [MAIL_TO],
          reply_to: email,
          subject,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text().catch(() => '');
        console.error(`[contact] Resend error ${resendRes.status}: ${errText.slice(0, 300)}`);
        sendJson(res, 502, { ok: false, error: 'Failed to send email' });
        return;
      }

      const result = await resendRes.json().catch(() => ({}));
      console.log(`[contact] Sent email id=${result.id || 'unknown'} lang=${lang}`);
      sendJson(res, 200, { ok: true });
    } catch (err) {
      console.error('[contact] Network error calling Resend:', err.message);
      sendJson(res, 502, { ok: false, error: 'Upstream email error' });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[eli-cares-api] Listening on 0.0.0.0:${PORT}`);
});
