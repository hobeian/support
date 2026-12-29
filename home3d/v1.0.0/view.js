// SPDX-License-Identifier: AGPL-3.0-or-later
import * as T from 'three';
const emit=(type,data={})=>parent.postMessage({type,...data},'*');
function start(){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:false});
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
 const canvas=renderer.domElement;
 document.body.append(canvas);
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-10,10,10,-10,.1,200),ray=new T.Raycaster();
 const sun=new T.DirectionalLight(0xffefd5,2.1),sky=new T.HemisphereLight(0xffffff,0xb2c7de,1.8);
 sun.position.set(-6,15,9);scene.add(sun,sky);
 const box=new T.BoxGeometry(),sphere=new T.SphereGeometry(.23,18,12),mats=new Map(),labels=[],objects=[];
 const plane=new T.Plane(new T.Vector3(0,1,0),0);
 let model=[],selected=-1,edit=false,night=false,angle=.56,tilt=.81,zoom=1,center=new T.Vector3(),span=14,drag,queued=false;
 function mat(c,lit){
  let k=c+':'+lit;
  if(!mats.has(k))mats.set(k,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.9}));
  return mats.get(k);
 }
 function solid(g,w,h,d,x,y,z,c,lit=false,geo=box){
  const m=new T.Mesh(geo,mat(c,lit));m.scale.set(w,h,d);m.position.set(x,y,z);g.add(m);return m;
 }
 function label(i,v,y){
  const a=document.createElement('button');a.textContent=v.label;a.className=(v.on?'on ':'')+(i===selected?'sel ':'')+(v.kind==='room'?'area':'');
  a.onpointerdown=e=>down(e,i);a.onclick=e=>{if(!e.detail)emit('pick',{i})};document.body.append(a);labels.push({a,i,y});
 }
 function rebuild(){
  for(const g of objects)scene.remove(g);
  for(const l of labels)l.a.remove();
  objects.length=labels.length=0;
  document.body.classList.toggle('night',night);
  sky.intensity=night?.79:1.8;sun.intensity=night?.58:2.1;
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
     block(j%2?.12:w,h,j%2?d:.12,j%2?(j===1?-1:1)*w/2:0,h/2,j%2?0:(j===0?-1:1)*d/2,accent);
    }
    if(edit&&i===selected)block(.4,.23,.4,w/2,.22,d/2,0x078c89,true).userData.handle=true;
    label(i,v,.05);
   }else if(k==='device'){
    block(.17,.76,.17,0,.4,0,0x264456);
    block(1,1,1,0,.93,0,v.alarm?0xff5447:v.on?0xffbc46:0x1d8d97,true,sphere);
    if(v.on)block(.74,.035,.74,0,.03,0,0xffda80,true);
    label(i,v,1.52);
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
    block(1.94,.42,.52,0,.23,0,0xb08768);block(1.65,.94,.11,0,1.02,0,0x24394b);block(1.54,.84,.04,0,1.03,.07,0x45617a);
   }else if(k==='wall')block(w,1.27,.14,0,.64,0,accent);
   else {block(1.1,1.55,.18,0,.78,0,k==='door'?0xb58660:0x77c2d7);block(1.18,.1,.22,0,1.6,0,accent);block(.09,1.5,.22,0,.75,0,accent)}
   if(i===selected&&k!=='room')block(1,.04,1,0,.04,0,0x12bbb4,true);
  });paint();
 }
 function fit(){
  const a=model.flatMap(v=>[v.x-v.w/2,v.x+v.w/2]),b=model.flatMap(v=>[v.z-v.d/2,v.z+v.d/2]);
  center.set((Math.max(...a)+Math.min(...a))/2,0,(Math.max(...b)+Math.min(...b))/2);
  span=Math.max(7,Math.hypot(Math.max(...a)-Math.min(...a),Math.max(...b)-Math.min(...b))+2);zoom=1;
 }
 function paint(){
  if(queued)return;queued=true;requestAnimationFrame(()=>{
   queued=false;const W=innerWidth,H=innerHeight;if(!W||!H)return;
   renderer.setSize(W,H,false);
   const s=span/(2*zoom*Math.min(W,H));
   Object.assign(cam,{left:-W*s,right:W*s,top:H*s,bottom:-H*s});
   cam.position.setFromSphericalCoords(90,tilt,angle).add(center);cam.lookAt(center);cam.updateProjectionMatrix();
   renderer.render(scene,cam);
   for(const {a,i,y} of labels){
    let v=objects[i].position.clone();v.y=y;v.project(cam);
    a.style.left=(v.x+1)*50+'%';a.style.top=(1-v.y)*50+'%';a.style.zIndex=model[i].kind==='device'?2:1;
   }
  });
 }
 function cast(x,y){ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},cam);return ray.ray.intersectPlane(plane,new T.Vector3())}
 function down(e,index){
  if(drag)return;
  const p=cast(e.clientX,e.clientY),hit=ray.intersectObjects(objects,true)[0]?.object;
  const i=index??hit?.parent.userData.id??-1;
  drag={id:e.pointerId,i,p,x:e.clientX,y:e.clientY,a:angle,t:tilt,start:objects[i]?.position.clone(),resize:index==null&&hit?.userData.handle};
  e.target.setPointerCapture(e.pointerId);
 }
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
  }else if(!u.moved)emit('pick',{i:u.i});
 };
 onpointercancel=()=>{drag=null;rebuild()};
 function scale(n){zoom=Math.max(.4,Math.min(6,zoom*n));paint()}
 onwheel=e=>scale(e.deltaY<0?1.12:1/1.12);onresize=paint;
 onmessage=e=>{
  if(e.source!==parent)return;
  const m=e.data;
  if(m.type==='model'){
   drag=null;model=m.items;selected=m.i;edit=m.edit;night=m.night;
   if(m.fit)fit();rebuild();
  }else if(m.type==='drop'){const p=cast(m.x,m.y);emit('place',{x:snap(p.x),z:snap(p.z)})}
  else if(m.type==='zoom')scale(m.n);
  else if(m.type==='top'){angle=0;tilt=.001;paint()}
  else if(m.type==='reset'){angle=.56;tilt=.81;fit();paint()}
 };
 emit('ready');
}
try{start()}catch(err){console.error(err.message,err.stack);emit('unsupported')}

