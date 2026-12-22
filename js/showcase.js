(() => {
 function initCarousel(prefix, mobileOnly = false) {
 const viewport=document.getElementById(prefix+'-slider'), track=document.getElementById(prefix+'-track');
 const prev=document.getElementById(prefix+'-prev'), next=document.getElementById(prefix+'-next'), pos=document.getElementById(prefix+'-position');
 if(!viewport||!track||!prev||!next||!pos) return;
 const cards=[...track.children]; if(!cards.length)return;
 let index=0, timer=0, raf=0, moving=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(max-width: 767.98px)');
 const count=()=>mobile.matches?1:2;
 const enabled=()=>!mobileOnly||mobile.matches;
 const max=()=>Math.max(0,cards.length-count());
 const offset=i=>cards[i].offsetLeft-cards[0].offsetLeft;
 function update(){
   index=Math.min(index,max());
   prev.disabled=index===0;next.disabled=index===max();
   const start=String(index+1).padStart(2,'0'), end=String(Math.min(index+count(),cards.length)).padStart(2,'0');
   pos.textContent=(count()===1?start:start+'–'+end)+' / '+String(cards.length).padStart(2,'0');
 }
 function closest(){
   let nearest=0;for(let i=0;i<=max();i++)if(Math.abs(offset(i)-viewport.scrollLeft)<Math.abs(offset(nearest)-viewport.scrollLeft))nearest=i;
   index=nearest;update();
 }
 function cancel(){
   clearTimeout(timer);cancelAnimationFrame(raf);raf=0;moving=false;viewport.classList.remove('is-sliding');
 }
 function go(i, smooth=true){
   cancel();if(!enabled()){index=0;viewport.scrollLeft=0;update();return;}index=Math.max(0,Math.min(i,max()));update();
   const start=viewport.scrollLeft, end=offset(index);
   if(!smooth||reduced.matches||Math.abs(end-start)<1){viewport.scrollLeft=end;return;}
   moving=true;viewport.classList.add('is-sliding');
   const time=performance.now(), duration=420;
   function step(now){
     const t=Math.min(1,Math.max(0,(now-time)/duration)), ease=1-Math.pow(1-t,3);
     viewport.scrollLeft=start+(end-start)*ease;
     if(t<1)raf=requestAnimationFrame(step);
     else {viewport.scrollLeft=end;moving=false;raf=0;viewport.classList.remove('is-sliding');update();}
   }
   raf=requestAnimationFrame(step);
 }
 prev.addEventListener('click',()=>go(index-1));
 next.addEventListener('click',()=>go(index+1));
 viewport.addEventListener('scroll',()=>{if(moving)return;clearTimeout(timer);timer=setTimeout(closest,100);},{passive:true});
 viewport.addEventListener('pointerdown',()=>{if(moving){cancel();closest();}},{passive:true});
 viewport.addEventListener('wheel',e=>{if(moving&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){cancel();closest();}},{passive:true});
 function syncMode(){viewport.tabIndex=enabled()?0:-1;if(mobileOnly){if(enabled())viewport.setAttribute('aria-roledescription','캐러셀');else viewport.removeAttribute('aria-roledescription');}go(index,false);}
 mobile.addEventListener('change',syncMode);
 viewport.addEventListener('keydown',e=>{if(e.target!==viewport||!enabled())return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}});
 new ResizeObserver(()=>go(index,false)).observe(viewport);
 syncMode();
 }
 initCarousel('team');
 initCarousel('personal',true);
})();
