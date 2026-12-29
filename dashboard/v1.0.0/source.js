// SPDX-License-Identifier: AGPL-3.0-or-later
(()=>{
const post=(type,data={})=>parent.postMessage({type,...data},"*");
const style=document.createElement("style");
style.textContent=`
*{box-sizing:border-box}
body{--paper:#fff;--ink:#18333a;--fade:#60777a;--line:#e1e9e8;--wash:#edf5f3;--sea:#116c64;margin:0;background:#f3f7f6;color:var(--ink);font:14px/1.4 system-ui,sans-serif;padding:clamp(12px,2.3vw,30px);overflow:auto;touch-action:auto;user-select:auto}
body.dark{--paper:#203238;--ink:#eefafa;--fade:#adbfbe;--line:#35484d;--wash:#273e42;--sea:#42c8ad;background:#14252b;color-scheme:dark}
main{max-width:1440px;margin:auto}header,nav,.row,.tools,.bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between}h1{font-size:clamp(22px,3vw,32px);letter-spacing:-.6px;margin:0}h2{font-size:16px;margin:22px 0 12px}small{color:var(--fade);font-size:12px}
button,input,select{position:static;transform:none;box-shadow:none;cursor:pointer;border:1px solid var(--line);padding:9px 13px;color:var(--ink);background:var(--paper);font:inherit;font-weight:550;border-radius:13px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
button:hover,button:focus-visible{border-color:var(--sea)}button:disabled{opacity:.45}
button.primary,nav button.active{background:var(--sea);color:var(--paper);border-color:transparent}
nav{margin:22px 0 10px}nav button{border-radius:30px;padding:7px 15px}
.hero{position:relative;overflow:hidden;border-radius:24px;background:radial-gradient(circle at 85% 160%,#72c5a6 0%,transparent 56%),linear-gradient(115deg,#164d56,#127467);padding:24px;color:white;margin:18px 0;display:flex;justify-content:space-between;align-items:center;gap:18px;flex-wrap:wrap}
.hero:after{content:'';position:absolute;border:1px solid #ffffff44;width:280px;height:280px;border-radius:50%;right:-50px;top:-90px;box-shadow:0 0 0 34px #ffffff09,0 0 0 68px #ffffff0a;pointer-events:none}
.hero strong{display:block;font-weight:550;font-size:31px}.hero span{color:#e2fbef}.hero button{z-index:1;background:#ffffff19;color:white;border-color:#ffffff61}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,224px),1fr))}
article{min-width:0;border:1px solid var(--line);background:var(--paper);padding:16px;border-radius:20px;box-shadow:0 4px 14px #16333106;display:flex;flex-direction:column;gap:10px;transition:border-color .2s}
article:hover{border-color:var(--sea)}article.lit{background:linear-gradient(130deg,#ffa92218,transparent),var(--paper);border-color:#e5ae585e}
article.alert{border-color:#df574c;background:linear-gradient(150deg,#f85e471e,transparent),var(--paper)}article.off{opacity:.68}
.wide{grid-column:span 2}.row{justify-content:space-between}.icon{color:var(--sea);background:var(--wash);width:44px;height:44px;border-radius:15px;display:grid;place-items:center}
.lit .icon{background:#ffe2a8;color:#985407}.alert .icon{background:#ffe4dc;color:#b13322}
.icon svg{width:25px;height:25px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round}
.body{background:none;padding:0;text-align:left;border:0;display:block;width:100%;margin-top:auto}
.body strong{display:block;font-weight:650;font-size:16px;line-height:1.3;margin:4px 0 6px;overflow-wrap:anywhere}.body span{display:block;font-size:14px;color:var(--fade);font-weight:500}
.toggle{position:relative;width:46px;height:27px;padding:0;border:none;border-radius:20px;background:#95a5aa}.toggle:before{content:'';position:absolute;left:4px;top:4px;border-radius:50%;background:white;width:19px;height:19px;transition:transform .2s}.lit .toggle{background:#14a687}.lit .toggle:before{transform:translateX(19px)}
.tools button{padding:6px 10px}.tools{border-top:1px solid var(--line);padding-top:10px}.tools select,.tools input{width:100%;min-width:0;font-size:13px}.star{color:#d89416}
.bar{gap:10px}.bar button{padding:12px 17px}.bar button:before{content:'▶';color:var(--sea);margin-right:8px;font-size:11px}
@media(max-width:550px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}article{padding:12px}.hero{padding:16px}.hero strong{font-size:25px}.icon{width:35px;height:35px}.row{gap:4px}.tools button{padding:5px}.body strong{font-size:14px}.body span{font-size:12px}}
@media(max-width:325px){.grid{grid-template-columns:1fr}.wide{grid-column:auto}}
`;
document.head.append(style);
const icon={
 lamp:"M9 18h6m-5 3h4M9 15C9 13 5 12 5 8a7 7 0 0114 0c0 4-4 5-4 7Z",
 switch:"M12 2v9M7 5a9 9 0 1010 0",
 socket:"M4 3h16v18H4zM9 8v4m6-4v4m-4 4h2",
 climate:"M9 14V5a3 3 0 016 0v9a5 5 0 11-6 0M12 8v10m6-12h3m-3 4h2",
 motion:"M15 5a3 3 0 11-6 0 3 3 0 016 0M7 12l5-2 5 2m-5-2v5l-4 6m4-6 4 6",
 contact:"M4 21V4l12-2v19zm8-10v2m5-8h3v16h-4",
 curtain:"M2 4h20M4 5v15h6L8 12l3-7m9 0v15h-6l2-8-3-7",
 lock:"M5 10h14v11H5zm3 0V7a4 4 0 018 0v3m-4 4v3",
 sensor:"M12 2l10 10-10 10L2 12Zm0 6v5m0 3v.2"
};
let data,config=[],room="",edit=false,drag="",focus=false,dirty=false;
const root=document.createElement("main");document.body.append(root);
function el(parent,tag,text,cl){
 const node=document.createElement(tag);if(cl)node.className=cl;
 if(text!==undefined)node.textContent=text;parent.append(node);return node;
}
function btn(p,text,fn,cl){const n=el(p,"button",text,cl);n.onclick=fn;return n}
function symbol(p,kind){
 const box=el(p,"div",undefined,"icon"),ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
 svg.setAttribute("viewBox","0 0 24 24");path.setAttribute("d",icon[kind==="ceiling"?"lamp":kind]||icon.sensor);svg.append(path);box.append(svg);
}
function draw(){
 if(!data)return;
 const {a,devices,scenes,defaultRooms}=data,scroll=scrollY;
 document.body.classList.toggle("dark",data.dark);
 const by=new Map(devices.map(d=>[d.id,d]));
 const rows=config.filter(c=>by.has(c.id)),ids=new Set(rows.map(r=>r.id));
 for(const d of devices)if(!ids.has(d.id))rows.push({id:d.id});
 config=[...rows,...config.filter(c=>!by.has(c.id))];
 const assigned=c=>c.room||defaultRooms[c.id]||"";
 const rooms=[...new Set([...Object.values(defaultRooms),...rows.map(assigned)])].filter(Boolean);
 if(!rooms.includes(room)&&room!=="★")room="";
 root.replaceChildren();
 const h=el(root,"header");el(h,"h1",a[84]);
 const action=el(h,"div",undefined,"row");
 if(edit)btn(action,a[26],()=>{config=structuredClone(data.layout);edit=dirty=false;draw()});
 btn(action,edit?a[28]+(dirty?" *":""):a[27],()=>{if(edit)post("save",{layout:config});else{edit=true;room="";draw()}},"primary");
 const hero=el(root,"div",undefined,"hero");
 const online=devices.filter(d=>!d.offline);
 const info=el(hero,"div");el(info,"span",a[33]+" · "+a[85]);el(info,"strong",online.length+" / "+devices.length);
 const climate=online.find(d=>d.attrs.temperature!=null&&d.attrs.humidity!=null)||online.find(d=>d.attrs.temperature!=null);
 if(climate){
  const zone=el(hero,"div");el(zone,"span",climate.title);el(zone,"strong",climate.attrs.temperature+"°C"+(climate.attrs.humidity!=null?"  ·  "+climate.attrs.humidity+"%":""));
 }
 btn(hero,a[0]+" ↗",()=>post("map"));
 if(!edit&&scenes.length){el(root,"h2",a[32]);const bar=el(root,"div",undefined,"bar");for(const s of scenes)btn(bar,s.name,()=>post("scene",{id:s.id}))}
 const filters=el(root,"nav");
 for(const r of ["","★",...rooms])btn(filters,r===""?a[86]:r==="★"?"★ "+a[87]:r,()=>{room=r;draw()},room===r?"active":"");
 const hints=el(root,"datalist");hints.id="rooms";for(const r of rooms)el(hints,"option").value=r;
 const shown=rows.filter(c=>room==="★"?c.star:!room||assigned(c)===room);
 if(!edit&&!room)shown.sort((a,b)=>!!b.star-!!a.star);
 const grid=el(root,"div",undefined,"grid");
 if(!shown.length)el(grid,"small","—");
 function change(){dirty=true;draw()}
 function move(id,to){const from=rows.findIndex(c=>c.id===id);if(from>=0&&to>=0&&to<rows.length){config.splice(to,0,...config.splice(from,1));change()}}
 for(const c of shown){
  const d=by.get(c.id),i=rows.indexOf(c),node=el(grid,"article",undefined,[c.wide?"wide":"",d.on?"lit":"",d.alarm?"alert":"",d.offline?"off":""].join(" "));
  const head=el(node,"div",undefined,"row");symbol(head,d.model);
  if(c.star)el(head,"span","★","star");
  if(d.can&&!edit){const sw=btn(head,"",()=>post("toggle",{id:c.id}),"toggle");sw.setAttribute("aria-label",d.title);sw.setAttribute("role","switch");sw.setAttribute("aria-checked",String(d.on))}
  const body=btn(node,"",()=>{if(!edit)post("open",{id:c.id})},"body");
  el(body,"small",assigned(c)||d.protocol);el(body,"strong",d.title);
  el(body,"span",d.offline?a[55]:c.key&&d.attrs[c.key]!=null?c.key+" · "+d.attrs[c.key]:d.status||"—");
  if(edit){
   node.draggable=true;node.ondragstart=e=>{drag=c.id;e.dataTransfer.setData("text/plain","card")};
   node.ondragover=e=>e.preventDefault();node.ondrop=e=>{e.preventDefault();move(drag,i);drag=""};node.ondragend=()=>{drag=""};
   const tools=el(node,"div",undefined,"tools");
   btn(tools,c.star?"★":"☆",()=>{c.star=!c.star;change()},"star").title=a[87];
   btn(tools,"↔",()=>{c.wide=!c.wide;change()}).title=a[24];
   btn(tools,"↑",()=>move(c.id,i-1)).disabled=!i;btn(tools,"↓",()=>move(c.id,i+1)).disabled=i===rows.length-1;
   const input=el(tools,"input");input.placeholder=a[2];input.value=assigned(c);input.maxLength=32;input.setAttribute("list","rooms");
   input.oninput=()=>{c.room=input.value.trim();dirty=true};
   const sel=el(tools,"select");el(sel,"option",a[38]).value="";
   for(const k of Object.keys(d.attrs))el(sel,"option",k).value=k;
   sel.value=c.key||"";sel.onchange=()=>{c.key=sel.value;change()};
  }
 }
 scrollTo(0,scroll)
}
window.onmessage=e=>{
 if(e.source!==parent)return;
 if(e.data.type==="saved"){edit=dirty=false;data.layout=structuredClone(config);draw()}
 if(e.data.type!=="dashboard")return;
 const first=!data;data=e.data;
 if(first)config=structuredClone(data.layout);
 if(!edit||first)draw()
};
post("ready");
})();
