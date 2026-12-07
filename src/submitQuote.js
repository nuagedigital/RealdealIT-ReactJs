// Shared submit helper for the homepage quote form and the Contact page form.
// Sends each submission straight from the browser to FormSubmit (formsubmit.co), which emails it
// to FORM_INBOX. No API key is needed. The very first submission triggers a one-time activation
// email to that inbox: click "Activate Form" in it, and every submission after that is delivered.

export const FORM_INBOX = 'marketing@nuage-digital.com';
const ENDPOINT = `https://formsubmit.co/ajax/${FORM_INBOX}`;

// Testing aid: logs every submission and the reply in the browser console.
// Set to false once the form has been tested and approved.
export const LOG_FORM_SUBMISSIONS = true;

const LIMITS = { name: 120, company: 160, email: 200, phone: 60, service: 80, quantity: 200, message: 5000, source: 40 };
const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').trim().slice(0, max);

export async function submitQuote(data = {}) {
  // Spam trap: real visitors never see or fill the "website" field.
  if (clean(data.website, 200)) return { ok: true, status: 200 };

  const d = Object.fromEntries(Object.entries(LIMITS).map(([k, max]) => [k, clean(data[k], max)]));
  const fields = [];
  if (!d.name) fields.push('name');
  if (!d.company) fields.push('company');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) fields.push('email');
  if (fields.length) return { ok: false, status: 400, error: 'Please check the highlighted fields.', fields };

  const payload = {
    Name: d.name,
    Company: d.company,
    email: d.email, // FormSubmit uses this as the Reply-To address
    Phone: d.phone || '-',
    Service: d.service || '-',
    'Quantity / timeline': d.quantity || '-',
    Message: d.message || '-',
    Form: d.source || 'form',
    Page: location.pathname,
    'Submitted at': new Date().toISOString(),
    _subject: `Quote request: ${d.service || 'General'} · ${d.company}`,
    _template: 'table',
    _captcha: 'false',
  };

  if (LOG_FORM_SUBMISSIONS) {
    console.groupCollapsed(`[RealDeal IT] Form submission (${payload.Form})`);
    console.table(payload);
    console.groupEnd();
  }

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    const ok = res.ok && String(json.success) === 'true';
    if (LOG_FORM_SUBMISSIONS) console.log('[RealDeal IT] FormSubmit response:', res.status, json);
    return ok ? { ok: true, status: res.status } : { ok: false, status: res.status, error: json.message || 'The message could not be sent.' };
  } catch (error) {
    if (LOG_FORM_SUBMISSIONS) console.error('[RealDeal IT] FormSubmit request failed:', error);
    return { ok: false, status: 0, error: String(error) };
  }
}
