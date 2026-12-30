// Hobeian history chart v1. No network access or external dependencies.
(()=>{
const canvas=document.querySelector("canvas"),ctx=canvas.getContext("2d"),tip=document.querySelector("output");
let rows=[],mode=0,from,to,hover=-1;
const fmt=t=>new Date(t*1000).toLocaleString(undefined,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});
function paint(){
 const w=innerWidth,h=innerHeight,r=Math.min(2,devicePixelRatio||1);
 canvas.width=w*r;canvas.height=h*r;ctx.scale(r,r);
 if(!rows.length)return;
 let lo=Infinity,hi=-Infinity;
 for(const [,v] of rows){lo=Math.min(lo,v);hi=Math.max(hi,v)}
 if(mode===1){lo=Math.min(0,lo);hi=Math.max(0,hi)}
 if(mode===2){lo=0;hi=1}
 if(hi===lo){hi++;lo--}
 const x=t=>64+(t-from)*(w-82)/(to-from),y=v=>h-34-(v-lo)*(h-56)/(hi-lo);
 ctx.font="12px system-ui";ctx.textAlign="right";ctx.fillStyle="#8598af";
 for(let i=0;i<=4;i++){
  if(mode===2&&i%4)continue;
  const v=lo+i*(hi-lo)/4;
  ctx.fillText(Number(v.toPrecision(5)),57,y(v)+4,54);
  ctx.fillStyle="#93a6bf33";ctx.fillRect(64,y(v),w-82,1);ctx.fillStyle="#8598af";
 }
 ctx.textAlign="left";ctx.fillText(fmt(from),64,h-8,(w-84)/2);
 ctx.textAlign="right";ctx.fillText(fmt(to),w-18,h-8,(w-84)/2);
 ctx.strokeStyle="#18bcab";ctx.fillStyle="#18bcab";ctx.lineWidth=2;ctx.beginPath();
 const bw=Math.min(18,Math.max(1,(w-82)/rows.length*.7));
 for(let i=0;i<rows.length;i++){
  const [t,v]=rows[i],px=x(t),py=y(v);
  if(mode===1){ctx.fillRect(px-bw/2,y(0),bw,py-y(0)||1);continue}
  if(mode===2){if(v){ctx.fillStyle="#19c1a92b";ctx.fillRect(px,y(1),x(rows[i+1]?.[0]??to)-px,y(0)-y(1));ctx.fillStyle="#18bcab"}if(i)ctx.lineTo(px,y(rows[i-1][1]))}
  ctx.lineTo(px,py);if(rows.length<100)ctx.fillRect(px-2,py-2,4,4);
 }
 if(mode===2)ctx.lineTo(x(to),y(rows.at(-1)[1]));
 ctx.stroke();
 if(hover>=0){const [t,v]=rows[hover];ctx.fillRect(x(t),18,1,h-46);ctx.beginPath();ctx.arc(x(t),y(v),5,0,7);ctx.fill();tip.textContent=fmt(t)+" · "+v}
}
onmessage=e=>{if(e.source!==parent||!Array.isArray(e.data.rows))return;({rows,mode,from,to}=e.data);hover=-1;tip.textContent="";paint()};
onresize=paint;
canvas.onpointermove=e=>{
 if(!rows.length)return;
 const t=from+(e.clientX-64)*(to-from)/(innerWidth-82);
 let l=0,r=rows.length-1;while(l<r){let m=(l+r)>>1;if(rows[m][0]<t)l=m+1;else r=m}
 if(l&&t-rows[l-1][0]<rows[l][0]-t)l--;
 if(l!==hover){hover=l;paint()}
};
canvas.onpointerleave=()=>{hover=-1;tip.textContent="";paint()};
})();
