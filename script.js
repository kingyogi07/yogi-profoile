const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- smooth scroll (Lenis) ---------- */
let lenis;
if(!prefersReduced && window.Lenis){
  lenis = new Lenis({ duration: 0.6, smoothWheel:true, smoothTouch:false });
  function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  lenis.on('scroll', ()=>{ if(window.ScrollTrigger) ScrollTrigger.update(); });
  gsap.ticker.add((time)=>{ lenis.raf(time*1000); });
  gsap.ticker.lagSmoothing(0);
} else {
  document.documentElement.style.scrollBehavior='smooth';
}

/* anchor links -> lenis scrollTo */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id=a.getAttribute('href');
    if(id.length>1){
      e.preventDefault();
      const target=document.querySelector(id);
      if(target){
        if(lenis) lenis.scrollTo(target,{offset:-20});
        else target.scrollIntoView({behavior:'smooth'});
      }
    }
  });
});

/* ---------- loader ---------- */
const loader=document.getElementById('loader');
const loadText=document.getElementById('loadText');
const loadPct=document.getElementById('loadPct');
const messages=['INITIALIZING SYSTEM','LOADING SECURITY MODULES','ESTABLISHING CONNECTION','DECRYPTING INTERFACE'];
let mi=0;
const msgInt=setInterval(()=>{ mi=(mi+1)%messages.length; loadText.textContent=messages[mi]; },420);
let pct=0;
const pctInt=setInterval(()=>{
  pct+=Math.random()*18;
  if(pct>=100){pct=100; clearInterval(pctInt); clearInterval(msgInt);}
  loadPct.textContent=Math.floor(pct)+'%';
},160);
window.addEventListener('load', ()=>{
  setTimeout(()=>{
    loader.classList.add('hide');
    playHeroIntro();
  }, 1400);
});

/* ---------- hero intro animation ---------- */
function playHeroIntro(){
  const tl=gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('.hero-title .line span',{y:'0%',duration:1,stagger:0.15})
    .to('.portrait-card',{opacity:1,scale:1,duration:1},'-=0.7')
    .to('.hero-sub',{opacity:1,y:0,duration:.8},'-=0.5')
    .to('.hero-ctas',{opacity:1,y:0,duration:.8},'-=0.5');
}
gsap.set('.portrait-card',{opacity:0,scale:.92});
gsap.set('.hero-sub',{y:14});
gsap.set('.hero-ctas',{y:14});

/* ---------- portrait mouse parallax ---------- */
const portraitCard=document.getElementById('portraitCard');
document.querySelector('.hero-portrait-wrap').addEventListener('mousemove', e=>{
  const r=portraitCard.getBoundingClientRect();
  const px=(e.clientX-r.left)/r.width-0.5;
  const py=(e.clientY-r.top)/r.height-0.5;
  gsap.to(portraitCard,{rotateY:px*16,rotateX:-py*16,duration:.6,ease:'power2.out'});
});
document.querySelector('.hero-portrait-wrap').addEventListener('mouseleave', ()=>{
  gsap.to(portraitCard,{rotateY:0,rotateX:0,duration:.8,ease:'power2.out'});
});

/* wid-card glow follow */
document.querySelectorAll('.wid-card').forEach(card=>{
  card.addEventListener('mousemove', e=>{
    const r=card.getBoundingClientRect();
    card.style.setProperty('--mx',(e.clientX-r.left)+'px');
    card.style.setProperty('--my',(e.clientY-r.top)+'px');
  });
});

/* ---------- particles canvas ---------- */
const canvas=document.getElementById('particles');
const ctx=canvas.getContext('2d');
let W,H,particles=[];
function resize(){ W=canvas.width=canvas.offsetWidth; H=canvas.height=canvas.offsetHeight; }
window.addEventListener('resize', resize);
resize();
const N=prefersReduced?0:70;
for(let i=0;i<N;i++){
  particles.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+0.3,vy:Math.random()*0.25+0.05,a:Math.random()*0.5+0.15});
}
function drawParticles(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='rgba(63,224,255,1)';
  particles.forEach(p=>{
    ctx.globalAlpha=p.a;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    p.y-=p.vy; if(p.y<0){p.y=H; p.x=Math.random()*W;}
  });
  ctx.globalAlpha=1;
  requestAnimationFrame(drawParticles);
}
drawParticles();

/* ---------- terminal ticker content ---------- */
const tickerItems=['SYSTEM INITIALIZED','SECURITY MODE: <b>ACTIVE</b>','NETWORK STATUS: <b>MONITORED</b>','FORENSICS MODULE: <b>READY</b>','THREAT ANALYSIS: <b>ACTIVE</b>','DIGITAL INVESTIGATION: <b>ONLINE</b>'];
const tickerTrack=document.getElementById('tickerTrack');
[...tickerItems,...tickerItems,...tickerItems].forEach(t=>{
  const el=document.createElement('div'); el.className='ticker-item'; el.innerHTML=t; tickerTrack.appendChild(el);
});

/* ---------- skills data ---------- */
const skillsData=[
  ['Kali Linux','security'],['Nmap','security'],['Wireshark','security'],['Burp Suite','security'],
  ['Metasploit Framework','security'],['Network Security','security'],['Vulnerability Assessment','security'],
  ['Security Testing','security'],['Threat Analysis','security'],['Web Security','security'],
  ['Ethical Hacking','security'],['Digital Security','security'],
  ['Cyber Forensics','forensics'],['Digital Investigation','forensics'],['Digital Evidence Analysis','forensics'],
  ['Forensic Tools','forensics'],['Incident Investigation','forensics'],['OSINT','forensics'],
  ['Malware Analysis Fundamentals','forensics'],['File & System Analysis','forensics'],
  ['Linux','development'],['Networking','development'],['TCP/IP','development'],['DNS','development'],
  ['HTTP/HTTPS','development'],['SQL','development'],['SQL Injection Concepts','development'],
  ['Python','development'],['Git / GitHub','development'],
  ['AI Prompt Engineering','ai'],['AI-assisted Development','ai'],['AI Website Creation','ai'],
  ['Front-End Development','ai'],['HTML','ai'],['CSS','ai'],['JavaScript','ai'],['React','ai'],
  ['UI/UX Design','ai'],['Figma','ai'],['Vibe Coding / AI-assisted Coding','ai']
];
const skillsGrid=document.getElementById('skillsGrid');
skillsData.forEach(([name,cat])=>{
  const bars=Array.from({length:4},(_,i)=>`<i class="${i<3?'on':''}"></i>`).join('');
  const chip=document.createElement('div');
  chip.className='skill-chip'; chip.dataset.cat=cat;
  chip.dataset.hide='1';
  chip.innerHTML=`<span>${name}</span><span class="sig">${bars}</span>`;
  skillsGrid.appendChild(chip);
});
document.querySelectorAll('[data-filter]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f=btn.dataset.filter;
    document.querySelectorAll('.skill-chip').forEach(chip=>{
      chip.dataset.hide = (f!=='all' && chip.dataset.cat!==f) ? '1' : '0';
    });
  });
});

/* ---------- tools marquee ---------- */
const tools=['KALI LINUX','NMAP','WIRESHARK','BURP SUITE','METASPLOIT','LINUX','PYTHON','SQL','GIT','GITHUB','FIGMA','REACT','JAVASCRIPT','AI TOOLS'];
const toolsTrack=document.getElementById('toolsTrack');
[...tools,...tools].forEach(t=>{
  const el=document.createElement('div'); el.className='tool-chip'; el.textContent=t; toolsTrack.appendChild(el);
});

/* ---------- forensics hex row ---------- */
const hexRow=document.getElementById('hexRow');
let hexStr='';
for(let i=0;i<300;i++){ hexStr += Math.floor(Math.random()*255).toString(16).padStart(2,'0').toUpperCase()+' '; }
hexRow.textContent=hexStr;

/* ---------- modals ---------- */
document.querySelectorAll('[data-open]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    e.stopPropagation();
    document.getElementById('modal-'+btn.dataset.open).classList.add('open');
  });
});
document.querySelectorAll('.project-card').forEach(card=>{
  card.addEventListener('click', ()=>{
    document.getElementById('modal-'+card.dataset.modal).classList.add('open');
  });
});
document.querySelectorAll('[data-close]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    e.target.closest('.modal-overlay').classList.remove('open');
  });
});
document.querySelectorAll('.modal-overlay').forEach(ov=>{
  ov.addEventListener('click', e=>{ if(e.target===ov) ov.classList.remove('open'); });
});

/* ---------- call button (no phone number provided) ---------- */
document.getElementById('callBtn').addEventListener('click', e=>{
  e.preventDefault();
  alert('Add your phone number to enable this button (tel: link).');
});

/* ---------- scroll reveals ---------- */
gsap.registerPlugin(ScrollTrigger);
document.querySelectorAll('.reveal').forEach(el=>{
  gsap.to(el,{
    opacity:1, y:0, duration:.55, ease:'power3.out',
    scrollTrigger:{ trigger:el, start:'top 88%' }
  });
});
