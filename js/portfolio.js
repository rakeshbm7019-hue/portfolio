var FAM={lang:'Languages',core:'Core concepts',tools:'Tools & platforms',ai:'AI & data',sec:'Security & DLT'};
var SK=[
 ['Py','Python','lang',['CropGuard','Fake Email Detection','Smart Library','Tours & Travels','Blood Pressure Detector'],'My main language for ML models, web back ends and prototypes.'],
 ['Jv','Java','lang',['Coursework','Problem solving'],'Object-oriented programming and data structures in Java.'],
 ['Ht','HTML','lang',['CropGuard','Smart Library','Tours & Travels'],'Front ends for the web projects I build.'],
 ['Ec','Embedded C','lang',['Gesture Controlled Car','Blood Pressure Detector'],'Firmware for Arduino and sensor hardware.'],
 ['Ds','DSA','core',['Problem solving'],'Data structures and algorithms, the base for everything else.'],
 ['Ps','Problem Solving','core',['Hackathons','Ideathon'],'Breaking a vague problem into steps that can be built.'],
 ['Db','DBMS','core',['Smart Library','Tours & Travels'],'Structured storage for user, book and booking records.'],
 ['Oo','OOP','core',['Java','Python'],'Classes, inheritance and clean structure.'],
 ['Sq','SQL','core',['DBMS certification'],'Relational databases and queries.'],
 ['Vs','VS Code','tools',['All projects'],'Where most of my code gets written.'],
 ['Gh','GitHub','tools',['All projects'],'Version control and sharing my work.'],
 ['Ar','Arduino','tools',['Gesture Controlled Car'],'Microcontroller prototyping with RF modules and accelerometers.'],
 ['Aw','AWS','tools',['AWS Academy'],'Cloud computing fundamentals.'],
 ['Ml','Machine Learning','ai',['CropGuard','Fake Email Detection'],'Classification models that learn from data.'],
 ['Nl','NLP','ai',['Fake Email Detection'],'Analysing email content and headers to spot phishing.'],
 ['Ll','LLMs','ai',['Anthropic AI Fluency','Claude 101'],'Working with large language models and prompting.'],
 ['Ed','EDA','ai',['Exploratory Data Analysis'],'Exploring data with statistics before modelling.'],
 ['Ai','Applied AI','ai',['Intro to Applied AI','Intro to Modern AI','Vertex AI'],'Real-world AI implementation and enterprise cloud AI.'],
 ['Cy','Cyber Security','sec',['Fake Email Detection','Cyber Security cert'],'InfoSec basics and common threats.'],
 ['Dl','DLT','sec',['Hashgraph Developer'],'Distributed ledger and blockchain concepts.']
];
var PR=[
 ['CropGuard','AI / ML',['Python','Machine Learning','HTML'],'An intelligent agricultural assistant that detects crop diseases and gives actionable insights to improve crop health and yield.'],
 ['Fake Email Detection System','Cybersecurity',['Python','NLP','Machine Learning'],'A classification model that reads email content and headers to catch phishing attempts and spam, improving user cybersecurity.'],
 ['Smart Library Management System','Web + database',['Python','HTML','DBMS'],'Automates book issue, returns and fine calculation, backed by a structured database of users and books.'],
 ['Tours and Travels Management System','Web + database',['Python','HTML','DBMS'],'A booking and registration platform with package management to define, update and view itineraries.'],
 ['Gesture Controlled Car','Embedded',['Arduino','Accelerometer','RF module','Embedded C'],'A wireless robotic vehicle steered by hand movement, mapping accelerometer tilt angles to motor control.'],
 ['Blood Pressure Detector System','Embedded / health',['Python / Embedded C','Bio-sensors','LCD'],'A non-invasive prototype that filters raw pulse waves and shows systolic and diastolic pressure variations.']
];
var $=function(s,r){return (r||document).querySelector(s)};

/* skills */
var cur='all',grid=$('#grid'),det=$('#detail'),filt=$('#filters');
function showDet(i){var s=SK[i];det.innerHTML='<div class="big">'+s[0]+'</div><h3>'+s[1]+'</h3><div class="fam">'+FAM[s[2]]+'</div><p>'+s[4]+'</p><div class="tags">'+s[3].map(function(t){return '<span>'+t+'</span>'}).join('')+'</div>'}
SK.forEach(function(s,i){var b=document.createElement('button');b.className='el'+(s[2]==='lang'||s[2]==='ai'?'':' alt');b.dataset.f=s[2];
  b.innerHTML='<span class="n">'+String(i+1).padStart(2,'0')+'</span><span class="s">'+s[0]+'</span><span class="t">'+s[1]+'</span>';
  b.onmouseenter=b.onfocus=b.onclick=function(){showDet(i)};grid.appendChild(b)});
showDet(0);
[['all','All']].concat(Object.keys(FAM).map(function(k){return [k,FAM[k]]})).forEach(function(f){var c=document.createElement('button');c.className='chip';c.textContent=f[1];c.setAttribute('aria-pressed',f[0]==='all');
  c.onclick=function(){cur=f[0];filt.querySelectorAll('.chip').forEach(function(x){x.setAttribute('aria-pressed',x===c)});
    grid.querySelectorAll('.el').forEach(function(e){e.classList.toggle('dim',cur!=='all'&&e.dataset.f!==cur)})};filt.appendChild(c)});

/* projects */
var ART=[
 '<path class="f" d="M30 72C28 38 58 14 108 16c2 44-24 64-62 62"/><path d="M30 72C52 54 74 40 100 24"/><path d="M58 52l14 2M72 40l16 0M48 64l10 6"/><path d="M14 30V14h16M126 66v16h-16"/>',
 '<rect class="f" x="20" y="24" width="86" height="58" rx="8"/><path d="M20 32l43 28 43-28"/><path class="f" d="M104 12l20 8v14c0 14-9 22-20 27-11-5-20-13-20-27V20z"/><path d="M95 38l7 7 11-13"/>',
 '<rect class="f" x="24" y="52" width="92" height="16" rx="3"/><rect x="32" y="34" width="76" height="16" rx="3"/><rect class="f" x="40" y="16" width="62" height="16" rx="3"/><path d="M34 78h72M52 60h20M58 42h24M60 24h14"/>',
 '<path d="M14 78C40 20 80 90 122 30" stroke-dasharray="3 7"/><circle class="f" cx="14" cy="78" r="6"/><path class="f" d="M122 8c-6 0-10 6-10 12 0 8 10 16 10 16s10-8 10-16c0-6-4-12-10-12z"/><circle cx="122" cy="20" r="3"/>',
 '<rect class="f" x="42" y="22" width="56" height="52" rx="14"/><rect x="52" y="32" width="36" height="14" rx="4"/><rect x="34" y="26" width="10" height="16" rx="3"/><rect x="96" y="26" width="10" height="16" rx="3"/><rect x="34" y="56" width="10" height="16" rx="3"/><rect x="96" y="56" width="10" height="16" rx="3"/><path d="M116 38a14 14 0 0 1 0 20M124 30a26 26 0 0 1 0 36"/>',
 '<path d="M30 40a40 40 0 0 1 80 0"/><path d="M8 66h30l8-24 12 48 10-36 8 12h56"/><circle class="f" cx="116" cy="66" r="5"/>'
].map(function(b,i){return '<svg viewBox="0 0 140 96" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="animation-delay:-'+(i*.9)+'s">'+b+'</svg>'});
var rail=$('#rail');
PR.forEach(function(p,i){var d=document.createElement('article');d.className='card';
  d.innerHTML='<div class="num">'+String(i+1).padStart(2,'0')+'</div><div class="kind">'+p[1]+'</div><div class="shot" style="--c:'+['#d9a441','#5b6bd6','#2fa58a','#e0674f','#5b6bd6','#d9a441'][i%6]+'"><div class="obj3d"><i></i><i></i><i></i></div><div class="art">'+ART[i]+'</div></div><h3>'+p[0]+'</h3><p>'+p[3]+'</p><div class="stack">'+p[2].map(function(t){return '<span>'+t+'</span>'}).join('')+'</div><a class="btn ghost" href="https://github.com/rakeshbm7019-hue" target="_blank" rel="noopener">View on GitHub ↗</a>';
  rail.appendChild(d)});
function slide(dir){var c=rail.querySelector('.card');rail.scrollBy({left:dir*(c.offsetWidth+18),behavior:'smooth'})}
$('#prev').onclick=function(){slide(-1)};$('#next').onclick=function(){slide(1)};
rail.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){slide(1);e.preventDefault()}if(e.key==='ArrowLeft'){slide(-1);e.preventDefault()}});

/* assign a motion to each block so the page does not move the same way everywhere */
(function(){
  var kinds=['slide','drop','blink','zoom','flip','rise'];
  var list=[].slice.call(document.querySelectorAll('section .eyebrow, section h2, section .lead, .about > div, .facts div, .cert, .step, .stat, .trophy, .link, .card, footer'));
  list.forEach(function(el,i){el.classList.add('anim');el.dataset.anim=kinds[i%kinds.length];el.style.setProperty('--dx',i%2?'80px':'-80px')});
})();
(function(){
  var sc=document.querySelector('.scene');if(!sc||reduceM)return;var px=0,py=0,tx=0,ty=0;
  addEventListener('pointermove',function(e){tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1},{passive:true});
  (function f(){px+=(tx-px)*.05;py+=(ty-py)*.05;sc.style.setProperty('--px',px.toFixed(3));sc.style.setProperty('--py',py.toFixed(3));requestAnimationFrame(f)})();
})();
/* nav active + reveal + counters */
var links=[].slice.call(document.querySelectorAll('#pill a'));
var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
function onScroll(){var y=window.scrollY+140,k=-1;secs.forEach(function(s,i){if(s&&s.offsetTop<=y)k=i});links.forEach(function(a,i){a.classList.toggle('on',i===k)});
  if(k>=0){var a=links[k],p=$('#pill');p.scrollTo({left:a.offsetLeft-p.clientWidth/2+a.clientWidth/2})}}
addEventListener('scroll',onScroll,{passive:true});onScroll();
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.anim').forEach(function(el){io.observe(el)});
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);if(reduce)return;
    var el=e.target,n=+el.dataset.n,d=+(el.dataset.d||0),s=el.dataset.s||'',t0=performance.now();
    (function f(t){var p=Math.min(1,(t-t0)/1200),v=n*(1-Math.pow(1-p,3));el.textContent=v.toFixed(d)+s;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.6});
  document.querySelectorAll('[data-n]').forEach(function(el){co.observe(el)});
}else{document.querySelectorAll('.anim').forEach(function(el){el.classList.add('in')})}

/* copy */
document.querySelectorAll('button.copy').forEach(function(b){b.onclick=function(){var v=b.dataset.copy;
  function ok(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1400)}
  try{navigator.clipboard.writeText(v).then(ok,function(){sel(b)})}catch(e){sel(b)}}});
function sel(b){var c=b.parentNode.querySelector('code');if(c){var r=document.createRange();r.selectNodeContents(c);var s=getSelection();s.removeAllRanges();s.addRange(r)}}

/* tilt */
var reduceM=matchMedia('(prefers-reduced-motion:reduce)').matches;
function tilt(el,max,sc){el.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.transform='perspective(800px) rotateY('+(x*max).toFixed(2)+'deg) rotateX('+(-y*max).toFixed(2)+'deg) scale('+sc+')';el.style.setProperty('--gx',(x+.5)*100+'%');el.style.setProperty('--gy',(y+.5)*100+'%')});
  el.addEventListener('pointerleave',function(){el.style.transform=''})}
if(!reduceM){document.querySelectorAll('.card').forEach(function(e){tilt(e,10,1.02)});document.querySelectorAll('.el').forEach(function(e){tilt(e,22,1.08)});
  document.querySelectorAll('.stat,.trophy').forEach(function(e){tilt(e,12,1.02)});
  var gh=$('.ghostname');addEventListener('scroll',function(){gh.style.transform='translateX(-50%) translateY('+(Math.min(scrollY,700)*.18).toFixed(1)+'px)'},{passive:true})}

/* cursor-driven rotation */
(function(){if(reduceM)return;
var items=[].slice.call(document.querySelectorAll('[data-rot]')).map(function(el){var a=el.dataset.rot.split(',');return{el:el,ry:+a[0],rx:+a[1],cx:0,cy:0}});
var mx=0,my=0,last=0;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;last=performance.now()});
(function f(n){var idle=n-last>2500;
  items.forEach(function(o){var tx=idle?Math.sin(n/1400)*.45:mx,ty=idle?Math.sin(n/2100)*.2:my;o.cx+=(tx-o.cx)*.08;o.cy+=(ty-o.cy)*.08;
    o.el.style.transform='rotateY('+(o.cx*o.ry).toFixed(2)+'deg) rotateX('+(-o.cy*o.rx).toFixed(2)+'deg)';o.el.style.setProperty('--sx',(50+o.cx*60).toFixed(1)+'%')});
  requestAnimationFrame(f)})(performance.now())})();

/* theme */
$('#theme').onclick=function(){var r=document.documentElement,d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark'};
