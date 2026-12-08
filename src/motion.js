import { submitQuote } from './submitQuote';
import { track } from './track';
export function initHome(){const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const gsap=window.gsap,ScrollTrigger=window.ScrollTrigger;const observers=[],listeners=[],urls=[];let active=true;const listen=(n,f)=>{window.addEventListener(n,f);listeners.push([n,f]);};const context=gsap?.context(()=>{
  // quote form: validates, then sends the request to /api/contact (emailed to the sales inbox)
  const form = document.getElementById('quote'), err = document.getElementById('err'), btn = form.querySelector('button[type=submit]');
  const say = (msg, ok) => { err.style.color = ok ? '#7BE6A2' : ''; err.textContent = msg; };
  form.addEventListener('input', () => { if (!btn.disabled) say(''); });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim() || !d.company.trim()) { say('Please add your name and company.'); track('form_error', { form_name: 'Homepage form', form_location: '/', error_message: 'Missing name or company' }); return; }
    if (!/^\S+@\S+\.\S+$/.test(d.email)) { say('Please enter a valid work email.'); track('form_error', { form_name: 'Homepage form', form_location: '/', error_message: 'Invalid email' }); return; }
    btn.disabled = true; const label = btn.textContent; btn.textContent = 'Sending…'; say('');
    const r = await submitQuote({ name: d.name, company: d.company, email: d.email, phone: d.phone, service: d.need, quantity: d.timeline, message: d.message, website: d.website, source: 'Homepage' });
    btn.disabled = false; btn.textContent = label;
    if (r.ok) { form.reset(); say('Thanks, your request is in. A member of our team will contact you within one business day.', true); }
    else say('Something went wrong. Please try again or email us at hello@realdealit.com.');
  });

  if (window.gsap && !reduced && matchMedia('(min-width: 761px)').matches) {
    gsap.registerPlugin(ScrollTrigger);
    const mobile = matchMedia('(max-width:760px)').matches;

    // 01 HERO: Kling footage scrubbed by scroll, copy changes in three chapters
    const HN = 121, frames = [], cv = document.getElementById('hcv'), ctx = cv.getContext('2d');
    const film = { f: 0 }; let lastDrawn = -1;
    function drawHero() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr);
      if (!W || !H) return;
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; lastDrawn = -1; }
      const want = Math.round(film.f); let idx = -1;
      for (let k = 0; k < HN && idx < 0; k++) { if (frames[want - k]) idx = want - k; else if (frames[want + k]) idx = want + k; }
      if (idx < 0 || idx === lastDrawn) return;
      lastDrawn = idx;
      const im = frames[idx], sc = Math.max(W / im.naturalWidth, H / im.naturalHeight), dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      ctx.drawImage(im, (W - dw) * (mobile ? .62 : .5), (H - dh) / 2, dw, dh);
    }
    { const seen = new Set(), order = [];
      for (const st of [40, 20, 10, 5, 2, 1]) for (let i = 0; i < HN; i += st) if (!seen.has(i)) { seen.add(i); order.push(i); }
      if (!seen.has(HN - 1)) order.push(HN - 1);
      order.forEach(i => { const im = new Image(); im.decoding = 'async'; im.onload = () => { if(!active)return; frames[i] = im; if(lastDrawn<0) drawHero(); }; im.src = `/frames/hero/${String(i + 1).padStart(3, '0')}.webp`; }); }
    listen('resize', () => { lastDrawn = -1; drawHero(); });
    const chs = gsap.utils.toArray('.chapters>div');
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom 35%', scrub: .85,
        onUpdate: s => gsap.set('#heroBar', { scaleX: s.progress }) } })
      .to(film, { f: HN - 1, duration: 9, onUpdate: drawHero }, 0)
      .to(chs[0], { autoAlpha: 0, y: -12, duration: .5 }, 2.4)
      .fromTo(chs[1], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .8 }, 3.0)
      .to(chs[1], { autoAlpha: 0, y: -30, duration: .8 }, 6.0)
      .fromTo(chs[2], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .8 }, 6.9)
      .to({}, { duration: 1.4 });

    // bands fade up
    gsap.utils.toArray('.reveal').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } }));

    // Kling clips: frame bundles scrubbed on canvas, loaded when their section gets close
    const b64url = b => { const bin = atob(b), a = new Uint8Array(bin.length); for (let j = 0; j < bin.length; j++) a[j] = bin.charCodeAt(j); const url=URL.createObjectURL(new Blob([a], { type: 'image/webp' }));urls.push(url);return url; };
    const coarse = n => { const seen = new Set(), o = []; for (const st of [16, 8, 4, 2, 1]) for (let i = 0; i < n; i += st) if (!seen.has(i)) { seen.add(i); o.push(i); } if (!seen.has(n - 1)) o.push(n - 1); return o; };
    const seqs = [];
    function makeSeq(name, canvas, fx = .5) {
      const q = { name, canvas, ctx: canvas.getContext('2d'), imgs: [], n: 1, p: 0, last: -1, started: false };
      q.load = () => {
        if (q.started) return; q.started = true;
        const first = new Image(); first.onload = () => { if (!q.imgs[0]) { q.imgs[0] = first; q.last = -1; q.draw(); } }; first.src = `/clips/${name}-first.webp`;
        fetch(`/clips/${name}.json`).then(r => r.json()).then(list => {if(!active)return;
          q.n = list.length;
          coarse(list.length).forEach(i => { const im = new Image(); im.onload = () => { if(!active)return; q.imgs[i] = im; if(q.last<0) q.draw(); }; im.src = b64url(list[i]); });
        }).catch(() => {});
      };
      q.draw = () => {
        const c = q.canvas, dpr = Math.min(devicePixelRatio || 1, 1.5), W = Math.round(c.clientWidth * dpr), H = Math.round(c.clientHeight * dpr);
        if (!W || !H) return;
        if (c.width !== W || c.height !== H) { c.width = W; c.height = H; q.last = -1; }
        const want = Math.round(q.p * (q.n - 1)); let idx = -1;
        for (let k = 0; k < q.n && idx < 0; k++) { if (q.imgs[want - k]) idx = want - k; else if (q.imgs[want + k]) idx = want + k; }
        if (idx < 0 || idx === q.last) return;
        q.last = idx;
        const im = q.imgs[idx], sc = Math.max(W / im.naturalWidth, H / im.naturalHeight), dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
        q.ctx.drawImage(im, (W - dw) * fx, (H - dh) / 2, dw, dh);
      };
      seqs.push(q); return q;
    }
    listen('resize', () => seqs.forEach(q => { q.last = -1; q.draw(); }));
    const near = (sel,list) => {const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){list.forEach(q=>q.load());o.disconnect();}}),{rootMargin:'100% 0px'});observers.push(o);o.observe(document.querySelector(sel));};

    // 02 LAPTOPS: the clip grows from a card to full bleed while the camera tracks the row
    const lapSeq = makeSeq('laptops', document.getElementById('lapCv'), mobile ? .3 : .5);
    near('#laptops', [lapSeq]);
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#laptops', start: 'top 85%', end: 'bottom 25%', scrub: .85 } })
      .fromTo('#lapMedia', { clipPath: mobile ? 'inset(16% 5% 16% 5% round 22px)' : 'inset(12% 14% 12% 14% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 3 }, 0)
      .fromTo('#lapMedia img, #lapCv', { scale: 1.12 }, { scale: 1, duration: 3 }, 0)
      .to(lapSeq, { p: 1, duration: 4.4, onUpdate: lapSeq.draw }, 0)
      .from('#lapCopy', { y: 70, autoAlpha: 0, duration: 1.3 }, 1.6)
      .to({}, { duration: .3 }, 4.1);

    // 03 ABOUT: the loading dock opens onto the city clip, dusk settles into night
    const citySeq = makeSeq('city', document.getElementById('cityCv'), .62);
    near('#about', [citySeq]);
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#about', start: 'top 85%', end: 'bottom 25%', scrub: .85 } })
      .from('#aboutCopy', { y: 60, autoAlpha: 0, duration: 1 }, 0)
      .fromTo('#aA', { scale: 1.12 }, { scale: 1, duration: 2 }, 0)
      .fromTo('#aboutFrame', { y: 60, scale: .94 }, { y: 0, scale: 1, duration: 1 }, 0)
      .fromTo('#aB', { clipPath: 'circle(0% at 50% 45%)', scale: 1.2 }, { clipPath: 'circle(120% at 50% 45%)', scale: 1, duration: 2.4, ease: 'power1.in' }, 1)
      .to(citySeq, { p: 1, duration: 3.6, onUpdate: citySeq.draw }, 1)
      .fromTo('#aB', { filter: 'brightness(1.08) saturate(1.05)' }, { filter: 'brightness(.8) saturate(1.2)', duration: 1.8 }, 2.8)
      .to({}, { duration: .2 });

    // 04 SERVICES: pinned; each step wipes in its clip and plays it through
    const shotEls = gsap.utils.toArray('.frame .shot'), steps = gsap.utils.toArray('#steps>div'), cap = document.getElementById('cap');
    const shotSeqs = shotEls.map(el => el.dataset.seq ? makeSeq(el.dataset.seq, el.querySelector('canvas')) : null);
    near('#services', shotSeqs.filter(Boolean));
    const names = ['Assess', 'Design', 'Deploy', 'Support', 'Optimise']; let cur = 0;
    // Pinned for one viewport height per step so every step (and its clip) gets its own stretch of scroll.
    // Step i owns timeline time [i, i+1); the label follows the timeline time, so it always matches the visible photo.
    const setStep = i => { if (i === cur) return; cur = i; steps.forEach((el, k) => el.classList.toggle('on', k === i)); cap.textContent = `Step ${i + 1} of ${names.length} · ${names[i]}`; };
    const svc = gsap.timeline({ defaults: { ease: 'none' },
      onUpdate: () => setStep(Math.max(0, Math.min(shotEls.length - 1, Math.floor(svc.time() + .05)))),
      scrollTrigger: { trigger: '#services', start: 'top top', end: () => '+=' + Math.round(innerHeight * shotEls.length), pin: true, pinSpacing: true, scrub: 1.2, anticipatePin: 1, invalidateOnRefresh: true } });
    shotEls.forEach((el, i) => {
      const t0 = i === 0 ? 0 : i - .35;
      svc.fromTo(el, { scale: 1.06 }, { scale: 1, duration: 1.1 }, t0);
      if (shotSeqs[i]) svc.to(shotSeqs[i], { p: 1, duration: i === 0 ? 1 : 1.3, onUpdate: shotSeqs[i].draw }, t0);
      if (i) svc.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .6, ease: 'power2.inOut' }, t0);
    });
    // hold on the last step before the section releases
    svc.to({}, { duration: .5 }, shotEls.length);

    // 05 EQUIPMENT: cards rise; photos drift inside their frames
    gsap.utils.toArray('.tile').forEach((c, i) => gsap.from(c, { y: 70, opacity: 0, duration: 1.1, ease: 'power3.out', delay: (i % 3) * .08, scrollTrigger: { trigger: c, start: 'top 94%' } }));
    gsap.from('.stat', { y: 40, opacity: 0, stagger: .08, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.stats', start: 'top 88%' } });
    gsap.utils.toArray('.pxnum').forEach(n => gsap.fromTo(n, { yPercent: 18 }, { yPercent: -18, ease: 'none', scrollTrigger: { trigger: n.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));
    gsap.utils.toArray('.deco .glow').forEach(g => gsap.fromTo(g, { yPercent: 20 }, { yPercent: -20, ease: 'none', scrollTrigger: { trigger: g.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } }));

    // industries + contact
    gsap.fromTo('.ind', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .08, duration: .9, ease: 'power3.out', clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: '.industries', start: 'top 86%' } });
    gsap.fromTo('#ctbg', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom top', scrub: true } });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }
});return ()=>{active=false;context?.revert();urls.forEach(u=>URL.revokeObjectURL(u));observers.forEach(o=>o.disconnect());listeners.forEach(([n,f])=>window.removeEventListener(n,f));};}
