import React,{useEffect,useRef} from 'react';
const counts={server:125,laptop:125,globe:169,services:169};
export default function FrameSequence({sequence}){
 const host=useRef(null),canvas=useRef(null);
 useEffect(()=>{
  const el=host.current, c=canvas.current, ctx=c.getContext('2d'); if(!ctx)return;
  const media=matchMedia('(prefers-reduced-motion: reduce)'); if(media.matches)return;
  let active=true, raf=0, observer, started=false, target=0,current=0,last=-1, previous=0; const count=counts[sequence], images=new Map(); let loading=0; const max=5;
  const url=i=>`/service-motion/${sequence}/${String(i+1).padStart(3,'0')}.webp`;
  function load(i){if(images.has(i)||loading>=max)return; const img=new Image(); images.set(i,img); loading++; img.onload=img.onerror=()=>{loading--; if(active) schedule();}; img.src=url(i);}
  function schedule(){if(active&&!raf)raf=requestAnimationFrame(tick);}
  function tick(now){raf=0;if(!active||media.matches)return;const track=el.closest(".cinema-track"); const banner=el.closest(".cinema-banner"); const rect=track.getBoundingClientRect(); const top=parseFloat(getComputedStyle(banner).top)||0; const range=Math.max(1,track.offsetHeight-banner.offsetHeight); target=Math.max(0,Math.min(1,(top-rect.top)/range))*(count-1);const dt=previous?Math.min(50,now-previous):16;previous=now;current+=(target-current)*(1-Math.exp(-dt/110));if(Math.abs(target-current)<.15)current=target; const index=Math.round(current); if(started){for(let d=0;d<12;d++){for(const i of [index+d,index-d,Math.round(target)+d])if(i>=0&&i<count)load(i);} for(let i=0;i<count&&loading<max;i++)load(i);let best=-1;for(const [i,img] of images)if(img.complete&&img.naturalWidth&&(best<0||Math.abs(i-index)<Math.abs(best-index)))best=i;if(best>=0&&best!==last){const img=images.get(best);if(c.width!==img.naturalWidth||c.height!==img.naturalHeight){c.width=img.naturalWidth;c.height=img.naturalHeight;}ctx.drawImage(img,0,0);c.classList.add('frame-ready');last=best;}}track.style.setProperty("--frame-progress",String(current/(count-1)));if(Math.abs(target-current)>.15)schedule();}
  observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){started=true;schedule();observer.disconnect();}},{rootMargin:'300px'});observer.observe(el);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);return()=>{active=false;cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);for(const img of images.values()){img.onload=null;img.onerror=null;}};
 },[sequence]);
 return <div className="frame-sequence" ref={host}><img className="sequence-poster" src={sequence==='services'?'/service-motion/services/001.webp':`/service-motion/${sequence}-poster.webp`} alt=""/><canvas ref={canvas} aria-hidden="true"/></div>;
}
