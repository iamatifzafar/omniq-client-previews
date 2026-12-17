const menu=document.querySelector('button'),nav=document.querySelector('nav');
function toggle(open){nav.classList.toggle('show',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'Close ×':'Menu ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('show'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('show')){toggle(false);menu.focus()}});
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('enter');io.unobserve(item.target)}}));
 document.querySelectorAll('.card,.split,details').forEach(el=>io.observe(el));
}
