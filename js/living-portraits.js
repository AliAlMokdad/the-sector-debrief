/* Living portraits on the About pages: any card with data-live="<its colour>". The photograph is always there; the film only plays on top of it.
   With a mouse, scrolling stops everyone and they come back to life when the page rests. On a phone, where the page is
   nearly always moving, a person plays for as long as they are on screen. */
(function(){
  var V='?v='+((document.currentScript&&document.currentScript.src.split('v=')[1])||1),c=navigator.connection||{};
  var mq=matchMedia('(prefers-reduced-motion: reduce)'),off=false,still=mq.matches||c.saveData||/2g/.test(c.effectiveType||'');
  var phone=innerWidth<760||matchMedia('(pointer: coarse)').matches,all=[],moving=false,rest=0,loop=0;
  function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}
  function ease(t){return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2;}
  function make(card,i){
    var hue=card.dataset.live,av=card.querySelector('.host-avatar'),img=(av||card).querySelector('img');if(!img||card.dataset.lp)return;card.dataset.lp=1;
    var d=document.createElement('div'),ring=null;d.className=av?'lp-disc':'lp-box';img.parentNode.insertBefore(d,img);d.appendChild(img);
    if(av)av.classList.add('lp');else av=d;
    if(still)return;
    if(d!==av){ring=document.createElement('canvas');ring.className='lp-ring';ring.setAttribute('aria-hidden','true');av.insertBefore(ring,d);}
    var r=rnd(311+i*977),h=[],start=r()*6.28,sweep=5.0+r()*.7;
    for(var k=0;k<15;k++)h.push({R:.835+k*.0095+(r()-.5)*.006,a:start+(r()-.5)*.30,s:sweep+(r()-.5)*.85,w:.007+r()*.011,o:.5+r()*.5,l:r()*.22});
    var p={card:card,av:av,disc:d,ring:ring,hue:hue,h:h,dir:i%2?-1:1,seen:false,v:null,p:0,to:0,late:0,run:0,i:i};all.push(p);
    near.observe(av);io.observe(av);
  }
  function load(p){if(p.v)return;var v=document.createElement('video');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.tabIndex=-1;v.setAttribute('aria-hidden','true');v.disablePictureInPicture=true;v.src='/assets/living/people/'+p.card.id+'.mp4'+V;p.v=v;p.disc.appendChild(v);v.addEventListener('playing',function(){v.classList.add('on');});v.addEventListener('error',function(){hush(p);v.classList.remove('on');p.bad=true;});}
  function wake(p,n){
    if(p.to===1||!p.v||p.bad)return;p.to=1;var me=++p.run;
    p.late=setTimeout(function(){if(me!==p.run)return;var q=p.v.play();
      if(q)q.then(function(){if(me===p.run){p.av.classList.add('alive');tick();}else if(p.to===0)p.v.pause();}).catch(function(){if(me===p.run)p.to=0;});},phone?0:n*60);
  }
  function hush(p){p.run++;clearTimeout(p.late);p.to=0;if(p.v)p.v.pause();if(p.av.classList.contains('alive')){p.av.classList.remove('alive');tick();}}
  function settle(){if(moving||off||document.hidden)return;var n=0;all.forEach(function(p){p.seen?wake(p,n++):hush(p);});}
  function draw(p){
    if(!p.ring)return;
    var S=Math.round(p.ring.clientWidth*Math.min(2,devicePixelRatio||1)),x=p.ring.getContext('2d'),m=S/2;if(!S)return;if(p.ring.width!==S)p.ring.width=p.ring.height=S;else x.clearRect(0,0,S,S);
    x.lineCap='round';x.strokeStyle=p.hue;p.h.forEach(function(h){var q=ease(Math.max(0,Math.min(1,p.p*(1+h.l)-h.l*(p.to?1:0))));if(q<.01)return;x.globalAlpha=h.o;x.lineWidth=h.w*m;x.beginPath();x.arc(m,m,h.R*m,h.a,h.a+p.dir*h.s*q,p.dir<0);x.stroke();});
  }
  var last=0;
  function tick(){if(!loop){last=performance.now();loop=requestAnimationFrame(step);}}
  function step(now){loop=0;var dt=Math.min(50,now-last),go=false;last=now;all.forEach(function(p){var want=p.av.classList.contains('alive')?1:0;if(p.p===want)return;p.p=want?Math.min(1,p.p+dt/760):Math.max(0,p.p-dt/420);draw(p);if(p.p!==want)go=true;});if(go)loop=requestAnimationFrame(step);}
  var near=new IntersectionObserver(function(e){e.forEach(function(q){if(q.isIntersecting)all.forEach(function(p){if(p.av===q.target){load(p);near.unobserve(p.av);if(p.seen)settle();}});});},{rootMargin:'1200px 0px'});
  var io=new IntersectionObserver(function(e){e.forEach(function(q){all.forEach(function(p){if(p.av===q.target)p.seen=q.isIntersecting&&q.intersectionRatio>=(phone?.15:.35);});});if(!moving)settle();},{threshold:[0,.15,.35,.5],rootMargin:'-70px 0px 0px 0px'});
  addEventListener('scroll',function(){if(!all.length||phone)return;if(!moving){moving=true;all.forEach(hush);}clearTimeout(rest);rest=setTimeout(function(){moving=false;settle();},140);},{passive:true});
  /* a phone that refuses to play by itself (battery saver) plays after the first touch */
  addEventListener('touchend',function(){if(all.length)settle();},{passive:true});
  /* on the way to About: fetch the hosts before the page opens */
  document.addEventListener('pointerdown',function(e){var a=e.target.closest&&e.target.closest('[data-nav="about"],a[href="#about"]');if(a&&!still)all.slice(0,3).forEach(load);},{passive:true});
  document.addEventListener('visibilitychange',function(){document.hidden?all.forEach(hush):settle();});
  function quiet(v){off=v;if(v)all.forEach(hush);else settle();}
  function begin(){
    [].forEach.call(document.querySelectorAll('[data-live]'),make);if(!all.length)return;
    if(mq.addEventListener)mq.addEventListener('change',function(){quiet(mq.matches);});
    try{off=sessionStorage.getItem('still')==='1';}catch(e){}
    /* a pause button for keyboards and screen readers; the choice holds for the visit */
    var g=all[0].card.parentNode,b=document.createElement('button');b.type='button';b.className='ll-pause';g.parentNode.insertBefore(b,g);
    function label(){b.textContent=off?'Play the moving pictures':'Pause the moving pictures';}
    b.addEventListener('click',function(){var v=!off;try{sessionStorage.setItem('still',v?'1':'0');}catch(e){}dispatchEvent(new CustomEvent('still',{detail:v}));});
    addEventListener('still',function(e){quiet(e.detail);label();});label();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin);else begin();
  window.livingPortraits=all;
})();
