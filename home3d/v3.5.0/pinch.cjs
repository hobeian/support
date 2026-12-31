const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
let src=fs.readFileSync(process.argv[2]||'view.js','utf8');
const handlers={},document={addEventListener(){},body:{dataset:{}}};
const ctx={document,innerWidth:400,innerHeight:700,addEventListener:(k,v)=>handlers[k]=v,canvas:{setPointerCapture(){}},center:{x:0,y:0,z:0,clone(){return {...this}},set(x,y,z){Object.assign(this,{x,y,z})}},angle:0,tilt:.81,span:10,model:[],zoom:1,paint(){},edit:false,drag:{moved:false},waiting:null,rebuild(){},objects:[]};
vm.runInNewContext(src.slice(src.indexOf(' const fingers='),src.indexOf(' function down(e,index)'))+src.slice(src.indexOf(' function bounded('),src.indexOf(' onwheel=')),ctx);
function event(k,id,x){let stopped=false;handlers['pointer'+k]({pointerType:'touch',pointerId:id,clientX:x,clientY:350,preventDefault(){},stopImmediatePropagation(){stopped=true}});return stopped}
assert(!event('down',1,150));assert(event('down',2,250));assert.equal(ctx.drag,null);
event('move',1,100);event('move',2,300);assert.equal(ctx.zoom,2);assert.equal(ctx.center.x,0);
event('move',2,150);assert.equal(ctx.zoom,.5);
event('move',2,101);assert.equal(ctx.zoom,.4);
event('move',2,800);assert.equal(ctx.zoom,6);
assert(event('up',1,100));assert(event('move',2,130));assert(event('up',2,130));
assert(!event('down',1,10));assert(!event('up',1,10));
ctx.edit=true;ctx.model=[{w:3,d:4}];ctx.drag={i:0,moved:true,resize:true,original:{w:1,d:2}};
event('down',1,10);event('down',2,40);assert.equal(ctx.model[0].w,1);
assert(event('cancel',2,40));assert(event('up',1,10));assert(!event('down',3,100));handlers.blur();
assert(!event('down',4,60));assert(!event('up',4,60));console.log('pinch tests passed');
