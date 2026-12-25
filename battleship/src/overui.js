(function(){const a=e=>document.getElementById(e),h=(e,o)=>typeof uiIc=="function"?uiIc(e,"uic"+(o?" "+o:"")):"",m={prim:null};window.OVX=m;const P=document.createElement("style");P.textContent=`
#overIn.ovx{max-width:1200px;width:min(1200px,calc(96vw/var(--fz,1)));padding:20px 26px 16px;min-width:0}
#overIn.ovx .res{display:block}
.ovxM{display:grid;grid-template-columns:minmax(0,1fr) 420px;column-gap:24px;align-items:start}
.ovxM.one{grid-template-columns:minmax(0,1fr)}
.ovxL{display:flex;flex-direction:column;gap:10px;min-width:0}
.ovxHero{display:flex;align-items:center;gap:20px}
.ovxHero .mk{flex:none;width:104px;height:104px;border:2px solid var(--acc);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:70px;font-weight:700;color:#ffd27a;background:radial-gradient(circle at 50% 40%,rgba(80,60,20,.55),rgba(0,0,0,.45));text-shadow:0 0 18px rgba(240,180,60,.65);animation:ovxStamp .45s cubic-bezier(.2,1.6,.4,1) both}
.ovxHero .mk.D{color:#ff6b5b;border-color:#a33;text-shadow:0 0 18px rgba(255,90,70,.5);background:radial-gradient(circle at 50% 40%,rgba(90,20,16,.5),rgba(0,0,0,.45))}
.ovxHero .mk.S{color:#fff3c4;border-color:#ffd27a;box-shadow:0 0 22px rgba(255,210,122,.45)}
.ovxHt{min-width:0;flex:1}
#overIn.ovx .ovxHt h2{text-align:left;font-size:34px;margin:0;line-height:1.15;animation:ovxUp .35s .1s both}
#overIn.ovx .ovxHt .why{text-align:left;margin:4px 0 0;font-size:14px;line-height:1.5;color:#c9d6e2}
.ovxMeta{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:12.5px;color:var(--sub)}
.ovxMeta b{color:#ffd27a;font-weight:700}
.ovxMeta span{display:inline-flex;align-items:center;gap:4px}.ovxMeta .uic{width:15px;height:15px;fill:currentColor}
#overIn.ovx .ovxParts{display:grid;grid-template-columns:1fr 1fr;gap:3px 20px;font-size:12.5px;color:var(--sub);min-width:0;padding:8px 12px;border:1px solid var(--ln);border-radius:6px;background:rgba(0,0,0,.22)}
#overIn.ovx .ovxParts div{display:flex;align-items:center;gap:8px;margin:0}
#overIn.ovx .ovxParts span.n{width:auto;flex:none;min-width:70px}
#overIn.ovx .ovxParts span.b{flex:1;height:8px;background:#050c13;border:1px solid #2b4157;border-radius:4px;overflow:hidden}
#overIn.ovx .ovxParts span.b i{display:block;height:100%;background:linear-gradient(90deg,#c98d22,#f3c35c);animation:ovxBar .8s .2s both;transform-origin:left}
#overIn.ovx .ovxParts span.v{width:46px;text-align:right;color:var(--tx)}
#overIn.ovx .ovxKey{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0}
#overIn.ovx .ovxKey .tile{padding:8px 6px;animation:ovxUp .35s .15s both}
#overIn.ovx .ovxKey .tile b{font-size:28px}
.ovxMore{border:1px solid var(--ln);border-radius:6px;background:rgba(0,0,0,.18)}
.ovxMore>summary{cursor:pointer;list-style:none;padding:6px 12px;font-size:13px;color:var(--sub);display:flex;align-items:center;gap:8px;user-select:none}
.ovxMore>summary::-webkit-details-marker{display:none}
.ovxMore>summary:before{content:'▸';color:var(--acc2);transition:transform .15s}
.ovxMore[open]>summary:before{transform:rotate(90deg)}
.ovxMore>summary:hover{color:var(--tx)}
#overIn.ovx .ovxMore .tiles{margin:0 10px 10px;grid-template-columns:repeat(4,1fr);gap:6px}
#overIn.ovx .ovxMore .tile{padding:5px 4px}#overIn.ovx .ovxMore .tile b{font-size:18px}
#overIn.ovx #ovCh{margin:0;max-width:none;max-height:150px;overflow:auto;font-size:12.5px;line-height:1.55!important;padding:8px 12px}
#overIn.ovx #ovCh b{font-size:14px}
#overIn.ovx .wvRec{text-align:left;margin:0}
#overIn.ovx #gnR{animation:ovxIn .4s .1s both}
.ovxBar{display:flex;align-items:center;gap:10px;margin-top:14px;padding-top:12px;border-top:1px solid var(--ln)}
.ovxSec{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.ovxSec button.b{margin:0;font-size:13px;padding:6px 10px;display:inline-flex;align-items:center;gap:5px;background:#17293b;border-color:#35506a;color:#c9d6e2}
.ovxSec button.b:hover{background:#21384f;color:#fff}
.ovxSec .uic{width:16px;height:16px;fill:currentColor}
.ovxSec button.b.ovxRed{border-color:#7a3a34;color:#ffb3a8}.ovxSec button.b.ovxRed:hover{background:#3a1d1a}
.ovxSide{display:flex;gap:8px;margin-left:auto;align-items:center}
.ovxSide button.b{position:relative;margin:0;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;background:linear-gradient(180deg,#1f4466,#163250);border-color:#4f86b8;color:#e8f2fb}
.ovxSide button.b:hover{background:linear-gradient(180deg,#285680,#1b3d60)}
.ovxSide .gnSv,.ovxSide .uic{width:20px;height:20px;fill:currentColor}
.ovxN{position:absolute;top:-8px;right:-8px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#ffd27a;color:#1a1204;font-style:normal;font-weight:700;font-size:12px;line-height:20px;text-align:center;box-shadow:0 0 8px rgba(255,210,122,.8)}
.ovxGo{position:relative;flex:none;min-width:250px;display:flex;align-items:center;gap:12px;padding:8px 16px 8px 14px;border:2px solid #ffe3a3;border-radius:8px;cursor:pointer;font:inherit;text-align:left;
  color:#1d1404;background:linear-gradient(180deg,#ffe08a,#e9a93a);box-shadow:0 0 0 1px #6b4a10,0 4px 16px rgba(240,180,60,.35);animation:ovxIn .4s .25s both}
.ovxGo:hover{filter:brightness(1.08);box-shadow:0 0 0 1px #6b4a10,0 4px 22px rgba(255,200,90,.6)}
.ovxGo:active{transform:translateY(1px)}
.ovxGo .uic{width:34px;height:34px;fill:currentColor;flex:none}
.ovxGo .t{display:flex;flex-direction:column;line-height:1.2;min-width:0;flex:1}
.ovxGo .t b{font-size:21px;letter-spacing:.04em}
.ovxGo .t small{font-size:12px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px}
.ovxGo kbd{flex:none;font:600 11px/1 inherit;padding:4px 6px;border:1px solid rgba(40,25,0,.5);border-radius:4px;background:rgba(255,255,255,.35);color:#3a2806}
.ovxGo.wait{background:linear-gradient(180deg,#2a3a4c,#1a2838);border-color:#4a6680;color:#c9d6e2;cursor:default;box-shadow:none;animation:none}
.ovxGo.wait .uic{animation:ovxSpin 2.4s linear infinite;width:26px;height:26px}
.ovxTouch .ovxGo kbd{display:none}
.ovxHide{display:none!important}
@keyframes ovxStamp{0%{transform:scale(1.9);opacity:0}100%{transform:scale(1);opacity:1}}
@keyframes ovxUp{0%{transform:translateY(8px);opacity:0}100%{transform:none;opacity:1}}
@keyframes ovxIn{0%{transform:translateX(14px);opacity:0}100%{transform:none;opacity:1}}
@keyframes ovxBar{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@keyframes ovxSpin{to{transform:rotate(360deg)}}
/* スマホ（fitbox.js の ukS）で、右の列 #gnR がないとき（「終わらない海」の海戦。ovxOne は seabattle.js も付ける）：窓を横いっぱいに広げ、左に評価と数字、右に4つの役の札を2列で並べて、字を大きくする（12/25。先生もスマホで遊ぶ） */
html.ukS #overIn.ovxOne{max-width:none;width:calc(97vw/var(--fz,1));padding:14px 20px 12px}
html.ukS #overIn.ovxOne .ovxL{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);gap:10px 18px;align-content:start}
html.ukS #overIn.ovxOne .ovxL>*{grid-column:1;min-width:0}
html.ukS #overIn.ovxOne .ovxL>.wcBox{grid-column:2;grid-row:1/span 7;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-content:start}
html.ukS #overIn.ovxOne .ovxHero{gap:16px}html.ukS #overIn.ovxOne .ovxHero .mk{width:100px;height:100px}
html.ukS #overIn.ovxOne .ovxHt h2{font-size:36px}html.ukS #overIn.ovxOne .ovxHt .why{font-size:20px;line-height:1.4}
html.ukS #overIn.ovxOne .ovxMeta{font-size:18px;gap:2px 14px;margin-top:4px}html.ukS #overIn.ovxOne .ovxMeta .uic{width:18px;height:18px}
html.ukS #overIn.ovxOne .ovxParts{font-size:18px;gap:6px 16px;padding:10px 12px}html.ukS #overIn.ovxOne .ovxParts span.n{min-width:84px}html.ukS #overIn.ovxOne .ovxParts span.v{width:62px}
html.ukS #overIn.ovxOne .ovxKey .tile{padding:8px 4px}html.ukS #overIn.ovxOne .ovxKey .tile b{font-size:32px}html.ukS #overIn.ovxOne .ovxKey .tile small{font-size:17px;letter-spacing:0;white-space:nowrap}
html.ukS #overIn.ovxOne .ovxMore>summary{font-size:19px;padding:12px 14px}html.ukS #overIn.ovxOne .ovxMore .tiles{margin:0 8px 8px}html.ukS #overIn.ovxOne .ovxMore .tile{padding:4px 2px}html.ukS #overIn.ovxOne .ovxMore .tile small{font-size:16px;letter-spacing:0}html.ukS #overIn.ovxOne .ovxMore .tile b{font-size:22px}
html.ukS #overIn.ovxOne #ovCh{font-size:18px;max-height:170px}html.ukS #overIn.ovxOne #ovCh b{font-size:20px}
html.ukS #overIn.ovxOne .wcHd{font-size:17.5px}html.ukS #overIn.ovxOne .wcHd b{font-size:20px}html.ukS #overIn.ovxOne .wcHd .uic{width:22px;height:22px}html.ukS #overIn.ovxOne .wcTt{font-size:20px}html.ukS #overIn.ovxOne .wcTt small{font-size:17.5px!important}
html.ukS #overIn.ovxOne .wcRow{font-size:18px;line-height:1.45}html.ukS #overIn.ovxOne .wcRow b{font-size:21px}html.ukS #overIn.ovxOne .wcRow small{font-size:16.5px}html.ukS #overIn.ovxOne .wcRow .uic{width:18px;height:18px}
html.ukS #overIn.ovxOne .wcBest{font-size:17.5px;line-height:1.3;min-height:0;margin-top:2px}html.ukS #overIn.ovxOne .wcCrown{font-size:16px}
html.ukS #overIn.ovxOne .ovxBar{margin-top:10px;padding-top:10px}html.ukS #overIn.ovxOne .ovxSec button.b,html.ukS #overIn.ovxOne .ovxSide button.b{font-size:20px;min-height:62px;padding:0 20px}
html.ukS #overIn.ovxOne .ovxSide .gnSv,html.ukS #overIn.ovxOne .ovxSide .uic,html.ukS #overIn.ovxOne .ovxSec .uic{width:25px;height:25px}html.ukS #overIn.ovxOne .ovxN{font-size:17px;min-width:27px;height:27px;line-height:27px;border-radius:14px}
html.ukS #overIn.ovxOne .ovxGo{min-width:320px;min-height:66px}html.ukS #overIn.ovxOne .ovxGo .t b{font-size:25px}html.ukS #overIn.ovxOne .ovxGo .t small{font-size:17.5px;max-width:300px}
@media (prefers-reduced-motion:reduce){#overIn.ovx *{animation:none!important}}`,document.head.appendChild(P);function X(){try{if(!S||!S.over||typeof cmLine!="function")return 0;const e=cmLine();if(!e.length)return 0;const o=cmAw(),i=cmPer();let r=0;for(const l of typeof CMR<"u"?CMR:["helm","eng","gun","mech"])!cmMayAward(l)||!e.some(p=>p.r===l)||(r+=Math.max(0,i-Object.values(o).filter(p=>p===l).length));return r}catch{return 0}}function g(){const e=typeof gnNow=="function"?(()=>{try{return gnNow()}catch{return null}})():null,o=(r,l,p)=>{if(!r)return;let u=r.querySelector(".gnDot,.ovxN");u&&u.remove(),r.classList.toggle("gnGlow",!!l),l&&r.insertAdjacentHTML("beforeend",p?`<i class="ovxN">${p}</i>`:'<i class="gnDot">!</i>')};if(e){const r=(DATA.skill.roles||[]).some(l=>e.rOk[l])||e.baseOk;o(a("ovFame"),r),o(a("ovSkill"),r),o(a("ovYard"),e.res.length||e.modOk)}const i=X();o(a("ovLine"),i>0,i>0?String(i):"")}m.marks=g;function b(e,o,i,r){return`${h(e)}<span class="t"><b>${o}</b>${i?`<small>${i}</small>`:""}</span>${r?"<kbd>Enter</kbd>":""}`}function _(){try{if(typeof flowStoryNow!="function")return"";const e=String(typeof lastMission<"u"&&lastMission||"").split(":")[6]==="coop",o=flowStoryNow(e?"coop":"solo");return o?o.end?"戦史の結末":o.ev?"続きの戦闘":`次 第${o.p}部 ${o.i}「${o.t}」`:""}catch{return""}}function A(){const e=a("overIn"),o=e&&e.querySelector(".res");if(!o||!S||!S.over)return;const i=n=>o.querySelector(n),r=i(".grade"),l=i("h2"),p=i(".why"),u=i(".tiles");if(!r||!l||!u)return;const L=typeof NET<"u"&&NET.on,k=S.ms||{},D=r.querySelector(".mk"),w=r.querySelector(".parts"),H=w&&w.firstElementChild,Z=[...o.querySelectorAll("div")].find(n=>/戦闘の時間/.test(n.textContent)&&!n.querySelector("div")),t={};for(const n of o.querySelectorAll("button")){const s=n.getAttribute("onclick")||"";/^reset/.test(s)?t.again=n:/showMissions/.test(s)?t.goal=n:/toDesign/.test(s)?t.dsg=n:/toMenu/.test(s)?t.menu=n:n.id&&(t[n.id]=n)}const I=a("gnR"),N=a("ovCh"),q=i(".wvRec"),O=document.createElement("div");O.className="ovxM"+(I?"":" one");const c=document.createElement("div");c.className="ovxL",O.appendChild(c);const M=document.createElement("div");M.className="ovxHero",D&&M.appendChild(D);const y=document.createElement("div");y.className="ovxHt",y.appendChild(l),p&&y.appendChild(p);const U=Math.floor(S.t/60)+"分"+String(Math.floor(S.t%60)).padStart(2,"0")+"秒",Q=typeof shipLabel=="function"?shipLabel(S.SH.D):clsName(S.SH.D.cls),K=S.over.g||{};y.insertAdjacentHTML("beforeend",`<div class="ovxMeta"><span>${h(k.id?"ms_"+k.id:"u_goal")}${k.n||""} <b>${K.score!=null?K.score+"点":""}</b></span><span>${h("u_ship")}${Q}</span><span>${h("u_time")}${U}</span></div>`),M.appendChild(y),c.appendChild(M),q&&c.appendChild(q),w&&(H&&/評価/.test(H.textContent)&&H.remove(),w.className="ovxParts",c.appendChild(w));const V=[...u.children],W=[0,2,10].map(n=>V[n]).filter(Boolean),T=document.createElement("div");T.className="ovxKey";for(const n of W)T.appendChild(n);c.appendChild(T);const C=document.createElement("details");C.className="ovxMore",C.innerHTML="<summary>くわしい記録</summary>",C.appendChild(u),c.appendChild(C),N&&c.appendChild(N),I&&O.appendChild(I);const E=document.createElement("div");E.className="ovxBar";const R=document.createElement("div");R.className="ovxSec";const B=document.createElement("div");B.className="ovxSide";const x=document.createElement("button");x.className="ovxGo",x.id="ovxGo",E.append(R,B,x);const f=(n,s,J,j)=>{n&&(n.className="b"+(j?" "+j:""),n.innerHTML=h(s)+"<span>"+J+"</span>",R.appendChild(n))},G=!!(t.ovStory||t.ovNet||N&&S.chap),v=S.over.chInfo;let d=null,z=!1;if(t.ovNet?(d=t.ovNet,x.innerHTML=b("m_story",v&&v.fix?"艦内を確認して海図へ":"全員で海図へ",_()||"部屋の全員に海図を出します",1)):t.ovStory?(d=t.ovStory,x.innerHTML=b(v&&v.fix?"u_fix":"m_story",v&&v.fix?"艦内を確認する":"海図へ",v&&v.fix?"修理・応急処置のあと海図へ":_(),1)):L&&G&&!NET.host?(z=!0,x.innerHTML=b("u_time","待っています","部屋を作った人が海図を開きます",0)):t.netBack?(d=t.netBack,x.innerHTML=b("u_multi","部屋へもどる",NET.host?"もう一度出航できます":"",1)):t.again&&(d=t.again,x.innerHTML=b("u_redo","もう一度",k.n?"目標「"+k.n+"」":"",1)),z&&x.classList.add("wait"),x.disabled=z,d?(x.onclick=n=>{n.preventDefault(),d.click()},d.classList.add("ovxHide"),o.appendChild(d)):z||(x.style.display="none"),m.prim=d?x:null,f(t.menu,"u_menu","メニューへ"),t.netQuit&&f(t.netQuit,"u_back","部屋を出る","ovxRed"),t.netBack&&d!==t.netBack&&f(t.netBack,"u_multi","部屋へもどる"),!G&&!L)f(t.goal,"u_goal","目標を変える"),f(t.dsg,"m_build","設計へ");else for(const n of[t.goal,t.dsg,t.again])n&&n!==d&&(n.classList.add("ovxHide"),o.appendChild(n));t.again&&d!==t.again&&!G&&!L&&f(t.again,"u_redo","もう一度"),f(t.ovWatch,"u_ship","最期を見届ける");const $=document.createElement("div");$.className="ovxHide";for(const n of[...o.children])$.appendChild(n);o.append(O,E,$);for(const n of["ovLine","ovYard","ovFame","ovSkill"]){const s=a(n);s&&s.style.display!=="none"&&B.appendChild(s)}const Y=a("gnBt");Y&&Y.remove(),a("ovYard")&&(a("ovYard").onclick=()=>showYard(null,g));for(const n of["ovFame","ovSkill"]){const s=a(n);s&&(s.onclick=()=>showSkill(g))}e.classList.add("ovx"),e.classList.toggle("ovxOne",!I),e.classList.toggle("ovxTouch",typeof TRAIL<"u"&&!!TRAIL.on),g()}m.build=A;{const e=showOver;showOver=function(){const o=e.apply(this,arguments);try{A()}catch(i){console.warn(i)}return o}}{const e=typeof cmHide=="function"?cmHide:null;e&&(cmHide=function(){const o=e.apply(this,arguments);try{g()}catch{}return o})}function F(e){if(!e||!e.isConnected||e.offsetParent===null)return!1;const o=e.getBoundingClientRect();if(!o.width)return!1;const i=document.elementFromPoint(o.left+o.width/2,o.top+o.height/2);return!!i&&e.contains(i)}document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.repeat||e.isComposing)return;const o=document.activeElement;if(o&&/^(INPUT|TEXTAREA|SELECT)$/.test(o.tagName))return;const i=a("cpRev");if(i&&i.style.display==="flex"){e.preventDefault(),e.stopImmediatePropagation(),a("cpRevOk").click();return}const r=a("cmLine"),l=a("cmClose");if(r&&r.style.display==="flex"&&l){e.preventDefault(),e.stopImmediatePropagation(),l.click();return}const p=a("over");!p||p.style.display!=="flex"||!m.prim||F(m.prim)&&(e.preventDefault(),e.stopImmediatePropagation(),o&&o.blur&&o.blur(),m.prim.click())},!0)})();
