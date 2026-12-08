// Site analytics. Every interaction is pushed to the Google Tag Manager dataLayer
// (container GTM-WR24698Z); Tag Manager forwards it to Google Analytics 4 (G-NE476J0FTM).
// Page views on route changes are sent by GA4 itself (enhanced measurement, browser history events).

// Every event carries the same set of keys, so a value from one event never leaks into the next.
const KEYS = ['form_name', 'form_location', 'service_interest', 'error_message', 'cta_text', 'cta_location',
  'link_text', 'link_url', 'nav_location', 'service_name', 'faq_question', 'company_name', 'quantity_timeline',
  'email_domain', 'phone_provided', 'message_length', 'fields_completed', 'field_name'];

// Form details sent to Analytics. Personal details (name, full email address, phone number, message text)
// are never sent: Google's Analytics terms forbid personally identifiable information.
// The full submission is emailed to marketing@nuage-digital.com by /api/contact.
export function formDetails(d = {}) {
  const filled = Object.entries(d).filter(([k, v]) => !['website', 'source', 'page', 'submittedAt'].includes(k) && String(v || '').trim());
  return {
    service_interest: d.service || d.need,
    company_name: d.company,
    quantity_timeline: d.quantity || d.timeline,
    email_domain: (String(d.email || '').split('@')[1] || '').toLowerCase(),
    phone_provided: String(d.phone || '').trim() ? 'yes' : 'no',
    message_length: String(d.message || '').trim().length,
    fields_completed: filled.map(([k]) => k).join(','),
  };
}

export function track(event, params = {}) {
  const row = { event };
  KEYS.forEach(k => { row[k] = params[k] === undefined || params[k] === '' ? undefined : String(params[k]).slice(0, 100); });
  (window.dataLayer = window.dataLayer || []).push(row);
}

const clean = s => (s || '').replace(/\s+/g, ' ').replace(/[↗→]/g, '').trim();

// Where on the page an element sits: header, footer, breadcrumb, or the heading of its section.
function where(el) {
  if (el.closest('header')) return 'header';
  if (el.closest('footer')) return 'footer';
  if (el.closest('.crumbs')) return 'breadcrumb';
  const sec = el.closest('section');
  const h = sec && sec.querySelector('h1, h2');
  return clean(h ? h.textContent : sec?.id || 'page').slice(0, 60);
}

const formName = f => (f.id === 'quote' ? 'Homepage form' : f.classList.contains('inner-form') ? 'Contact page form' : f.id || 'form');

let started = new WeakSet();
let lastPath = '';

export function initTracking() {
  if (window.__rdTracking) return;
  window.__rdTracking = true;

  document.addEventListener('click', e => {
    const el = e.target.closest('a, button');
    if (!el || el.closest('form') && el.type === 'submit') return;
    const href = el.getAttribute('href') || '';
    const text = clean(el.textContent) || clean(el.getAttribute('aria-label'));
    const loc = where(el);
    if (href.startsWith('tel:')) return track('phone_click', { link_text: text, link_url: href, cta_location: loc });
    if (href.startsWith('mailto:')) return track('email_click', { link_text: text, link_url: href, cta_location: loc });
    let url;
    try { url = href ? new URL(href, location.href) : null; } catch { url = null; }
    if (url && url.host !== location.host) return; // outbound clicks are recorded by GA4 enhanced measurement
    const path = url ? url.pathname + url.hash : '';
    if (el.classList.contains('btn')) return track('cta_click', { cta_text: text, cta_location: loc, link_url: path });
    if (path.startsWith('/services/') && loc !== 'header' && loc !== 'footer' && loc !== 'breadcrumb') {
      const card = el.closest('article, .rd-card');
      const name = clean(card?.querySelector('h3')?.textContent) || text;
      return track('service_click', { service_name: name, link_text: text, link_url: path, cta_location: loc });
    }
    if (href.startsWith('#') && loc !== 'header') return track('nav_click', { link_text: text, link_url: path, nav_location: 'in-page' });
    if (url || el.tagName === 'BUTTON' && el.closest('header')) return track('nav_click', { link_text: text, link_url: path, nav_location: loc });
  }, true);

  // FAQ questions opened (the <details> toggle event does not bubble, so listen in the capture phase)
  document.addEventListener('toggle', e => {
    const d = e.target;
    if (d.tagName === 'DETAILS' && d.open) track('faq_open', { faq_question: clean(d.querySelector('summary')?.textContent) });
  }, true);

  // First interaction with a form, once per form per page
  document.addEventListener('focusin', e => {
    if (location.pathname !== lastPath) { started = new WeakSet(); lastPath = location.pathname; }
    const f = e.target.closest('form');
    if (!f || started.has(f) || !e.target.matches('input, select, textarea')) return;
    started.add(f);
    track('form_start', { form_name: formName(f), form_location: location.pathname });
  });

  // Each form field the visitor completes (field name only, never the value)
  document.addEventListener('change', e => {
    const el = e.target, f = el.form;
    if (!f || !el.name || el.name === 'website' || !String(el.value || '').trim()) return;
    track('form_field_complete', { form_name: formName(f), form_location: location.pathname, field_name: el.name });
  }, true);

  // Browser validation blocked a submit (Contact page form)
  let lastInvalid = 0;
  document.addEventListener('invalid', e => {
    const f = e.target.form;
    if (!f || Date.now() - lastInvalid < 500) return;
    lastInvalid = Date.now();
    track('form_error', { form_name: formName(f), form_location: location.pathname, error_message: 'Missing or invalid: ' + (e.target.name || 'field') });
  }, true);
}
