const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
menuToggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.textContent=open?'✕':'☰';
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
  menuToggle.textContent='☰';
}));
window.addEventListener('scroll',()=>{
  const total=document.documentElement.scrollHeight-window.innerHeight;
  const progress=total>0?(window.scrollY/total)*100:0;
  document.getElementById('progress').style.width=progress+'%';
});
document.getElementById('year').textContent=new Date().getFullYear();
