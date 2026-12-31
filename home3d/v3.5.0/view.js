// SPDX-License-Identifier: AGPL-3.0-or-later
import * as T from 'three';
const emit=(type,data={})=>parent.postMessage({type,...data},'*');
function start(){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:false});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
 let quality=1,animation=[],lastTime=performance.now(),waiting;
 const halo=document.createElement('canvas');halo.width=halo.height=128;
 const ctx=halo.getContext('2d'),grad=ctx.createRadialGradient(64,64,1,64,64,64);
 grad.addColorStop(0,'white');grad.addColorStop(.4,'#ffffff80');grad.addColorStop(1,'#ffffff00');
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128);
 const tex=new T.CanvasTexture(halo),circle=new T.PlaneGeometry(4.8,4.8);
 const canvas=renderer.domElement;
 document.body.append(canvas);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,200),ray=new T.Raycaster();
 const sun=new T.DirectionalLight(0xffefd5,2.1),sky=new T.HemisphereLight(0xffffff,0xb2c7de,1.8);
 sun.position.set(-6,15,9);scene.add(sun,sky);
 sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0005;
 Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,far:65});sun.shadow.camera.updateProjectionMatrix();
 const lights=Array.from({length:8},()=>new T.PointLight(0xffffff,0,5.6,1.7));
 const cylinder=new T.CylinderGeometry(1,1,1,24),ring=new T.TorusGeometry(.42,.023,8,36);
 let motion=[];
 const panels=[];
 function wall(g,x,z,vertical,length,height,color){
  const item=model[g.userData.id],t=item.thickness??.12;
  height=item.height??height;
  color=item.tint||color;
  let surface;

  const axis=(g.rotation.y/(Math.PI/2)+(vertical?1:0))%2;
  const origin=new T.Vector3(x,0,z).applyQuaternion(g.quaternion).add(g.position);
  const holes=model.filter(v=>v.kind==='door'&&v.r%2===axis&&Math.abs(axis?v.x-origin.x:v.z-origin.z)<.19)
    .map(v=>(axis?v.z-origin.z:v.x-origin.x)*(g.rotation.y>2?-1:1)).sort((a,b)=>a-b);
  let cursor=-length/2;
  function section(to){
   if(to<=cursor)return;
   const mid=(cursor+to)/2,n=to-cursor;
   const m=solid(g,vertical?t:n,height,vertical?n:t,x+(vertical?0:mid),height/2,z+(vertical?mid:0),0xf7f4e9);
   if(!surface){
    surface=m.material.clone();surface.color.set(color);
    const alpha=item.opacity??1;
    surface.transparent=alpha<1;surface.opacity=alpha;surface.depthWrite=alpha>=1;
   }
   m.material=surface;m.castShadow=surface.opacity>.5;
   panels.push({m,height,auto:item.cut??false,origin,normal:new T.Vector3(x,0,z).normalize().applyQuaternion(g.quaternion)});
  }
  for(const gap of holes){if(gap+.57<=cursor||gap-.57>=length/2)continue;section(gap-.57);cursor=gap+.57}
  section(length/2);
 }
 const box=new T.BoxGeometry(),sphere=new T.SphereGeometry(.23,18,12),mats=new Map(),labels=[],objects=[];
 const plane=new T.Plane(new T.Vector3(0,1,0),0);
 let previous=[],model=[],selected=-1,edit=false,night=false,angle=.56,tilt=.81,zoom=1,center=new T.Vector3(),span=14,drag,queued=false;
 function mat(c,lit){
  let k=c+':'+lit;
  if(!mats.has(k))mats.set(k,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.9}));
  return mats.get(k);
 }
 function solid(g,w,h,d,x,y,z,c,lit=false,geo=box){
  const m=new T.Mesh(geo,mat(c,lit));m.scale.set(w,h,d);m.position.set(x,y,z);m.receiveShadow=true;m.castShadow=!lit&&h>.1;g.add(m);return m;
 }
 const skinCss=document.createElement('style');
 skinCss.textContent=`
 body[data-skin="1"] button:not(.area){border-radius:20px;background:#f0fbffe6;color:#133e54;border:1px solid #fff;box-shadow:0 5px 18px #33567438;backdrop-filter:blur(8px)}
 body[data-skin="1"] button.on{background:#ffdf9cef;color:#4a3318}
 body[data-skin="2"] button:not(.area){border-radius:9px;background:#fff5de;color:#543722;box-shadow:0 3px 0 #ac815c,0 7px 12px #53270930;border:1px solid #f5d7a7}
 body[data-skin="2"] button.on{background:#ffcb70}
 body[data-skin="3"] button:not(.area){font-size:15px;padding:9px 14px;border-radius:6px;background:#12263c;color:#fff;border:2px solid #acc8e7}
 body[data-skin="3"] button.on{border-color:#63f6dc;color:#82f9e8}
 body[data-skin="3"] button span{font-size:14px!important}
 body[data-skin="4"] button:not(.area){border-radius:10px;background:#302654eb;color:#f4eeff;border:1px solid #af93ff;box-shadow:0 3px 12px #48228055}
 body[data-skin="4"] button.on{background:#724ad9;box-shadow:0 0 12px #a489ff}
 body[data-skin="5"] button:not(.area){border-radius:14px;background:#132436ed;color:#e4fbff;border:1px solid #506680}
 body[data-skin="5"] button.on{border-color:var(--glow);box-shadow:0 0 16px var(--glow)}
 body.spacious button.area{font-size:clamp(9px,1.1vw,12px);padding:2px 5px;opacity:.92;max-width:14vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;border-radius:5px;pointer-events:none}body.spacious.editing button.area{pointer-events:auto}body.spacious.night button.area{color:#fff;background:#142330cc}
 body[data-skin] button.sel{outline:3px solid #06b9a9}
 `;
 document.head.append(skinCss);
 // One shared texture per effect. Allocate only when the first active object needs it.
 let filmTimer=0;
 const films=new Map(),active=new Set(),flow=[];
 function overlay(group,key,w,h,y,z){
  if(!films.has(key)){
   const c=document.createElement('canvas');c.width=256;c.height=key==='tv'?144:256;
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.generateMipmaps=false;map.minFilter=T.LinearFilter;
   films.set(key,{ctx:c.getContext('2d'),material:new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),last:-100});
  }
  active.add(key);
  const m=new T.Mesh(new T.PlaneGeometry(w,h),films.get(key).material);
  m.position.set(0,y,z);if(key==='wet')m.rotation.x=-Math.PI/2;
  m.raycast=()=>{};group.add(m);planes.push(m.geometry);
 }
 const planes=[];
 function drawFilm(key,now){
  const f=films.get(key);if(now-f.last<80)return;
  f.last=now;const c=f.ctx,t=now*.001;
  if(key==='tv'){
   const grad=c.createLinearGradient(0,0,0,144);
   for(const [s,color] of [[0,'#386adf'],[.52,'#ffb492'],[.53,'#40d2dd'],[1,'#0a608f']])grad.addColorStop(s,color);
   c.fillStyle=grad;c.fillRect(0,0,256,144);c.fillStyle='#fff8bd';c.beginPath();c.arc(177,48,23,0,7);c.fill();
   const poly=(color,points)=>{c.fillStyle=color;c.beginPath();for(const p of points)c.lineTo(...p);c.fill()};
   poly('#464581',[[0,44],[41,22],[108,76],[0,76]]);
   poly('#206084',[[256,35],[192,76],[256,76]]);
   for(let j=0;j<21;j++){c.fillStyle='#ffffff85';c.fillRect((j*83+t*20)%280-24,82+j*3,7+j%4*5,2)}
   c.save();c.translate((t*21)%340-40,106+Math.sin(t*3)*2);
   poly('#fff',[[0,-58],[0,-4],[-32,-4]]);poly('#ff7959',[[4,-46],[28,-4],[4,-4]]);
   poly('#20365a',[[-34,0],[34,0],[24,10],[-24,10]]);c.restore();
  }else{
   c.clearRect(0,0,256,256);
   c.fillStyle='rgba(0,142,237,.38)';c.fillRect(0,0,256,256);
   for(const [x,y,r] of [[74,108,65],[145,151,83],[176,68,44]]){
    c.fillStyle='#22b6ef77';c.beginPath();c.ellipse(x,y,r,r*.76,.2,0,7);c.fill();
    for(let i=0;i<2;i++){
     const u=(t*.55+x*.11+i*.5)%1;
     c.strokeStyle='rgba(210,252,255,'+(1-u)+')';c.lineWidth=3;c.beginPath();c.arc(x,y,r*u,0,7);c.stroke();
    }
   }
  }
  f.material.map.needsUpdate=true;
 }


 skinCss.textContent+=`
 body:not(.editing) button.pin{background:rgba(17,36,52,.32)!important;color:#fff!important;backdrop-filter:none!important;border:1px solid #fff5!important;box-shadow:none!important;text-shadow:0 1px 3px #001522,0 0 2px #001522;font-size:12px!important;padding:4px 8px!important;border-radius:10px!important;max-width:180px!important;white-space:normal!important;overflow-wrap:anywhere}
 button.pin b:before{content:"";display:inline-block;width:8px;height:8px;background:#c6d1db;border-radius:50%;margin-right:5px;box-shadow:0 0 0 1px #1235}
 button.pin.on b:before{background:#43ffbe;box-shadow:0 0 7px #00f5bd}
 body:not(.editing) button.pin.alert{background:#ae173caa!important}
 body:not(.editing) button.pin:hover,body:not(.editing) button.pin:focus-visible{background:#102e47bf!important}
 button.pin.alert b:before{background:#ffcc70}
 button.pin.away b:before{background:#687488}
 `;
 function label(i,v,y){
  const a=document.createElement('button');const [title,...lines]=v.label.split('\n');const b=document.createElement('b');b.textContent=title;a.append(b);
  if(lines.length){const sub=document.createElement('span');sub.style.cssText='display:block;font:500 11px system-ui;opacity:.88;margin-top:2px';sub.textContent=lines.join(' · ');a.append(sub)}a.style.setProperty('--glow',/^#[a-f0-9]{6}$/i.test(v.color)?v.color:'#ffbc69');a.className=(v.on?'on ':'')+(i===selected?'sel ':'')+(v.kind==='room'?'area':'');
  if(v.offline)a.style.cssText='background:#687581;color:white';
  if(v.alarm&&!v.offline)a.style.cssText='background:#bf3037;color:white';
  if(v.linked||v.kind==='device'){
   a.classList.add('pin');
   const old=previous[i];
   if(old&&old.kind===v.kind&&(old.label!==v.label||old.on!==v.on||old.alarm!==v.alarm||old.offline!==v.offline))
    a.animate([{outline:'2px solid #4ce5c9',outlineOffset:'0px'},{outline:'2px solid transparent',outlineOffset:'8px'}],{duration:850});
   if(v.offline)a.classList.add('away');else if(v.alarm||v.wet)a.classList.add('alert');
  }
  a.oncontextmenu=e=>e.preventDefault();
  if(v.linked)a.style.pointerEvents='auto';a.style.touchAction='none';a.onpointerdown=e=>down(e,i);a.onclick=e=>{if(!e.detail)emit('pick',{i})};document.body.append(a);labels.push({a,i,y});
 }
 function rebuild(){
  for(const material of new Set(panels.map(p=>p.m.material)))material.dispose();
  panels.length=0;active.clear();flow.length=0;
  for(const geo of planes)geo.dispose();planes.length=0;
  const before=new Map(motion.map(f=>[f.i+':'+f.k,f.hinge?f.level:f.angle]));
  motion=[];
  const prev=new Map(animation.map(f=>[f.index,f.level]));
  for(const f of animation)f.material.dispose();
  animation=[];let used=0;
  renderer.shadowMap.enabled=sun.castShadow=quality===2;
  for(let i=0;i<lights.length;i++){
   const l=lights[i];l.intensity=0;
   if(i<[0,4,8][quality])scene.add(l);else scene.remove(l);
  }
  for(const g of objects)scene.remove(g);
  for(const l of labels)l.a.remove();
  objects.length=labels.length=0;
  document.body.classList.toggle('night',night);document.body.classList.toggle('spacious',model.length>42);document.body.classList.toggle('editing',edit);
  sky.intensity=night?.27:1.45;sun.intensity=night?.18:1.75;
  model.forEach((v,i)=>{
   const {kind:k,x,z,w,d,r}=v,g=new T.Group();
   g.position.set(x,0,z);g.rotation.y=r*Math.PI/2;g.userData.id=i;objects.push(g);scene.add(g);
   const block=(...a)=>solid(g,...a),accent=i===selected?0x00b9ae:0xf7f4e9;
   if(k==='room'){
    block(w,.25,d,0,-.15,0,0x678796);
    block(w-.06,.07,d-.06,0,-.03,0,i===selected?0xb1e1d6:[0xe6d0b1,0xd7e1d8,0xe3ded1,0xcddae7][i%4]);
    for(let j=.52;j<d-.1;j+=.52)block(w-.1,.008,.018,0,.009,j-d/2,0xc6b99f);
    for(let j=0;j<4;j++)if(v.walls&(1<<j)){
     let h=j<2?1.26:.25;
     wall(g,j%2?(j===1?-1:1)*w/2:0,j%2?0:(j===0?-1:1)*d/2,j%2,j%2?d:w,h,accent);
    }
    if(edit&&i===selected)block(.4,.23,.4,w/2,.22,d/2,0x078c89,true).userData.handle=true;
    if(v.wet&&!v.offline)overlay(g,'wet',w-.14,d-.14,.035,0);
    label(i,v,.05);
   }else if(k==='device'||v.smart){
    const tint=v.offline?0x909da4:v.alarm?0xe43244:v.on?0xffb947:0x1d8d97;
    const orb=(x,y,z,size,c)=>block(size,size,size,x,y,z,c,true,sphere);
    const type=v.model,open=v.on&&!v.offline;
    if(type==='lamp'||type==='ceiling'){
     if(type==='lamp'){block(.22,.32,.22,0,.99,0,0x455768);orb(0,1.32,0,1.28,open?v.color:tint)}
     else block(.95,.13,.95,0,1.3,0,open?v.color:tint,true);
     const target=open?v.brightness:0,level=prev.get(i)??target;
     const material=new T.MeshBasicMaterial({map:tex,color:v.color,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
     const pool=new T.Mesh(circle,material);pool.rotation.x=-Math.PI/2;pool.position.y=.036;pool.raycast=()=>{};g.add(pool);
     let light=null;
     if((target||level)&&used<[0,4,8][quality]){
      light=lights[used++];light.position.set(x,1.65,z);light.color.set(v.color);
     }
     animation.push({material,light,index:i,level,target,from:level,start:performance.now()});
    }else if(type==='motion'){
     orb(0,1,0,.66,tint);block(.28,.4,.2,0,.62,0,tint,true);
     for(const j of [-1,1])block(.09,.4,.11,.095*j,.23,0,tint,true);
    }else if(type==='contact'){
     block(.12,1.34,.13,-.46,.67,0,0x4e666e);
     block(open?.13:.92,1.28,open?.92:.13,open?-.46:0,.65,open?.46:0,tint);
    }else if(type==='curtain'){
     block(1.8,.08,.1,0,1.42,0,0x4d5969);
     for(const j of [-1,1]){const width=.88-.73*(v.position??(open?1:0));block(width,1.33,.1,(.9-width/2)*j,.71,0,0x6898bf)}
    }else if(type==='socket'||type==='switch'){
     block(.72,.76,.15,0,.54,0,0xf7f9fa);
     if(type==='socket')for(const j of [-1,1])block(.1,.19,.03,.14*j,.57,.09,0x233642);
     else block(.4,.39,.09,0,.6,.09,tint,true);
     block(.25,.05,.03,0,.26,.09,tint,true);
    }else if(type==='smoke'||type==='gas'||type==='co'){
     const round=type==='smoke';
     block(.76,.16,.76,0,1.33,0,0x435365);
     block(.72,.19,.72,0,1.46,0,0xf9fafb);
     for(let j=-2;j<=2;j++)block(.4,.025,.037,0,1.56,j*.085,0x384c5d);
     block(.12,.055,.09,0,1.56,.29,v.alarm?0xff2244:round?0x00bea8:type==='gas'?0xffc04a:0x458ee0,true);
    }else if(type==='valve'){
     block(1.24,.22,.24,0,.39,0,0xb7bbc4);
     for(const j of [-1,1])block(.14,.35,.35,j*.39,.39,0,0xc99957);
     block(.45,.54,.46,0,.52,0,0x327da9);
     block(open?.92:.14,.13,open?.14:.92,0,.89,0,open?0x0eaa80:0xda554a,true);
    }else if(type==='leak'||type==='robot'){
     const s=type==='robot'?.91:.47;
     block(s,.19,s,0,.14,0,0x304452);block(s,.09,s,0,.28,0,0xf9fafa);
     block(.23,.07,.12,0,.35,0,tint,true);
    }else if(type==='lock'){
     block(.48,1.02,.18,0,.61,0,0x253544);block(.26,.28,.04,0,.87,.11,tint,true);
     block(.68,.1,.11,.21,.55,.19,0xdacbb2);
    }else if(type==='camera'||type==='siren'){
     block(.57,.09,.46,0,.08,0,0x455766);block(.12,.54,.14,0,.38,0,0xd7e6ed);
     orb(0,.82,0,1.44,type==='camera'?0xf8fafb:0xdb4147);
     orb(0,.82,.26,.74,0x172b37);orb(0,.82,.39,.29,tint);
    }else if(type==='computer'){
     block(1.25,.76,.1,0,.77,0,0x213746);block(1.13,.64,.03,0,.77,.06,open?0x64d4ea:0x455774);
     block(.13,.39,.14,0,.24,0,0x687b87);block(.56,.07,.35,0,.07,0,0x61727a);
     block(.89,.05,.25,0,.07,.42,0xb1bbc9);
    }else if(type==='router'){
     block(.96,.22,.63,0,.16,0,0x273a45);
     for(const j of [-1,0,1]){block(.05,.65,.05,j*.39,.53,-.24,0x253544);block(.08,.04,.03,j*.16,.16,.33,tint,true)}

    }else if(type==='climate'){
     block(.38,.98,.15,0,.65,0,0xf5f6fb);block(.08,.58,.07,0,.75,.1,tint,true);orb(0,.4,.11,.46,tint);
    }else{
     block(.17,.76,.17,0,.4,0,0x264456);orb(0,.93,0,1,tint);
    }
    if(v.alarm&&!v.offline){
     const pad=block(1.75,.04,1.75,0,.038,0,type==='leak'?0x008aff:0xfb3046,true);
     animation.push({pulse:pad,material:pad.material.clone()});pad.material=animation.at(-1).material;pad.material.transparent=true;
    }
    if(v.label)label(i,v,1.83);
   }else if(k==='sofa'){
    block(2.45,.44,1,0,.31,0,0x397d7b);block(2.45,.8,.23,0,.53,-.45,0x3e8884);
    for(let j of [-1,1]){block(.96,.19,.74,j*.51,.6,.05,0x80b4a3);block(.21,.62,1,j*1.14,.42,0,0x569388)}
   }else if(k==='bed'){
    block(1.88,.42,2.26,0,.26,0,0x916649);block(1.8,.22,2.16,0,.58,0,0xfff9ed);
    block(1.84,.15,1.45,0,.74,.35,0x788ea8);for(let j of [-.44,.44])block(.73,.21,.46,j,.78,-.72,0xfff9ed);
   }else if(k==='table'){
    for(let j of [-.7,.7])for(let a of [-.36,.36])block(.11,.75,.11,j,.38,a,0x735448);
    block(1.8,.14,1,0,.8,0,0xc08c57);block(.34,.24,.35,0,1,0,0x4a9278);
   }else if(k==='tv'){
    block(1.94,.42,.52,0,.23,0,0xb08768);block(1.65,.94,.11,0,1.02,0,0x24394b);block(1.54,.84,.04,0,1.03,.07,0x142331);
    if(v.on&&!v.offline)overlay(g,'tv',1.54,.84,1.03,.094);
   }else if(k==='wall')wall(g,0,0,false,w,1.27,accent);
   else {
    const porcelain=0xf9faf8,steel=0x859ba4,oak=0xc88e59,slate=0x344858,water=0x78cee2;
    const oval=(w,h,d,x,y,z,c)=>block(w/.46,h/.46,d/.46,x,y,z,c,false,sphere);
    const disk=(rad,h,x,y,z,c)=>block(rad,h,rad,x,y,z,c,false,cylinder);
    const knob=(x,y,z)=>oval(.07,.07,.07,x,y,z,slate);
    const faucet=(x,y,z)=>{disk(.028,.24,x,y,z,steel);block(.055,.05,.21,x,y+.115,z+.085,steel)};
    const live=v.on&&!v.offline;
    if(k==='lawn'){
     block(w,.16,d,0,-.045,0,i===selected?0x52bdb1:0x729b59);
     const n=Math.ceil(w/.55);
     for(let j=0;j<n;j+=2)block(w/n,.008,d,-w/2+w/n*(j+.5),.038,0,0x7aa760);
    }else if(k==='stepping'){
     const n=Math.ceil(d/.58);
     for(let j=0;j<n;j++)block(w*.87,.09,d/n*.78,0,.064,(j+.5)*d/n-d/2,j%2?0xe0d7c1:0xccc7b7);
    }else if(k==='fence'){
     const n=Math.ceil(w/1.5);
     for(let j=0;j<=n;j++){
      const xx=(j/n-.5)*w;
      block(.13,.94,.13,xx,.47,0,0x865536);
      block(.16,.07,.16,xx,.95,0,0xf0ddbc);
     }
     for(let j=0;j<3;j++)block(w,.15,.07,0,.27+j*.24,0,0xc49664);
    }else if(k==='piano'){
     const ebony=0x253038;
     block(1.69,1.23,.42,0,.63,-.15,ebony);block(1.75,.08,.49,0,1.27,-.15,slate);
     block(1.72,.13,.38,0,.76,.22,ebony);
     for(let side of [-1,1])block(.09,.76,.12,side*.79,.38,.32,ebony);
     for(let j=0;j<21;j++){
      const xx=(j-10)*.074;
      block(.069,.04,.27,xx,.842,.255,porcelain);
      if(![2,6].includes(j%7))block(.038,.045,.16,xx+.036,.88,.2,0x121922);
     }
     for(let q of [-1,0,1])block(.045,.04,.19,q*.085,.08,.15,0xc59451);
     block(.61,.27,.05,0,1.05,.09,0xfff1d6).rotation.x=-.18;
     block(.71,.11,.38,0,.5,.88,0x844f3c);
     for(let j of [-1,1])block(.08,.48,.32,j*.29,.25,.88,ebony);
    }else if(k==='dishwasher'){
     block(.87,.9,.77,0,.46,0,steel);block(.84,.7,.045,0,.43,.395,0xd4dfe1);
     block(.85,.1,.05,0,.82,.4,slate);block(.48,.045,.08,0,.72,.45,steel);
     block(.1,.04,.02,.3,.82,.44,live?0x59ffbf:0xaeb9bd,true);
     block(.89,.065,.81,0,.93,0,porcelain);
    }else if(k==='sink'){
     block(1.71,.87,.76,0,.44,0,oak);block(1.78,.07,.83,0,.91,0,porcelain);
     for(let j of [-1,1]){
      block(.74,.023,.54,j*.4,.954,.045,steel);
      block(.65,.019,.44,j*.4,.971,.045,0x566e7a);
      disk(.055,.02,j*.4,.982,.04,0xb9ccd1);
      knob(j*.09,.67,.39);
     }
     disk(.035,.39,0,1.14,-.29,slate);block(.07,.07,.36,0,1.32,-.11,slate);disk(.033,.11,0,1.28,.065,slate);
    }else if(['pendant','strip','bedside','gardenlamp'].includes(k)){
     const lit=v.linked?live:night,c=lit?0xffda87:0xfff1d1;
     if(k==='pendant'){
      disk(.05,.35,0,2.25,0,slate);disk(.46,.1,0,2.08,0,slate);
      block(.4,.085,.4,0,2,0,c,lit,cylinder);
      disk(.105,.04,0,2.15,0,0xc19355);
     }else if(k==='strip'){
      block(w,.105,.09,0,1.73,0,slate);block(w,.065,.11,0,1.77,.015,lit?0xffbd60:c,true);
     }else if(k==='bedside'){
      block(.59,.54,.52,0,.29,0,oak);block(.61,.055,.55,0,.58,0,0xf2d1a3);
      for(const y of [.18,.43]){block(.54,.205,.045,0,y,.26,0xc99868);knob(0,y,.3)}
      disk(.105,.046,0,.64,0,slate);disk(.024,.27,0,.79,0,0xb17e4d);
      block(.19,.27,.19,0,1.01,0,c,lit,cylinder);
     }else{
      disk(.155,.13,0,.105,0,slate);disk(.058,.81,0,.51,0,slate);
      disk(.17,.06,0,.91,0,slate);block(.14,.29,.14,0,1.08,0,c,lit,cylinder);
      disk(.19,.07,0,1.26,0,slate);disk(.095,.07,0,1.32,0,slate);
     }
     if(lit){
      const material=new T.MeshBasicMaterial({map:tex,color:0xffbf66,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
      const pool=new T.Mesh(circle,material);pool.rotation.x=-Math.PI/2;pool.position.y=.065;
      const size=k==='pendant'?1.02:.57;
      pool.scale.set(k==='strip'?w*.38:size,k==='strip'?.42:size,1);
      pool.raycast=()=>{};g.add(pool);
      animation.push({material,index:i,level:.72,target:.72,from:.72,start:performance.now()});
     }
    }else if(k==='door'||k==='window'){
     const pane=k==='window',height=pane?.91:1.67,base=pane?.62:0;
     for(const sign of [-1,1])block(.075,height,.17,.56*sign,base+height/2,0,accent);
     block(1.2,.09,.19,0,base+height,0,accent);
     if(pane)block(1.2,.08,.22,0,base,0,accent);
     const hinge=new T.Group(),side=v.right?-1:1;
     hinge.position.set(-.52*side,base,0);g.add(hinge);
     const panel=(w,h,d,x,y,z,c)=>solid(hinge,w,h,d,x*side,y,z,c);
     panel(1.04,height-.05,.075,.52,height/2,0,pane?water:oak);
     if(pane){panel(.06,height,.12,.52,height/2,0,porcelain);panel(1,.05,.12,.52,height*.56,0,porcelain)}
     else for(const z of [-.048,.048]){
      for(const y of [.43,1.21])panel(.73,.57,.025,.52,y,z,0xb47748);
      panel(.19,.055,.08,.88,.83,z*1.8,slate);
     }
     const target=live?1:0;
     motion.push({i,k,hinge,from:before.get(i+':'+k)??target,target,side,start:performance.now()});
    }else if(k==='toilet'){
     oval(.44,.47,.56,0,.24,.06,porcelain);oval(.55,.27,.69,0,.42,.08,porcelain);
     oval(.36,.05,.45,0,.55,.12,0x96b6c1);oval(.27,.045,.34,0,.558,.12,water);
     block(.52,.78,.24,0,.41,-.32,porcelain);block(.57,.065,.28,0,.83,-.32,porcelain);disk(.046,.02,0,.87,-.32,steel);
    }else if(k==='basin'){
     block(.91,.69,.52,0,.38,0,oak);block(.97,.08,.6,0,.76,0,porcelain);
     for(const x of [-.1,.1])knob(x,.57,.28);
     oval(.73,.23,.45,0,.86,.045,porcelain);oval(.58,.06,.32,0,.959,.045,0xa3c0c9);
     faucet(0,.97,-.2);block(.78,.64,.05,0,1.42,-.3,steel);block(.71,.57,.055,0,1.42,-.29,0xbddfe6);
    }else if(k==='tub'){
     block(1.81,.43,.84,0,.23,0,porcelain);block(1.6,.025,.65,0,.46,0,water);
     for(const j of [-1,1]){block(1.8,.13,.1,0,.47,j*.375,porcelain);block(.12,.13,.74,.85*j,.47,0,porcelain)}
     faucet(.68,.61,-.35);
    }else if(k==='shower'){
     block(1,.1,1,0,.06,0,porcelain);disk(.06,.02,0,.12,0,steel);
     for(const j of [-1,1])block(.05,1.85,.05,j*.47,.96,-.46,steel);
     block(1,1.68,.035,0,.95,-.46,0xb0dbe4);faucet(0,1.65,-.4);disk(.16,.045,0,1.75,-.21,slate);
     for(let j=0;j<4;j++)block(.025,1.5,.22,.48,.9,-.31+j*.23,0xd8edee);
    }else if(k==='washer'){
     block(.82,.94,.72,0,.49,0,porcelain);
     for(const [r,z,c] of [[.31,.37,steel],[.25,.405,slate],[.19,.43,0x497589]])disk(r,.05,0,.44,z,c).rotation.x=1.571;
     knob(.27,.85,.38);block(.26,.07,.04,-.2,.84,.36,slate);
    }else if(k==='ac'){
     block(1.65,.47,.4,0,1.51,0,porcelain);block(1.45,.085,.04,0,1.37,.21,slate);
     block(1.39,.035,.14,0,1.36,.26,live?water:steel).rotation.x=live?.55:0;
     block(.16,.055,.025,.59,1.6,.21,live?0x12e5b2:steel,true);
     if(live)for(const j of [-1,0,1]){
      const jet=block(.045,.42,.045,.42*j,1,.54,0x65e6ff,true);jet.rotation.x=-.72;
      flow.push({jet,j});
     }
    }else if(k==='fan'){
     disk(.35,.08,0,.07,0,slate);disk(.047,.97,0,.56,0,steel);
     const rotor=new T.Group();rotor.position.set(0,1.13,.11);g.add(rotor);
     for(let j=0;j<3;j++){
      const a=j*2*Math.PI/3;
      solid(rotor,.75,1.52,.2,.215*Math.sin(a),.215*Math.cos(a),0,live?0x3ac5be:0x759aa7,false,sphere).rotation.z=-a;
     }
     block(1,1,1,0,1.13,.11,slate,false,ring);oval(.2,.2,.17,0,1.13,.16,porcelain);
     motion.push({i,k,rotor,angle:before.get(i+':'+k)||0,live});
    }else if(k==='fridge'){
     block(.92,1.92,.79,0,.97,0,steel);
     for(const [h,y] of [[1.18,.62],[.65,1.57]]){
      block(.91,h,.08,0,y,.425,0xd5dede);block(.05,.38,.07,-.34,y,.5,slate);
     }
    }else if(k==='stove'||k==='counter'){
     block(1.23,.8,.68,0,.41,0,oak);block(1.3,.09,.73,0,.85,0,porcelain);
     if(k==='stove'){
      block(1.09,.04,.58,0,.92,0,slate);
      for(const x of [-.28,.28]){disk(.22,.024,x,.95,0,steel);disk(.18,.024,x,.966,0,slate)}
      block(.83,.46,.04,0,.4,.36,slate);block(.74,.05,.09,0,.69,.37,steel);
     }else{block(.67,.02,.43,-.16,.91,.04,steel);faucet(-.18,1.01,-.28);knob(.1,.64,.35);knob(-.1,.64,.35)}
    }else if(k==='chair'||k==='desk'){
     const w=k==='chair'?.55:1.55,d=k==='chair'?.52:.73,h=k==='chair'?.49:.79;
     for(const x of [-1,1])for(const z of [-1,1])block(.055,h,.055,x*(w/2-.06),h/2,z*(d/2-.06),slate);
     block(w,.1,d,0,h,0,oak);
     if(k==='chair')block(.55,.55,.09,0,.76,-.23,0x51877b);
     else{block(.08,.28,.08,0,.96,-.17,slate);block(.82,.47,.07,0,1.22,-.17,slate);block(.74,.39,.04,0,1.22,-.12,0x65a0b5);block(.56,.03,.19,0,.87,.13,steel)}
    }else if(k==='closet'||k==='shelf'){
     block(1.45,1.92,.43,0,.98,0,oak);
     if(k==='closet')for(const j of [-1,1]){block(.69,1.88,.07,j*.36,.98,.24,0xe3c194);knob(.09*j,1,.305)}
     else for(let j=0;j<4;j++){
      block(1.46,.055,.38,0,.12+j*.46,.34,oak);
      for(let n=0;n<7;n++)block(.115,.24+.04*(n%4),.23,-.58+n*.145,.27+j*.46+.02*(n%4),.34,[slate,0xb9563d,porcelain,0x3e9083][(n+j)%4]);
     }
    }else if(k==='plant'){
     disk(.24,.46,0,.25,0,0xb26746);
     for(let j=0;j<7;j++){const a=j*6.28/7;oval(.32,.74,.29,.22*Math.cos(a),.7+j%3*.12,.22*Math.sin(a),j%2?0x398467:0x74a450).rotation.z=-.62*Math.cos(a)}
    }else if(k==='rug'){
     block(2.6,.013,1.8,0,.022,0,0x376878);block(2.44,.008,1.64,0,.031,0,0xe5c492);block(2.34,.008,1.54,0,.037,0,0x589990);
    }
    if(v.label)label(i,v,k==='ac'?2.11:1.97);
   }
   if(v.linked&&['wall','table','tv','bed','sofa'].includes(k))label(i,v,1.95);
   if(i===selected&&k!=='room'&&!v.alarm)block(1,.04,1,0,.04,0,0x12bbb4,true);
  });paint();
 }
 function fit(){
  const a=model.flatMap(v=>[v.x-(v.r%2?v.d:v.w)/2,v.x+(v.r%2?v.d:v.w)/2]),b=model.flatMap(v=>[v.z-(v.r%2?v.w:v.d)/2,v.z+(v.r%2?v.w:v.d)/2]);
  center.set((Math.max(...a)+Math.min(...a))/2,0,(Math.max(...b)+Math.min(...b))/2);
  span=Math.max(7,Math.hypot(Math.max(...a)-Math.min(...a),Math.max(...b)-Math.min(...b))+2);zoom=1;
 }
 function paint(){
  if(queued)return;queued=true;requestAnimationFrame(()=>{
   queued=false;const W=innerWidth,H=innerHeight;if(!W||!H)return;
   if(canvas.width!==Math.floor(W*renderer.getPixelRatio())||canvas.height!==Math.floor(H*renderer.getPixelRatio()))renderer.setSize(W,H,false);
   const now=performance.now();let more=false;
   for(const f of animation){
    if(f.pulse){f.material.opacity=.54+.34*Math.sin(now*.006);more=true;continue}
    const t=Math.min(1,(now-f.start)/300);f.level=f.from+(f.target-f.from)*t;
    f.material.opacity=f.level*(f.light?.38:.86);
    if(f.light)f.light.intensity=f.level*(night?6:9);
    if(t<1&&f.from!==f.target)more=true;
   }
   const dt=Math.min(.07,(now-lastTime)/1000);lastTime=now;
   for(const f of motion){
    if(f.rotor){
     if(f.live){f.angle-=dt*7;more=true}
     f.rotor.rotation.z=f.angle;
    }else{
     const t=Math.min(1,(now-f.start)/480);
     f.level=f.from+(f.target-f.from)*t*t*(3-2*t);
     f.hinge.rotation.y=-f.side*f.level*(f.k==='door'?1.54:1.04);
     if(t<1&&f.target!==f.from)more=true;
    }
   }
   for(const key of active)drawFilm(key,now);
   for(const {jet,j} of flow){
    const u=(now*.0012+j*.27+1)%1;
    jet.position.y=1.25-u*.8;jet.position.z=.39+u*.76;jet.scale.y=.12+.46*Math.sin(u*Math.PI);
   }
   if(more||flow.length)paint();else if(active.size&&!filmTimer)filmTimer=setTimeout(()=>{filmTimer=0;paint()},85);
   const s=unit(zoom,W,H)/2;
   Object.assign(cam,{left:-W*s,right:W*s,top:H*s,bottom:-H*s});
   cam.position.setFromSphericalCoords(90,tilt,angle).add(center);cam.lookAt(center);cam.updateProjectionMatrix();
   const eye=cam.position.clone().sub(center).normalize();
   for(const {m,height,auto,origin,normal} of panels){
    if(!auto)continue;
    const facing=normal.lengthSq()?normal.dot(eye):origin.clone().sub(center).dot(eye);
    const h=!edit&&tilt>.2&&facing>.04?Math.min(.22,height):height;
    m.scale.y=h;m.position.y=h/2;
   }
   renderer.render(scene,cam);
   for(const {a,i,y} of labels){
    let v=objects[i].position.clone();if(model.length>42&&model[i].kind==='room')v.z+=model[i].d*.22;v.y=y;v.project(cam);
    a.style.left=(v.x+1)*50+'%';a.style.top=(1-v.y)*50+'%';a.style.zIndex=model[i].kind==='device'?2:1;
   }
  });
 }
 function cast(x,y){ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam);return ray.ray.intersectPlane(plane,new T.Vector3())}
 // Capture touches before either the canvas or a device label handles them.
 // Once a pinch starts, consume every participating finger through release.
 const fingers=new Map();
 let multi=false,gesture=null;
 function unit(z,w,h){
  return span/(z*Math.min(w,h))*(model.length>42?Math.max(.77,Math.min(1,h/w+.12)):1);
 }
 function pair(){
  const [a,b]=fingers.values();
  return {x:(a.x+b.x-innerWidth)/2,y:(a.y+b.y-innerHeight)/2,
   d:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))};
 }
 function beginPair(){
  gesture=fingers.size===2?{...pair(),z:zoom,c:center.clone(),u:unit(zoom,innerWidth,innerHeight)}:null;
 }
 function stopTouch(e){e.preventDefault();e.stopImmediatePropagation()}
 function cancelPreview(){
  if(!drag)return;
  const u=drag;drag=null;
  if(u.moved&&edit&&u.i>=0){
   if(u.resize&&model[u.i])Object.assign(model[u.i],u.original);
   if(objects[u.i]&&u.start)objects[u.i].position.copy(u.start);
  }
  if(waiting){
   const m=waiting;waiting=null;applyModel(m);
  }else if(u.moved&&edit)rebuild();
 }
 addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch')return;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(fingers.size<2&&!multi)return;
  stopTouch(e);multi=true;
  for(const id of fingers.keys())try{canvas.setPointerCapture(id)}catch{}
  cancelPreview();beginPair();
 },true);
 addEventListener('pointermove',e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(!multi)return;
  stopTouch(e);
  const g=gesture;if(!g)return;
  const p=pair();
  zoom=bounded(g.z*p.d/g.d);
  // Keep the ground point beneath the initial midpoint under both fingers.
  const u=unit(zoom,innerWidth,innerHeight);
  const dx=g.x*g.u-p.x*u,dz=(g.y*g.u-p.y*u)/Math.cos(tilt);
  center.set(g.c.x+dx*Math.cos(angle)+dz*Math.sin(angle),g.c.y,
             g.c.z-dx*Math.sin(angle)+dz*Math.cos(angle));
  paint();
 },true);
 function lift(e){
  if(!fingers.delete(e.pointerId)||!multi)return;
  stopTouch(e);beginPair();multi=fingers.size>0;
 }
 addEventListener('pointerup',lift,true);
 addEventListener('pointercancel',lift,true);
 function resetTouches(){fingers.clear();gesture=null;multi=false;cancelPreview()}
 addEventListener('blur',resetTouches);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)resetTouches()});
 for(const name of ['gesturestart','gesturechange','gestureend'])addEventListener(name,e=>e.preventDefault(),{passive:false});

 function down(e,index){
  if(multi||drag||e.button!==0)return;
  const p=cast(e.clientX,e.clientY),hit=ray.intersectObjects(objects,true)[0]?.object;
  const i=index??(hit?.parent.userData.id??hit?.parent.parent?.userData.id)??-1;
  drag={original:{w:model[i]?.w,d:model[i]?.d},time:performance.now(),id:e.pointerId,i,p,x:e.clientX,y:e.clientY,a:angle,t:tilt,start:objects[i]?.position.clone(),resize:index==null&&hit?.userData.handle};
  e.target.setPointerCapture(e.pointerId);
 }
 oncontextmenu=e=>e.preventDefault();
 canvas.onpointerdown=e=>down(e);
 const snap=x=>Math.max(-32,Math.min(32,Math.round(x*4)/4));
 onpointermove=e=>{
  const u=drag;if(!u||u.id!==e.pointerId)return;
  const dx=e.clientX-u.x,dy=e.clientY-u.y;if(!u.moved&&Math.hypot(dx,dy)<5)return;u.moved=true;
  if(edit&&u.i>=0){
   const p=cast(e.clientX,e.clientY),g=objects[u.i];if(!g)return;
   if(u.resize){const v=model[u.i];v.w=Math.max(1,Math.min(24,snap((p.x-v.x)*2)));v.d=Math.max(1,Math.min(24,snap((p.z-v.z)*2)));rebuild()}
   else g.position.set(snap(u.start.x+p.x-u.p.x),0,snap(u.start.z+p.z-u.p.z));
  }else{angle=u.a-dx*.009;tilt=Math.min(1.35,Math.max(.001,u.t-dy*.008))}
  paint();
 };
 onpointerup=e=>{
  const u=drag;if(!u||u.id!==e.pointerId)return;drag=null;
  if(u.moved&&edit&&objects[u.i]){
   const {x,z}=objects[u.i].position,{w,d}=model[u.i];emit('move',{i:u.i,x,z,w,d});
  }else if(!u.moved)emit(!edit&&performance.now()-u.time<520?'tap':'pick',{i:u.i,px:e.clientX,py:e.clientY});
  if(waiting){waiting=null;rebuild()}
 };
 onpointercancel=cancelPreview;
 function bounded(z){return Math.max(.4,Math.min(6,z))}
 function scale(n){zoom=bounded(zoom*n);paint()}
 onwheel=e=>scale(e.deltaY<0?1.12:1/1.12);onresize=paint;
 function applyModel(m){
   document.body.dataset.skin=m.skin||0;
   if(drag&&edit&&m.edit&&!m.fit){waiting=m;return}
   if(drag)drag=null;
   previous=m.fit?[]:model;waiting=null;quality=m.quality??1;model=m.items;selected=m.i;edit=m.edit;night=m.night;
   if(m.fit){if(!model.length)return;motion=[];fit()}rebuild();
  }
 onmessage=e=>{
  if(e.source!==parent)return;
  const m=e.data;
  if(m.type==='model')applyModel(m);
  else if(m.type==='drop'){const p=cast(m.x,m.y);emit('place',{x:snap(p.x),z:snap(p.z)})}
  else if(m.type==='zoom')scale(m.n);
  else if(m.type==='top'){angle=0;tilt=.001;paint()}
  else if(m.type==='reset'){angle=.56;tilt=.81;fit();paint()}
 };
 emit('ready');
}
try{start()}catch(err){console.error(err.message,err.stack);emit('unsupported')}

