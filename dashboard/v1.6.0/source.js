// SPDX-License-Identifier: AGPL-3.0-or-later
(()=>{
const post=(type,data={})=>parent.postMessage({type,...data},"*");
const style=document.createElement("style");
style.textContent=`
*{box-sizing:border-box}
body{--paper:#fff;--ink:#18333a;--fade:#60777a;--line:#e1e9e8;--wash:#edf5f3;--sea:#116c64;margin:0;background:#f3f7f6;color:var(--ink);font:14px/1.4 system-ui,sans-serif;padding:clamp(12px,2.3vw,30px);overflow:auto;touch-action:auto;user-select:auto}
body.dark{--paper:#203238;--ink:#eefafa;--fade:#adbfbe;--line:#35484d;--wash:#273e42;--sea:#42c8ad;background:#14252b;color-scheme:dark}
*{touch-action:auto}html{scrollbar-width:none}::-webkit-scrollbar{display:none}.hero>div{min-width:0;max-width:100%;overflow-wrap:anywhere}.metricrow{display:flex;margin-top:8px;gap:8px}.metricrow select{flex:1;min-width:0}main{max-width:none;margin:auto}header,nav,.row,.tools,.bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap}header{justify-content:space-between}h1{font-size:clamp(22px,3vw,32px);letter-spacing:-.6px;margin:0}h2{font-size:16px;margin:22px 0 12px}small{color:var(--fade);font-size:12px}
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
.roomtools{margin:16px 0;padding:16px;background:var(--paper);border:1px solid var(--line);border-radius:18px}
.roomtags,.roomform,.roomwarn{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}
.roomtags button.chosen{border-color:var(--sea);color:var(--sea)}
.roomform input{flex:1 1 150px;min-width:0;cursor:text}
.danger{color:#ba393c;background:#fff0eb}
.roomwarn span{flex:1}.roomwarn{font-size:13px}
header select{font-size:13px;padding:9px;max-width:155px}
article[data-skin="1"]{border-radius:25px;background:linear-gradient(145deg,#f9ffffec,#d6edf3cb);color:#153c48;border:1px solid #fff;box-shadow:0 8px 20px #45778521,inset 0 -2px 6px #4781a123;--ink:#193a4a;--fade:#426277;--wash:#ffffff9c;--paper:#effaff;--line:#bccfdc;--sea:#20799c}
article[data-skin="1"].lit{background:linear-gradient(140deg,#fffdf4,#ffe3b4)}
article[data-skin="1"] .icon{border-radius:50%;box-shadow:0 4px 9px #1f6c8d22}
article[data-skin="1"] .body span{display:inline-block;padding:4px 10px;background:#ffffff87;border-radius:16px}
article[data-skin="2"]{background:#fcf6ea;border:1px solid #d9c9ad;border-radius:18px;box-shadow:0 5px 0 #d4c0a1,0 9px 16px #3f311519;--ink:#493829;--fade:#765d46;--paper:#fffdf7;--line:#dfcaad;--wash:#e9e0cf;--sea:#875d3a;color:var(--ink)}
article[data-skin="2"] .icon{border-radius:50%;border:3px solid #fffaf1;box-shadow:0 3px 7px #65380733,inset 0 0 0 2px #8e67472c}
article[data-skin="2"].lit .icon{background:radial-gradient(#fff7cb,#ffbc49);box-shadow:0 0 18px #ffba46}
article[data-skin="2"] .body span{font-size:17px;font-variant-numeric:tabular-nums;font-weight:700}
article[data-skin="3"]{background:linear-gradient(115deg,#122035,#213c58);border-radius:12px;min-height:168px;--ink:#fff;--fade:#b9d4f0;--paper:#243e57;--line:#496987;--wash:#305675;--sea:#7aefde;color:var(--ink)}
article[data-skin="3"]:focus-within{outline:3px solid #42cdce;outline-offset:2px}
article[data-skin="3"] .body strong{font-size:21px}article[data-skin="3"] .body span{font-size:17px;color:#82ecd7}
article[data-skin="4"]{border-radius:22px;background:radial-gradient(circle at 0 0,#4d4084,#251f46 70%);--ink:#f3efff;--fade:#c5bbf8;--paper:#332b57;--line:#675a97;--wash:#6855a0;--sea:#ddd5ff;color:var(--ink)}
article[data-skin="4"] .icon{border-radius:13px;box-shadow:0 0 17px #c6a3ff4d}
article[data-skin="4"].lit{box-shadow:inset 0 0 0 2px #ae93fa,0 4px 20px #9573fa33}
article[data-skin="4"].lit .toggle{background:#a283fc}
article.alert[data-skin]{outline:2px solid #e04b3d;outline-offset:-1px}
article.off[data-skin]{filter:grayscale(.8)}
@media(max-width:480px){header .row{gap:5px}header select{max-width:115px}.roomtools{padding:10px}.roomform button{padding:8px}}


article[data-skin="5"]{--ink:#f3f9ff;--fade:#bbcadc;--paper:#122237;--wash:#20324b;--line:#40516b;--sea:#76e1db;color:var(--ink);background:var(--paper);color-scheme:dark}
article[data-skin="5"].lit:not(.off,.alert){background:radial-gradient(circle at 14% 14%,color-mix(in srgb,var(--glow) 35%,transparent),transparent 65%),var(--paper);border-color:var(--glow)}
article[data-skin="5"].lit .icon{box-shadow:0 0 22px var(--glow);background:var(--glow);color:#122237}

header{gap:12px}header h1{min-width:0;overflow-wrap:anywhere;letter-spacing:-.025em;line-height:1.22}
header .home-title{padding:9px 12px;flex:1 1 200px;font-size:20px;font-weight:650;min-width:0;max-width:460px}
header .row{margin-left:auto}
.hero{isolation:isolate;display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr)) auto;gap:18px;padding:clamp(18px,2.2vw,32px);border-radius:22px;color:var(--tone,#fff);background:linear-gradient(112deg,#133d55,#215773 48%,#478987);box-shadow:0 5px 16px #0c32400d}
.hero:after,.hero:before{content:"";position:absolute;z-index:-1;pointer-events:none;border:none;border-radius:0;inset:0;width:auto;height:auto;box-shadow:none}
.hero:after{background:linear-gradient(110deg,#082538ba,#0d374e30);clip-path:polygon(0 93%,16% 78%,25% 88%,44% 63%,55% 82%,77% 48%,86% 68%,100% 30%,100% 100%,0 100%)}
.hero:before{background:radial-gradient(circle at 82% 38%,#ffedc8 0 21px,#ffeabc48 22px,transparent 78px),radial-gradient(ellipse 55% 120% at 78% 130%,#9edbc6,transparent)}
.hero>div{align-self:stretch;display:flex;flex-direction:column;justify-content:center;gap:5px}
.hero span{font-size:13px;font-weight:500;color:inherit;opacity:.91;line-height:1.4}
.hero strong{color:inherit;font-size:clamp(22px,2.1vw,34px);line-height:1.22;font-weight:650;font-variant-numeric:tabular-nums;letter-spacing:-.02em}
.hero button{background:#10283766;color:#fff;backdrop-filter:blur(14px);border:1px solid #ffffff44;border-radius:24px}
.hero[data-look="1"]{background:var(--paper);--tone:var(--ink);border:1px solid var(--line);border-radius:15px}
.hero[data-look="1"] span{color:var(--fade)}
.hero[data-look="1"] button{background:var(--wash);color:var(--sea);border-color:var(--line)}
.hero[data-look="1"]>div{border-inline-start:3px solid var(--sea);padding-inline-start:12px}
.hero[data-look="2"]{background:radial-gradient(ellipse at top right,#ffdc9688,transparent 50%),linear-gradient(120deg,#612c40,#a74e49 65%,#d48258)}
.hero[data-look="2"]:before{background:radial-gradient(circle at 85% 66%,#ffe3b4 0 42px,transparent 43px)}
.hero[data-look="2"]:after{background:linear-gradient(95deg,#72263344,#5a233fbb)}
.hero[data-look="3"]{background:radial-gradient(ellipse at 85% 100%,#53459b,transparent 70%),#141933}
.hero[data-look="3"]:before{background:radial-gradient(circle at 20% 70%,#fff8 0 1px,transparent 1.4px) 0 0/79px 57px,radial-gradient(circle,#f5ccfe80 0 1px,transparent 1.5px) 0 0/117px 39px}
.hero[data-look="3"]:after{background:#100d3544}
.hero[data-look="4"]{background:linear-gradient(110deg,#0a222c,#143b45);--tone:#80ffe0;border-radius:12px}
.hero[data-look="4"] strong{font-family:ui-monospace,monospace}
.hero[data-look="4"] span{color:#d4fbff}
.hero[data-look="4"]:before{background:linear-gradient(#68ebf011 1px,transparent 1px),linear-gradient(90deg,#68ebf011 1px,transparent 1px);background-size:22px 22px}
.hero[data-look="5"]{background:transparent;--tone:var(--ink);padding:0;gap:10px;box-shadow:none;border-radius:0}
.hero[data-look="5"]>div,.hero[data-look="5"] button{padding:18px;border-radius:16px;background:var(--paper);border:1px solid var(--line);color:inherit}
.hero[data-look="5"]>div strong{color:var(--sea)}
.hero[data-look="1"]:before,.hero[data-look="1"]:after,.hero[data-look="4"]:after,.hero[data-look="5"]:before,.hero[data-look="5"]:after{display:none}
.hero[data-look="0"]:before,.hero[data-look="2"]:before{opacity:.48}
.overview-picker{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:16px 0}
.overview-picker button{display:flex;align-items:center;gap:7px;font-size:13px}
.overview-picker button:before{content:"";border-radius:5px;background:var(--swatch);width:22px;height:17px;border:1px solid #839ba74a}
.overview-picker [aria-pressed=true]{outline:2px solid var(--sea);outline-offset:1px}
@media(max-width:1000px){.hero{grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr))}.hero button{justify-self:start}}
@media(max-width:550px){.hero{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.hero button{grid-column:1/-1;padding:7px 12px}.hero[data-look="5"]>div{padding:12px}.hero strong{font-size:21px}.hero span{font-size:12px}header h1{font-size:23px}.overview-picker button{padding:7px}}


.iconset{width:100%;font-size:13px}.iconset summary{padding:7px 0;cursor:pointer;font-weight:600}.iconset>div{display:grid;grid-template-columns:repeat(auto-fit,minmax(34px,1fr));gap:4px;padding:4px}
.iconset .iconset button,.tools .iconset button{display:grid;place-items:center;padding:4px;min-height:36px}
.iconset button:first-child{grid-column:span 2}.tools .iconset button[aria-pressed=true]{outline:2px solid var(--sea)}
article .tools .iconset .icon{width:25px;height:25px;background:none;color:inherit;box-shadow:none;border:0}
.fields{width:100%;font-size:13px;overflow-wrap:anywhere}.fields summary{cursor:pointer;padding:8px 0;font-weight:600}.fields label{display:flex;align-items:center;gap:8px;padding:6px 0}.fields input[type=checkbox]{width:17px;height:17px;flex:none;accent-color:#0b987d}

`;
document.head.append(style);
const icon={"lamp":"M9 18h6m-5 3h4M9 15C9 13 5 12 5 8a7 7 0 0114 0c0 4-4 5-4 7Z","switch":"M12 2v9M7 5a9 9 0 1010 0","socket":"M4 3h16v18H4zM9 8v4m6-4v4m-4 4h2","climate":"M9 14V5a3 3 0 016 0v9a5 5 0 11-6 0M12 8v10m6-12h3m-3 4h2","motion":"M15 5a3 3 0 11-6 0 3 3 0 016 0M7 12l5-2 5 2m-5-2v5l-4 6m4-6 4 6","contact":"M4 21V4l12-2v19zm8-10v2m5-8h3v16h-4","curtain":"M2 4h20M4 5v15h6L8 12l3-7m9 0v15h-6l2-8-3-7","lock":"M5 10h14v11H5zm3 0V7a4 4 0 018 0v3m-4 4v3","sensor":"M12 2l10 10-10 10L2 12Zm0 6v5m0 3v.2","leak":"M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13ZM8 15a4 4 0 0 0 4 4","smoke":"M3 3h18v4l-4 3H7L3 7ZM7 14q3 2 0 4m5-4q3 3 0 7m5-7q3 2 0 4","valve":"M2 9v12l20-12v12L2 9Zm10 6V4M7 4h10","bolt":"M14 2 4 14h7l-1 8 10-13h-7Z","fan":"M12 10C3 2 19-2 15 9l-1 3c10-9 13 7 2 3l-3-1c8 10-8 13-4 2l1-3C0 21-3 5 8 9l2 1M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0","tv":"M2 4h20v13H2zM8 21h8m-4-4v4","ac":"M2 4h20v10H2zM5 11h14M7 17l-2 3m7-3v4m5-4 2 3","alarm":"M4 17h16l-2-3V9a6 6 0 0 0-12 0v5Zm6 3q2 3 4 0M2 9q0-4 3-6m17 6q0-4-3-6","camera":"M3 6h12v12H3zM15 10l6-3v10l-6-3Z","sun":"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1","battery":"M2 7h17v10H2zM22 10v4M6 10v4m4-4v4m4-4v4","remote":"M6 2h12v20H6zM9 6h.1M14 6h.1M9 17h6m-5-5a2 2 0 1 1 4 0 2 2 0 1 1-4 0","washer":"M4 2h16v20H4ZM4 7h16M7 5h1m9 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0"};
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
let expanded="",title="",look=0,metrics=[null],spaces=[],removed=[],editingRoom="",deleting=false;
function restore(saved){
 const plan=Array.isArray(saved)?{cards:saved}:saved;
 title=plan.title||"";look=plan.look??0;metrics=structuredClone(plan.metrics||[null]);config=structuredClone(plan.cards||[]);
 spaces=[...(plan.rooms||[])];removed=[...(plan.removed||[])];
 editingRoom="";deleting=false;room="";
}
function roomTools(rooms,assigned,a,change){
 const wrap=el(root,"section",undefined,"roomtools");
 const top=el(wrap,"div",undefined,"row");el(top,"strong",a[94]);
 btn(top,"＋ "+a[95],()=>{editingRoom="+";deleting=false;draw()});
 const tags=el(wrap,"div",undefined,"roomtags");
 for(const r of rooms){
  const tag=btn(tags,r+" · "+config.filter(c=>assigned(c)===r).length+"  ✎",()=>{editingRoom="="+r;deleting=false;draw()});
  tag.classList.toggle("chosen",editingRoom==="="+r);
 }
 if(!editingRoom)return;
 const name=editingRoom.slice(1),form=el(wrap,"div",undefined,"roomform");
 const input=el(form,"input");input.maxLength=32;input.placeholder=a[2];input.value=name;input.required=true;
 input.setAttribute("aria-label",a[2]);
 const apply=el(form,"button",name?a[96]:a[95],"primary");input.onkeydown=e=>{if(e.key==="Enter")apply.click()};
 function replace(next){
  if(name){
   for(const c of config)if(assigned(c)===name)c.room=next||null;
   if(!removed.includes(name))removed.push(name);
   if(room===name)room=next;
  }
  spaces=rooms.filter(r=>r!==name);removed=removed.filter(r=>Object.values(data.defaultRooms).includes(r));
  if(next){spaces.push(next);removed=removed.filter(r=>r!==next)}
  editingRoom="";deleting=false;change()
 }
 apply.onclick=e=>{
  e.preventDefault();
  const text=input.value.trim();
  if(!text||text==="★"||text==="–"||text!==name&&rooms.includes(text)||!name&&rooms.length>=64){
   input.setCustomValidity(a[99]);input.reportValidity();return;
  }
  if(name!==text)replace(text);else{editingRoom="";draw()}
 };
 input.oninput=()=>input.setCustomValidity("");
 if(name){
  const del=btn(form,a[31],()=>{deleting=true;draw()},"danger");del.type="button";
 }
 btn(form,"×",()=>{editingRoom="";deleting=false;draw()}).type="button";
 if(deleting){
  const alert=el(wrap,"div",undefined,"roomwarn");el(alert,"span",a[98]+" · "+name);
  btn(alert,a[60],()=>replace(""),"danger");btn(alert,"×",()=>{deleting=false;draw()});
 }
 if(!deleting)requestAnimationFrame(()=>{input.focus({preventScroll:true});input.select()});
}

function draw(){
 if(!data)return;
 const {a,devices,scenes,defaultRooms}=data,scroll=scrollY;
 document.body.classList.toggle("dark",data.dark);
 const by=new Map(devices.map(d=>[d.id,d]));
 const rows=config.filter(c=>by.has(c.id)),ids=new Set(rows.map(r=>r.id));
 for(const d of devices)if(!ids.has(d.id))rows.push({id:d.id});
 config=[...rows,...config.filter(c=>!by.has(c.id))];
 const assigned=c=>c.room===null?"":c.room||(removed.includes(defaultRooms[c.id])?"":defaultRooms[c.id])||"";
 const rooms=[...new Set([...spaces,...config.map(assigned)])].filter(Boolean);
 if(!rooms.includes(room)&&room!=="★"&&room!=="–")room="";
 root.replaceChildren();
 const h=el(root,"header");if(edit){
  const input=el(h,"input",undefined,"home-title");
  input.maxLength=40;input.value=title;input.placeholder=a[110];input.setAttribute("aria-label",a[107]);
  input.oninput=()=>{title=input.value;dirty=true;action.querySelector(".primary").textContent=a[28]+" *"};
 }else el(h,"h1",title.trim()||a[110]);
 const action=el(h,"div",undefined,"row");
 const skin=el(action,"select");skin.setAttribute("aria-label",a[100]);
 for(let n=0;n<6;n++)el(skin,"option",a[101+n]).value=n;
 skin.value=data.skin||0;skin.onchange=()=>{data.skin=+skin.value;post("skin",{style:data.skin});draw()};
 if(edit)btn(action,a[118],()=>{restore(data.layout);edit=dirty=false;draw()});
 btn(action,edit?a[28]+(dirty?" *":""):a[27],()=>{if(edit&&editingRoom){root.querySelector(".roomform .primary")?.click();return}if(edit)post("save",{layout:{v:2,cards:config,rooms:spaces,removed,metrics,title:title.trim(),look}});else{edit=true;room="";draw()}},"primary");
 if(edit){
  const picker=el(root,"div",undefined,"overview-picker");el(picker,"strong",a[111]);
  ["linear-gradient(135deg,#144268,#59aba1)","#fafafa","linear-gradient(135deg,#8d3963,#fbad68)","linear-gradient(135deg,#211c55,#876fea)","#16424b","linear-gradient(90deg,#7fbdab 45%,transparent 45% 55%,#7fbdab 55%)"].forEach((swatch,n)=>{
   const option=btn(picker,a[112+n],()=>{look=n;change()});
   option.style.setProperty("--swatch",swatch);option.setAttribute("aria-pressed",String(look===n))
  });
 }
 const hero=el(root,"div",undefined,"hero");hero.dataset.look=look;
 const online=devices.filter(d=>!d.offline);
 const info=el(hero,"div");el(info,"span",a[33]+" · "+a[85]);el(info,"strong",online.length+" / "+devices.length);
 const hidden=(id,k)=>config.find(c=>c.id===id)?.hidden?.includes(k);
 const climate=online.filter(d=>!hidden(d.id,"temperature")).find(d=>d.attrs.temperature!=null&&d.attrs.humidity!=null)||online.find(d=>!hidden(d.id,"temperature")&&d.attrs.temperature!=null);
 const unit=k=>({temperature:"°C",humidity:"%",power:" W",active_power:" W",energy:" kWh",energy_total:" kWh",illuminance:" lx",battery:"%"})[k]||"";
 function reading(d,k,v){
  if(Object.hasOwn(d.formatted||{},k))return d.formatted[k];
  if(v==null||v==="")return "—";
  if(/^(presence|occupancy|motion|human_presence)$/.test(k)){
   if(/^(1|true|on|present|occupied|yes)$/i.test(v))return a[58];
   if(/^(0|false|off|absent|unoccupied|no)$/i.test(v))return a[59];
  }
  return String(v)+(Number.isFinite(+v)?unit(k):"");
 }
 const options=devices.flatMap(d=>Object.keys(d.attrs).filter(k=>!hidden(d.id,k)).map(k=>({id:d.id,key:k,title:d.title+" · "+(d.aliases?.[k]||k)})));
 if(edit){
  const toolbar=el(root,"section",undefined,"roomtools");
  const line=el(toolbar,"div",undefined,"row");el(line,"strong",a[111]+" · °C / kWh / "+a[58]);
  if(metrics.length<4)btn(line,"＋",()=>{metrics.push(null);change()});
  metrics.forEach((m,i)=>{
   const row=el(toolbar,"div",undefined,"metricrow"),pick=el(row,"select");
   el(pick,"option",a[38]+" · °C / %").value="";
   options.forEach((o,j)=>el(pick,"option",o.title).value=j);
   const j=m?options.findIndex(o=>o.id===m.id&&o.key===m.key):-1;
   if(m&&j<0)el(pick,"option",m.id+" · "+m.key+" —").value="-1";
   pick.value=m?String(j):"";pick.onchange=()=>{if(pick.value==="-1")return;const o=options[pick.value];metrics[i]=o?{id:o.id,key:o.key}:null;change()};
   const del=btn(row,"×",()=>{metrics.splice(i,1);change()});del.title=a[31]
  });
 }
 for(const m of metrics){
  if(m){
   if(hidden(m.id,m.key))continue;
   const d=by.get(m.id),zone=el(hero,"div");
   el(zone,"span",(d?.title||m.id)+" · "+(d?.aliases?.[m.key]||m.key));
   el(zone,"strong",!d||d.offline?a[55]:reading(d,m.key,d.attrs[m.key]));
  }else if(climate){
   const zone=el(hero,"div");el(zone,"span",climate.title);el(zone,"strong",reading(climate,"temperature",climate.attrs.temperature)+(!hidden(climate.id,"humidity")&&climate.attrs.humidity!=null?" · "+reading(climate,"humidity",climate.attrs.humidity):""));
  }
 }
 hero.style.setProperty("--cols",String(hero.children.length));
 btn(hero,a[0]+" ↗",()=>post("map"));
 if(!edit&&scenes.length){el(root,"h2",a[32]);const bar=el(root,"div",undefined,"bar");for(const s of scenes)btn(bar,s.name,()=>post("scene",{id:s.id}))}
 if(edit)roomTools(rooms,assigned,a,change);
 const filters=el(root,"nav");
 for(const r of ["","★",...rooms,"–"])btn(filters,r===""?a[86]:r==="★"?"★ "+a[87]:r==="–"?a[97]:r,()=>{room=r;draw()},room===r?"active":"");
 
 const shown=rows.filter(c=>room==="★"?c.star:room==="–"?!assigned(c):!room||assigned(c)===room);
 if(!edit&&!room)shown.sort((a,b)=>!!b.star-!!a.star);
 const grid=el(root,"div",undefined,"grid");
 if(!shown.length)el(grid,"small","—");
 function change(){dirty=true;draw()}
 function move(id,to){const from=rows.findIndex(c=>c.id===id);if(from>=0&&to>=0&&to<rows.length){config.splice(to,0,...config.splice(from,1));change()}}
 for(const c of shown){
  const d=by.get(c.id),i=rows.indexOf(c),node=el(grid,"article",undefined,[c.wide?"wide":"",d.on?"lit":"",d.alarm?"alert":"",d.offline?"off":""].join(" "));
  node.style.setProperty("--glow",/^#[0-9a-f]{6}$/i.test(d.color)?d.color:"#ffbc69");node.dataset.skin=c.skin??data.skin??0;
  const head=el(node,"div",undefined,"row");symbol(head,Object.keys(icon)[c.icon-1]||d.model);
  if(c.star)el(head,"span","★","star");
  if(d.can&&!edit){const sw=btn(head,"",()=>post("toggle",{id:c.id}),"toggle");sw.setAttribute("aria-label",d.title);sw.setAttribute("role","switch");sw.setAttribute("aria-checked",String(d.on))}
  const body=btn(node,"",()=>{if(!edit)post("open",{id:c.id})},"body");
  el(body,"small",assigned(c)||d.protocol);el(body,"strong",d.title);
  el(body,"span",d.offline?a[55]:c.key&&!c.hidden?.includes(c.key)&&d.attrs[c.key]!=null?(d.aliases?.[c.key]||c.key)+" · "+reading(d,c.key,d.attrs[c.key]):d.status||"—");
  if(edit){
   node.draggable=true;node.ondragstart=e=>{drag=c.id;e.dataTransfer.setData("text/plain","card")};
   node.ondragover=e=>e.preventDefault();node.ondrop=e=>{e.preventDefault();move(drag,i);drag=""};node.ondragend=()=>{drag=""};
   const tools=el(node,"div",undefined,"tools");
   btn(tools,c.star?"★":"☆",()=>{c.star=!c.star;change()},"star").title=a[87];
   btn(tools,"↔",()=>{c.wide=!c.wide;change()}).title=a[24];
   btn(tools,"↑",()=>move(c.id,i-1)).disabled=!i;btn(tools,"↓",()=>move(c.id,i+1)).disabled=i===rows.length-1;
   const picker=el(tools,"details",undefined,"iconset");
   el(picker,"summary",a[120]);
   const tray=el(picker,"div");
   btn(tray,a[38],()=>{delete c.icon;change()}).setAttribute("aria-pressed",String(!c.icon));
   Object.keys(icon).forEach((k,n)=>{
    const b=btn(tray,"",()=>{c.icon=n+1;change()});
    b.title=a[120]+" "+String(n+1).padStart(2,"0");b.setAttribute("aria-label",b.title);
    b.setAttribute("aria-pressed",String(n+1===c.icon));symbol(b,k);el(b,"small",String(n+1).padStart(2,"0"))
   });
   const input=el(tools,"select");input.setAttribute("aria-label",a[2]);
   el(input,"option",a[38]).value="";el(input,"option",a[97]).value="–";
   for(const name of rooms)el(input,"option",name).value=name;
   input.value=c.room===null?"–":c.room||"";
   input.onchange=()=>{if(!input.value)delete c.room;else c.room=input.value==="–"?null:input.value;change()};
   const kind=el(tools,"select");kind.setAttribute("aria-label",a[100]);
   el(kind,"option",a[100]+" · "+a[38]).value="";
   for(let n=0;n<6;n++)el(kind,"option",a[101+n]).value=n;
   kind.value=c.skin??"";kind.onchange=()=>{if(kind.value==="")delete c.skin;else c.skin=+kind.value;change()};
   const sel=el(tools,"select");el(sel,"option",a[38]).value="";
   for(const k of Object.keys(d.attrs))if(!c.hidden?.includes(k))el(sel,"option",d.aliases?.[k]||k).value=k;
   const fields=[...new Set([...(d.fields||Object.keys(d.attrs)),...(c.hidden||[])])];
   if(fields.length){
    const box=el(tools,"details",undefined,"fields");
    box.open=expanded===c.id;
    el(box,"summary",a[119]+" · "+(fields.length-(c.hidden?.length||0))+"/"+fields.length);
    box.ontoggle=()=>{if(box.isConnected)expanded=box.open?c.id:expanded===c.id?"":expanded};
    for(const k of fields){
     const label=el(box,"label"),check=el(label,"input");check.type="checkbox";check.checked=!c.hidden?.includes(k);
     el(label,"span",d.aliases?.[k]?d.aliases[k]+" · "+k:k);
     check.onchange=()=>{
      const set=new Set(c.hidden||[]);
      if(check.checked)set.delete(k);else set.add(k);
      if(set.size)c.hidden=[...set];else delete c.hidden;
      expanded=c.id;change()
     }
    }
   }
   sel.value=c.key||"";sel.onchange=()=>{c.key=sel.value;change()};
  }
 }
 scrollTo(0,scroll)
}
window.onmessage=e=>{
 if(e.source!==parent)return;
 if(e.data.type==="saved"){expanded="";edit=dirty=false;data.layout=structuredClone({v:2,cards:config,rooms:spaces,removed,metrics,title:title.trim(),look});draw()}
 if(e.data.type!=="dashboard")return;
 const first=!data;data=e.data;
 if(first)restore(data.layout);
 if(!edit||first)draw()
};
new ResizeObserver(()=>post("height",{height:Math.ceil(document.body.getBoundingClientRect().height)})).observe(document.body);post("ready");
})();
