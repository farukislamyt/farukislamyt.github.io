'use strict';
(() => {
 const root=document.documentElement;
 const themeButton=document.getElementById('theme-toggle');
 const menuButton=document.getElementById('menu-toggle');
 const nav=document.getElementById('main-nav');
 try { const saved=localStorage.getItem('faruk-portfolio-theme'); if(saved==='light'||saved==='dark') root.dataset.theme=saved; } catch(_) {}
 function label(){ if(themeButton) themeButton.setAttribute('aria-label','Switch to '+(root.dataset.theme==='dark'?'light':'dark')+' theme'); }
 label();
 if(themeButton) themeButton.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('faruk-portfolio-theme',root.dataset.theme)}catch(_){}label()});
 if(menuButton&&nav){menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));menuButton.setAttribute('aria-label',open?'Open menu':'Close menu');nav.classList.toggle('is-open',!open)});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Open menu')}));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){nav.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');menuButton.focus()}})}
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
 const progress=document.getElementById('scroll-progress');
 function updateProgress(){if(!progress)return;const max=root.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%'}
 if(progress){updateProgress();window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress)}
 const counters=document.querySelectorAll('[data-count]');
 function animateCounter(el){if(el.dataset.done)return;el.dataset.done='1';const target=Number(el.dataset.count);const prefix=el.dataset.prefix||'';const suffix=el.dataset.suffix||'';const start=performance.now();const duration=1250;function frame(now){const p=Math.min((now-start)/duration,1);const eased=1-Math.pow(1-p,3);el.textContent=prefix+Math.round(target*eased).toLocaleString()+suffix;if(p<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}
 const items=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');if(e.target.matches('[data-count]'))animateCounter(e.target);e.target.querySelectorAll('[data-count]').forEach(animateCounter);observer.unobserve(e.target)}}),{threshold:.12});items.forEach(i=>observer.observe(i));counters.forEach(c=>observer.observe(c))}else{items.forEach(i=>i.classList.add('is-visible'));counters.forEach(c=>animateCounter(c))}
 if('serviceWorker'in navigator&&location.protocol==='https:')window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(e=>console.warn('Service worker registration failed:',e)));
})();
