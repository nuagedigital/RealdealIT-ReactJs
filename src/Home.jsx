import React,{useEffect} from 'react';
import {initHome} from './motion';
export default function Home(){useEffect(()=>initHome(),[]);return <>

<section id={"home"} className={"full"} aria-labelledby={"hero-h"}>
<div className={"media"} aria-hidden={"true"}><img src={"/frames/hero/001.webp"} alt={""} /><canvas id={"hcv"}></canvas></div>
<div className={"shade"} aria-hidden={"true"}></div>
<div className={"wrapx hero-copy"}>
<div className={"eyebrow"}>Enterprise hardware · Verified supply</div>
<div className={"chapters"}>
<div><h1 id={"hero-h"}>Built for scale.<br /><em>Delivered with certainty.</em></h1><p className={"lede"}>Genuine servers, networking equipment, workstations and laptops. Sourced with precision and delivered for enterprise teams.</p></div>
<div><p className={"h1"} style={{"margin": "0", "fontFamily": "'Inter Tight',sans-serif", "fontWeight": "600", "letterSpacing": "-.04em", "lineHeight": "1.03"}}>Genuine and<br /><em>verified.</em></p><p className={"lede"}>Every device is authentic, tested and traceable. Our engineers confirm every unit is genuine and to spec.</p></div>
<div><p className={"h1"} style={{"margin": "0", "fontFamily": "'Inter Tight',sans-serif", "fontWeight": "600", "letterSpacing": "-.04em", "lineHeight": "1.03"}}>From order<br /><em>to rack.</em></p><p className={"lede"}>Sourcing, setup, delivery and support in one place. One accountable team from purchase order to production.</p></div>
</div>
<div className={"actions"}><a className={"btn primary"} href={"#contact"}>Request equipment</a><a className={"btn secondary"} href={"#equipment"}>View equipment</a></div>
</div>
<div className={"hud"}><div className={"wrapx"}>
<div className={"steps-bar"}><div className={"lbl"}><span>Source</span><span>Verify</span><span>Deliver</span></div><div className={"track"}><i id={"heroBar"}></i></div></div>
<span className={"hint"}>SCROLL TO EXPLORE ↓</span>
</div></div>
<span className={"counter"}>01 / 06</span>
</section>

<section id={"partners"} className={"band deco-band"} aria-label={"Partners and key numbers"}>
<div className={"deco"} aria-hidden={"true"}><div className={"dots"}></div><div className={"glow"} style={{"left": "-8%", "top": "10%"}}></div></div>
<div className={"wrapx"}>
<p className={"band-title reveal"}>Sourcing from the brands that power the world's biggest tech teams</p>
<div className={"marquee"} aria-label={"Brands we source from"}>
<div className={"mq-track"}>
<span>Dell</span><span>HPE</span><span>Cisco</span><span>Lenovo</span><span>NVIDIA</span><span>Microsoft</span><span>Apple</span>
<span aria-hidden={"true"}>Dell</span><span aria-hidden={"true"}>HPE</span><span aria-hidden={"true"}>Cisco</span><span aria-hidden={"true"}>Lenovo</span><span aria-hidden={"true"}>NVIDIA</span><span aria-hidden={"true"}>Microsoft</span><span aria-hidden={"true"}>Apple</span>
</div>
</div>
<div className={"stats"}>
<div className={"stat"}><i></i><b className={"chrome"}>250+</b><span>Enterprise clients</span></div>
<div className={"stat"}><i></i><b className={"chrome"}>12k</b><span>Products available</span></div>
<div className={"stat"}><i></i><b className={"chrome"}>48h</b><span>Average deployment</span></div>
<div className={"stat"}><i></i><b className={"chrome"}>100%</b><span>Verified hardware</span></div>
</div>
</div>
</section>

<section id={"laptops"} className={"full"} aria-labelledby={"lap-h"}>
<div className={"media"} id={"lapMedia"}><img src={"/img/laptops.webp"} alt={"Rows of new business laptops being set up on office tables"} /><canvas id={"lapCv"}></canvas></div>
<div className={"wrapx over"}><div className={"box"} id={"lapCopy"}>
<div className={"eyebrow"}>Workstations &amp; laptops</div>
<h2 id={"lap-h"}>Ready for<br /><em>real work.</em></h2>
<p className={"lede"}>Equip your teams with reliable laptops and workstations. The right configurations for demanding workflows, from single devices to large deployments.</p>
<div className={"chips"}><span>Enterprise laptops</span><span>Workstations</span><span>Accessories</span></div>
<div className={"actions"}><a className={"btn primary"} href={"#contact"}>Get a quote</a></div>
</div></div>
<span className={"counter"}>02 / 06</span>
</section>

<section id={"about"} aria-labelledby={"about-h"}>
<div className={"wrapx about-grid"}>
<div className={"box"} id={"aboutCopy"}>
<div className={"eyebrow"}>About RealDeal IT</div>
<h2 id={"about-h"}>The real deal,<br /><em>from order to rack.</em></h2>
<p className={"lede"}>RealDeal IT is the hardware partner technology teams rely on when timelines are tight and stakes are high. We source genuine equipment from leading manufacturers, verify every unit and deliver it ready to deploy.</p>
<div className={"points"}>
<div><i></i><span><b>Genuine and verified.</b> Every device is authentic, tested and traceable.</span></div>
<div><i></i><span><b>Enterprise scale.</b> From ten laptops to full data center build-outs.</span></div>
<div><i></i><span><b>One accountable team.</b> Sourcing, setup, delivery and support in one place.</span></div>
</div>
<div className={"actions"}><a className={"btn secondary"} href={"/about/"}>Why RealDeal IT</a></div>
</div>
<div className={"about-frame"} id={"aboutFrame"}>
<img id={"aA"} src={"/img/dock.webp"} alt={"Shrink-wrapped pallet of IT equipment beside a delivery van"} />
<div id={"aB"}><img src={"/img/city.webp"} alt={"City skyline at dusk seen past a server rack"} /><canvas id={"cityCv"}></canvas></div>
<span className={"cap"}>From our dock to your city</span>
</div>
</div>
<span className={"counter"}>03 / 06</span>
</section>

<section id={"services"} aria-labelledby={"svc-h"}>
<div className={"deco"} aria-hidden={"true"}><div className={"dots"}></div><div className={"glow"} style={{"right": "-10%", "top": "20%"}}></div><div className={"pxnum"} style={{"right": "2%", "top": "6%"}}>04</div></div>
<div className={"wrapx svc"}>
<div className={"frame"}>
<div className={"shot"} data-seq={"warehouse"}><img src={"/img/warehouse.webp"} alt={"Warehouse racking stocked with servers and boxed laptops"} /><canvas></canvas></div>
<div className={"shot"} data-seq={"technician"}><img src={"/img/technician.webp"} alt={"Engineer testing an open server with a multimeter"} /><canvas></canvas></div>
<div className={"shot"} data-seq={"ram"}><img src={"/img/ram.webp"} alt={"Gloved hand fitting a memory module beside CPU heatsinks"} /><canvas></canvas></div>
<div className={"shot"} data-seq={"packing"}><img src={"/img/packing.webp"} alt={"Server packed into a foam-lined box for delivery"} /><canvas></canvas></div>
<span className={"cap"} id={"cap"}>Step 1 of 4 · Source</span>
</div>
<div>
<div className={"eyebrow"}>Services &amp; IT support</div>
<h2 id={"svc-h"}>From purchase order<br /><em>to production.</em></h2>
<p className={"lede"}>One partner for every step, so your team can focus on what the hardware is for.</p>
<div className={"steps"} id={"steps"}>
<div className={"on"}><b>Source</b><span>The right hardware at the right price, even when supply is tight.</span></div>
<div><b>Verify</b><span>Our engineers confirm every unit is genuine and to spec.</span></div>
<div><b>Configure</b><span>Imaging, setup and integration, so devices arrive ready to use.</span></div>
<div><b>Deliver &amp; support</b><span>On-time delivery, installation and ongoing 24/7 IT support.</span></div>
</div>
</div>
</div>
<span className={"counter"} style={{"position": "absolute"}}>04 / 06</span>
</section>

<section id={"equipment"} className={"band deco-band"} aria-labelledby={"eq-h"}>
<div className={"deco"} aria-hidden={"true"}><div className={"dots"}></div><div className={"glow"} style={{"right": "-6%", "top": "-4%"}}></div><div className={"pxnum"} style={{"left": "1%", "top": "2%"}}>05</div></div>
<div className={"wrapx"}>
<div className={"head reveal"}>
<div><div className={"eyebrow"}>Equipment catalog</div><h2 id={"eq-h"}>Everything your<br /><em>infrastructure runs on.</em></h2></div>
<p className={"lede"}>Verified products, precise specifications and dependable supply for modern enterprise infrastructure.</p>
</div>
<div className={"bento"}>
<a className={"tile t-big"} href={"#contact"}><img src={"/img/drive-bays.webp"} alt={"Rack server with hot-swap drive bays"} loading={"lazy"} /><span className={"tag"}>Compute</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Servers &amp; AI systems</b><span>High-performance compute for data centers and AI.</span></div></a>
<a className={"tile t-wide"} href={"#contact"}><img src={"/img/switch.webp"} alt={"Network switch with labelled patch cables"} loading={"lazy"} /><span className={"tag"}>Infrastructure</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Networking</b><span>Switches, routers and wireless built for uptime.</span></div></a>
<a className={"tile"} href={"#contact"}><img src={"/img/drives.webp"} alt={"Stack of enterprise hard drives on a workbench"} loading={"lazy"} /><span className={"tag"}>Infrastructure</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Storage &amp; backup</b><span>Scalable storage that keeps data safe.</span></div></a>
<a className={"tile"} href={"#contact"}><img src={"/img/desk.webp"} alt={"Business laptop on an office desk"} loading={"lazy"} /><span className={"tag"}>Compute</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Workstations &amp; laptops</b><span>Powerful devices for engineers and teams.</span></div></a>
<a className={"tile t-wide"} href={"#contact"}><img src={"/img/aisle.webp"} alt={"Data center aisle with server racks"} loading={"lazy"} /><span className={"tag"}>Infrastructure</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Power &amp; racks</b><span>UPS, PDUs, racks and cooling.</span></div></a>
<a className={"tile t-wide"} href={"#contact"}><img src={"/img/support.webp"} alt={"Desk with dual monitors and a headset"} loading={"lazy"} /><span className={"tag"}>Workplace</span><span className={"go"}><svg width={"18"} height={"18"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M7 17L17 7M8 7h9v9"}></path></svg></span><div className={"txt"}><b>Accessories &amp; AV</b><span>Monitors, peripherals and meeting rooms.</span></div></a>
</div>
<div className={"actions reveal"} style={{"justifyContent": "center", "marginTop": "44px"}}><a className={"btn primary"} href={"#contact"}>Request equipment</a><a className={"btn secondary"} href={"#contact"}>View full catalog</a></div>
</div>
</section>

<section id={"industries"} className={"band deco-band"} aria-label={"Industries we serve"}>
<div className={"deco"} aria-hidden={"true"}><div className={"dots"}></div><div className={"glow"} style={{"left": "30%", "top": "30%"}}></div></div>
<div className={"wrapx"}>
<div className={"center-head reveal"}><div className={"eyebrow"}>Industries</div><h3>Trusted where<br /><em>performance matters.</em></h3></div>
<div className={"industries"}>
<div className={"ind"}><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M8 8h2M8 12h2M8 16h2M3 21h18"}></path></svg></span><b>Big tech</b><span>Large-scale rollouts and data center supply on tight timelines.</span></div>
<div className={"ind"}><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><rect x={"6"} y={"6"} width={"12"} height={"12"} rx={"2"}></rect><path d={"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z"}></path></svg></span><b>AI &amp; research</b><span>GPU servers and high-performance compute for AI workloads.</span></div>
<div className={"ind"}><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"}></path></svg></span><b>SaaS &amp; software</b><span>Developer workstations and reliable infrastructure.</span></div>
<div className={"ind"}><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"}></path></svg></span><b>Finance</b><span>Secure, compliant hardware with full traceability.</span></div>
<div className={"ind"}><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M3 12h4l2-5 4 10 2-5h6"}></path></svg></span><b>Healthcare</b><span>Dependable devices and infrastructure for critical systems.</span></div>
</div>
<figure className={"quote reveal"}>
<span className={"qmark"} aria-hidden={"true"}>“</span>
<blockquote>RealDeal IT sourced, imaged and delivered 400 laptops to our three new offices in under two weeks. Every unit arrived tested, tagged and ready to hand out on day one.</blockquote>
<figcaption><span className={"avatar"} aria-hidden={"true"}>DR</span><span><b>Daniel Reyes</b><br />IT Director, Northfield Analytics</span></figcaption>
</figure>
</div>
</section>

<section id={"contact"} aria-labelledby={"ct-h"}>
<img className={"bgimg"} id={"ctbg"} src={"/img/aisle-walk.webp"} alt={""} loading={"lazy"} />
<div className={"deco"} aria-hidden={"true"} style={{"zIndex": "1"}}><div className={"pxnum"} style={{"right": "2%", "top": "4%"}}>06</div></div>
<div className={"wrapx ct-grid"}>
<div className={"ct-copy"}>
<div className={"eyebrow"}>Let's talk</div>
<h2 id={"ct-h"}>Ready for hardware<br /><em>you can count on?</em></h2>
<p className={"lede"}>Tell us what you need. Our team will come back with options, pricing and timelines within 24 hours.</p>
<ul className={"ct-list"}>
<li><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"}></path></svg></span><span><small>Phone</small>+1 (555) 014-2290</span></li>
<li><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><rect x={"3"} y={"5"} width={"18"} height={"14"} rx={"2"}></rect><path d={"M3 7l9 6 9-6"}></path></svg></span><span><small>Email</small>hello@realdealit.com</span></li>
<li><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><path d={"M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"}></path><circle cx={"12"} cy={"10"} r={"2.5"}></circle></svg></span><span><small>Address</small>1475 S Bascom Ave, Unit 206<br />Campbell, CA 95008</span></li>
<li><span className={"ic"}><svg width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}><circle cx={"12"} cy={"12"} r={"9"}></circle><path d={"M12 7v5l3 2"}></path></svg></span><span><small>Hours</small>Monday to Friday, 9:00 to 18:00</span></li>
</ul>
<p className={"small-note"}>We reply to every request within one business day.</p>
</div>
<form className={"form"} id={"quote"} noValidate>
<div className={"form-head"}><b>Request a quote</b><span>Takes about a minute</span></div>
<label>Name<input name={"name"} autoComplete={"name"} required /></label>
<label>Company<input name={"company"} autoComplete={"organization"} required /></label>
<label>Work email<input name={"email"} type={"email"} autoComplete={"email"} required /></label>
<label>Phone<input name={"phone"} type={"tel"} autoComplete={"tel"} /></label>
<label>What do you need?<select name={"need"}><option>Servers &amp; AI systems</option><option>Networking</option><option>Storage &amp; backup</option><option>Laptops &amp; workstations</option><option>Services &amp; IT support</option><option>Other</option></select></label>
<label>Quantity / timeline<input name={"timeline"} placeholder={"200 laptops by March"} /></label>
<label className={"full-col"}>Message<textarea name={"message"} placeholder={"Specs, locations, anything we should know"}></textarea></label>
<p className={"err"} id={"err"} role={"alert"}></p>
<button className={"btn primary"} type={"submit"}>Get a quote</button>
</form>
</div>
</section>
</>;}
