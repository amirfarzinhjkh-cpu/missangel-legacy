"use strict";
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.body.classList.add("loading");
window.addEventListener("load",()=>{setTimeout(()=>{$("#preloader")?.classList.add("done");document.body.classList.remove("loading")},650)},{once:true});
$("#year").textContent=new Date().getFullYear();

// Mobile navigation
const menu=$("#menuToggle"),nav=$("#nav");
menu?.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));menu.setAttribute("aria-label",open?"باز کردن منو":"بستن منو");nav.classList.toggle("open",!open)});
$$("a",nav).forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","باز کردن منو")}));

// Reveal elements as they enter the viewport
const revealTargets=$$(".reveal-up,.section-heading,.principles,.interest-row,.work-card,.now-item,.contact-links>a,.copy-handle");
if("IntersectionObserver"in window&&!reduced){
  revealTargets.forEach(el=>{if(!el.classList.contains("reveal-up"))el.classList.add("reveal-up")});
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});
  revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add("is-visible"));

// Cursor follows the pointer with a soft delayed aura
const cursor=$("#cursor"),aura=$("#cursorAura");
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduced){
  let x=innerWidth/2,y=innerHeight/2,ax=x,ay=y;
  addEventListener("pointermove",e=>{x=e.clientX;y=e.clientY;cursor.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`});
  const follow=()=>{ax+=(x-ax)*.14;ay+=(y-ay)*.14;aura.style.transform=`translate(${ax}px,${ay}px) translate(-50%,-50%)`;requestAnimationFrame(follow)};follow();
  $$("a,button").forEach(el=>{el.addEventListener("pointerenter",()=>aura.classList.add("active"));el.addEventListener("pointerleave",()=>aura.classList.remove("active"))});
}

// Magnetic CTA, deliberately subtle
const magnetic=$(".magnetic-btn");
if(magnetic&&matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduced){
  magnetic.addEventListener("pointermove",e=>{const r=magnetic.getBoundingClientRect();const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);magnetic.style.transform=`translate(${dx*.12}px,${dy*.16}px)`});
  magnetic.addEventListener("pointerleave",()=>magnetic.style.transform="");
}

// Lightweight animated topographic field on canvas; no WebGL dependency
const canvas=$("#ambient"),ctx=canvas?.getContext("2d",{alpha:true});
if(ctx&&!reduced){
  let w=0,h=0,dpr=1,raf=0,t=0,mouseX=.5,mouseY=.5,targetX=.5,targetY=.5;
  const resize=()=>{dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0)};
  resize();addEventListener("resize",resize,{passive:true});
  addEventListener("pointermove",e=>{targetX=e.clientX/w;targetY=e.clientY/h},{passive:true});
  const draw=()=>{
    t+=.003;mouseX+=(targetX-mouseX)*.025;mouseY+=(targetY-mouseY)*.025;
    ctx.clearRect(0,0,w,h);
    const step=Math.max(18,Math.min(27,w/48)),cols=Math.ceil(w/step)+1,rows=Math.ceil(h/step)+1;
    const values=new Float32Array(cols*rows);
    for(let gy=0;gy<rows;gy++)for(let gx=0;gx<cols;gx++){
      const px=gx*step/w,py=gy*step/h;
      const dx=px-(.58+(mouseX-.5)*.12),dy=py-(.48+(mouseY-.5)*.12);
      const wave=Math.sin(px*8+t*1.4+Math.sin(py*6-t)*.7)*.32+Math.cos(py*10-t*.8)*.25;
      const field=Math.sqrt(dx*dx*1.15+dy*dy*.9);
      values[gy*cols+gx]=field*5.4+wave+Math.sin((px+py)*13+t*.5)*.12;
    }
    const edge=(a,b,va,vb,level)=>{const q=(level-va)/(vb-va||.0001);return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]};
    ctx.lineWidth=.65;
    for(let level=-.1;level<5.6;level+=.19){
      ctx.beginPath();
      for(let gy=0;gy<rows-1;gy++)for(let gx=0;gx<cols-1;gx++){
        const x=gx*step,y=gy*step;
        const p=[[x,y],[x+step,y],[x+step,y+step],[x,y+step]];
        const v=[values[gy*cols+gx],values[gy*cols+gx+1],values[(gy+1)*cols+gx+1],values[(gy+1)*cols+gx]];
        const hits=[];
        for(let k=0;k<4;k++){const n=(k+1)%4;if((v[k]<level&&v[n]>=level)||(v[n]<level&&v[k]>=level))hits.push(edge(p[k],p[n],v[k],v[n],level))}
        if(hits.length===2){ctx.moveTo(hits[0][0],hits[0][1]);ctx.lineTo(hits[1][0],hits[1][1])}
        else if(hits.length===4){ctx.moveTo(hits[0][0],hits[0][1]);ctx.lineTo(hits[1][0],hits[1][1]);ctx.moveTo(hits[2][0],hits[2][1]);ctx.lineTo(hits[3][0],hits[3][1])}
      }
      const alpha=.035+(.018*(1+Math.sin(level*2+t))*.5);
      ctx.strokeStyle=`rgba(166,243,106,${alpha})`;ctx.stroke();
    }
    raf=requestAnimationFrame(draw);
  };draw();
  document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf)draw()});
}

// Copy contact handle
$("#copyId")?.addEventListener("click",async()=>{
  const feedback=$("#copyFeedback");
  try{await navigator.clipboard.writeText("@AMORYG");feedback.textContent="آیدی تلگرام کپی شد."}
  catch{feedback.textContent="آیدی تلگرام: @AMORYG"}
});


// Scroll progress — lightweight, frame-synced
const progress=$("#scrollProgress i");
let progressQueued=false;
const updateProgress=()=>{
  const max=document.documentElement.scrollHeight-innerHeight;
  const amount=max>0?scrollY/max:0;
  if(progress)progress.style.transform="scaleX("+Math.max(0,Math.min(1,amount))+")";
  progressQueued=false;
};
addEventListener("scroll",()=>{if(!progressQueued){progressQueued=true;requestAnimationFrame(updateProgress)}},{passive:true});
updateProgress();

// Subtle 3D card tilt + pointer spotlight (desktop only)
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!reduced){
  $$(".work-card").forEach(card=>{
    card.addEventListener("pointermove",e=>{
      const r=card.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      card.style.setProperty("--mx",(x*100)+"%");
      card.style.setProperty("--my",(y*100)+"%");
      card.style.transform="perspective(900px) rotateX("+((.5-y)*3.2)+"deg) rotateY("+((x-.5)*3.2)+"deg) translateY(-4px)";
    });
    card.addEventListener("pointerleave",()=>{card.style.transform="";card.style.removeProperty("--mx");card.style.removeProperty("--my")});
  });
}

// Keep the active section reflected in the navigation
if("IntersectionObserver"in window){
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const id=entry.target.id;
        $$(".nav a").forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+id));
      }
    });
  },{rootMargin:"-35% 0px -55% 0px",threshold:0});
  ["about","work","now","contact"].forEach(id=>{const section=$("#"+id);if(section)sectionObserver.observe(section)});
}
