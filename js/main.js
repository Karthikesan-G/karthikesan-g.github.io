/* ── BOOT ── */
document.documentElement.setAttribute('data-theme', CONFIG.defaultTheme);

document.getElementById('navLogo').innerHTML = CONFIG.nameShort.slice(0,-1)+'<span class="dot">.</span>';
document.getElementById('navLinks').innerHTML =
  ['about','experience','projects','skills','certifications','contact']
  .map(s=>`<li><a href="#${s}">${s}</a></li>`).join('');
document.getElementById('navCv').href = CONFIG.cvPath;

const [first,...rest] = CONFIG.name.split(' ');
document.getElementById('heroName').innerHTML = `${first}<br><span class="accent">${rest.join(' ')}</span>`;
if(!CONFIG.available) document.getElementById('heroBadge').style.display='none';

/* Role switcher */
const roleText = document.getElementById('heroRoleText');
let roleIdx = 0;
roleText.textContent = CONFIG.roles[0];
setInterval(()=>{
  roleText.classList.add('is-exiting');
  setTimeout(()=>{
    roleIdx=(roleIdx+1)%CONFIG.roles.length;
    roleText.classList.remove('is-exiting');
    roleText.classList.add('is-entering');
    roleText.textContent=CONFIG.roles[roleIdx];
    requestAnimationFrame(()=>roleText.classList.remove('is-entering'));
  },250);
},2400);

document.getElementById('heroTagline').textContent = CONFIG.tagline;
document.getElementById('heroStack').innerHTML = CONFIG.stack.map(s=>`<span class="h-pill">${s}</span>`).join('');

/* ── CUSTOM CURSOR ── */
(function(){
  const dot  = document.getElementById('curDot');
  const ring = document.getElementById('curRing');
  let rx=0,ry=0,ax=0,ay=0;

  document.addEventListener('mousemove',e=>{
    ax=e.clientX; ay=e.clientY;
    dot.style.transform=`translate(${ax}px,${ay}px)`;
  },{passive:true});

  (function loop(){
    rx+=(ax-rx)*.12; ry+=(ay-ry)*.12;
    ring.style.transform=`translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();

  const hoverEls='a,button,.sk-pill,.h-pill,.proj,.cert-card,.soc-btn,.logo-badge';
  document.addEventListener('mouseover',e=>{ if(e.target.closest(hoverEls)) document.body.classList.add('cur-hover'); });
  document.addEventListener('mouseout',e=>{ if(e.target.closest(hoverEls)) document.body.classList.remove('cur-hover'); });
  document.addEventListener('mousedown',()=>document.body.classList.add('cur-click'));
  document.addEventListener('mouseup',()=>document.body.classList.remove('cur-click'));
})();

/* ── ABOUT ── */
document.getElementById('aboutExperience').textContent =
`I'm a Software Engineer with ${TOTAL_EXPERIENCE} years of experience designing robust ETL pipelines, automating large-scale data workflows, and migrating legacy systems to modern cloud infrastructure.`;

document.getElementById('aLinks').innerHTML=`
  <a href="${CONFIG.linkedin}" target="_blank" class="a-link"><span>LinkedIn</span><span>↗</span></a>
  <a href="${CONFIG.github}"   target="_blank" class="a-link"><span>GitHub</span><span>↗</span></a>
  <a href="mailto:${CONFIG.email}" class="a-link"><span>${CONFIG.email}</span><span>↗</span></a>`;

document.getElementById('stats').innerHTML=CONFIG.stats.map(s=>`
  <div class="stat">
    <span class="stat-n" data-target="${s.number}" data-suffix="${s.suffix}" data-decimals="${s.decimals}">0${s.suffix}</span>
    <span class="stat-l">${s.label}</span>
  </div>`).join('');

function animateCounter(el){
  const target=parseFloat(el.dataset.target),suffix=el.dataset.suffix,decimals=parseInt(el.dataset.decimals);
  const dur=1400,start=performance.now(),ease=t=>1-Math.pow(1-t,3);
  (function step(now){ const p=Math.min((now-start)/dur,1); el.textContent=(ease(p)*target).toFixed(decimals)+suffix; if(p<1)requestAnimationFrame(step); })(performance.now());
}

/* ── EXPERIENCE ── */
document.getElementById('expList').innerHTML=CONFIG.experience.map(e=>`
  <div class="exp reveal">
    <div class="exp-meta">${e.date}<br>${e.location}</div>
    <div>
      <div class="exp-co">${e.company}</div>
      <div class="exp-ro">${e.role}</div>
      ${e.client?`<span class="exp-cl">${e.client}</span>`:''}
      <ul class="exp-ul">${e.bullets.map(b=>`<li>${b}</li>`).join('')}</ul>
    </div>
    <div class="milestone-road">
      ${e.milestones.map(m=>`
        <div class="ms-item type-${m.type}">
          <div class="ms-year">${m.year}</div>
          <div class="ms-label">${m.label}</div>
        </div>`).join('')}
    </div>
  </div>`).join('');

/* ── PROJECTS ── */
document.getElementById('projGrid').innerHTML=CONFIG.projects.map(p=>`
  <div class="proj reveal">
    <div class="proj-n">${p.num}</div>
    <div class="proj-name">${p.name}</div>
    <div class="proj-desc">${p.desc}</div>
    <div class="proj-tags">${p.tags.map(t=>`<span class="p-tag">${t}</span>`).join('')}</div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-top:1rem">
      ${p.type==='company'
        ? `<span style="font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.08em;color:var(--text-muted);border:1px solid var(--border);padding:.15rem .5rem">⚡ Company Project</span>`
        : `<span style="font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.08em;color:var(--accent);border:1px solid rgba(var(--accent-rgb),.3);padding:.15rem .5rem">◈ Personal Project</span>`}
      ${p.link?`<a href="${p.link}" target="_blank" style="font-family:'JetBrains Mono',monospace;font-size:.6rem;color:var(--accent);text-decoration:none;letter-spacing:.06em">View →</a>`:''}
    </div>
  </div>`).join('');

/* ── SKILLS ── */
document.getElementById('skGrid').innerHTML=CONFIG.skills.map(g=>`
  <div class="sk-group">
    <div class="sk-grp-name">${g.group}</div>
    <div class="sk-pills">${g.items.map(item=>`<span class="sk-pill">${item}</span>`).join('')}</div>
  </div>`).join('');

/* ── CERTIFICATIONS ── */
document.getElementById('certGrid').innerHTML=CONFIG.certifications.map(c=>`
  <div class="cert-card">
    <div class="cert-card-name">
      <span>${c.name}</span>
      ${c.link?`<a href="${c.link}" target="_blank" class="cert-card-link">↗ verify</a>`:''}
    </div>
    <div class="cert-card-issuer">${c.issuer}</div>
  </div>`).join('');

/* ── CONTACT ICONS ── */
const icons = {
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
      stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="2" y="9" width="4" height="12"
      stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="4" cy="4" r="2"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
      stroke-linecap="round" stroke-linejoin="round"/>
    <polyline points="22,6 12,13 2,6"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
      stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.978-1.355A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"
      stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`
};
const waNumber = CONFIG.phone.replace(/\D/g,''); /* strips non-digits */
document.getElementById('socialIcons').innerHTML=`
  <a href="${CONFIG.github}" target="_blank" class="soc-btn" title="GitHub">${icons.github}</a>
  <a href="${CONFIG.linkedin}" target="_blank" class="soc-btn" title="LinkedIn">${icons.linkedin}</a>
  <a href="mailto:${CONFIG.email}" class="soc-btn" title="Email">${icons.email}</a>
  <a href="tel:${CONFIG.phone.replace(/\s/g,'')}" class="soc-btn" title="Phone">${icons.phone}</a>
  <a href="https://wa.me/${waNumber}" target="_blank" class="soc-btn" title="WhatsApp">${icons.whatsapp}</a>`;

/* ── CONTACT FORM ── */
document.getElementById('contactForm').addEventListener('submit',async function(e){
  e.preventDefault();
  const status=document.getElementById('cfStatus'),btn=this.querySelector('.cf-submit');
  btn.textContent='Sending...'; btn.style.opacity='.6'; status.textContent='';
  try{
    const res=await fetch(`https://formspree.io/f/${CONFIG.formspreeId}`,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(this)});
    if(res.ok){ status.textContent="✓ Message sent. I'll get back to you soon."; this.reset(); }
    else{ status.textContent='✕ Something went wrong. Try emailing directly.'; status.style.color='#e05'; }
  }catch{ status.textContent='✕ Network error. Try emailing directly.'; status.style.color='#e05'; }
  btn.textContent='Send Message →'; btn.style.opacity='1';
});

/* ── THEME ── */
document.getElementById('themeBtn').addEventListener('click',()=>{
  const t=document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme',t==='dark'?'light':'dark');
});

/* ── SCROLL REVEAL + COUNTERS ── */
const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    e.target.querySelectorAll('[data-target]').forEach(animateCounter);
    io.unobserve(e.target);
  });
},{threshold:.1,rootMargin:'0px 0px -20px 0px'});
document.querySelectorAll('.reveal,.stagger').forEach(el=>io.observe(el));
