// Shared submit helper for the homepage quote form and the Contact page form.
// Sends the request to the /api/contact serverless function, which emails it to the sales inbox.

import { track, formDetails } from './track';

// Testing aid: logs every submission and the server's reply in the browser console.
// Set to false once the form has been tested and approved.
export const LOG_FORM_SUBMISSIONS = true;

export async function submitQuote(data) {
  const payload = { ...data, page: location.pathname, submittedAt: new Date().toISOString() };
  if (LOG_FORM_SUBMISSIONS) {
    console.groupCollapsed(`[RealDeal IT] Form submission (${payload.source || 'form'})`);
    console.table(Object.fromEntries(Object.entries(payload).filter(([k]) => k !== 'website')));
    console.log('Payload sent to /api/contact:', payload);
    console.groupEnd();
  }
  try {
    const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const json = await res.json().catch(() => ({}));
    if (LOG_FORM_SUBMISSIONS) console.log('[RealDeal IT] /api/contact response:', res.status, json);
    const ok = res.ok && json.ok !== false;
    const form = { form_name: (data.source || 'Website') + ' form', form_location: location.pathname, ...formDetails(data) };
    if (ok) track('generate_lead', form);
    else track('form_error', { ...form, error_message: 'Server error ' + res.status });
    return { ok, status: res.status, ...json };
  } catch (error) {
    if (LOG_FORM_SUBMISSIONS) console.error('[RealDeal IT] /api/contact request failed:', error);
    track('form_error', { form_name: (data.source || 'Website') + ' form', form_location: location.pathname, error_message: 'Network error' });
    return { ok: false, status: 0, error: String(error) };
  }
}
