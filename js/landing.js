(function(){
  var host=document.getElementById('landing-host'),tpl=document.getElementById('landing-tpl');
  var root=host.attachShadow({mode:'open'});root.appendChild(tpl.content.cloneNode(true));
  var b=document.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function open_(){if(!b.classList.contains('locked'))return false;b.classList.remove('locked');scrollTo(0,0);
    requestAnimationFrame(function(){var t=document.getElementById('top');if(t)t.scrollIntoView({behavior:calm?'auto':'smooth'})});return true}
  function go(e){e.preventDefault();if(!open_()){var t=document.getElementById('top');if(t)t.scrollIntoView({behavior:calm?'auto':'smooth'})}}
  /* the portfolio stays hidden until the visitor scrolls down or presses the button */
  addEventListener('wheel',function(e){if(e.deltaY>8)open_()},{passive:true});
  addEventListener('keydown',function(e){if(['ArrowDown','PageDown','End',' '].indexOf(e.key)>-1&&!/INPUT|TEXTAREA/.test((e.target||{}).tagName||''))open_()});
  var ty=null;addEventListener('touchstart',function(e){ty=e.touches[0].clientY},{passive:true});
  addEventListener('touchmove',function(e){if(ty!==null&&ty-e.touches[0].clientY>24){ty=null;open_()}},{passive:true});
  if(location.hash&&location.hash!=='#landing-host'){b.classList.remove('locked')}
  [].forEach.call(root.querySelectorAll('[data-go]'),function(a){a.addEventListener('click',go)});
  /* portfolio nav appears once the landing screen is scrolled past */
  function nav(){document.body.classList.toggle('past',scrollY>innerHeight*.55)}
  addEventListener('scroll',nav,{passive:true});nav();
var hero=root.getElementById('hero'),pic=root.getElementById('pic'),frame=root.getElementById('frame'),msg=root.getElementById('msg'),cue=root.getElementById('cue');
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var coarse=matchMedia('(max-width:820px),(hover:none)').matches;
var state='idle',zone=null,timers=[];

function say(t){msg.classList.remove('on');setTimeout(function(){msg.textContent=t;if(t)msg.classList.add('on')},t?160:0)}
function clr(){timers.forEach(clearTimeout);timers=[]}
function reset(){clr();frame.classList.remove('look-l','look-r','greet');say('');state='idle'}
function look(side){clr();frame.classList.remove('look-l','look-r','greet');frame.classList.add(side==='left'?'look-l':'look-r');
  say(side==='left'?'Anyone here on the left?':'Anyone here on the right?');state='look';
  timers.push(setTimeout(function(){frame.classList.remove('look-l','look-r');say('');state='idle'},2600))}
function greet(){clr();frame.classList.remove('look-l','look-r');frame.classList.add('greet');state='greet';
  say("Hey, it's you!");
  timers.push(setTimeout(function(){say('Hiiii!')},2600));
  timers.push(setTimeout(function(){say('Check out the portfolio');cue.classList.add('hot')},5200))}

function visible(){var r=hero.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
function zoneOf(x){var r=hero.getBoundingClientRect(),f=(x-r.left)/r.width;return f<.33?'left':f>.67?'right':'center'}
if(!coarse){
  addEventListener('pointermove',function(e){if(!visible()){if(zone){zone=null;reset()}return}var z=zoneOf(e.clientX);if(z===zone)return;zone=z;
    if(z==='left'||z==='right'){if(state!=='greet')look(z)}
    else if(state!=='greet')greet()});
  document.documentElement.addEventListener('pointerleave',function(){zone=null;reset()});
}else{
  pic.addEventListener('click',function(){if(state!=='greet')greet()});
  setTimeout(function(){if(visible())greet()},1200);
}

/* photo tilts toward the cursor, with a glare that follows it */
if(!reduce){
  var mx=0,my=0,cx=0,cy=0,last=0;
  addEventListener('pointermove',function(e){mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;last=performance.now()});
  (function f(n){var idle=n-last>2500;
    var tx=idle?Math.sin(n/1400)*.4:mx,ty=idle?Math.sin(n/2100)*.2:my;
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    pic.style.transform='rotateY('+(cx*14).toFixed(2)+'deg) rotateX('+(-cy*10).toFixed(2)+'deg)';
    frame.style.setProperty('--sx',(50+cx*60).toFixed(1)+'%');
    requestAnimationFrame(f)})(performance.now());
}

})();
