(function(){const a=e=>document.getElementById(e),g=(e,o)=>typeof uiIc=="function"?uiIc(e,"uic"+(o?" "+o:"")):"",v={prim:null};window.OVX=v;const A=document.createElement("style");A.textContent=`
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
@media (prefers-reduced-motion:reduce){#overIn.ovx *{animation:none!important}}`,document.head.appendChild(A);function j(){try{if(!S||!S.over||typeof cmLine!="function")return 0;const e=cmLine();if(!e.length)return 0;const o=cmAw(),i=cmPer();let r=0;for(const s of typeof CMR<"u"?CMR:["helm","eng","gun","mech"])!cmMayAward(s)||!e.some(c=>c.r===s)||(r+=Math.max(0,i-Object.values(o).filter(c=>c===s).length));return r}catch{return 0}}function h(){const e=typeof gnNow=="function"?(()=>{try{return gnNow()}catch{return null}})():null,o=(r,s,c)=>{if(!r)return;let u=r.querySelector(".gnDot,.ovxN");u&&u.remove(),r.classList.toggle("gnGlow",!!s),s&&r.insertAdjacentHTML("beforeend",c?`<i class="ovxN">${c}</i>`:'<i class="gnDot">!</i>')};if(e){const r=(DATA.skill.roles||[]).some(s=>e.rOk[s])||e.baseOk;o(a("ovFame"),r),o(a("ovSkill"),r),o(a("ovYard"),e.res.length||e.modOk)}const i=j();o(a("ovLine"),i>0,i>0?String(i):"")}v.marks=h;function b(e,o,i,r){return`${g(e)}<span class="t"><b>${o}</b>${i?`<small>${i}</small>`:""}</span>${r?"<kbd>Enter</kbd>":""}`}function P(){try{if(typeof flowStoryNow!="function")return"";const e=String(typeof lastMission<"u"&&lastMission||"").split(":")[6]==="coop",o=flowStoryNow(e?"coop":"solo");return o?o.end?"物語の結末":o.ev?"続きの戦闘":`次 第${o.p}部 ${o.i}「${o.t}」`:""}catch{return""}}function D(){const e=a("overIn"),o=e&&e.querySelector(".res");if(!o||!S||!S.over)return;const i=t=>o.querySelector(t),r=i(".grade"),s=i("h2"),c=i(".why"),u=i(".tiles");if(!r||!s||!u)return;const N=typeof NET<"u"&&NET.on,y=S.ms||{},q=r.querySelector(".mk"),w=r.querySelector(".parts"),H=w&&w.firstElementChild,Z=[...o.querySelectorAll("div")].find(t=>/戦闘の時間/.test(t.textContent)&&!t.querySelector("div")),n={};for(const t of o.querySelectorAll("button")){const d=t.getAttribute("onclick")||"";/^reset/.test(d)?n.again=t:/showMissions/.test(d)?n.goal=t:/toDesign/.test(d)?n.dsg=t:/toMenu/.test(d)?n.menu=t:t.id&&(n[t.id]=t)}const E=a("gnR"),T=a("ovCh"),O=i(".wvRec"),M=document.createElement("div");M.className="ovxM"+(E?"":" one");const x=document.createElement("div");x.className="ovxL",M.appendChild(x);const C=document.createElement("div");C.className="ovxHero",q&&C.appendChild(q);const k=document.createElement("div");k.className="ovxHt",k.appendChild(s),c&&k.appendChild(c);const U=Math.floor(S.t/60)+"分"+String(Math.floor(S.t%60)).padStart(2,"0")+"秒",Q=typeof shipLabel=="function"?shipLabel(S.SH.D):clsName(S.SH.D.cls),Y=S.over.g||{};k.insertAdjacentHTML("beforeend",`<div class="ovxMeta"><span>${g(y.id?"ms_"+y.id:"u_goal")}${y.n||""} <b>${Y.score!=null?Y.score+"点":""}</b></span><span>${g("u_ship")}${Q}</span><span>${g("u_time")}${U}</span></div>`),C.appendChild(k),x.appendChild(C),O&&x.appendChild(O),w&&(H&&/評価/.test(H.textContent)&&H.remove(),w.className="ovxParts",x.appendChild(w));const V=[...u.children],W=[0,2,10].map(t=>V[t]).filter(Boolean),$=document.createElement("div");$.className="ovxKey";for(const t of W)$.appendChild(t);x.appendChild($);const I=document.createElement("details");I.className="ovxMore",I.innerHTML="<summary>くわしい記録</summary>",I.appendChild(u),x.appendChild(I),T&&x.appendChild(T),E&&M.appendChild(E);const _=document.createElement("div");_.className="ovxBar";const z=document.createElement("div");z.className="ovxSec";const R=document.createElement("div");R.className="ovxSide";const l=document.createElement("button");l.className="ovxGo",l.id="ovxGo",_.append(z,R,l);const m=(t,d,J,K)=>{t&&(t.className="b"+(K?" "+K:""),t.innerHTML=g(d)+"<span>"+J+"</span>",z.appendChild(t))},B=!!(n.ovStory||n.ovNet||T&&S.chap),f=S.over.chInfo;let p=null,L=!1;if(n.ovNet?(p=n.ovNet,l.innerHTML=b("m_story",f&&f.fix?"艦内を確認して海図へ":"全員で海図へ",P()||"部屋の全員に海図を出します",1)):n.ovStory?(p=n.ovStory,l.innerHTML=b(f&&f.fix?"u_fix":"m_story",f&&f.fix?"艦内を確認する":"海図へ",f&&f.fix?"修理・応急処置のあと海図へ":P(),1)):N&&B&&!NET.host?(L=!0,l.innerHTML=b("u_time","待っています","部屋を作った人が海図を開きます",0)):n.netBack?(p=n.netBack,l.innerHTML=b("u_multi","部屋へもどる",NET.host?"もう一度出航できます":"",1)):n.again&&(p=n.again,l.innerHTML=b("u_redo","もう一度",y.n?"目標「"+y.n+"」":"",1)),L&&l.classList.add("wait"),l.disabled=L,p?(l.onclick=t=>{t.preventDefault(),p.click()},p.classList.add("ovxHide"),o.appendChild(p)):L||(l.style.display="none"),v.prim=p?l:null,m(n.menu,"u_menu","メニューへ"),n.netQuit&&m(n.netQuit,"u_back","部屋を出る","ovxRed"),n.netBack&&p!==n.netBack&&m(n.netBack,"u_multi","部屋へもどる"),!B&&!N)m(n.goal,"u_goal","目標を変える"),m(n.dsg,"m_build","設計へ");else for(const t of[n.goal,n.dsg,n.again])t&&t!==p&&(t.classList.add("ovxHide"),o.appendChild(t));n.again&&p!==n.again&&!B&&!N&&m(n.again,"u_redo","もう一度"),m(n.ovWatch,"u_ship","最期を見届ける");const G=document.createElement("div");G.className="ovxHide";for(const t of[...o.children])G.appendChild(t);o.append(M,_,G);for(const t of["ovLine","ovYard","ovFame","ovSkill"]){const d=a(t);d&&d.style.display!=="none"&&R.appendChild(d)}const X=a("gnBt");X&&X.remove(),a("ovYard")&&(a("ovYard").onclick=()=>showYard(null,h));for(const t of["ovFame","ovSkill"]){const d=a(t);d&&(d.onclick=()=>showSkill(h))}e.classList.add("ovx"),e.classList.toggle("ovxTouch",typeof TRAIL<"u"&&!!TRAIL.on),h()}v.build=D;{const e=showOver;showOver=function(){const o=e.apply(this,arguments);try{D()}catch(i){console.warn(i)}return o}}{const e=typeof cmHide=="function"?cmHide:null;e&&(cmHide=function(){const o=e.apply(this,arguments);try{h()}catch{}return o})}function F(e){if(!e||!e.isConnected||e.offsetParent===null)return!1;const o=e.getBoundingClientRect();if(!o.width)return!1;const i=document.elementFromPoint(o.left+o.width/2,o.top+o.height/2);return!!i&&e.contains(i)}document.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.repeat||e.isComposing)return;const o=document.activeElement;if(o&&/^(INPUT|TEXTAREA|SELECT)$/.test(o.tagName))return;const i=a("cpRev");if(i&&i.style.display==="flex"){e.preventDefault(),e.stopImmediatePropagation(),a("cpRevOk").click();return}const r=a("cmLine"),s=a("cmClose");if(r&&r.style.display==="flex"&&s){e.preventDefault(),e.stopImmediatePropagation(),s.click();return}const c=a("over");!c||c.style.display!=="flex"||!v.prim||F(v.prim)&&(e.preventDefault(),e.stopImmediatePropagation(),o&&o.blur&&o.blur(),v.prim.click())},!0)})();
