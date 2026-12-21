(() => {
 const viewport=document.getElementById('team-slider'), track=document.getElementById('team-track');
 const prev=document.getElementById('team-prev'), next=document.getElementById('team-next'), pos=document.getElementById('team-position');
 if(!viewport||!track||!prev||!next||!pos) return;
 const cards=[...track.children]; let index=0, timer;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const count=()=>matchMedia('(max-width: 767px)').matches?1:2;
 const max=()=>Math.max(0,cards.length-count());
 const offset=i=>cards[i].offsetLeft-cards[0].offsetLeft;
 function update(){
   index=Math.min(index,max());
   prev.disabled=index===0;next.disabled=index===max();
   const start=String(index+1).padStart(2,'0'), end=String(Math.min(index+count(),cards.length)).padStart(2,'0');
   pos.textContent=(count()===1?start:start+'–'+end)+' / '+String(cards.length).padStart(2,'0');
 }
 function go(i, smooth=true){index=Math.max(0,Math.min(i,max()));viewport.scrollTo({left:offset(index),behavior:smooth&&!reduced.matches?'smooth':'instant'});update();}
 prev.addEventListener('click',()=>go(index-1));next.addEventListener('click',()=>go(index+1));
 viewport.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{let closest=0;for(let i=0;i<=max();i++)if(Math.abs(offset(i)-viewport.scrollLeft)<Math.abs(offset(closest)-viewport.scrollLeft))closest=i;index=closest;update()},100)},{passive:true});
 viewport.tabIndex=0;
 viewport.addEventListener('keydown',e=>{if(e.target!==viewport)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}});
 new ResizeObserver(()=>go(index,false)).observe(viewport);
 update();
})();
