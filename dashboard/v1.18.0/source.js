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


.tools .choose-icon{width:100%;padding:9px;text-align:left}
.fields{width:100%;font-size:13px;overflow-wrap:anywhere}.fields summary{cursor:pointer;padding:8px 0;font-weight:600}.fields label{display:flex;align-items:center;gap:8px;padding:6px 0}.fields input[type=checkbox]{width:17px;height:17px;flex:none;accent-color:#0b987d}

`;
style.textContent+=`.hero[data-look="0"][data-sky=night]{background:linear-gradient(112deg,#121c3a,#34396b 64%,#595b94)}
.hero[data-look="0"][data-sky=day]{background:linear-gradient(110deg,#155076,#167e98 55%,#34928b)}
.hero[data-look="0"][data-sky=rain]{background:repeating-linear-gradient(112deg,transparent 0 15px,#ffffff06 16px 17px),linear-gradient(130deg,#1b324d,#4a697c)}
.hero[data-look="0"][data-sky=snow]{background:radial-gradient(#fff3 1px,transparent 2px) 0 0/25px 25px,linear-gradient(100deg,#374e67,#5b7991)}
.hero[data-look="0"][data-sky=grey]{background:linear-gradient(120deg,#374450,#618696)}
.hero[data-look="0"][data-sky]:not([data-sky=""]):before{background:radial-gradient(ellipse at 71% 102%,#9edbc655,transparent 63%)}
.hero{display:flex;flex-wrap:nowrap;justify-content:space-between;gap:clamp(12px,2vw,30px);min-height:110px;padding:12px clamp(16px,2.4vw,30px);border-radius:18px;margin-bottom:16px}
.hero+.bar,nav{margin-top:16px}
.hero .wx{display:flex;align-items:center;gap:clamp(14px,2.8vw,38px);min-width:0;flex:0 1 auto}
.wx time{display:block;font:700 clamp(38px,4.1vw,48px)/1.08 system-ui;letter-spacing:-.055em;font-variant-numeric:tabular-nums}
.wx small{display:block;font-size:12px;line-height:1.4;opacity:.91}
.clock{flex:none}.clock small{margin-top:4px}
.wxNow{min-width:0;overflow-wrap:anywhere}
.wxNow b{display:block;font-size:21px;line-height:1.28;margin:3px 0}
.hero .wx button{padding:3px 10px;font-size:12px;border-radius:22px;max-width:185px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;vertical-align:middle}
.hero .metrics{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));flex:1 1 30%;align-items:center;gap:10px;align-self:center;text-align:center;position:relative;min-width:0}
.metrics:empty{display:none}
.metrics:before,.metrics:after{content:"";width:1px;height:43px;position:absolute;background:currentColor;opacity:.16;top:50%;transform:translateY(-50%);left:0}
.metrics:after{left:auto;right:0}
.metrics>div{justify-self:center;text-align:left;max-width:100%;min-width:0;padding:0 5px}
.hero .metrics span,.hero .online span{display:flex;align-items:center;gap:5px;font-size:12px;opacity:.86;margin-bottom:5px;min-width:0}
.metrics span i{font-style:normal;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.metrics svg{height:15px;width:15px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.hero .metrics strong{font-size:clamp(16px,1.8vw,21px);font-weight:620;overflow-wrap:anywhere}
.metrics small,.online small{font-size:14px;font-weight:500;opacity:.85;letter-spacing:0}
.hero .online{flex:0 0 auto;max-width:125px;gap:0;align-self:center}
.hero .online strong{font-size:18px}
.online span:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#48e6ad;box-shadow:0 0 8px #46edb377;flex:none}
.online.partial span:before{background:#ffc86c;box-shadow:none}
.hero[data-look="1"]>.metrics,.hero[data-look="1"]>.online{border:0;padding:0}
.hero[data-look="5"]{min-height:0}
.hero[data-look="5"] .wx,.hero[data-look="5"]>.metrics,.hero[data-look="5"]>.online{background:var(--paper);border:1px solid var(--line);border-radius:16px;padding:12px;align-self:stretch}
.hero[data-look="5"] .metrics:before,.hero[data-look="5"] .metrics:after{display:none}
header .maplink{color:var(--sea);background:transparent;border-color:var(--line)}
header .row{flex-wrap:wrap}
@media(max-width:1050px){.hero .metrics{gap:6px}.metrics small{font-size:12px}.hero .metrics strong{font-size:16px}.wxNow b{font-size:18px}.hero .wx{gap:12px}.wx small{font-size:11px}}
@media(max-width:850px){
 .hero{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px}
 .hero .wx{grid-column:1/-1;justify-content:space-between}
 .metrics:before{display:none}.hero .metrics{grid-template-columns:repeat(var(--cols),minmax(0,1fr))}
 .metrics>div{justify-self:start;padding:0 4px 0 0}
 .hero .online{max-width:95px}.hero .online strong{font-size:16px}
 .hero:not(:has(.metrics>div)) .wx{grid-column:auto}
}
@media(max-width:550px){
 header{flex-wrap:wrap;gap:7px}header .row{gap:5px}header .row button,header .row select{font-size:12px;padding:7px}
 .hero{padding:14px;gap:12px 8px}.wx time{font-size:34px}.wxNow b{font-size:17px}
 .hero .wx button{max-width:135px}
 .hero .metrics:has(>div:nth-child(3)){grid-template-columns:repeat(2,minmax(0,1fr))}
 .hero .metrics strong{font-size:15px}.hero .metrics span,.hero .online span{font-size:11px;margin-bottom:2px}
 .hero .online{max-width:76px}.hero .metrics small,.hero .online small{font-size:11px}
 .hero:not(:has(.metrics>div)) .wx{grid-column:1/-1}
}


.hero small{color:inherit}.hero .wx small{opacity:.9}.hero .online small,.hero .metrics small{opacity:.86}.hero[data-look="5"] .metrics:empty{display:none}
.wxPane[hidden]{display:none}.wxPane{background:var(--paper);color:var(--ink);padding:14px;border-radius:16px;margin:10px 0;border:1px solid var(--line)}
.wxPane input{flex:1;min-width:min(180px,100%);cursor:text}.wxPane .row{margin-bottom:10px;flex-wrap:wrap}.wxPane small{color:var(--fade)}
`;
style.textContent+=`
header .quick-plus{width:38px;height:38px;padding:0;border:0;border-radius:50%;display:grid;place-items:center;background:linear-gradient(140deg,#64e4c7,#20bda9);box-shadow:0 4px 13px #109e8540;color:#063c39;font:400 26px/1 system-ui}
header .quick-plus:hover{filter:brightness(1.08)}
.quick-menu{position:relative}
.quick-items{position:absolute;top:calc(100% + 9px);right:0;z-index:80;min-width:212px;padding:6px;background:var(--paper);border:1px solid var(--line);box-shadow:0 12px 32px #001c2630;border-radius:17px}
.quick-items button{display:flex;align-items:center;gap:12px;background:transparent;border:0;width:100%;text-align:left;color:var(--ink);padding:9px 12px}
.quick-items button:hover{background:var(--wash)}
.quick-items .icon{height:30px;width:30px;color:var(--sea)}
.quick-items .icon svg{width:19px;height:19px}
.body .counting{font-variant-numeric:tabular-nums;font-weight:700;color:#06574b;background:#c5f8ec}
`;
style.textContent+=`
.hero .metrics:not(:empty){display:flex;flex-direction:row;justify-content:flex-start;overflow-x:auto;scroll-snap-type:x proximity;gap:20px;padding:4px 0;touch-action:pan-x pan-y}
.hero .metrics:before,.hero .metrics:after{display:none}
.hero .metrics>div{flex:none;position:relative;padding:0 0 0 39px;scroll-snap-align:start;max-width:200px}
.hero .metrics svg{position:absolute;left:0;top:50%;transform:translateY(-50%);width:31px;height:31px;stroke-width:1.6}
.hero .metrics strong{font-size:16px;white-space:nowrap}
.hero .metrics span{font-size:13px;margin:0 0 3px}
.roomtools .row{flex-wrap:wrap}
.roomtools .metricrow select{min-width:0;flex:1}
@media(max-width:760px){
 .hero:has(.metrics>div) .metrics{grid-column:1/-1;grid-row:2;gap:16px}
 .hero:has(.metrics>div) .online{grid-row:3;grid-column:1/-1;display:flex;flex-direction:row;gap:8px;align-items:center;justify-content:flex-end;max-width:none}
 .hero .metrics>div{padding-left:30px;min-width:calc((100% - 32px)/3)}
 .hero .metrics svg{width:25px;height:25px}
 .hero .metrics strong{font-size:14px}
}
`;
style.textContent+=`
.metrics [role=button]{cursor:pointer;min-height:44px;display:grid;align-content:center;border-radius:11px}
.metrics [role=button]:focus-visible,.metrics [aria-expanded=true]{outline:2px solid currentColor;outline-offset:-2px}
.metrics [aria-expanded=true]{background:#ffffff18}
.metric-panel{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:12px 16px;margin:0 0 18px;color:var(--ink)}
.metric-panel .panel-head,.metric-panel .entry{display:flex;align-items:center;gap:12px}
.metric-panel .panel-head{margin-bottom:6px}
.metric-panel .panel-head button{margin-left:auto;font-size:22px;min-width:42px;height:42px;padding:0;border-radius:50%}
.metric-panel small{color:var(--fade);font-size:12px;font-weight:400;display:block;margin-top:3px}
.metric-panel .entry{border:0;border-radius:0;border-top:1px solid var(--line);background:transparent;width:100%;text-align:start;padding:12px 0;color:inherit;white-space:normal}
.metric-panel .entry:hover{background:var(--wash)}
.metric-panel .entry span{flex:1;min-width:0;overflow-wrap:anywhere}
.metric-panel .entry strong{color:var(--sea);max-width:42%;overflow-wrap:anywhere;font-variant-numeric:tabular-nums}
.metric-panel .entry.off strong{color:var(--fade)}
.metric-panel .entry:after{content:"›";color:var(--fade);font-size:19px}
.metric-panel .icon{flex:none}
@media(max-width:480px){.metric-panel{padding:10px 12px}.metric-panel .entry{gap:8px}}
`;
document.head.append(style);
style.textContent+=`
.metric-panel .panel-head button.manage{display:inline-flex;align-items:center;gap:5px;min-width:0;height:30px;padding:0 11px;font-size:12px;line-height:1;font-weight:550;color:var(--sea);background:color-mix(in srgb,var(--sea) 10%,var(--paper));border:1px solid color-mix(in srgb,var(--sea) 20%,transparent);border-radius:20px;position:relative}
.metric-panel .manage:before{content:"";position:absolute;inset:-6px 0}
.metric-panel .manage svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.metric-panel .panel-head button.manage+button{margin:0;background:transparent;color:var(--fade);border:0;font-size:20px;min-width:32px}
.roomtools .metricrow{display:flex;align-items:center;gap:6px;padding:7px 0;border-top:1px solid var(--line);margin-top:3px}
.metricrow .metric-name{flex:1;min-width:0;font-size:14px;font-weight:550;overflow-wrap:anywhere}
.metricrow button{min-height:38px;min-width:38px;border:1px solid var(--line);padding:0 9px;border-radius:12px;line-height:1.2}
.metricrow button:disabled{opacity:.35}
.metricrow .visibility{font-size:12px;color:var(--sea)}
.metricrow.muted .metric-name,.metricrow.muted select{opacity:.55}
.metricrow.muted .visibility{background:var(--wash)}
@media(max-width:620px){.roomtools .metricrow{flex-wrap:wrap;justify-content:flex-end}.roomtools .metricrow select{flex:1 0 100%;max-width:100%}.metricrow button{min-height:42px;min-width:42px}}
.metric-panel .manage+button{margin-left:0}
.metric-line{display:flex;align-items:center;gap:8px}
.metric-line .entry{min-width:0;flex:1}
.metric-line .adjust{min-height:42px;padding:0 10px;color:var(--sea);flex:none;border-radius:14px}
.metric-line .minus{color:#be4651}
.dark .metric-line .minus{color:#ff989e}
.metric-line:has(.adjust) .icon,.metric-line:has(.adjust) .entry:after{display:none}
.metric-panel summary{padding:12px 0;cursor:pointer;color:var(--fade)}
`;
style.textContent+=`
.metrics>div,.grid>article,.grid .body{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
body .lifting{opacity:.42;outline:2px dashed var(--sea);outline-offset:-3px}
body .landing{outline:3px solid var(--sea);outline-offset:-3px;box-shadow:inset 0 0 0 5px var(--paper)}
body .sort-float{position:fixed;pointer-events:none;z-index:9999;box-shadow:0 12px 32px #102b3940;opacity:.94;transform:scale(1.03);margin:0}
body .sort-chip{background:var(--paper);color:var(--ink);border-radius:12px;padding:6px 12px;display:grid;align-content:center;font-size:13px}
.sort-chip svg{display:none}.sort-chip i{font-style:normal}
`;
let gesture=null,reorder=null,pendingSort=null,cardOrder=new Map(),suppressUntil=0;
function endHold(commit){
 const g=gesture;if(!g)return;
 gesture=null;clearTimeout(g.timer);clearInterval(g.tick);
 if(!g.clone)return;
 if(g.strip)g.node.parentElement.style.scrollSnapType="";
 suppressUntil=Date.now()+450;
 g.clone.remove();g.node.classList.remove("lifting");g.target?.classList.remove("landing");
 if(commit&&g.target&&g.target!==g.node&&reorder)reorder(g.node,g.target,g.strip);
 else draw()
}
function locate(g){
 const x=g.x,y=g.y;
 g.clone.style.left=x-g.dx+"px";g.clone.style.top=y-g.dy+"px";
 const hit=document.elementFromPoint(x,y)?.closest(g.strip?".metrics>div":".grid>article");
 g.target?.classList.remove("landing");
 g.target=hit?.parentElement===g.node.parentElement?hit:null;
 if(g.target&&g.target!==g.node)g.target.classList.add("landing")
}
document.addEventListener("touchstart",e=>{
 if(gesture){endHold(false);return}
 if(e.touches.length!==1||pendingSort||pendingExclusions||e.target.closest("input,select,textarea,.toggle,.tools,details,button:not(.body)"))return;
 const node=e.target.closest(".metrics>div,.grid>article");if(!node||!root.contains(node))return;
 const t=e.touches[0],g=gesture={node,x:t.clientX,y:t.clientY,strip:node.parentElement.classList.contains("metrics")};
 g.timer=setTimeout(()=>{
  if(gesture!==g||!node.isConnected)return;
  const r=node.getBoundingClientRect();g.dx=g.x-r.left;g.dy=g.y-r.top;
  const clone=g.clone=node.cloneNode(true);clone.classList.add("sort-float");
  if(g.strip)clone.classList.add("sort-chip");
  clone.setAttribute("aria-hidden","true");clone.style.width=r.width+"px";clone.style.height=r.height+"px";
  document.body.append(clone);node.classList.add("lifting");locate(g);
  g.tick=setInterval(()=>{
   if(g.strip){
    const rail=node.parentElement,r=rail.getBoundingClientRect();
    rail.style.scrollSnapType="none";
    rail.scrollLeft+=g.x<r.left+30?-10:g.x>r.right-30?10:0;
    locate(g)
   }else post("sortEdge",{y:g.y})
  },45)
 },450)
},{passive:true});
document.addEventListener("touchmove",e=>{
 const g=gesture;if(!g)return;
 if(e.touches.length!==1||!e.cancelable){endHold(false);return}
 const t=e.touches[0];
 if(!g.clone){if(Math.hypot(t.clientX-g.x,t.clientY-g.y)>8)endHold(false);return}
 e.preventDefault();g.x=t.clientX;g.y=t.clientY;locate(g)
},{passive:false});
document.addEventListener("touchend",e=>{
 if(gesture?.clone&&e.cancelable)e.preventDefault();
 endHold(true)
},{passive:false});
document.addEventListener("touchcancel",()=>endHold(false));
document.addEventListener("visibilitychange",()=>{if(document.hidden)endHold(false)});
document.addEventListener("contextmenu",e=>{if(gesture||Date.now()<suppressUntil)e.preventDefault()});
document.addEventListener("click",e=>{if(Date.now()<suppressUntil&&e.detail){e.stopImmediatePropagation();e.preventDefault()}},true);
let detailKey="",managing=false,showRemoved=false,excluded=[],pendingExclusions=null;
const icon={"lamp":"M9 18h6m-5 3h4M9 15C9 13 5 12 5 8a7 7 0 0114 0c0 4-4 5-4 7Z","switch":"M12 2v9M7 5a9 9 0 1010 0","socket":"M4 3h16v18H4zM9 8v4m6-4v4m-4 4h2","climate":"M9 14V5a3 3 0 016 0v9a5 5 0 11-6 0M12 8v10m6-12h3m-3 4h2","motion":"M15 5a3 3 0 11-6 0 3 3 0 016 0M7 12l5-2 5 2m-5-2v5l-4 6m4-6 4 6","contact":"M4 21V4l12-2v19zm8-10v2m5-8h3v16h-4","curtain":"M2 4h20M4 5v15h6L8 12l3-7m9 0v15h-6l2-8-3-7","lock":"M5 10h14v11H5zm3 0V7a4 4 0 018 0v3m-4 4v3","sensor":"M12 2l10 10-10 10L2 12Zm0 6v5m0 3v.2","leak":"M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13ZM8 15a4 4 0 0 0 4 4","smoke":"M3 3h18v4l-4 3H7L3 7ZM7 14q3 2 0 4m5-4q3 3 0 7m5-7q3 2 0 4","valve":"M2 9v12l20-12v12L2 9Zm10 6V4M7 4h10","bolt":"M14 2 4 14h7l-1 8 10-13h-7Z","fan":"M12 10C3 2 19-2 15 9l-1 3c10-9 13 7 2 3l-3-1c8 10-8 13-4 2l1-3C0 21-3 5 8 9l2 1M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0","tv":"M2 4h20v13H2zM8 21h8m-4-4v4","ac":"M2 4h20v10H2zM5 11h14M7 17l-2 3m7-3v4m5-4 2 3","alarm":"M4 17h16l-2-3V9a6 6 0 0 0-12 0v5Zm6 3q2 3 4 0M2 9q0-4 3-6m17 6q0-4-3-6","camera":"M3 6h12v12H3zM15 10l6-3v10l-6-3Z","sun":"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1m0-14-1 1M6 18l-1 1","battery":"M2 7h17v10H2zM22 10v4M6 10v4m4-4v4m4-4v4","remote":"M6 2h12v20H6zM9 6h.1M14 6h.1M9 17h6m-5-5a2 2 0 1 1 4 0 2 2 0 1 1-4 0","washer":"M4 2h16v20H4ZM4 7h16M7 5h1m9 9a5 5 0 1 1-10 0 5 5 0 1 1 10 0","lamp-ceiling":"M12 2v5 M6 7h12l4 9H2l4-9Z M9.17 16a3 3 0 1 0 5.66 0","lamp-desk":"m14 5-3 3 2 7 8-8-7-2Z m14 5-3 3-3-3 3-3 3 3Z M9.5 6.5 4 12l3 6 M3 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H3Z","lamp-floor":"M9 2h6l3 7H6l3-7Z M12 9v13 M9 22h6","lamp-wall-up":"M11 4h6l3 7H8l3-7Z M14 11v5a2 2 0 0 1-2 2H8 M4 15h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4v-6Z","lamp-wall-down":"M11 13h6l3 7H8l3-7Z M14 13V8a2 2 0 0 0-2-2H8 M4 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4v6Z","table-lamp":"M8 2h8l4 10H4L8 2Z M12 12v6 M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z","flashlight":"M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z M6 6L18 6 M12 12L12 12","lightbulb-off":"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5 m2 2 20 20 M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5 M9 18h6 M10 22h4","sun-dim":"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M12 4h.01 M20 12h.01 M12 20h.01 M4 12h.01 M17.657 6.343h.01 M17.657 17.657h.01 M6.343 17.657h.01 M6.343 6.343h.01","moon":"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z","eclipse":"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M12 2a7 7 0 1 0 10 10","palette":"M13 6.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0 M17 10.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0 M8 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0 M6 12.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0 M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z","led-strip":"M3 5h15a4 4 0 0 1 0 8H6a3 3 0 0 0 0 6h15M6 5v3m5-3v3m5-3v3M9 13v-3m5 3v-3m-4 9v-3m5 3v-3","spotlight":"M4 3h16M9 3v4l-4 5 7 7 7-7-7-6-3 1M6 12l6-6m-1 14-1 2m7-6 3 1m-6 2 2 3","downlight":"M3 4h18v4H3zM7 8a5 4 0 0 0 10 0M6 14l-3 5m9-4v6m6-7 3 5","string-lights":"M2 3q10 9 20 0M5 6v5m7-3v6m7-8v5M7 13a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 16a2 2 0 1 1-4 0 2 2 0 1 1 4 0M21 13a2 2 0 1 1-4 0 2 2 0 1 1 4 0","single-switch":"M3 3h18v18H3zM9 16h6","double-switch":"M3 3h18v18H3zM12 3v18M6 16h3m6 0h3","triple-switch":"M2 3h20v18H2zM9 3v18m6-18v18M5 16h1m5 0h2m5 0h1","scene-pad":"M3 3h18v18H3zM12 3v18M3 12h18M7 7h1m8 0h1M7 17h1m8 0h1","push-button":"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0","toggle-right":"M8 6H16a6 6 0 0 1 6 6V12a6 6 0 0 1 -6 6H8a6 6 0 0 1 -6 -6V12a6 6 0 0 1 6 -6Z M14 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","switch-board":"M2 5h20v14H2zM7 5v14m5-14v14m5-14v14M4.5 15h.1m4.9 0h.1m4.9 0h.1m4.9 0h.1","relay":"M3 4h18v16H3zM3 15h18M7 4v3m5-3v3m5-3v3M7 17v1m5-1v1m5-1v1M7 12h2l6-3m1 3h1","breaker":"M6 2h12v20H6zM6 7h12M6 17h12M9 10h6v4H9zM12 4v1m0 14v1","plug":"M12 22v-5 M9 8V2 M15 8V2 M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z","plug-2":"M9 2v6 M15 2v6 M12 17v5 M5 8h14 M6 11V8h12v3a6 6 0 1 1-12 0Z","plug-zap":"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z m2 22 3-3 M7.5 13.5 10 11 M10.5 16.5 13 14 m18 3-4 4h6l-4 4","strip-outlet":"M2 6h20v12H2zM9 6v12m7-12v12M4.5 10v2m2-2v2m5-2v2m2-2v2m5-2v2m2-2v2","usb":"M9 7a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M3 20a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M4.7 19.3 19 5 m21 3-3 1 2 2Z M9.26 7.68 5 12l2 5 m10 14 5 2 3.5-3.5 m18 12 1-1 1 1-1 1Z","charger":"M8 2v5m8-5v5M5 7h14v6a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5ZM12 18v4m1-13-3 4h4l-2 3","ev-charger":"M3 22V3h12v19M1 22h16M12 6H6v4h6zM15 13h2v4a2 2 0 0 0 4 0V9l-3-4m-8 8-3 3h4l-2 3","solar-panel":"M5 9h14l3 10H2zM10 9l-1 10m5-10 1 10M4 14h16M12 19v3M9 6a3 3 0 0 1 6 0M5 3l1 1m12 0 1-1","battery-charging":"M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2 M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1 m11 7-3 5h4l-3 5 M22 11L22 13","battery-full":"M4 7H16a2 2 0 0 1 2 2V15a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V9a2 2 0 0 1 2 -2Z M22 11L22 13 M6 11L6 13 M10 11L10 13 M14 11L14 13","gauge":"m12 14 4-4 M3.34 19a10 10 0 1 1 17.32 0","meter":"M4 2h16v20H4zM7 5h10v5H7zM13 12l-4 4h5l-2 3","house-plug":"M10 12V8.964 M14 12V8.964 M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2","door-closed":"M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14 M2 20h20 M14 12v.01","door-open":"M13 4h3a2 2 0 0 1 2 2v14 M2 20h3 M13 20h9 M10 12v.01 M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z","window":"M3 3h18v18H3zM12 3v18M3 12h18M1 21h22","window-sensor":"M2 3h14v18H2zM9 3v18M2 11h14M19 7h3v10h-3z","blinds":"M3 3h18 M20 7H8 M20 11H8 M10 19h10 M8 15h12 M4 3v14 M2 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","shutters":"M2 3h20v4H2zM4 7v14m16-14v14M4 10h16M4 13h16M4 16h16","garage":"M2 21V8l10-6 10 6v13M6 21V10h12v11M6 14h12M6 18h12","gate":"M2 21V5h3v16m14 0V5h3v16M5 9l7-4 7 4M5 19h14M12 5v14m-4-9v9m8-9v9","fence":"M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z M6 8h4 M6 18h4 m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z M14 8h4 M14 18h4 m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z","lock-keyhole":"M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M5 10H19a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V12a2 2 0 0 1 2 -2Z M7 10V7a5 5 0 0 1 10 0v3","lock-keyhole-open":"M11 16a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M5 10H19a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H5a2 2 0 0 1 -2 -2V12a2 2 0 0 1 2 -2Z M7 10V7a5 5 0 0 1 9.33-2.5","key-round":"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z M16 7.5a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0","fingerprint":"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4 M14 13.12c0 2.38 0 6.38-1 8.88 M17.29 21.02c.12-.6.43-2.3.5-3.02 M2 12a10 10 0 0 1 18-6 M2 16h.01 M21.8 16c.2-2 .131-5.354 0-6 M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2 M8.65 22c.21-.66.45-1.32.57-2 M9 6.8a6 6 0 0 1 9 5.2v2","scan-face":"M3 7V5a2 2 0 0 1 2-2h2 M17 3h2a2 2 0 0 1 2 2v2 M21 17v2a2 2 0 0 1-2 2h-2 M7 21H5a2 2 0 0 1-2-2v-2 M8 14s1.5 2 4 2 4-2 4-2 M9 9h.01 M15 9h.01","card-reader":"M3 4h18v16H3zM3 9h18M6 15h4m4-3q3 2 0 5m3-5q3 2 0 5","bell-ring":"M10.268 21a2 2 0 0 0 3.464 0 M22 8c0-2.3-.8-4.3-2-6 M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326 M4 2C2.8 3.7 2 5.7 2 8","bell-electric":"M18.8 4A6.3 8.7 0 0 1 20 9 M9 9h.01 M2 9a7 7 0 1 0 14 0a7 7 0 1 0 -14 0 M6 16H12a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V18a2 2 0 0 1 2 -2Z M14 19c3 0 4.6-1.6 4.6-1.6 M18 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","intercom":"M6 2h12v20H6zM15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 14h6m-4 4h2","cctv":"M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97 M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15 M2 21v-4 M7 9h.01","webcam":"M4 10a8 8 0 1 0 16 0a8 8 0 1 0 -16 0 M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M7 22h10 M12 22v-4","siren":"M7 18v-6a5 5 0 1 1 10 0v6 M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z M21 12h1 M18.5 4.5 18 5 M2 12h1 M12 2v1 m4.929 4.929.707.707 M12 12v6","shield-check":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z m9 12 2 2 4-4","shield-alert":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z M12 8v4 M12 16h.01","alarm-smoke":"M11 21c0-2.5 2-2.5 2-5 M16 21c0-2.5 2-2.5 2-5 m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8 M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z M6 21c0-2.5 2-2.5 2-5","flame":"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z","gas-sensor":"M3 5h18v14H3zM7 9h10M7 12h10M7 15h4m5 0h1","thermometer":"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z","thermometer-sun":"M12 9a4 4 0 0 0-2 7.5 M12 3v2 m6.6 18.4-1.4 1.4 M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z M4 13H2 M6.34 7.34 4.93 5.93","thermometer-snowflake":"M2 12h10 M9 4v16 m3 9 3 3-3 3 M12 6 9 9 6 6 m6 18 3-3 1.5 1.5 M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z","droplets":"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97","waves":"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1","humidity":"M12 2Q4 11 4 15a8 7 0 0 0 16 0Q20 11 12 2ZM9 18l6-7m-6 1h.2m5.6 5h.2","cloud-fog":"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242 M16 17H7 M17 21H9","wind":"M12.8 19.6A2 2 0 1 0 14 16H2 M17.5 8a2.5 2.5 0 1 1 2 4H2 M9.8 4.4A2 2 0 1 1 11 8H2","cloud-rain":"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242 M16 14v6 M8 14v6 M12 16v6","cloud-lightning":"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973 m13 12-3 5h4l-3 5","cloud-sun":"M12 2v2 m4.93 4.93 1.41 1.41 M20 12h2 m19.07 4.93-1.41 1.41 M15.947 12.65a4 4 0 0 0-5.925-4.128 M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z","snowflake":"M2 12L22 12 M12 2L12 22 m20 16-4-4 4-4 m4 8 4 4-4 4 m16 4-4 4-4-4 m8 20 4-4 4 4","radar":"M19.07 4.93A10 10 0 0 0 6.99 3.34 M4 6h.01 M2.29 9.62A10 10 0 1 0 21.31 8.35 M16.24 7.76A6 6 0 1 0 8.23 16.67 M12 18h.01 M17.99 11.66A6 6 0 0 1 15.77 16.67 M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 m13.41 10.59 5.66-5.66","scan-line":"M3 7V5a2 2 0 0 1 2-2h2 M17 3h2a2 2 0 0 1 2 2v2 M21 17v2a2 2 0 0 1-2 2h-2 M7 21H5a2 2 0 0 1-2-2v-2 M7 12h10","footprint-person":"M13 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 14l2-4 5-2 4 4h4M12 9l-2 6 5 2v5M10 15l-3 5H3","vibration":"M8 4h8v16H8zM5 7q-3 5 0 10m14-10q3 5 0 10M2 5q-3 7 0 14m20-14q3 7 0 14","magnet":"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15 m5 8 4 4 m12 15 4 4","proximity":"M4 3v18M8 8q4 4 0 8m4-11q7 7 0 14m6-17q9 10 0 20","co2":"M8 7H5Q2 7 2 12t3 5h3M11 10a3 3 0 0 1 6 0v4a3 3 0 0 1-6 0ZM19 15q3-3 3 0l-3 4h3","co":"M10 6H8Q3 6 3 12t5 6h2M14 10a3.5 4 0 0 1 7 0v4a3.5 4 0 0 1-7 0Z","pm25":"M3 6h.1M7 3h.1M9 8h.1M15 6h.1M17 3h.1M21 8h.1M3 13h13q5 0 4-3M3 17h10q4 0 3 4M5 21h.1","soil":"M2 15h20M6 19h3m5 2h2M12 15V9Q5 9 5 3q7 0 7 6 0-6 7-6 0 6-7 6","plant":"M4 12h16l-2 9H6zM12 12V9Q5 9 5 3q7 0 7 6 0-6 7-6 0 6-7 6","pot-wet":"M4 14h16l-2 7H6zM12 2q-7 9 0 9t0-9","weight":"M9 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z","timer":"M10 2L14 2 M12 14L15 11 M4 14a8 8 0 1 0 16 0a8 8 0 1 0 -16 0","clock-3":"M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0 M12 6 12 12 16.5 12","heater":"M11 8c2-3-2-3 0-6 M15.5 8c2-3-2-3 0-6 M6 10h.01 M6 14h.01 M10 16v-4 M14 16v-4 M18 16v-4 M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3 M5 20v2 M19 20v2","radiator":"M3 6h18v14H3zM7 6v14m5-14v14m5-14v14M7 2v1m5-1v1m5-1v1","underfloor":"M2 20h20M3 16h15q4 0 2-3H6q-4 0-2-3h17M7 2q-3 2 0 5m5-5q-3 2 0 5m5-5q-3 2 0 5","thermostat":"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 3v4M8 13h8m-4-4v8","ceiling-fan":"M12 2v6M9 11h6v4H9zM9 11 2 8v6l7 1m6-4 7-3v6l-7 1M12 15v5","tower-fan":"M8 20V5a4 3 0 0 1 8 0v15M5 21h14M12 6v10","ventilation":"M3 4h18v16H3zM6 8h12M6 12h12M6 16h12","purifier":"M6 4h12v18H6zM9 9h6M9 15h6M9 18h6M9 1v1m6-1v1","humidifier":"M5 12h14v9H5zM9 9q-3-2 0-5m4 5q-4-4 0-7m4 7q-2-2 0-4M11 17h2","dehumidifier":"M5 2h14v20H5zM5 16h14M12 5q-6 8 0 8t0-8","water-heater":"M5 5a7 3 0 0 1 14 0v11a7 3 0 0 1-14 0ZM9 19v3m6-3v3M14 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0","tap":"M2 13h6V9h8q6 0 6 6h-5l-2-2h-1v3H8v-3M12 9V5M8 5h8M20 18v3","shower-head":"m4 4 2.5 2.5 M13.5 6.5a4.95 4.95 0 0 0-7 7 M15 5 5 15 M14 17v.01 M10 16v.01 M13 13v.01 M16 10v.01 M11 20v.01 M17 14v.01 M20 11v.01","bath":"M10 4 8 6 M17 19v2 M2 12h20 M7 19v2 M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5","toilet":"M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18 M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8","pump":"M2 8h6v8H2zM8 6h12v12H8zM14 6V2h6M5 21h16M12 10v4m4-4v4","sprinkler":"M12 21v-7M8 14h8M5 21h14M2 10q2-7 8 1m4 0q6-8 8-1M12 3v6M5 2l2 2m10 0 2-2","watering-can":"M6 9h12v11H6zM6 13 2 8m16 2q7-1 3 6h-3M8 9V7a4 4 0 0 1 8 0v2","garden-hose":"M4 20h5V7a5 5 0 0 1 10 0v8a4 4 0 0 1-8 0v-5a2 2 0 0 1 4 0v9h6","refrigerator":"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z M5 10h14 M15 7v6","microwave":"M4 4H20a2 2 0 0 1 2 2V17a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2Z M7 8H13a1 1 0 0 1 1 1V14a1 1 0 0 1 -1 1H7a1 1 0 0 1 -1 -1V9a1 1 0 0 1 1 -1Z M18 8v7 M6 19v2 M18 19v2","oven":"M3 3h18v18H3zM3 8h18M7 5h.1m4 0h.1M7 12h10v5H7z","cooking-pot":"M2 12h20 M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8 m4 8 16-4 m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8","kettle":"M7 7h11l2 13H5L7 7ZM9 7V4h6v3M6 12 2 8h5m11 2q7 0 2 7","coffee":"M10 2v2 M14 2v2 M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1 M6 2v2","wine":"M8 22h8 M7 10h10 M12 15v7 M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z","dishwasher":"M4 2h16v20H4zM4 7h16M8 4h2M7 17h10M8 11l2 6m2-6 2 6m2-6 2 6","dryer":"M4 2h16v20H4zM4 7h16M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0M9 14q2-2 3 0t3 0","iron":"M2 17q4-9 18-9l2 9H2ZM20 8l-1-4h-9M2 20h20M14 13h2","vacuum":"M4 19h10M9 19 15 5q2-4 5-1t-1 9M19 13h3v7h-6v-7Z","robot-vacuum":"M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 16q6 6 12 0","air-fryer":"M5 3h14v17H5zM5 10h14M10 6h4M12 12v5","rice-cooker":"M3 10q0-6 9-6t9 6v9H3ZM3 10h18M9 14h6v2H9z","range-hood":"M8 3h8v7l6 5H2l6-5ZM5 19h3m3 0h2m3 0h3","hair-dryer":"M3 6l14-3a6 6 0 0 1 0 12L3 12ZM12 14l2 7h4l-1-6M17 7v4","pet-feeder":"M6 2h12v11H6zM10 13v4h4v-4M3 17h18l-2 5H5Z","cat":"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z M8 14v.5 M16 14v.5 M11.25 16.25h1.5L12 17l-.75-.75Z","dog":"M11.25 16.25h1.5L12 17z M16 14v.5 M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309 M8 14v.5 M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5","fish":"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z M18 12v.5 M16 17.93a9.77 9.77 0 0 1 0-11.86 M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33 M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4 m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98","speaker":"M6 2H18a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2Z M12 6h.01 M8 14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0 M12 14h.01","audio-lines":"M2 10v3 M6 6v11 M10 3v18 M14 8v7 M18 5v13 M22 10v3","headphones":"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3","mic":"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z M19 10v2a7 7 0 0 1-14 0v-2 M12 19L12 22","radio":"M4.9 19.1C1 15.2 1 8.8 4.9 4.9 M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5 M10 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5 M19.1 4.9C23 8.8 23 15.1 19.1 19","music":"M9 18V5l12-2v13 M3 18a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M15 16a3 3 0 1 0 6 0a3 3 0 1 0 -6 0","projector":"M5 7 3 5 M9 6V3 m13 7 2-2 M6 13a3 3 0 1 0 6 0a3 3 0 1 0 -6 0 M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17 M16 16h2","monitor":"M4 3H20a2 2 0 0 1 2 2V15a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V5a2 2 0 0 1 2 -2Z M8 21L16 21 M12 17L12 21","gamepad-2":"M6 11L10 11 M8 9L8 13 M15 12L15.01 12 M18 10L18.01 10 M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z","laptop":"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16","smartphone":"M7 2H17a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H7a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2Z M12 18h.01","tablet":"M6 2H18a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2Z M12 18L12.01 18","watch":"M6 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M12 10 12 12 13 13 m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05 m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05","printer":"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6 M7 14H17a1 1 0 0 1 1 1V21a1 1 0 0 1 -1 1H7a1 1 0 0 1 -1 -1V15a1 1 0 0 1 1 -1Z","router":"M4 14H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V16a2 2 0 0 1 2 -2Z M6.01 18H6 M10.01 18H10 M15 10v4 M17.84 7.17a4 4 0 0 0-5.66 0 M20.66 4.34a8 8 0 0 0-11.31 0","wifi":"M12 20h.01 M2 8.82a15 15 0 0 1 20 0 M5 12.859a10 10 0 0 1 14 0 M8.5 16.429a5 5 0 0 1 7 0","bluetooth":"m7 7 10 10-5 5V2l5 5L7 17","network":"M17 16H21a1 1 0 0 1 1 1V21a1 1 0 0 1 -1 1H17a1 1 0 0 1 -1 -1V17a1 1 0 0 1 1 -1Z M3 16H7a1 1 0 0 1 1 1V21a1 1 0 0 1 -1 1H3a1 1 0 0 1 -1 -1V17a1 1 0 0 1 1 -1Z M10 2H14a1 1 0 0 1 1 1V7a1 1 0 0 1 -1 1H10a1 1 0 0 1 -1 -1V3a1 1 0 0 1 1 -1Z M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3 M12 12V8","server":"M4 2H20a2 2 0 0 1 2 2V8a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V4a2 2 0 0 1 2 -2Z M4 14H20a2 2 0 0 1 2 2V20a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V16a2 2 0 0 1 2 -2Z M6 6L6.01 6 M6 18L6.01 18","hard-drive":"M22 12L2 12 M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z M6 16L6.01 16 M10 16L10.01 16","cpu":"M6 4H18a2 2 0 0 1 2 2V18a2 2 0 0 1 -2 2H6a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2Z M10 9H14a1 1 0 0 1 1 1V14a1 1 0 0 1 -1 1H10a1 1 0 0 1 -1 -1V10a1 1 0 0 1 1 -1Z M15 2v2 M15 20v2 M2 15h2 M2 9h2 M20 15h2 M20 9h2 M9 2v2 M9 20v2","hub":"M3 6h18v12H3zM7 12h.1m4 0h.1m4 0h2M6 3h12","satellite":"M13 7 9 3 5 7l4 4 m17 11 4 4-4 4-4-4 m8 12 4 4 6-6-4-4Z m16 8 3-3 M9 21a6 6 0 0 0-6-6","ethernet-port":"m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z M6 8v1 M10 8v1 M14 8v1 M18 8v1","nfc":"M6 8.32a7.43 7.43 0 0 1 0 7.36 M9.46 6.21a11.76 11.76 0 0 1 0 11.58 M12.91 4.1a15.91 15.91 0 0 1 .01 15.8 M16.37 2a20.16 20.16 0 0 1 0 20","house":"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8 M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","building-2":"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2 M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2 M10 6h4 M10 10h4 M10 14h4 M10 18h4","warehouse":"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z M6 18h12 M6 14h12 M6 10h12v12h-12Z","sofa":"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3 M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z M4 18v2 M20 18v2 M12 4v9","bed-double":"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8 M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4 M12 4v6 M2 18h20","bed-single":"M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8 M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4 M3 18h18","armchair":"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3 M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z M5 18v2 M19 18v2","baby":"M9 12h.01 M15 12h.01 M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5 M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1","lamp-outdoor":"M12 2v2M5 7l7-3 7 3ZM7 7l2 9h6l2-9M12 16v6M8 22h8","trees":"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z M7 16v6 M13 19v3 M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5","flower-2":"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1 M10 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M12 10v12 M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z","car":"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2 M5 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M9 17h6 M15 17a2 2 0 1 0 4 0a2 2 0 1 0 -4 0","bike":"M15 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0 M2 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0 M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0 M12 17.5V14l-3-3 4-3 2 3h2","mailbox":"M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z M15,9 18,9 18,11 M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2 M6 10L7 10","trash-2":"M3 6h18 M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6 M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2 M10 11L10 17 M14 11L14 17","umbrella":"M22 12a10.06 10.06 1 0 0-20 0Z M12 12v8a2 2 0 0 0 4 0 M12 2v1","pool":"M2 16q3-3 6 0t6 0 6 0M2 21q3-3 6 0t6 0 6 0M6 13V5q0-4 4-2M14 13V5q0-4 4-2M6 7h8M6 11h8","headset":"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z M21 16v2a4 4 0 0 1-4 4h-5","keyboard":"M10 8h.01 M12 12h.01 M14 8h.01 M16 12h.01 M18 8h.01 M6 8h.01 M7 16h10 M8 12h.01 M4 4H20a2 2 0 0 1 2 2V18a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V6a2 2 0 0 1 2 -2Z","mouse":"M12 2H12a7 7 0 0 1 7 7V15a7 7 0 0 1 -7 7H12a7 7 0 0 1 -7 -7V9a7 7 0 0 1 7 -7Z M12 6v4","radio-tower":"M4.9 16.1C1 12.2 1 5.8 4.9 1.9 M7.8 4.7a6.14 6.14 0 0 0-.8 7.5 M10 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0 M16.2 4.8c2 2 2.26 5.11.8 7.47 M19.1 1.9a9.96 9.96 0 0 1 0 14.1 M9.5 18h5 m8 22 4-11 4 11","leaf":"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12","sprout":"M7 20h10 M10 20c5.5-2.5.8-6.4 3-10 M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"};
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
let expanded="",title="",look=0,metrics=undefined,metricOrder=new Map(),roomMetrics=new Map(),spaces=[],removed=[],editingRoom="",deleting=false;
let manual=false;
function restore(saved){
 const plan=Array.isArray(saved)?{cards:saved}:saved;
 cardOrder=new Map(structuredClone(plan.cardOrder||[]));metricOrder=new Map(structuredClone(plan.metricOrder||[]));excluded=structuredClone(plan.excluded||[]);manual=!!plan.manual;
 title=plan.title||"";look=plan.look??0;metrics=structuredClone(plan.metrics);roomMetrics=new Map(structuredClone(plan.roomMetrics||[]));config=structuredClone(plan.cards||[]);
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
   excluded=excluded.filter(x=>x[0]!==name||next).map(x=>x[0]===name?[next,x[1],x[2]]:x);
   if(cardOrder.has(name)){if(next)cardOrder.set(next,cardOrder.get(name));cardOrder.delete(name)}
   if(metricOrder.has(name)){if(next)metricOrder.set(next,metricOrder.get(name));metricOrder.delete(name)}
   if(roomMetrics.has(name)){if(next)roomMetrics.set(next,roomMetrics.get(name));roomMetrics.delete(name)}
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

// Browser-only weather view. NOAA fractional-year solar approximation, UTC instants.
const wxWords={"zh": ["天气", "选择城市", "搜索城市或拼音", "使用当前位置", "当前浏览器无法定位，请搜索城市", "隐藏天气", "显示天气", "晴", "多云", "阴", "雨", "雪", "雾", "雷雨", "日出", "日落", "太阳方位", "高度", "湿度", "风速", "缓存", "暂无数据", "更新", "体感"], "zh-TW": ["天氣", "選擇城市", "搜尋城市", "使用目前位置", "無法定位，請搜尋城市", "隱藏天氣", "顯示天氣", "晴", "多雲", "陰", "雨", "雪", "霧", "雷雨", "日出", "日落", "太陽方位", "高度", "濕度", "風速", "快取", "暫無資料", "更新", "體感"], "en": ["Weather", "Choose city", "Search cities", "Use my location", "Location unavailable. Search by city.", "Hide weather", "Show weather", "Clear", "Partly cloudy", "Cloudy", "Rain", "Snow", "Fog", "Thunderstorms", "Sunrise", "Sunset", "Azimuth", "Elevation", "Humidity", "Wind", "Cached", "Unavailable", "Updated", "Feels like"], "de": ["Wetter", "Stadt wählen", "Stadt suchen", "Mein Standort", "Ort nicht verfügbar. Stadt suchen.", "Wetter ausblenden", "Wetter anzeigen", "Klar", "Wolkig", "Bedeckt", "Regen", "Schnee", "Nebel", "Gewitter", "Sonnenaufgang", "Sonnenuntergang", "Azimut", "Höhe", "Feuchte", "Wind", "Cache", "Nicht verfügbar", "Stand", "Gefühlt"], "fr": ["Météo", "Ville", "Rechercher une ville", "Ma position", "Localisation indisponible. Cherchez une ville.", "Masquer la météo", "Afficher la météo", "Clair", "Éclaircies", "Nuageux", "Pluie", "Neige", "Brouillard", "Orages", "Lever", "Coucher", "Azimut", "Hauteur", "Humidité", "Vent", "En cache", "Indisponible", "Mise à jour", "Ressenti"], "es": ["Tiempo", "Elegir ciudad", "Buscar ciudad", "Mi ubicación", "Sin ubicación. Busca una ciudad.", "Ocultar tiempo", "Mostrar tiempo", "Despejado", "Poco nuboso", "Nublado", "Lluvia", "Nieve", "Niebla", "Tormenta", "Amanecer", "Ocaso", "Azimut", "Altura", "Humedad", "Viento", "Caché", "Sin datos", "Actualizado", "Sensación"], "it": ["Meteo", "Scegli città", "Cerca città", "Posizione attuale", "Posizione non disponibile. Cerca una città.", "Nascondi meteo", "Mostra meteo", "Sereno", "Poco nuvoloso", "Nuvoloso", "Pioggia", "Neve", "Nebbia", "Temporali", "Alba", "Tramonto", "Azimut", "Altezza", "Umidità", "Vento", "Cache", "Non disponibile", "Aggiornato", "Percepita"], "ru": ["Погода", "Выбрать город", "Поиск города", "Моё местоположение", "Геолокация недоступна. Выберите город.", "Скрыть погоду", "Показать погоду", "Ясно", "Облачно", "Пасмурно", "Дождь", "Снег", "Туман", "Гроза", "Восход", "Закат", "Азимут", "Высота", "Влажность", "Ветер", "Из кеша", "Нет данных", "Обновлено", "Ощущается"], "pt": ["Tempo", "Escolher cidade", "Pesquisar cidade", "Minha localização", "Local indisponível. Pesquise a cidade.", "Ocultar tempo", "Mostrar tempo", "Limpo", "Poucas nuvens", "Nublado", "Chuva", "Neve", "Nevoeiro", "Trovoada", "Nascer do sol", "Pôr do sol", "Azimute", "Elevação", "Umidade", "Vento", "Cache", "Indisponível", "Atualizado", "Sensação"], "pl": ["Pogoda", "Wybierz miasto", "Szukaj miasta", "Moja lokalizacja", "Brak lokalizacji. Wyszukaj miasto.", "Ukryj pogodę", "Pokaż pogodę", "Pogodnie", "Zachmurzenie małe", "Pochmurno", "Deszcz", "Śnieg", "Mgła", "Burza", "Wschód", "Zachód", "Azymut", "Wysokość", "Wilgotność", "Wiatr", "Z pamięci", "Brak danych", "Aktualizacja", "Odczuwalna"], "nl": ["Weer", "Kies stad", "Zoek stad", "Mijn locatie", "Geen locatie. Zoek een stad.", "Weer verbergen", "Weer tonen", "Helder", "Halfbewolkt", "Bewolkt", "Regen", "Sneeuw", "Mist", "Onweer", "Zonsopgang", "Zonsondergang", "Azimut", "Hoogte", "Vochtigheid", "Wind", "Cache", "Niet beschikbaar", "Bijgewerkt", "Gevoel"], "ja": ["天気", "都市を選択", "都市を検索", "現在地", "位置情報を取得できません。都市を検索してください", "天気を隠す", "天気を表示", "晴れ", "晴れ時々曇り", "曇り", "雨", "雪", "霧", "雷雨", "日の出", "日の入り", "方位角", "高度", "湿度", "風速", "キャッシュ", "データなし", "更新", "体感"], "ko": ["날씨", "도시 선택", "도시 검색", "현재 위치", "위치를 찾지 못했습니다. 도시를 검색하세요.", "날씨 숨기기", "날씨 표시", "맑음", "구름 조금", "흐림", "비", "눈", "안개", "뇌우", "일출", "일몰", "방위각", "고도", "습도", "풍속", "캐시", "데이터 없음", "업데이트", "체감"], "vi": ["Thời tiết", "Chọn thành phố", "Tìm thành phố", "Vị trí hiện tại", "Không có vị trí. Hãy tìm thành phố.", "Ẩn thời tiết", "Hiện thời tiết", "Trời quang", "Ít mây", "Nhiều mây", "Mưa", "Tuyết", "Sương mù", "Giông", "Bình minh", "Hoàng hôn", "Phương vị", "Độ cao", "Độ ẩm", "Gió", "Đã lưu", "Không có dữ liệu", "Cập nhật", "Cảm giác"], "th": ["อากาศ", "เลือกเมือง", "ค้นหาเมือง", "ตำแหน่งของฉัน", "ไม่พบตำแหน่ง โปรดค้นหาเมือง", "ซ่อนอากาศ", "แสดงอากาศ", "แจ่มใส", "เมฆบางส่วน", "เมฆมาก", "ฝน", "หิมะ", "หมอก", "พายุ", "อาทิตย์ขึ้น", "อาทิตย์ตก", "มุมทิศ", "มุมเงย", "ความชื้น", "ลม", "แคช", "ไม่มีข้อมูล", "อัปเดต", "รู้สึก"], "tr": ["Hava", "Şehir seç", "Şehir ara", "Konumum", "Konum yok. Şehir arayın.", "Havayı gizle", "Havayı göster", "Açık", "Parçalı bulutlu", "Bulutlu", "Yağmur", "Kar", "Sis", "Fırtına", "Gün doğumu", "Gün batımı", "Azimut", "Yükseklik", "Nem", "Rüzgar", "Önbellek", "Veri yok", "Güncelleme", "Hissedilen"]};
const wxRoot=document.createElement("section"),wxPane=document.createElement("section");
wxRoot.className="wx";wxPane.className="wxPane";wxPane.hidden=true;
let place={},forecast,failed=false,cityList,wxOpen=false,wxQuery="",wxError=0,wxStarted=false;
const ask=(op,args={})=>post("weather",{op,...args});
function solar(ms,lat,lon){
 const {sin,cos,atan2,asin,PI}=Math,r=PI/180,date=new Date(ms),year=date.getUTCFullYear(),jan=Date.UTC(year,0,1);
 const g=2*PI*(ms-jan-43200000)/(Date.UTC(year+1,0,1)-jan);
 const eq=229.18*(.000075+.001868*cos(g)-.032077*sin(g)-.014615*cos(2*g)-.040849*sin(2*g));
 const dec=.006918-.399912*cos(g)+.070257*sin(g)-.006758*cos(2*g)+.000907*sin(2*g)-.002697*cos(3*g)+.00148*sin(3*g);
 const h=((ms%86400000/60000+eq)/4+lon-180)*r,l=lat*r;
 const alt=asin(Math.max(-1,Math.min(1,sin(l)*sin(dec)+cos(l)*cos(dec)*cos(h))))/r;
 const az=(atan2(sin(h)*cos(dec),cos(h)*sin(l)*cos(dec)-sin(dec)*cos(l))/r+540)%360;
 return {alt,az};
}
function sky(code=""){
 return /thunder/.test(code)?13:/snow|sleet/.test(code)?11:/rain/.test(code)?10:/fog/.test(code)?12:/partly|fair/.test(code)?8:/cloud/.test(code)?9:code?7:0;
}
function showWeather(){
 if(!data)return;
 const lang=data.lang||"en",w=wxWords[lang]||wxWords.en;
 const now=Date.now(),zone=place.zone||Intl.DateTimeFormat().resolvedOptions().timeZone;
 const fmt=(opts,l=lang)=>new Intl.DateTimeFormat(l,{timeZone:zone,...opts}).format;
 const hm=fmt({hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
 const valid=place.lat!=null&&!place.hide;
 const rows=forecast?.rows||[],stale=failed||now>forecast?.until;
 const cur=rows.reduce((a,b)=>Math.abs(now-a[0])<Math.abs(now-b[0])?a:b,[0]);
 const kind=sky(cur[4]),sun=valid?solar(now,place.lat,place.lon):null,night=sun&&sun.alt<-.833;
 const glyph=k=>["☀️","⛅","☁️","🌧️","🌨️","🌫️","⛈️"][k-7]||"–";
 const temp=n=>Math.round(place.f?n*1.8+32:n)+"°";
 wxRoot.replaceChildren();
 if(wxRoot.parentNode)wxRoot.dataset.sky=wxRoot.parentNode.dataset.sky=!valid?"":night?"night":kind===11?"snow":kind===10||kind===13?"rain":kind===9||kind===12?"grey":"day";
 const clock=el(wxRoot,"div",undefined,"clock");
 el(clock,"time",hm(now));el(clock,"small",fmt({weekday:"short",month:"short",day:"numeric"})(now));
 const current=el(wxRoot,"div",undefined,"wxNow");
 const settings=btn(current,(valid?place.name||w[3]:place.hide?w[6]:w[1])+"  ⌄",()=>{
  if(place.hide){ask("hide");return}
  wxOpen=!wxOpen;if(!wxOpen)draw();wxError=0;if(wxOpen&&!cityList)ask("cities");weatherPanel();
 });
 settings.setAttribute("aria-label",w[1]);settings.setAttribute("aria-expanded",String(wxOpen));
 if(!valid)return;
 if(rows.length){
  const [,t,h,s]=cur;
  el(current,"b",(night&&[7,8].includes(kind)?"🌙":glyph(kind))+" "+temp(t)+(place.f?"F":"C")+" · "+(w[kind]||""));
  if(h!=null&&s!=null){
   const feel=t+.33*(h/100*6.105*Math.exp(17.27*t/(237.7+t)))-.7*s-4;
   el(current,"small",w[23]+" "+temp(feel)+" · "+w[18]+" "+Math.round(h)+"% · "+w[19]+" "+s+" m/s");
  }
 }else el(current,"small",failed?w[21]:"…");
 if(rows.length&&stale)el(current,"small",w[20]+" · "+hm(forecast.at));
 settings.title=(rows.length?w[22]+" "+hm(forecast.at)+" · ":"")+"MET Norway / CC BY 4.0";
}
function weatherPanel(){
 wxPane.replaceChildren();wxPane.hidden=!wxOpen;if(!wxOpen)return;
 const w=wxWords[data.lang]||wxWords.en,bar=el(wxPane,"div",undefined,"row");
 const inp=el(bar,"input");inp.placeholder=w[2];inp.value=wxQuery;inp.type="search";inp.maxLength=55;
 btn(bar,w[3],()=>ask("locate"));btn(bar,place.f?"°C":"°F",()=>ask("unit"));
 btn(bar,w[5],()=>{wxOpen=false;weatherPanel();draw();ask("hide")});btn(bar,"×",()=>{wxOpen=false;weatherPanel();draw()});
 if(wxError)el(wxPane,"p",w[wxError]);
 const hits=el(wxPane,"div",undefined,"row");
 function search(){
  hits.replaceChildren();wxQuery=inp.value;
  if(!cityList){el(hits,"small",cityList===false?w[21]:"…");return}
  const q=wxQuery.trim().toLowerCase(),list=cityList.filter(c=>c[0].toLowerCase().includes(q)).slice(0,8);
  if(!list.length)el(hits,"small",w[21]);
  for(const [full,cc,lat,lon,zone] of list){
   const names=full.split("|"),name=names.find(x=>x.toLowerCase()===q)||names.find(x=>q&&x.toLowerCase().includes(q))||names[0];
   btn(hits,name+" · "+cc,()=>{wxOpen=false;wxQuery="";weatherPanel();draw();ask("select",{name,lat,lon,zone})});
  }
 }
 inp.oninput=search;search();inp.focus();
 el(wxPane,"small","GeoNames · CC BY 4.0   /   MET Norway · CC BY 4.0");
}
function weatherMessage(m){
 if(!m.pref)return;
 place=m.pref;
 if("cache" in m){forecast=m.cache;failed=!!m.failed}
 if("cities" in m)cityList=m.cities;
 if(m.denied)wxError=4;
 if(m.selected){wxOpen=false;draw()}
 showWeather();if(wxOpen||m.selected)weatherPanel()
}
setInterval(()=>{if(!document.hidden&&data)showWeather()},15000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)showWeather()});


let quickOpen=false,countTimer=0;
function tickCards(){
 clearTimeout(countTimer);
 let active=false;
 for(const label of root.querySelectorAll("[data-until]")){
  const left=Math.ceil((Number(label.dataset.until)-Date.now())/1000);
  label.classList.toggle("counting",left>0);
  if(left>0){
   active=true;
   const pad=v=>String(v).padStart(2,"0");
   label.textContent="◷ "+(left>=3600?pad(Math.floor(left/3600))+":":"")+pad(Math.floor(left/60)%60)+":"+pad(left%60)
  }else{label.textContent=label.dataset.normal;delete label.dataset.until}
 }
 if(active)countTimer=setTimeout(tickCards,500)
}
document.addEventListener("pointerdown",e=>{if(quickOpen&&!e.target.closest(".quick-menu")){quickOpen=false;root.querySelector(".quick-items")?.remove();root.querySelector(".quick-plus")?.setAttribute("aria-expanded","false")}});
document.addEventListener("keydown",e=>{if(detailKey&&e.key==="Escape"){detailKey="";draw()}if(quickOpen&&e.key==="Escape"){quickOpen=false;draw();root.querySelector(".quick-plus")?.focus()}});
function draw(){
 if(!data||gesture)return;
 const {a,devices,scenes,defaultRooms}=data,scroll=scrollY;
 document.body.classList.toggle("dark",data.dark);
 const by=new Map(devices.map(d=>[d.id,d]));
 const zh=/^zh/i.test(data.lang),t=(cn,en)=>zh?cn:en;
 const actions=new Map(),modes=[["away","离家","Away"],["home","在家","Home"]];
 for(const x of scenes){
  const id=(x.scene?"scene:":"auto:")+x.id;
  actions.set(id,{id,title:x.name||id,protocol:x.scene?a[32]:t("自动化","Automation"),model:x.scene?"scene-pad":"timer",attrs:{},target:x});
 }
 for(const [key,cn,en] of modes){
  const matches=[...actions.values()].filter(x=>x.target?.scene&&[cn,cn+"模式",en,en+" mode"].includes(x.title));
  const id="mode:"+key;
  actions.set(id,{id,title:t(cn,en),model:key==="home"?"house":"door-open",protocol:a[32],attrs:{},match:matches.length===1?matches[0].id:null});
 }
 if(!manual){

  config.unshift(...modes.map(([k])=>({id:"mode:"+k})));manual=true;
 }
 const known=new Set(config.map(c=>c.id));
 for(const d of devices)if(!known.has(d.id)&&!d.local)config.push({id:d.id});
 for(const [id,d] of actions)if(d.target?.scene&&!known.has(id))config.push({id});
 for(const c of config){
  if(!/^(mode|scene|auto):/.test(c.id))continue;
  const d=actions.get(c.id),link=c.link??d?.match;
  if(d)by.set(c.id,{...d,target:link?actions.get(link)?.target:d.target});
 }
 const rows=config.filter(c=>!c.omit&&by.has(c.id));
 config=[...rows,...config.filter(c=>!rows.includes(c))];
 const assigned=c=>c.room===null?"":c.room||(removed.includes(defaultRooms[c.id])?"":defaultRooms[c.id])||"";
 const rooms=[...new Set([...spaces,...config.map(assigned)])].filter(Boolean);
 if(!rooms.includes(room)&&room!=="★"&&room!=="–")room="";
 const offset=root.querySelector(".metrics")?.scrollLeft||0;
 root.replaceChildren();
 const h=el(root,"header");if(edit){
  const input=el(h,"input",undefined,"home-title");
  input.maxLength=40;input.value=title;input.placeholder=a[110];input.setAttribute("aria-label",a[107]);
  input.oninput=()=>{title=input.value;dirty=true;action.querySelector(".primary").textContent=a[28]+" *"};
 }else el(h,"h1",title.trim()||a[110]);
 const action=el(h,"div",undefined,"row");
 if(!edit)btn(action,a[0]+" ↗",()=>post("map"),"maplink");
 const skin=el(action,"select");skin.setAttribute("aria-label",a[100]);
 for(let n=0;n<6;n++)el(skin,"option",a[101+n]).value=n;
 skin.value=data.skin||0;skin.onchange=()=>{data.skin=+skin.value;post("skin",{style:data.skin});draw()};
 if(edit)btn(action,a[118],()=>{restore(data.layout);edit=dirty=false;draw()});
 btn(action,edit?a[28]+(dirty?" *":""):a[27],()=>{if(edit&&editingRoom){root.querySelector(".roomform .primary")?.click();return}if(edit)post("save",{layout:{v:2,manual:true,cards:config,rooms:spaces,removed,metrics,roomMetrics:[...roomMetrics],metricOrder:[...metricOrder],cardOrder:[...cardOrder],excluded,title:title.trim(),look}});else{edit=true;draw()}},"primary").disabled=!!pendingExclusions||!!pendingSort;
 if(!edit){
  const menu=el(action,"div",undefined,"quick-menu");
  const plus=btn(menu,"＋",()=>{quickOpen=!quickOpen;draw()},"quick-plus");
  plus.setAttribute("aria-label",t("快捷新增","Quick add"));plus.setAttribute("aria-expanded",String(quickOpen));
  if(quickOpen){
   const drop=el(menu,"div",undefined,"quick-items");
   for(const [kind,label,glyph] of [["zigbee",t("新增 Zigbee 设备","Add Zigbee device"),"sensor"],["wifi",t("新增 WiFi 设备","Add WiFi device"),"wifi"],["automation",t("新增自动化","New automation"),"timer"],["scene",t("新增场景","New scene"),"scene-pad"]]){
    const item=btn(drop,"",()=>{quickOpen=false;post("quickAdd",{kind});draw()});
    symbol(item,glyph);el(item,"span",label)
   }
  }
 }
 if(edit){
  const picker=el(root,"div",undefined,"overview-picker");el(picker,"strong",a[111]);
  ["linear-gradient(135deg,#144268,#59aba1)","#fafafa","linear-gradient(135deg,#8d3963,#fbad68)","linear-gradient(135deg,#211c55,#876fea)","#16424b","linear-gradient(90deg,#7fbdab 45%,transparent 45% 55%,#7fbdab 55%)"].forEach((swatch,n)=>{
   const option=btn(picker,a[112+n],()=>{look=n;change()});
   option.style.setProperty("--swatch",swatch);option.setAttribute("aria-pressed",String(look===n))
  });
 }
 const hero=el(root,"div",undefined,"hero");hero.dataset.look=look;
 const inRoom=c=>room==="★"?c.star:room==="–"?!assigned(c):!room||assigned(c)===room;
 const ids=new Set(rows.filter(inRoom).map(c=>c.id));
 const scope=devices.filter(d=>ids.has(d.id));
 const online=scope.filter(d=>!d.offline);
 const current=room?roomMetrics.get(room):metrics;
 const setMetrics=list=>{if(!room)metrics=list;else if(list===undefined)roomMetrics.delete(room);else roomMetrics.set(room,list);change()};
 const auto=!current||current.length===1&&current[0]===null;
 const labels=t("温度|湿度|人存|门窗|功率|用电量","Temperature|Humidity|Presence|Doors|Power|Energy").split("|");
 const keys=[["temperature","local_temperature","air_temperature"],["humidity","relative_humidity"],["presence","occupancy","human_presence","motion"],["contact","door_contact","door_open","window_open","door_state"],["active_power","power","power_w"],["energy_wh","energy","energy_total","energy_kwh","total_energy"]];
 const kind=k=>keys.findIndex(list=>list.includes(k));
 const metricPaths=["M10 14V5a2 2 0 014 0v9a4 4 0 11-4 0M12 17v-7","M12 2C9 7 5 11 5 15a7 7 0 0014 0c0-4-4-8-7-13M9 15q0 3 3 3","M13 4a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0M5 13l3-4 5-1 3 5h4M13 8l-2 6 4 3 2 5M11 14l-2 4-4 4","M5 21V3h14v18M3 21h18M14 12h1","M14 2L4 14h7l-1 8 10-12h-7Z","M3 3v18h18M8 16v-5m5 5V5m5 11V8"];

 const readings=el(hero,"div",undefined,"metrics");
 if(edit)detailKey="";
 if(!detailKey)managing=showRemoved=false;
 const category=k=>keys[kind(k)]?.[0]||k;
 const excludedHere=new Map(excluded.filter(x=>x[0]===room).map(x=>[x[1],new Set(x[2])]));
 const skipped=(id,k)=>excludedHere.get(category(k))?.has(id);
 function adjust(id,key,restore){
  if(pendingExclusions)return;
  const field=category(key),ids=new Set(excludedHere.get(field));
  if(restore)ids.delete(id);else ids.add(id);
  pendingExclusions=excluded.filter(x=>x[0]!==room||x[1]!==field);
  if(ids.size)pendingExclusions.push([room,field,[...ids]]);
  const plan=Array.isArray(data.layout)?{v:2,cards:data.layout,rooms:[],removed:[]}:data.layout;
  post("save",{layout:{...plan,excluded:pendingExclusions}});
  draw()
 }
 let selectedMetric;
 function metric(title,value,key,tip){

  const zone=el(readings,"div"),label=el(zone,"span");
  if(!edit){
   const active=detailKey===key;
   if(active)selectedMetric={key,title};
   zone.tabIndex=0;zone.setAttribute("role","button");zone.setAttribute("aria-expanded",String(active));
   zone.onclick=()=>{managing=showRemoved=false;detailKey=active?"":key;draw()};
   zone.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();zone.click();root.querySelectorAll(".metrics>div")[Array.from(readings.children).indexOf(zone)]?.focus({preventScroll:true})}};
  }
  zone.dataset.slot=auto?order.indexOf(kind(key)+1):manualIndex;
  const type=/temperature|humidity/.test(key)?"climate":/power|voltage|current/.test(key)?"bolt":/energy/.test(key)?"bars":/presence|occupancy/.test(key)?"motion":"sensor";
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),path=document.createElementNS(ns,"path");
  svg.setAttribute("viewBox","0 0 24 24");path.setAttribute("d",metricPaths[kind(key)]||icon[type]||"M3 3v18h18M8 16v-5m5 5V5m5 11V8");svg.append(path);label.append(svg);
  el(label,"i",title);zone.title=tip||title;
  const strong=el(zone,"strong");
  for(const part of String(value).split(/(°[CF]|%|kWh|Wh|kW|W|mA|V|A| · )/))if(part){
   if(/^(°[CF]|%|kWh|Wh|kW|W|mA|V|A| · )$/.test(part))el(strong,"small",part);
   else strong.append(document.createTextNode(part));
  }
 }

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
 let manualIndex=-1;
 const order=metricOrder.get(room)||[1,2,3,4,5,6];
 const fieldFor=(d,group)=>group.find(k=>!hidden(d.id,k)&&Object.hasOwn(d.attrs,k));
 const options=scope.flatMap(d=>Object.keys(d.attrs).filter(k=>!hidden(d.id,k)).map(k=>({id:d.id,key:k,title:d.title+" · "+(d.aliases?.[k]||k)})));
 if(edit){
  const toolbar=el(root,"section",undefined,"roomtools");
  const line=el(toolbar,"div",undefined,"row");el(line,"strong",(room||a[86])+" · "+a[111]);
  btn(line,t("自动识别","Auto"),()=>setMetrics(undefined),auto?"primary":"");
  const list=auto?[]:current;
  function controls(row,i,count,muted,move,toggle){
   row.classList.toggle("muted",muted);
   for(const delta of [-1,1]){
    const arrow=btn(row,delta<0?"↑":"↓",()=>move(i+delta));
    arrow.disabled=i+delta<0||i+delta>=count;
    arrow.setAttribute("aria-label",delta<0?t("上移","Move up"):t("下移","Move down"));
   }
   btn(row,muted?t("显示","Show"):t("隐藏","Hide"),toggle,"visibility")
  }
  if(auto){
   const available=order.map((v,i)=>i).filter(i=>scope.some(d=>fieldFor(d,keys[Math.abs(order[i])-1])));
   const update=next=>{metricOrder.set(room,next);change()};
   available.forEach((slot,i)=>{
    const row=el(toolbar,"div",undefined,"metricrow");
    el(row,"span",labels[Math.abs(order[slot])-1],"metric-name");
    controls(row,i,available.length,order[slot]<0,n=>{
      const next=order.slice(),to=available[n];[next[slot],next[to]]=[next[to],next[slot]];update(next)
    },()=>update(order.map((v,j)=>j===slot?-v:v)))
   });
  }
  const add=btn(line,"＋ "+t("添加指标","Add metric"),()=>setMetrics([...list,...options.filter(o=>!list.some(m=>m?.id===o.id&&m.key===o.key)).slice(0,1).map(({id,key})=>({id,key}))]));
  add.disabled=list.length>=16||!options.some(o=>!list.some(m=>m?.id===o.id&&m.key===o.key));
  
  list.forEach((m,i)=>{
   const row=el(toolbar,"div",undefined,"metricrow"),pick=el(row,"select");
   el(pick,"option",a[38]+" · °C / %").value="";pick.firstChild.disabled=true;
   options.forEach((o,j)=>el(pick,"option",o.title).value=j);
   const j=m?options.findIndex(o=>o.id===m.id&&o.key===m.key):-1;
   if(m?.id&&j<0)el(pick,"option",m.id+" · "+m.key+" —").value="-1";
   pick.value=m?.id?String(j):"";pick.onchange=()=>{if(pick.value==="-1")return;const o=options[pick.value];if(o)setMetrics(list.map((v,n)=>n===i?{id:o.id,key:o.key,hide:!!m?.hide}:v))};
   controls(row,i,list.length,!!m?.hide,n=>{
    const next=list.slice();[next[i],next[n]]=[next[n],next[i]];setMetrics(next)
   },()=>setMetrics(list.map((v,n)=>n!==i?v:v?.id?{...v,hide:!v.hide}:v?null:{hide:true})));
   const del=btn(row,"×",()=>{setMetrics(list.filter((_,n)=>n!==i))});del.title=a[31]
  });
 }
 function state(k,v){
  if(/^(open|opened)$/i.test(v))return true;
  if(/^(closed|close)$/i.test(v))return false;
  if(!/^(1|true|on|yes|present|occupied|0|false|off|no|absent|unoccupied)$/i.test(v))return null;
  return /^(1|true|on|yes|present|occupied)$/i.test(v)!==k.endsWith("contact")
 }
 if(auto)order.forEach(slot=>{
   if(slot<0)return;
   const index=slot-1,group=keys[index];
   const values=[],sources=[];let available=false;
   for(const d of scope){
    const k=fieldFor(d,group);
    if(!k)continue;
    available=true;if(skipped(d.id,k))continue;
    sources.push(d.title);
    const raw=d.attrs[k];
    if(d.offline||raw==null||String(raw).trim()==="")continue;
    if(index===2||index===3){const flag=state(k,raw);if(flag!==null)values.push(flag);continue}
    if(typeof raw==="boolean"||!Number.isFinite(+raw))continue;
    let v=+raw;
    const match=String(d.formatted?.[k]||"").match(/^(-?[0-9.]+)\s*(kWh|Wh|kW|W|°C|%)$/i);
    if(match)v=+match[1]*({wh:.001,kw:1000}[match[2].toLowerCase()]||1);
    else if(k==="energy_wh")v/=1000;
    if(Number.isFinite(v))values.push(v)
   }
   if(!available)return;
   const round=v=>String(+v.toFixed(index===5?3:1));
   let value="—";
   if(values.length){
    if(index<2){const lo=round(Math.min(...values)),hi=round(Math.max(...values));value=lo+(hi===lo?"":"–"+hi)+(index?"%":"°C")}
    else if(index<4)value=values.includes(true)?a[index===2?58:56]:values.length<sources.length?"—":a[index===2?59:57];
    else value=round(values.reduce((x,y)=>x+y,0))+(index===4?" W":" kWh");
   }
   metric(labels[index],value,group[0],sources.join(" · "))
 });
 else for(const m of current){
  manualIndex++;
  if(m?.hide)continue;
  if(m){
   if((room&&!ids.has(m.id))||hidden(m.id,m.key))continue;
   const d=by.get(m.id),title=d?.aliases?.[m.key]||m.key;
   const i=kind(m.key),flag=state(m.key,d?.attrs[m.key]);
   metric(title,skipped(m.id,m.key)?"—":!d||d.offline?a[55]:i===3&&flag!==null?a[flag?56:57]:reading(d,m.key,d.attrs[m.key]),m.key,(d?.title||m.id)+" · "+title);
  }else if(climate){
   metric(climate.title,skipped(climate.id,"temperature")?"—":reading(climate,"temperature",climate.attrs.temperature)+(!hidden(climate.id,"humidity")&&climate.attrs.humidity!=null?" · "+reading(climate,"humidity",climate.attrs.humidity):""),"temperature");
  }
 }
 readings.style.setProperty("--cols",String(Math.max(1,readings.children.length)));
 const info=el(hero,"div",undefined,"online"+(online.length<scope.length?" partial":""));
 el(info,"span",a[33]+" "+a[85]);el(el(info,"strong",String(online.length)),"small"," / "+scope.length);
 readings.scrollLeft=edit?0:offset;hero.prepend(wxRoot);root.append(wxPane);
 if(!wxStarted){wxStarted=true;ask("start");showWeather()}
 else if(wxRoot.dataset.sky)hero.dataset.sky=wxRoot.dataset.sky;
 function choose(mode=""){
  post("chooseCard",{mode,existing:config.filter(c=>!c.omit).map(c=>c.id)})
 }
 if(edit){
  roomTools(rooms,assigned,a,change);
  const bar=el(root,"div",undefined,"bar");
  btn(bar,t("＋ 新增卡片","+ Add card"),()=>choose(),"primary");
  el(bar,"small",t("自动化将直接执行动作，跳过条件","Manual runs skip conditions"))
 }
 const filters=el(root,"nav");if(edit)root.insertBefore(filters,hero);
 for(const r of ["","★",...rooms,"–"])btn(filters,r===""?a[86]:r==="★"?"★ "+a[87]:r==="–"?a[97]:r,()=>{room=r;managing=showRemoved=false;draw()},room===r?"active":"");
 
 if(!selectedMetric)detailKey="";
 else {
  const {key,title}=selectedMetric,index=kind(key);
  const fields=index<0?[key]:keys[index];
  const matches=scope.map(d=>[d,fieldFor(d,fields)]).filter(([,k])=>k);
  const panel=el(root,"section",undefined,"metric-panel");
  const heading=el(panel,"div",undefined,"panel-head");
  const name=el(heading,"b",labels[index]||title);
  const roomName=room==="★"?a[87]:room==="–"?a[97]:room||a[86];
  const included=matches.filter(([d])=>!skipped(d.id,key)),removedRows=matches.filter(([d])=>skipped(d.id,key));
  el(name,"small",roomName+" · "+a[33]+" "+included.length);
  const manage=btn(heading,managing?t("完成","Done"):a[27],()=>{managing=!managing;showRemoved=false;draw()},"manage");
  const pen=document.createElementNS("http://www.w3.org/2000/svg","svg"),stroke=document.createElementNS(pen.namespaceURI,"path");
  pen.setAttribute("viewBox","0 0 24 24");pen.setAttribute("aria-hidden","true");
  stroke.setAttribute("d",managing?"M4 12l5 5L20 6":"M14 5l5 5M4 20l5-1L21 7l-4-4L5 15z");pen.append(stroke);manage.prepend(pen);
  manage.disabled=!!pendingExclusions||!!pendingSort;
  const close=btn(heading,"×",()=>{detailKey="";draw()});close.setAttribute("aria-label",t("关闭","Close"));
  if(managing)el(panel,"small",t("仅影响当前范围的这个指标，不会删除设备。","Only affects this reading in this view. Devices are kept."));
  let archive;
  if(removedRows.length){
   archive=document.createElement("details");archive.open=showRemoved;
   el(archive,"summary",t("已移除","Removed")+" ("+removedRows.length+")");
   archive.ontoggle=()=>{if(archive.isConnected)showRemoved=archive.open};
  }
  for(const [d,k] of [...included,...removedRows]){
   const out=skipped(d.id,key);
   const row=el(out?archive:panel,"div",undefined,"metric-line");
   const entry=btn(row,"",()=>post("open",{id:d.id}),"entry"+(d.offline?" off":""));
   const c=config.find(c=>c.id===d.id);
   symbol(entry,Object.keys(icon)[c.icon-1]||d.autoIcon||d.model);
   const caption=el(entry,"span",d.title||d.id);
   el(caption,"small",[assigned(c)||a[97],d.protocol].filter(Boolean).join(" · "));
   const raw=d.attrs[k],flag=state(k,raw);
   let value="—";
   if(d.offline)value=a[55];
   else if(raw!=null&&String(raw).trim()!==""){
    if(index===2||index===3)value=flag===null?"—":a[index===2?(flag?58:59):(flag?56:57)];
    else if(Object.hasOwn(d.formatted||{},k))value=d.formatted[k];
    else if(index>=0&&typeof raw!=="boolean"&&Number.isFinite(+raw))value=String(k==="energy_wh"?+raw/1000:+raw)+["°C","%","",""," W"," kWh"][index];
    else if(index<0)value=reading(d,k,raw);
   }
   el(entry,"strong",value);
   if(managing||out){
    const toggle=btn(row,out?t("恢复","Restore"):t("移除","Remove"),()=>adjust(d.id,key,out),"adjust"+(out?"":" minus"));
    toggle.disabled=!!pendingExclusions||!!pendingSort;toggle.setAttribute("aria-label",toggle.textContent+" "+d.title)
   }
  }
  if(archive)panel.append(archive);
 }
 const shown=rows.filter(inRoom);
 const ranks=new Map((cardOrder.get(room)||[]).map((id,i)=>[id,i]));
 if(ranks.size)shown.sort((a,b)=>(ranks.get(a.id)??Infinity)-(ranks.get(b.id)??Infinity));
 else if(!edit&&!room)shown.sort((a,b)=>!!b.star-!!a.star);
 const grid=el(root,"div",undefined,"grid");
 if(!shown.length)el(grid,"small",edit?t("请选择上方的关联对象添加卡片","Choose a target above"):t("点击编辑添加卡片","Edit to add cards"));
 function change(){dirty=true;draw()}
 function shifted(list,from,to){
  const next=list.slice();next.splice(to,0,next.splice(from,1)[0]);return next
 }
 function move(id,to){
  const from=shown.findIndex(c=>c.id===id);
  if(from<0||to<0||to>=shown.length)return;
  cardOrder.set(room,shifted(shown.map(c=>c.id),from,to));change()
 }
 reorder=(node,target,strip)=>{
  const children=Array.from(node.parentElement.children),from=children.indexOf(node),to=children.indexOf(target);
  if(from<0||to<0||from===to)return draw();
  let patch;
  if(strip){
   const slots=children.map(c=>Number(c.dataset.slot)),next=(auto?order:current).slice();
   const values=shifted(slots.map(i=>next[i]),from,to);
   slots.forEach((slot,i)=>next[slot]=values[i]);
   if(auto)patch={metricOrder:[...new Map(metricOrder).set(room,next)]};
   else if(room)patch={roomMetrics:[...new Map(roomMetrics).set(room,next)]};
   else patch={metrics:next};
  }else patch={cardOrder:[...new Map(cardOrder).set(room,shifted(shown.map(c=>c.id),from,to))]};
  if(edit){applySort(patch);change();return}
  pendingSort=patch;
  const plan=Array.isArray(data.layout)?{v:2,cards:data.layout,rooms:[],removed:[]}:data.layout;
  post("save",{layout:{...plan,...patch}});draw()
 };
 for(const c of shown){
  const d=by.get(c.id),i=shown.indexOf(c),node=el(grid,"article",undefined,[c.wide?"wide":"",d.on?"lit":"",d.alarm?"alert":"",d.offline?"off":""].join(" "));
  node.dataset.card=c.id;node.style.setProperty("--glow",/^#[0-9a-f]{6}$/i.test(d.color)?d.color:"#ffbc69");node.dataset.skin=c.skin??data.skin??0;
  const head=el(node,"div",undefined,"row");symbol(head,Object.keys(icon)[c.icon-1]||d.autoIcon||d.model);
  if(c.star)el(head,"span","★","star");
  if(d.can&&!edit){const sw=btn(head,"",()=>post("toggle",{id:c.id}),"toggle");sw.setAttribute("aria-label",d.title);sw.setAttribute("role","switch");sw.setAttribute("aria-checked",String(d.on))}
  const quick=by.has(c.id)&&/^(mode|scene|auto):/.test(c.id);
  const activate=()=>{
   if(edit)return;
   if(!quick)return post("open",{id:c.id});
   if(d.target?.scene&&d.target.until>Date.now())post("cancelScene",{id:d.target.id});
   else if(d.target)post(d.target.scene?"scene":"automation",{id:d.target.id});
   else {edit=true;draw();if(c.id.startsWith("mode:"))choose(c.id)}
  };
  const body=btn(node,"",activate,"body");
  if(quick&&!edit){node.style.cursor="pointer";node.onclick=e=>{if(!body.contains(e.target))activate()}}
  el(body,"small",assigned(c)||d.protocol);el(body,"strong",d.title);
  const statusLabel=el(body,"span",quick?(d.target?"▶ "+t("立即执行","Run now"):t("点击设置关联","Choose target")):d.offline?a[55]:c.key&&!c.hidden?.includes(c.key)&&d.attrs[c.key]!=null?(d.aliases?.[c.key]||c.key)+" · "+reading(d,c.key,d.attrs[c.key]):d.status||"—");
  if(d.target?.scene&&d.target.until>Date.now()){
   statusLabel.dataset.until=d.target.until;statusLabel.dataset.normal=statusLabel.textContent
  }
  if(edit){
   node.draggable=!matchMedia("(pointer:coarse)").matches;node.ondragstart=e=>{if(gesture){e.preventDefault();return}drag=c.id;e.dataTransfer.setData("text/plain","card")};
   node.ondragover=e=>e.preventDefault();node.ondrop=e=>{e.preventDefault();move(drag,i);drag=""};node.ondragend=()=>{drag=""};
   const tools=el(node,"div",undefined,"tools");
   btn(tools,c.star?"★":"☆",()=>{c.star=!c.star;change()},"star").title=a[87];
   btn(tools,"↔",()=>{c.wide=!c.wide;change()}).title=a[24];
   btn(tools,"↑",()=>move(c.id,i-1)).disabled=!i;btn(tools,"↓",()=>move(c.id,i+1)).disabled=i===shown.length-1;
   btn(tools,t("删除卡片","Remove card"),()=>{
    if(quick&&!c.id.startsWith("scene:"))config.splice(config.indexOf(c),1);else c.omit=true;
    change()
   });
   if(!quick)btn(tools,a[120]+" · "+(c.icon?String(c.icon).padStart(2,"0"):a[38]),()=>post("pickIcon",{id:c.id,number:c.icon||0}),"choose-icon");
   const input=el(tools,"select");input.setAttribute("aria-label",a[2]);
   el(input,"option",a[38]).value="";el(input,"option",a[97]).value="–";
   for(const name of rooms)el(input,"option",name).value=name;
   input.value=c.room===null?"–":c.room||"";
   input.onchange=()=>{if(!input.value)delete c.room;else c.room=input.value==="–"?null:input.value;change()};
   const kind=el(tools,"select");kind.setAttribute("aria-label",a[100]);
   el(kind,"option",a[100]+" · "+a[38]).value="";
   for(let n=0;n<6;n++)el(kind,"option",a[101+n]).value=n;
   kind.value=c.skin??"";kind.onchange=()=>{if(kind.value==="")delete c.skin;else c.skin=+kind.value;change()};
   if(quick){
    if(c.id.startsWith("mode:")){
     btn(tools,d.target?.name||t("选择关联对象","Select target"),()=>choose(c.id),"choose-icon");
    }
    continue
   }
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
 tickCards();scrollTo(0,scroll)
}
function applySort(patch){
 if(patch.cardOrder)cardOrder=new Map(patch.cardOrder);
 if(patch.metricOrder)metricOrder=new Map(patch.metricOrder);
 if(patch.roomMetrics)roomMetrics=new Map(patch.roomMetrics);
 if(patch.metrics)metrics=patch.metrics
}
window.onmessage=e=>{
 if(e.source!==parent)return;
 if(e.data.type==="sortScroll"){
  if(gesture?.clone&&!gesture.strip){gesture.y+=e.data.delta;locate(gesture)}return
 }
 if(pendingSort&&(e.data.type==="saved"||e.data.type==="saveFailed")){
  if(e.data.type==="saved"){
   applySort(pendingSort);
   if(Array.isArray(data.layout))data.layout={v:2,cards:data.layout,rooms:[],removed:[]};Object.assign(data.layout,pendingSort)
  }
  pendingSort=null;draw();return
 }
 if(e.data.type==="weather"){weatherMessage(e.data);return}
 if(e.data.type==="cardChosen"&&edit){
  const {id,mode,scenes}=e.data;
  data.scenes=scenes;
  const target=config.find(c=>c.id===(mode||id));
  if(mode){if(!target)return;target.link=id}
  else if(target)delete target.omit;
  else config.push({id});
  dirty=true;room="";draw();
  if(!mode)Array.from(root.querySelectorAll("article")).find(el=>el.dataset.card===id)?.scrollIntoView({block:"nearest"});
  return
 }
 if(e.data.type==="pickedIcon"&&edit){
  const c=config.find(row=>row.id===e.data.id),n=e.data.number;
  if(c&&Number.isInteger(n)&&n>=0&&n<=Object.keys(icon).length){
   if(n)c.icon=n;else delete c.icon;
   dirty=true;draw()
  }
  return;
 }
 if(pendingExclusions&&(e.data.type==="saved"||e.data.type==="saveFailed")){
  if(e.data.type==="saved"){
   excluded=pendingExclusions;
   if(Array.isArray(data.layout))data.layout={v:2,cards:data.layout,rooms:[],removed:[]};data.layout.excluded=excluded;
  }
  pendingExclusions=null;draw();return
 }
 if(e.data.type==="saved"){manual=true;expanded="";edit=dirty=false;data.layout=structuredClone({v:2,manual:true,cards:config,rooms:spaces,removed,metrics,roomMetrics:[...roomMetrics],metricOrder:[...metricOrder],cardOrder:[...cardOrder],excluded,title:title.trim(),look});draw()}
 if(e.data.type!=="dashboard")return;
 const first=!data;data=e.data;
 if(first)restore(data.layout);
 if(!edit&&!wxOpen||first)draw()
};
new ResizeObserver(()=>post("height",{height:Math.ceil(document.body.getBoundingClientRect().height)})).observe(document.body);post("ready");
})();
