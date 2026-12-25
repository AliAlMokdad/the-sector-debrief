/* Living logo. The still logo stays on the page for everyone; this only adds film on top of it when it can play.
   One script for every place the round logo appears; window.LL says where and with which film. */
(function(){
  var begun=false;
  /* the film is fetched while the opening curtain is still down, so it can begin the moment the page shows */
  if(document.readyState!=='loading')start();else document.addEventListener('DOMContentLoaded',start);
  function start(){
  if(begun)return;begun=true;
  var O=window.LL||{},box=document.querySelector(O.box||'.hero-cover'),link=box&&box.querySelector(O.disc||'.hero-cover-img');
  if(!link)return;
  var img=link.querySelector('img');if(!img){if(!O.still)return;img=new Image();img.src=O.still;}
  var c=navigator.connection||{},mq=matchMedia('(prefers-reduced-motion: reduce)');
  if(mq.matches||c.saveData||/2g/.test(c.effectiveType||''))return;
  var B='/assets/living/',small=innerWidth<760,V='?v='+(window.LL_V||1);
  var CUTS=O.cuts||window.LL_CUTS||[],IDLE=O.idle||window.LL_IDLE||[],WAIT=O.wait||4500,AGAIN=O.again||2,HUE={yellow:'#E8B82C',red:'#C4402E',blue:'#2C5BAA',orange:'#DE7A2A',plum:'#714F72'};
  var state='wait',cut=-1,turn=0,timer=0,guard=0,visible=false,gone=false,raf=0,lastT=-1,lastAt=0,y0=0,run=0,shown=false,now=null,ready=false,off=false,away=false;
  link.classList.add('ll-disc');
  function video(src){var v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.disablePictureInPicture=true;v.src=B+src+(small?'-720':'')+'.mp4'+V;link.appendChild(v);return v;}
  var film=video(O.film||'film'),idles=null,canvas=document.createElement('canvas');link.appendChild(canvas);
  var glows={},rim=null;
  if(!O.plain){
    /* one soft light per colour, only their opacity changes, so the page stays smooth */
    Object.keys(HUE).forEach(function(k){var g=document.createElement('div'),h=HUE[k];g.className='ll-glow';g.setAttribute('aria-hidden','true');g.style.background='radial-gradient(closest-side,'+h+' 58%,'+h+'88 72%,'+h+'33 86%,'+h+'00 100%)';box.insertBefore(g,box.firstChild);glows[k]=g;});
    /* painted rim: a loaded brush runs around the circle on every change of shot */
    rim=document.createElement('canvas');rim.className='ll-rim';rim.setAttribute('aria-hidden','true');box.insertBefore(rim,link);
  }
  function light(k){for(var q in glows)glows[q].classList.toggle('on',q===k);}
  var strokes=[],rimOn=false;
  function rnd(s){return function(){s=(s*16807)%2147483647;return s/2147483647;};}
  function ease(t){t=t<0?0:t>1?1:t;return t<.5?2*t*t:1-Math.pow(2-2*t,2)/2;}
  function paintRim(hue,n){
    var r=rnd(97+n*131),start=(n*137)%360*Math.PI/180,sweep=(210+r()*110)*Math.PI/180,h=[];
    for(var i=0;i<18;i++)h.push({R:.868+i*.0058+(r()-.5)*.004,a:start+(r()-.5)*.28,s:sweep+(r()-.5)*.8,w:.0035+r()*.0075,o:.45+r()*.5,d:430+r()*170,q:740+r()*180,e:520+r()*260});
    strokes.push({hue:hue,dir:n%2?1:-1,h:h,t:performance.now()});if(!rimOn){rimOn=true;requestAnimationFrame(drawRim);}
  }
  function drawRim(now){
    var S=Math.round(rim.clientWidth*Math.min(2,devicePixelRatio||1)),x=rim.getContext('2d'),c=S/2;if(!S){strokes=[];rimOn=false;return;}if(rim.width!==S)rim.width=rim.height=S;else x.clearRect(0,0,S,S);
    x.lineCap='round';strokes=strokes.filter(function(k){return now-k.t<1750;});
    strokes.forEach(function(k){x.strokeStyle=k.hue;k.h.forEach(function(h){var t=now-k.t,p=ease(t/h.d),q=ease((t-h.q)/h.e);var f=Math.min(1,(p-q)/.16);if(f<.03)return;x.globalAlpha=h.o*f*f;x.lineWidth=h.w*c;x.beginPath();x.arc(c,c,h.R*c,h.a+k.dir*h.s*q,h.a+k.dir*h.s*p,k.dir<0);x.stroke();});});
    if(strokes.length)requestAnimationFrame(drawRim);else{rimOn=false;x.clearRect(0,0,S,S);}
  }
  /* the brush lines on the page answer in the same colour */
  var brushes=[].slice.call(document.querySelectorAll('.hero .brush path'));
  function answer(hue,n){
    for(var j=0;j<2;j++){var p=brushes[(n*2+j)%brushes.length];if(!p)continue;var L=p.getTotalLength();
      p.animate([{strokeDasharray:L+' '+L,strokeDashoffset:L,stroke:hue},{strokeDasharray:L+' '+L,strokeDashoffset:0,stroke:hue,offset:.45},{strokeDasharray:L+' '+L,strokeDashoffset:0,stroke:hue}],{duration:1150,delay:j*110,easing:'cubic-bezier(.4,0,.2,1)'});}
  }
  function follow(){
    if(state!=='film')return;
    var t=film.currentTime,i=-1;for(var k=0;k<CUTS.length;k++)if(t>=CUTS[k][0])i=k;
    if(i!==cut&&i>=0&&rim){cut=i;var h=HUE[CUTS[i][1]];light(CUTS[i][2]?null:CUTS[i][1]);paintRim(h,i);answer(h,i);}
    if(t!==lastT){lastT=t;lastAt=performance.now();}else if(performance.now()-lastAt>2500){finish();return;}
    raf=requestAnimationFrame(follow);
  }
  function calm(){light(null);cancelAnimationFrame(raf);clearTimeout(guard);}
  /* back to the still logo, from anywhere */
  function finish(){run++;calm();film.pause();film.classList.remove('on');if(now&&now!==film){now.pause();now.classList.remove('on');}now=null;canvas.classList.remove('on');rest();}
  function rest(){state='rest';calm();if(!idles)idles=IDLE.map(video);clearTimeout(timer);if(!off)timer=setTimeout(next,WAIT);}
  /* play one clip: it is only shown once it really moves, and a clip that will not start gives the logo back */
  function show(v,as){
    var me=++run;state=as;now=v;v.pause();if(v.currentTime)v.currentTime=0;lastT=-1;cut=-1;lastAt=performance.now();
    clearTimeout(guard);guard=setTimeout(function(){if(me===run)finish();},as==='film'?9000:5000);
    var p=v.play();if(p)p.then(function(){if(me!==run)return;clearTimeout(guard);shown=true;v.classList.add('on');if(as==='film'){lastAt=performance.now();y0=scrollY;follow();}else guard=setTimeout(function(){if(me===run)finish();},(v.duration||4)*1000+2500);}).catch(function(){if(me===run)finish();});
  }
  function play(){if(state!=='wait'||!visible||!ready||off||document.hidden)return;show(film,'film');}
  function next(){
    clearTimeout(timer);if(state!=='rest'||off)return;
    if(!visible||document.hidden){timer=setTimeout(next,2500);return;}
    if(film.error)film.load();var L=idles.filter(function(v){return !v.error;});turn++;
    if(turn%AGAIN===0||!L.length){show(film,'film');return;}
    if(L.length)show(L[turn%L.length],'moment');
  }
  /* coming back to the logo, from further down, another page or another tab: the film starts again */
  function back(){if(!away||state!=='rest'||off||!visible||document.hidden)return;away=false;clearTimeout(timer);timer=setTimeout(function(){if(state==='rest'&&visible&&!off&&!document.hidden){turn=0;show(film,'film');}else away=true;},450);}
  film.addEventListener('ended',function(){if(state==='film')finish();});
  link.addEventListener('ended',function(e){if(e.target===now&&state==='moment')finish();},true);
  link.addEventListener('error',function(e){if(e.target===now)finish();},true);
  /* someone scrolls early: paint closes the picture into the logo */
  function settle(){
    if(state!=='film'||film.currentTime>film.duration-3)return;
    state='settle';calm();
    var S=Math.min(720,Math.round(link.clientWidth*(devicePixelRatio||1))),me=++run;if(!S||!img.naturalWidth){finish();return;}
    canvas.style.transition='';canvas.width=canvas.height=S;canvas.classList.add('on');
    var x=canvas.getContext('2d'),m=document.createElement('canvas');m.width=m.height=S;var y=m.getContext('2d'),r=rnd(4242),N=54,D=640,t0=performance.now();
    var P=[[-.2,.14],[.55,.10],[1.14,.2],[.9,.42],[.4,.44],[-.12,.56],[.1,.8],[.6,.78],[1.3,.9]],pts=[],W=.46;
    for(var i=0;i<P.length-1;i++)for(var k=0;k<26;k++){var a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],u=k/26;pts.push([0,1].map(function(q){return .5*((2*b[q])+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u*u+(-a[q]+3*b[q]-3*c[q]+d[q])*u*u*u);}));}
    var hairs=[];for(i=0;i<N;i++)hairs.push({e:0,o:(i/(N-1)-.5)*W,l:r()*.07,w:(W/N)*(1.3+r()*1.5),c:['#714F72','#7F5A80','#64456A','#8B6590'][Math.floor(r()*4)]});
    function line(ctx,h,p0,p1){var a=Math.max(0,Math.floor(p0*(pts.length-1))),b=Math.min(pts.length-1,Math.ceil(p1*(pts.length-1)));if(b<=a)return;ctx.beginPath();for(var i=a;i<=b;i++){var q=pts[Math.min(i+1,pts.length-1)],w=pts[Math.max(i-1,0)],dx=q[0]-w[0],dy=q[1]-w[1],n=Math.hypot(dx,dy)||1,X=(pts[i][0]-dy/n*h.o)*S,Y=(pts[i][1]+dx/n*h.o)*S;i===a?ctx.moveTo(X,Y):ctx.lineTo(X,Y);}ctx.lineWidth=h.w*S;ctx.stroke();}
    x.lineCap=y.lineCap='round';x.lineJoin=y.lineJoin='round';
    (function step(now){
      if(me!==run)return;
      var p=Math.min(1,(now-t0)/D);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;var q=p*1.3;
      x.globalCompositeOperation='source-over';x.clearRect(0,0,S,S);
      hairs.forEach(function(h){var e=Math.max(0,Math.min(1,q-h.l-.13));if(e>h.e){line(y,h,Math.max(0,h.e-.01),e);h.e=e;}});
      x.drawImage(m,0,0);x.globalCompositeOperation='source-in';x.drawImage(img,0,0,S,S);x.globalCompositeOperation='source-over';
      hairs.forEach(function(h){x.strokeStyle=h.c;line(x,h,Math.max(0,q-h.l-.15),Math.max(0,Math.min(1,q-h.l)));});
      if(now-t0<D+40)requestAnimationFrame(step);
      else{canvas.style.transition='opacity .18s';finish();}
    })(t0);
  }
  addEventListener('scroll',function(){if(state==='film'&&scrollY-y0>50&&link.getBoundingClientRect().top<innerHeight*.17)settle();},{passive:true});
  new IntersectionObserver(function(e){var r=e[e.length-1].intersectionRatio;visible=r>=.5;gone=r<.05;if(gone&&(state==='film'||state==='moment'||state==='settle'))finish();if(gone)away=true;if(visible){play();back();}},{threshold:[0,.05,.5]}).observe(link);
  document.addEventListener('visibilitychange',function(){if(document.hidden){away=true;if(state!=='wait'&&state!=='rest')finish();}else{play();back();}});
  /* start as soon as the curtain lifts and two seconds of film are in; the first picture of the film is the logo itself */
  var t0=performance.now();
  (function wait(){
    if(ready)return;var b=film.buffered,h=b.length?b.end(b.length-1):0,cur=document.querySelector('body .intro'),late=performance.now()-t0>5000;
    if((!cur||cur.classList.contains('exit')||getComputedStyle(cur).visibility==='hidden')&&(late||film.readyState>=3&&(h>(small?2:3.5)||film.readyState>=4))){ready=true;setTimeout(play,O.plain?500:350);return;}
    setTimeout(wait,60);
  })();
  /* a phone that refuses to play by itself (battery saver) plays after the first touch */
  addEventListener('touchend',function(){if(state==='rest'&&!shown&&!off&&visible)show(film,'film');},{passive:true});
  function still(v){off=v;if(v){if(state==='wait')return;finish();clearTimeout(timer);}else if(state==='rest')rest();else play();}
  if(mq.addEventListener)mq.addEventListener('change',function(){still(mq.matches);});
  /* a pause button for keyboards and screen readers; the choice holds for the visit */
  var b=document.createElement('button');b.type='button';b.className='ll-pause';box.parentNode.insertBefore(b,box.nextSibling);
  function label(){b.textContent=off?'Play the moving pictures':'Pause the moving pictures';}
  try{off=sessionStorage.getItem('still')==='1';}catch(e){}
  b.addEventListener('click',function(){var v=!off;try{sessionStorage.setItem('still',v?'1':'0');}catch(e){}dispatchEvent(new CustomEvent('still',{detail:v}));});
  addEventListener('still',function(e){still(e.detail);label();});label();
  window.livingLogo={state:function(){return state;},moment:function(){if(state==='rest')next();},settle:settle,film:film,cut:function(){return cut;}};
}
})();
