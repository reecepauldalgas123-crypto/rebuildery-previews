(function(){
const PHONE='023 9257 1417', TEL='tel:02392571417', EMAIL='enquiries@arcadiaservices.co.uk';
const I={
bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>',
fire:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.4 1.4 1.3 2.8 2.5 2.8z"/></svg>',
shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
net:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-4h14v4M12 8v4"/></svg>',
sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
test:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/></svg>',
plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8z"/></svg>'
};
I.flame='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c4 0 7-2.7 7-7 0-3.5-2.4-6.3-4.2-8.3-.4 2-1.6 3.4-2.8 3.9C12.6 7.6 11.4 4.4 9 2c.2 3.2-1.4 5.3-2.9 7.3C5 10.8 5 12.6 5 15c0 4.3 3 7 7 7z"/></svg>';
I.drop='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7 6.3 8.4a8 8 0 1 0 11.4 0z"/></svg>';
I.wrench='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg>';
I.snow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/></svg>';
I.cal='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
I.clock='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';
I.van='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>';
window.ICONS=I;
const SERVICES=[
['Annual servicing','cal','Servicing for oil, natural gas and LPG appliances, keeping boilers and plant safe and efficient.'],
['Planned maintenance contracts','test','Preventative planned maintenance (PPM) and mechanical servicing to suit your property.'],
['Reactive repairs, 24 hours','clock','Commercial and domestic breakdown repairs, with a 24 hour emergency call out line.'],
['Boilers, plant and hot water','flame','Heating and domestic hot water boilers, heating plant and plumbing equipment.'],
['Air conditioning','snow','A.C. installation, servicing and repair.'],
['Water treatment','drop','System flushing, chlorination and dosing.']
];
window.SERVICES=SERVICES;
const page=document.body.dataset.page;
const nav=[['index.html','Home','home'],['services.html','Services','services'],['sectors.html','Who we work for','sectors'],['contact.html','Contact','contact']];
const banner='<div class="preview-banner"><strong>Concept preview by Rebuildery.</strong> Not the official Arcadia Heating &amp; Plumbing website.</div>';
const header=`<header class="site"><div class="wrap"><a class="logo" href="index.html" aria-label="Arcadia Heating and Plumbing home"><span class="logo-mark">${I.flame}</span><span class="logo-text">Arcadia<small>Heating &amp; Plumbing</small></span></a><nav class="main" id="nav">${nav.map(n=>`<a href="${n[0]}"${n[2]===page?' aria-current="page"':''}>${n[1]}</a>`).join('')}</nav><div class="hdr-cta"><a class="btn btn-amber" href="${TEL}">${I.phone}${PHONE}</a><button class="menu-btn" aria-label="Open menu" aria-expanded="false">${I.menu}</button></div></div></header>`;
const footer=`<footer class="site"><div class="wrap"><div class="cols"><div><a class="logo" href="index.html"><span class="logo-mark">${I.flame}</span><span class="logo-text" style="color:#fff">Arcadia<small>Heating &amp; Plumbing</small></span></a><p style="margin-top:16px;max-width:360px">Reactive and planned maintenance for commercial heating, hot water and plumbing systems, from Clanfield in Hampshire to sites across the country.</p></div><div><h4>Pages</h4><ul>${nav.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}</ul></div><div><h4>Get in touch</h4><ul><li><a href="${TEL}">${PHONE}</a></li><li><a href="mailto:${EMAIL}">${EMAIL}</a></li><li>Banella, 53 Chalton Lane, Clanfield, Waterlooville, Hampshire PO8 0PP</li></ul></div></div><div class="base"><span>&copy; ${new Date().getFullYear()} Arcadia Heating &amp; Plumbing Services Ltd. Registered in England and Wales, company no. 04179318.</span><span>24 hour emergency line: 023 9257 1417</span></div></div></footer><a class="float-call" href="${TEL}">${I.phone}Call us</a>`;
document.body.insertAdjacentHTML('afterbegin',banner+header);
document.body.insertAdjacentHTML('beforeend',footer);
const mb=document.querySelector('.menu-btn'),nv=document.getElementById('nav');
mb.addEventListener('click',()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
document.querySelectorAll('[data-services]').forEach(el=>{el.innerHTML=SERVICES.map(s=>`<div class="card reveal"><div class="ic">${I[s[1]]}</div><h3>${s[0]}</h3><p>${s[2]}</p></div>`).join('')});
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=I[el.dataset.icon]||''});
document.querySelectorAll('a[data-tel]').forEach(a=>{a.href=TEL});
const f=document.querySelector('form.enq');
if(f)f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.ok').style.display='block';f.querySelector('button').disabled=true});
const fb=document.querySelectorAll('.filter button');
fb.forEach(b=>b.addEventListener('click',()=>{fb.forEach(x=>x.classList.remove('on'));b.classList.add('on');const c=b.dataset.f;document.querySelectorAll('.pitem').forEach(p=>{p.style.display=(c==='all'||p.dataset.c===c)?'':'none'})}));
const els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e))}else els.forEach(e=>e.classList.add('in'));
})();
