const SKUI={role:null},SK_RN={helm:"操艦",eng:"機関",gun:"戦闘",mech:"整備",radar:"レーダー",med:"医務室"};function xpMerge(e){if(!e||typeof e!="object"||e.xp1)return e;let t=+e.fxp||0;for(const i in e.xp||{})t+=+e.xp[i]||0;const o=e.sk&&e.sk.pts||{};for(const i in o)t+=(+o[i]||0)*(DATA.skill.xpK||1);return e.fxp=Math.round(t),e.xp={},e.sk&&e.sk.pts&&(e.sk.pts={}),e.xp1=1,e}{const e=fameLoad;fameLoad=function(){return xpMerge(e.apply(this,arguments))}}function skLoad(){const e=fameLoad(),t=e.sk||{},o=()=>{const n={};for(const c of DATA.skill.roles)n[c]=0;return n},i=n=>{const c=o();for(const a in n||{}){const d=+n[a]||0;a in c?c[a]+=d:a==="eng"&&(c.mech+=d)}return c},s={};if(Array.isArray(t.own))for(const n of t.own)skNode(n)&&(s[n]=1);if(t.lv)for(const n in t.lv)skNode(n)&&t.lv[n]>0&&(s[n]=Math.min(DATA.skill.max,t.lv[n]|0));return e.sk={pts:i(t.pts),tot:i(t.tot),lv:s},e}const skLv=(e,t)=>e.sk.lv[t]||0;function skCost(e,t){const o=DATA.skill.cost,i=DATA.skill.lvK;return Math.round(o[Math.min(e.t,o.length)-1]*i[Math.min(t||1,i.length)-1]*(DATA.skill.xpK||1))}const skHave=e=>+e.fxp||0;function skOpen(e,t){return(t.need||[]).every(o=>skLv(e,o)>=DATA.skill.needLv)}function skCan(e,t){return skLv(e,t.k)<DATA.skill.max&&skOpen(e,t)}function skBuy(e){const t=skLoad(),o=skNode(e);if(!o||!skCan(t,o))return!1;const i=skLv(t,e)+1,s=skCost(o,i);return skHave(t)<s?!1:(t.fxp=skHave(t)-s,t.sk.lv[e]=i,fameSave(t),!0)}function skReset(e){const t=skLoad();for(const o of Object.keys(t.sk.lv)){const i=skNode(o);if(i&&i.r===e){for(let s=1;s<=t.sk.lv[o];s++)t.fxp=skHave(t)+skCost(i,s);delete t.sk.lv[o]}}fameSave(t)}function skFxText(e,t){const o=DATA.skill.fxN;return Object.entries(e.fx).map(([i,s])=>{const n=o[i]||{n:i},c=t===void 0?s:skLvFx(s,t);if(n.add)return n.n+"　"+Math.round((c-1)*100)+"%まで";const a=Math.round((c-1)*100);return n.n+"　"+(a>0?"+":"−")+Math.abs(a)+"%"}).join("・")}const skList=e=>Object.entries(e.sk.lv).filter(([t,o])=>o>0).map(([t,o])=>t+":"+o);function skMyStr(){try{return skList(skLoad()).join(",")}catch{return""}}function skForBattle(){const e=skList(skLoad());if(growOff()||growWar()||typeof NET>"u"||!NET.on||NET.sea||!NET.mem||typeof netRolesOf!="function")return e;const t=netRolesOf(),o=[];for(const i of DATA.skill.roles){const s=t[i],n=s&&NET.mem[s],c=n&&typeof n.sk=="string"?n.sk.split(",").filter(Boolean).map(a=>a.includes(":")?a:a+":1"):e;for(const a of c){const d=skNode(a.split(":")[0]);d&&d.r===i&&!o.includes(a)&&o.push(a)}}return o}(function(){const e=document.createElement("style");e.textContent=`
#skill{position:fixed;inset:0;z-index:30;display:none;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 35%,rgba(19,42,64,.94),rgba(4,9,14,.98) 75%);font-family:"BIZ UDPGothic",sans-serif;color:var(--tx,#e8eef5)}
#skill h2{margin:0 0 4px;font-size:28px;letter-spacing:.16em;color:#f4e6c8;text-shadow:0 2px 0 #000}
#skill .sub0{color:var(--sub,#aab7c4);font-size:13px;margin-bottom:8px;max-width:1396px;text-align:center;line-height:1.6}
#skill .cols{display:grid;grid-template-columns:repeat(4,340px);gap:12px;margin-bottom:12px}
#skill .tabs{display:flex;gap:6px;width:1396px;margin:2px 0 0}
#skill .tb{flex:1;position:relative;display:flex;align-items:center;gap:8px;font:inherit;padding:7px 12px;border:1px solid #3a5068;border-bottom:none;border-radius:8px 8px 0 0;background:rgba(8,18,28,.55);color:#aab7c4;cursor:pointer}
#skill .tb b{font-size:16px;letter-spacing:.1em;color:#cfd8e2}#skill .tb span{margin-left:auto;font-size:13px;color:#ffd27a}#skill .tb .uic{width:16px;height:16px}
#skill .tb svg.ich{color:var(--rc)}
#skill .tb.on{background:rgba(8,18,28,.92);border-color:var(--rc);box-shadow:0 -3px 0 var(--rc) inset}#skill .tb.on b{color:var(--rc)}
#skill .tb .dot{position:absolute;right:-4px;top:-6px;width:18px;height:18px;border-radius:50%;background:#3ec46d;color:#06210f;font-style:normal;font-weight:700;font-size:13px;line-height:18px;text-align:center}
#skill .tree{width:1396px;box-sizing:border-box;border-radius:0 0 8px 8px;margin-bottom:12px;border-color:var(--rc)}
#skill .grs{display:flex;gap:28px;justify-content:center}
#skill .gr{width:560px;display:flex;flex-direction:column;gap:6px}
#skill .gh{font-size:15px;font-weight:700;letter-spacing:.2em;color:var(--rc);border-bottom:1px solid #3a5068;padding-bottom:2px}
#skill .col{border:1px solid #3a5068;border-radius:8px;background:rgba(8,18,28,.75);padding:10px 10px 8px;display:flex;flex-direction:column;gap:6px}
#skill .ch{display:flex;align-items:baseline;justify-content:space-between;border-bottom:3px solid var(--rc);padding-bottom:4px}
#skill .ch b{font-size:20px;letter-spacing:.2em;color:var(--rc)}
#skill .ch span{font-size:13px;color:#ffd27a}
#skill .tier{display:flex;gap:6px;position:relative}
#skill .tl{font-size:11px;color:#8fa8bf;margin:2px 0 -2px}
#skill .nd{flex:1;border:1px solid #3a5068;border-radius:6px;padding:6px 8px;background:linear-gradient(180deg,rgba(20,40,60,.92),rgba(10,22,34,.92));font-size:12px;line-height:1.45;color:#aab7c4;display:flex;flex-direction:column;gap:3px;min-width:0}
#skill .nd b{font-size:14px;color:#e8eef5;letter-spacing:.04em}
#skill .nd .ef{color:#9fe0b0}#skill .nd .ef.ic{font-size:17px;font-weight:bold;margin:2px 0 4px}#skill .nd .nb .uic{width:16px;height:16px;opacity:.8}
#skill .skq{font:inherit;background:none;border:1px solid #4a6680;border-radius:50%;width:30px;height:30px;color:#c9d6e2;vertical-align:middle;display:inline-flex;align-items:center;justify-content:center;margin-left:8px}#skill .skq .uic{width:20px;height:20px}
#skill .ch .uic,#skill .bh .uic,#skill .bu button .uic{width:16px;height:16px}#skill .cf button .uic{width:16px;height:16px}
#skill .nd.own{border-color:var(--rc);box-shadow:0 0 0 1px var(--rc) inset;background:linear-gradient(180deg,rgba(32,58,44,.92),rgba(12,28,20,.92))}
#skill .nd.lock{opacity:.55}
#skill .nd .nb{margin-top:auto}
#skill .nd button{font:inherit;font-size:12px;padding:3px 10px;border-radius:4px;border:1px solid #ffd98a;background:linear-gradient(180deg,#f3c35c,#c98d22);color:#1b1206;font-weight:700;cursor:pointer}
#skill .nd button:disabled{background:#26384a;border-color:#3a5068;color:#7d90a3;cursor:default}
#skill .nd .lv{font-style:normal;color:var(--rc);font-size:11px;letter-spacing:1px}
#skill .nd .nx{color:#8fb8d8}
#skill .nd.full{box-shadow:0 0 0 1px var(--rc) inset,0 0 10px rgba(255,210,122,.15)}
#skill .nd .ok{color:var(--rc);font-weight:700}
#skill .ar{text-align:center;color:#5d7891;font-size:12px;line-height:1;margin:-2px 0}
#skill .cf{display:flex;justify-content:flex-end}
#skill .cf button{font:inherit;font-size:11px;padding:2px 8px;border-radius:4px;border:1px solid #4a6680;background:#13263a;color:#aab7c4;cursor:pointer}
#skill .bt{display:flex;gap:12px}
#skill .bt button{font:inherit;font-size:15px;padding:9px 24px;border-radius:4px;border:1px solid var(--ln2,#4a6680);background:#13263a;color:var(--tx,#e8eef5);cursor:pointer}
#over .skx{margin:6px 0 0;font-size:14px;color:#cfe3f5}
#skill svg.ic{width:30px;height:30px;flex:none;fill:currentColor;color:#f4e6c8;background:radial-gradient(circle,#2c4a66,#13263a);border:1px solid #4a6680;border-radius:6px;padding:3px;box-sizing:border-box}
#skill svg.ich{width:22px;height:22px;fill:currentColor;vertical-align:-4px;margin-right:6px}
#skill .nh{display:grid;grid-template-columns:30px 1fr;grid-template-rows:auto auto;column-gap:6px;align-items:center}
#skill .nh svg.ic{grid-row:1/3}
#skill .nh b{white-space:nowrap;font-size:13.5px!important;letter-spacing:0!important}
#skill .nd.own svg.ic{color:#1b1206;background:radial-gradient(circle,#fff0c0,var(--rc));border-color:var(--rc)}
#skill .nd.lock svg.ic{color:#7d90a3}
#skill .ch b svg.ich{color:var(--rc)}
#skill .base{width:1396px;box-sizing:border-box;border:1px solid #3a5068;border-radius:8px;background:rgba(8,18,28,.75);padding:6px 12px 8px;margin-bottom:6px}
#skill .base .bh{display:flex;align-items:baseline;gap:14px;margin-bottom:5px}
#skill .base .bh b{font-size:16px;color:#f4e6c8;letter-spacing:.1em}
#skill .base .bh span{font-size:12.5px;color:#aab7c4;flex:1}
#skill .base .bh em{font-style:normal;color:#ffd27a;font-weight:700;font-size:15px}
#skill .base .bh button{font:inherit;font-size:11px;padding:2px 8px;border-radius:4px;border:1px solid #4a6680;background:#13263a;color:#aab7c4;cursor:pointer}
#skill .base .bh button:disabled{opacity:.5;cursor:default}
#skill .bl{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
#skill .bu{display:flex;gap:6px;border:1px solid #3a5068;border-radius:6px;padding:5px 6px;background:linear-gradient(180deg,rgba(20,40,60,.92),rgba(10,22,34,.92))}
#skill .bu.own{border-color:#c98d22}
#skill .bu.own svg.ic{color:#1b1206;background:radial-gradient(circle,#fff0c0,#e0a93b);border-color:#e0a93b}
#skill .bt2{display:flex;flex-direction:column;gap:1px;min-width:0;font-size:11px;color:#9fe0b0;line-height:1.3}
#skill .bt2 b{font-size:12.5px;color:#e8eef5;white-space:nowrap}
#skill .bt2 i{font-style:normal;color:#e0a93b;letter-spacing:1px;font-size:10px}
#skill .bt2 button{font:inherit;font-size:11px;padding:1px 6px;margin-top:2px;border-radius:4px;border:1px solid #ffd98a;background:linear-gradient(180deg,#f3c35c,#c98d22);color:#1b1206;font-weight:700;cursor:pointer;align-self:flex-start}
#skill .bt2 button:disabled{background:#26384a;border-color:#3a5068;color:#7d90a3;cursor:default}
#skill .adm{width:1396px;box-sizing:border-box;border:1px solid #6a5630;border-radius:8px;background:rgba(30,24,12,.7);padding:8px 14px 8px;margin:4px 0 8px}
#skill .adm .ah{display:flex;gap:18px;align-items:baseline}
#skill .adm .ah b{font-size:17px;color:#f4d58a;letter-spacing:.12em}
#skill .adm .ah span{font-size:14px;color:#e8eef5}
#skill .adm .ah em{font-style:normal;font-weight:700;color:#ffd27a;font-size:16px}
#skill .adm .abar{position:relative;height:8px;border-radius:4px;background:#2a3442;margin:8px 70px 34px 40px}
#skill .adm .abar i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#c98d22,#f3c35c)}
#skill .adm .abar s{position:absolute;top:-4px;width:2px;height:16px;background:#5d7891;text-decoration:none;transform:translateX(-1px)}
#skill .adm .abar s.on{background:#f3c35c}
#skill .adm .abar s u{position:absolute;top:17px;left:50%;transform:translateX(-50%);text-decoration:none;font-size:12px;color:#cfd8e2;white-space:nowrap}
#skill .adm .abar s.on u{color:#ffd27a;font-weight:700}
#skill .adm .abar s small{position:absolute;top:31px;left:50%;transform:translateX(-50%);font-size:10px;color:#8fa8bf;white-space:nowrap}
#skill .adm .an{font-size:12px;color:#aab7c4;line-height:1.55}
#over .skx b{color:#9fe0b0}`,document.head.appendChild(e)})();function skNum(e,t){const o=skFxText(e,t),i=o.match(/[+＋−\-]\s*\d+(?:\.\d+)?%|\d+(?:\.\d+)?%まで|×\s*\d+(?:\.\d+)?/g);return i?i.map(s=>s.replace(/\s/g,"")).join(" "):o}function skIcon(e,t){const o=typeof SKICON<"u"&&SKICON.i[e];return o?`<svg class="${t||"ic"}" viewBox="0 0 ${SKICON.vb} ${SKICON.vb}" aria-hidden="true">${o}</svg>`:""}function skBaseHTML(e){const t=DATA.fame.ups;return`<div class="base"><div class="bh">${skIcon("all","ich")}<b>乗員全員の基礎訓練</b><span data-tip="名声ポイント
目標を達成すると貯まります。造船所の艦の改装にも使います。">${uiIc("g_fame")} <em>${e.pts}</em></span><button id="fmReset"${Object.keys(e.lv||{}).length?"":" disabled"} data-tip="鍛えた分をもどす">${uiIc("u_redo")}</button></div>
    <div class="bl">${t.map(o=>{const i=e.lv[o.k]||0,s=upCost(o,i);return`<div class="bu${i?" own":""}" data-tip="${o.n}
${o.d}${i?`
`+upEff(o,i):""}">${skIcon("u_"+o.k)}<div class="bt2"><b>${o.n}</b><i>${"■".repeat(i)}${"□".repeat(o.max-i)}</i>
      <button data-up="${o.k}"${s===null||s>e.pts?" disabled":""}>${s===null?"MAX":uiIc("g_fame")+" "+s}</button></div></div>`}).join("")}</div></div>`}function skAdmHTML(e){if(typeof admRank!="function"||!DATA.admiral)return"";const t=admRank(),o=DATA.admiral.ranks,i=DATA.admiral.gain,s=o[t.i+1],n=t.r.xp||0,c=s?Math.min(100,(t.xp-n)/(s.xp-n)*100):100,a=d=>d.ally>1?"味方の艦 ＋"+Math.round((d.ally-1)*100)+"%"+(d.extra?"・味方に"+DATA.ally.n[d.extra]+"1隻":""):"—";return`<div class="adm" data-tip="司令官の経験は、戦史と「終わらない海」の戦いでたまります（勝ち ＋${i.win}・負け ＋${i.lose}・宿敵の旗艦の撃退 ＋${i.fled}・撃沈 ＋${i.sunk}）。
${o.map(d=>d.n+"（"+d.xp+"）　"+a(d)).join(`
`)}"><div class="ah">${skIcon("adm","ich")}<b>${t.r.n}</b><span>司令官の階級</span><em>${t.xp}${s?" / "+s.xp:""}</em></div>
    <div class="abar"><i style="width:${c}%"></i></div><div class="an">${s?"次は "+s.n+"　"+a(s):"いちばん上の階級です　"+a(t.r)}</div>
</div>`}function showSkill(e){let t=document.getElementById("skill");t||(t=document.createElement("div"),t.id="skill",document.body.appendChild(t));const o=SK_RN,i=n=>typeof PCCOL<"u"&&PCCOL[n]||"#9fe0b0",s=()=>{const n=skLoad(),c=n.sk,a=l=>DATA.skill.tree[l].some(r=>skCan(n,r)&&skHave(n)>=skCost(r,skLv(n,r.k)+1));DATA.skill.roles.includes(SKUI.role)||(SKUI.role=DATA.skill.roles.find(a)||DATA.skill.roles[0]);const d=SKUI.role,b=DATA.skill.max,x=l=>{const r=skLv(n,l.k),f=skOpen(n,l),u=r>=b,p=u?0:skCost(l,r+1),g=(l.need||[]).filter(m=>skLv(n,m)<DATA.skill.needLv).map(m=>skNode(m).n),k=l.n+`
`+l.d+(r?`
いま Lv`+r+"："+skFxText(l,r):"")+(u?"":`
→ Lv`+(r+1)+"："+skFxText(l,r+1))+(!f&&!u?`
先に「`+g.join("」「")+"」を Lv"+DATA.skill.needLv+" にすると開きます":"");return`<div class="nd${r?" own":f?"":" lock"}${u?" full":""}" data-tip="${k}"><div class="nh">${skIcon(l.k)}<b>${l.n}</b><i class="lv">${"◆".repeat(r)}${"◇".repeat(b-r)}</i></div>
        <div class="ef ic">${skNum(l,u?r:r+1)}</div><div class="nb">${u?'<span class="ok">✓ MAX</span>':f?`<button data-sk="${l.k}"${skHave(n)<p?" disabled":""}>${uiIc("g_fx")} ${p.toLocaleString()}</button>`:uiIc("u_lock")}</div></div>`};t.innerHTML=`<h2>乗員を鍛える <span class="skxp" data-tip="経験：艦の研究と乗員の技に使う">${uiIc("g_fx")} ${skHave(n).toLocaleString()}</span> <button class="skq" data-tip="役ごとの腕前
戦いが終わるたびに経験が入ります（役の働きの分は、あなたが担当した役が2倍）。
経験を使って、その役の水兵に技を身につけさせます。経験は造船所の艦の研究にも使います。技は Lv${DATA.skill.max} まできたえられ、Lv が上がるほど値段も上がります。下の段の技は、上の段の技を Lv${DATA.skill.needLv} にすると開きます（名声ポイントは使いません）。協力プレイでは、その役を担当した人の技が使われます。">${uiIc("g_help")}</button></h2>${skAdmHTML(n)}${typeof cbBandHTML=="function"?cbBandHTML():""}${skBaseHTML(n)}
      <div class="tabs">${DATA.skill.roles.map(l=>`<button class="tb${l===d?" on":""}" data-skt="${l}" style="--rc:${i(l)}" data-tip="${o[l]}
この役の働きでためた経験 これまで ${(c.tot[l]||0)*(DATA.skill.gainK||DATA.skill.xpK||1)}">${skIcon("r_"+l,"ich")}<b>${o[l]}</b><span>◆ ${Object.entries(c.lv).filter(([r,f])=>skNode(r)&&skNode(r).r===l).reduce((r,[f,u])=>r+u,0)}</span>${a(l)?'<i class="dot">!</i>':""}</button>`).join("")}</div>
      ${(()=>{const l=d,r=DATA.skill.tree[l],f=[];let u=null;for(const p of r)(p.sub||!f.length)&&(u=p.sub||"",f.push({sub:u,L:[]})),f[f.length-1].L.push(p);return`<div class="col tree" style="--rc:${i(l)}"><div class="grs">${f.map(p=>{const g=k=>p.L.filter(m=>m.t===k);return`<div class="gr">${p.sub?`<div class="gh">${p.sub}</div>`:""}${[1,2,3].map(k=>`${k>1?'<div class="ar">▼</div>':""}<div class="tier">${g(k).map(x).join("")}</div>`).join("")}</div>`}).join("")}</div>
          <div class="cf"><button data-skr="${l}"${Object.keys(c.lv).some(p=>skNode(p).r===l)?"":" disabled"} data-tip="${o[l]}の技をもどす（経験を返す）">${uiIc("u_redo")}</button></div></div>`})()}
      <div class="bt"><button id="skBack">もどる</button></div>`,t.querySelectorAll("[data-sk]").forEach(l=>l.onclick=()=>{skBuy(l.dataset.sk)&&s()}),t.querySelectorAll("[data-up]").forEach(l=>l.onclick=()=>{const r=fameLoad(),f=DATA.fame.ups.find(g=>g.k===l.dataset.up),u=r.lv[f.k]||0,p=upCost(f,u);p===null||p>r.pts||(r.pts-=p,r.lv[f.k]=u+1,fameSave(r),s())});{const l=document.getElementById("fmReset");l&&(l.onclick=()=>{const r=fameLoad();for(const f of DATA.fame.ups){const u=r.lv[f.k]||0;for(let p=0;p<u;p++)r.pts+=f.cost[Math.min(p,f.cost.length-1)]}r.lv={},fameSave(r),s()})}t.querySelectorAll("[data-skr]").forEach(l=>l.onclick=()=>{skReset(l.dataset.skr),s()}),t.querySelectorAll("[data-skt]").forEach(l=>l.onclick=()=>{SKUI.role=l.dataset.skt,s()}),document.getElementById("skBack").onclick=()=>{t.style.display="none",e&&e()}};s(),t.style.display="flex"}{const e=startBattle;startBattle=function(t,o){const i=e.apply(this,arguments);return S&&S.ms&&!S.ms.calm&&(S.skN=skForBattle()),i}}{const e=showOver;showOver=function(){const t=e.apply(this,arguments);if(!S||!S.over||!S.ms||S.ms.calm)return t;if(!S.over.skx){const n=typeof NET<"u"&&NET.on,c={};for(const x of DATA.skill.roles)c[x]=n?NET.sea?!!NET.roles[x]:x===NET.my:!(typeof auto<"u"&&auto[x]);const a=skGain(S,c),d=skLoad();let b=0;for(const x in a)b+=a[x],d.sk.tot[x]=(d.sk.tot[x]||0)+a[x];b=Math.round(b*(DATA.skill.gainK||DATA.skill.xpK||1)*growK("xp")),d.fxp=skHave(d)+b,fameSave(d),S.over.skx={g:a,hum:c,n:b}}if(growOff())return t;const o=S.over.skx,i=SK_RN,s=document.querySelector("#overIn .res .fame")||document.querySelector("#overIn .res .tiles");if(s&&!document.querySelector("#overIn .skx")){s.insertAdjacentHTML("afterend",`<div class="skx">経験（役の働き） <b>＋${(o.n||0).toLocaleString()}</b>${document.getElementById("ovFame")?"":'　<button class="b" id="ovSkill">乗員を鍛える</button>'}</div>`);{const n=document.getElementById("ovSkill");n&&(n.onclick=()=>showSkill())}}return t}}{const e=showMenu;showMenu=function(t){const o=e.apply(this,arguments);if(t)return o;const i=document.querySelector("#title .menu");if(!i||document.getElementById("mSkill"))return o;const s=skLoad(),n=skHave(s).toLocaleString(),c=document.getElementById("mFame");c&&c.remove();const a=typeof gnNow=="function"?gnNow():null;return i.insertAdjacentHTML("beforeend",mbIc("mSkill","g_train","乗員を鍛える",uiIc("g_fx")+" "+n,"戦いでためた経験で、4つの役（操艦・機関・戦闘・整備）の技を身につけます。司令官の階級もここで見られます。",a&&(a.baseOk||DATA.skill.roles.some(d=>a.rOk[d])))),document.getElementById("mSkill").onclick=()=>showSkill(()=>showMenu()),o}}showFame=function(e){showSkill(e)};
