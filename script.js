
/* CURSOR */
const dot=document.getElementById('cdot'),ring=document.getElementById('cring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;dot.style.left=mx+'px';dot.style.top=my+'px';});
(function ar(){rx+=(mx-rx)*.1;ry+=(my-ry)*.1;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(ar);})();
document.querySelectorAll('a,button,.spill-s,.pcard,.acard').forEach(el=>{
  el.addEventListener('mouseenter',()=>{dot.style.width='14px';dot.style.height='14px';ring.style.width='56px';ring.style.height='56px';ring.style.opacity='.7';});
  el.addEventListener('mouseleave',()=>{dot.style.width='8px';dot.style.height='8px';ring.style.width='40px';ring.style.height='40px';ring.style.opacity='.4';});
});

/* THEME */
let theme=localStorage.getItem('theme')||'dark';
document.documentElement.setAttribute('data-theme',theme);
document.getElementById('ticon').textContent=theme==='dark'?'☀️':'🌙';
document.getElementById('themeBtn').addEventListener('click',()=>{
  theme=theme==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',theme);
  localStorage.setItem('theme',theme);
  document.getElementById('ticon').textContent=theme==='dark'?'☀️':'🌙';
});

/* TYPEWRITER */
const phrases=['Open to opportunities','Full Stack Developer','MERN Stack Enthusiast','Building cool stuff 🚀'];
let pi=0,ci=0,del=false;
const tel=document.getElementById('typeEl');
function type(){
  const w=phrases[pi];
  if(!del){tel.textContent=w.slice(0,++ci);if(ci===w.length){del=true;setTimeout(type,1600);return;}}
  else{tel.textContent=w.slice(0,--ci);if(ci===0){del=false;pi=(pi+1)%phrases.length;}}
  setTimeout(type,del?45:85);
}
type();

/* COUNTER */
function animCount(el,target,dur=1500){
  const s=performance.now();
  (function u(n){
    const p=Math.min((n-s)/dur,1),e=1-Math.pow(1-p,3);
    el.textContent=Math.round(e*target)+'+';
    if(p<1)requestAnimationFrame(u);
  })(s);
}

/* SCROLL REVEAL */
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('on');
      e.target.querySelectorAll('[data-count]').forEach(n=>{if(!n._c){n._c=true;animCount(n,+n.dataset.count);}});
    }
  });
},{threshold:.12});
document.querySelectorAll('.rev,.rev-l,.rev-r,.stag').forEach(el=>obs.observe(el));
document.querySelectorAll('[data-count]').forEach(el=>{
  const io=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!el._c){el._c=true;animCount(el,+el.dataset.count);}},{threshold:.5});
  io.observe(el);
});

/* ACTIVE NAV */
const secs=document.querySelectorAll('section[id]');
const navAs=document.querySelectorAll('.nlinks a');
window.addEventListener('scroll',()=>{
  let cur='';
  secs.forEach(s=>{if(window.scrollY>=s.offsetTop-250)cur=s.id;});
  navAs.forEach(a=>{a.classList.toggle('active',a.getAttribute('href')==='#'+cur);});
});

/* PARALLAX ORBS */
document.addEventListener('mousemove',e=>{
  const x=(e.clientX/window.innerWidth-.5)*20,y=(e.clientY/window.innerHeight-.5)*20;
  document.querySelector('.o1').style.transform=`translate(${x*.8}px,${y*.8}px)`;
  document.querySelector('.o2').style.transform=`translate(${-x*.6}px,${-y*.6}px)`;
});
