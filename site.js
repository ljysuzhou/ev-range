const progress=document.querySelector('#progress');
const nav=document.querySelector('.navlinks');
const menu=document.querySelector('.menu-btn');
menu.addEventListener('click',()=>{let v=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',v);nav.classList.toggle('open',v)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const sections=[...document.querySelectorAll('.chapter')],links=[...nav.querySelectorAll('a')];
function update(){progress.style.width=(100*window.scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%';let active=null;for(const s of sections){if(s.getBoundingClientRect().top<=160)active=s.id;}links.forEach(a=>{let yes=a.hash==='#'+active;a.classList.toggle('active',yes);if(yes)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});}
window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const frame=e.target.querySelector('iframe');frame.addEventListener('load',()=>e.target.classList.add('loaded'),{once:true});frame.src=frame.dataset.src;observer.unobserve(e.target);}),{rootMargin:'600px 0px'});
document.querySelectorAll('.viz-stage').forEach(x=>observer.observe(x));
document.querySelectorAll('.toggle').forEach(btn=>btn.addEventListener('click',()=>{const stage=btn.closest('figure').querySelector('.viz-stage');const showing=stage.classList.toggle('static');btn.setAttribute('aria-pressed',String(showing));btn.textContent=showing?'返回交互图':'查看静态图';}));
