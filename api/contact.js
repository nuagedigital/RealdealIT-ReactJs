// Vercel serverless function: receives quote/contact form submissions and emails them to the sales inbox.
//
// Required environment variables (Vercel > Project > Settings > Environment Variables):
//   RESEND_API_KEY      API key from https://resend.com (free tier is enough)
//   CONTACT_TO_EMAIL    inbox that receives the requests (comma-separate several addresses)
// Optional:
//   CONTACT_FROM_EMAIL  sender, e.g. "RealDeal IT Website <website@realdealit.com>" (domain must be verified in Resend).
//                       Defaults to Resend's test sender, which can only deliver to the Resend account owner's email.
//
// Every submission is also written to the function log (Vercel > Project > Logs) for testing.

const LIMITS = { name: 120, company: 160, email: 200, phone: 60, service: 80, quantity: 200, message: 5000, source: 40 };
const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body || '{}'); } catch { body = {}; } }
  body = body || {};

  // Spam trap: real visitors never see or fill the "website" field.
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const d = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, clean(body[k], max)]));
  const errors = [];
  if (!d.name) errors.push('name');
  if (!d.company) errors.push('company');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push('email');
  if (errors.length) return res.status(400).json({ ok: false, error: 'Please check the highlighted fields.', fields: errors });

  console.log('[contact] submission received', JSON.stringify({ ...d, receivedAt: new Date().toISOString() }));

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.CONTACT_TO_EMAIL || '').split(',').map(s => s.trim()).filter(Boolean);
  const from = process.env.CONTACT_FROM_EMAIL || 'RealDeal IT Website <onboarding@resend.dev>';
  if (!key || !to.length) {
    console.warn('[contact] email not sent: RESEND_API_KEY and/or CONTACT_TO_EMAIL are not set');
    return res.status(503).json({ ok: false, error: 'Email delivery is not configured yet.' });
  }

  const rows = [
    ['Name', d.name], ['Company', d.company], ['Work email', d.email], ['Phone', d.phone],
    ['Service', d.service], ['Quantity / timeline', d.quantity], ['Form', d.source],
  ];
  const text = rows.map(([k, v]) => `${k}: ${v || '-'}`).join('\n') + `\n\nMessage:\n${d.message || '-'}`;
  const html = `<h2 style="font-family:Arial,sans-serif">New quote request</h2><table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#555;vertical-align:top"><b>${k}</b></td><td style="padding:6px 0">${esc(v || '-')}</td></tr>`).join('')}</table><p style="font-family:Arial,sans-serif;font-size:14px"><b>Message</b><br>${esc(d.message || '-').replace(/\n/g, '<br>')}</p>`;

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to, reply_to: d.email, subject: `Quote request: ${d.service || 'General'} · ${d.company}`, text, html }),
    });
    if (!r.ok) {
      console.error('[contact] email provider error', r.status, await r.text());
      return res.status(502).json({ ok: false, error: 'The email could not be sent.' });
    }
    console.log('[contact] email sent to', to.join(', '));
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('[contact] email request failed', e);
    return res.status(502).json({ ok: false, error: 'The email could not be sent.' });
  }
}
