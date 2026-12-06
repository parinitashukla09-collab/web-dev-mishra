const $=s=>document.querySelector(s),hdr=$('#hdr');
const onScroll=()=>hdr.classList.toggle('solid',scrollY>40);onScroll();addEventListener('scroll',onScroll,{passive:true});
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
document.querySelectorAll('#menu a').forEach(a=>a.onclick=()=>$('#menu').classList.remove('open'));
$('#yr').textContent=new Date().getFullYear();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
e.target.querySelectorAll('[data-n]').forEach(c=>{const n=+c.dataset.n,t0=performance.now();
const f=t=>{const p=Math.min((t-t0)/1500,1);c.textContent=Math.round(n*(1-Math.pow(1-p,3)));p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)});
io.unobserve(e.target)}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const par=$('[data-par]');
if(par&&matchMedia('(hover:hover)').matches)addEventListener('mousemove',e=>{
const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
par.querySelectorAll('.pill').forEach(p=>{const d=+p.dataset.depth||10;p.style.transform=`translate(${x*d}px,${y*d}px)`})});

const WA='919415638886',go=t=>open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,'_blank','noopener');
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));
document.querySelectorAll('.pc').forEach(c=>{const s=b.dataset.f==='all'||c.dataset.c===b.dataset.f;c.classList.toggle('hide',!s);if(s){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}})});
document.querySelectorAll('.ask').forEach(b=>b.onclick=()=>go(`Namaste, is ${b.dataset.p} available at Mishra Ayurvedic Pharmacy?`));
const f=$('#enq');f.onsubmit=e=>{e.preventDefault();let ok=true;
f.querySelectorAll('input,textarea').forEach(i=>{const v=i.value.trim(),bad=!v||(i.name==='p'&&!/^[0-9]{10}$/.test(v));i.classList.toggle('bad',bad);if(bad)ok=false});
const m=$('#msg');if(!ok){m.textContent='Please fill all fields (10-digit phone).';return}
m.textContent='Opening WhatsApp…';go(`Namaste, I am ${f.n.value.trim()} (${f.p.value.trim()}).\n${f.m.value.trim()}`);f.reset()};
const st=$('#open'),t=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})),mins=t.getHours()*60+t.getMinutes(),isOpen=mins>=660&&mins<1170;
st.textContent=isOpen?'● Open now – until 7:30 PM':'● Closed now – opens 11 AM';st.className='status '+(isOpen?'o':'c');
const up=$('#up');addEventListener('scroll',()=>up.classList.toggle('show',scrollY>600),{passive:true});up.onclick=()=>scrollTo({top:0,behavior:'smooth'});

const MAPQ='Hotel NC, Leader Road, Johnston Ganj, Prayagraj, Uttar Pradesh 211003';
$('#dir').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(MAPQ);
const ADDR='Mishra Ayurvedic Pharmacy, 10/9, Opposite Hotel NC, Near Johnston Ganj Chauraha, Leader Road, Prayagraj - 211003, Uttar Pradesh';
const cp=(t,b,l)=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{}).finally(()=>{b.textContent='Copied ✓';setTimeout(()=>b.textContent=l,1800)})};
let cat='all';const q=$('#psearch');
const filt=()=>{const s=q.value.trim().toLowerCase();let n=0;document.querySelectorAll('.pc').forEach(c=>{const ok=(cat==='all'||c.dataset.c===cat)&&c.dataset.s.includes(s);c.classList.toggle('hide',!ok);if(ok){n++;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}});$('#none').hidden=n>0};
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{cat=b.dataset.f;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));filt()});
q.oninput=filt;
const pick=(id,fn)=>document.querySelectorAll('#'+id+' button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#'+id+' button').forEach(x=>x.classList.toggle('on',x===b));fn&&fn(b)});
pick('etype');pick('ctype');
const fm=$('#enq');fm.m.oninput=()=>$('#cnt').textContent=fm.m.value.length+' / 300';
fm.p.oninput=()=>fm.p.value=fm.p.value.replace(/\D/g,'');
fm.onsubmit=e=>{e.preventDefault();let ok=true;
[fm.n,fm.p,fm.m].forEach(i=>{const v=i.value.trim(),bad=!v||(i===fm.p&&!/^[0-9]{10}$/.test(v));i.classList.toggle('bad',bad);if(bad)ok=false});
const m=$('#msg');if(!ok){m.textContent='Please fill your name, a 10-digit phone and a message.';return}
const ty=document.querySelector('#etype .on').textContent.trim(),ct=document.querySelector('#ctype .on').dataset.v;
go(`Namaste, I am ${fm.n.value.trim()} (${fm.p.value}).\nEnquiry: ${ty}\nBrand: ${fm.b.value}\nPlease ${ct==='Call'?'call':'WhatsApp'} me between ${fm.t.value}.\n\n${fm.m.value.trim()}`);
m.textContent='';fm.classList.add('sent')};
$('#again').onclick=()=>{fm.reset();$('#cnt').textContent='0 / 300';fm.classList.remove('sent')};
const cm=$('#callm'),shut=()=>cm.hidden=true;
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');
if(a&&!a.closest('#callm')&&matchMedia('(hover:hover) and (pointer:fine)').matches){e.preventDefault();cm.hidden=false}
if(e.target===cm)shut()});
$('#mx').onclick=shut;addEventListener('keydown',e=>e.key==='Escape'&&shut());
$('#cpn').onclick=e=>cp('9415638886',e.target,'Copy number');

const tryImg=(src,ok)=>{const i=new Image();i.onload=()=>ok(i);i.src=src};
document.querySelectorAll('[data-img]').forEach(el=>tryImg('p-'+el.dataset.img+'.png',i=>{el.innerHTML='';i.className='pimg';i.alt='';el.appendChild(i)}));

document.querySelectorAll('.pc').forEach(c=>{const k=c.querySelector('[data-logo]').dataset.logo,src=(window.LOGOS||{})[k]||'logo-'+k+'.png',p=c.querySelector('.pic');
tryImg(src,i=>{if(p.querySelector('.pimg'))return;p.innerHTML='';p.classList.add('lgpic');i.alt=k;p.appendChild(i)})});
