const NAVY2={cst:"navy",top:"#22343c",leg:"#22343c",cap:"off",band:"#c7ccd2"},N1N={ship:"ハロウェイ",song:[`窓に灯を、ひとつ置く。
帰る舟が、まよわぬように。`,"帰ってきたら、消しておくれ。"],list:[["アダムズ","19歳　水兵"],["ベイカー","31歳　機関兵曹"],["コール","20歳　水兵"],["ハリス","17歳　水兵"],["ノートン","44歳　炊事長"],["ペイン","22歳　電信の水兵"]],last:["ウェイド","18歳　水兵"]};{const a=MSOPEN.look;MSOPEN.look=(t,m)=>{const b=a(t,m),w={cst:"work",top:"#3f5a63",leg:"#2f424b",cap:"sail",band:"#c7ccd2"};return Object.assign(b,{nora:{nm:"ノーラ",skin:"#f3d8c4",hair:"#a8793c",fem:1,...NAVY2},sto:{nm:"ホッジ　機関の兵曹",skin:"#e6c0a2",hair:"#7a4a2c",mus:1,...w,h:100},gil:{nm:"ギル　砲の水兵",skin:"#f4d9c6",hair:"#b5713c",...w,h:93},mor:{nm:"モーガン　砲術の兵曹長",skin:"#ddb596",hair:"#4a3a2e",old:1,mus:1,...NAVY2,h:103},pit:{nm:"ピート　信号の水兵",skin:"#f1d3bd",hair:"#33291f",tuft:1,...w,h:95},gry:{nm:"グレイ　艦長",skin:"#e8c9b0",hair:"#b9bcc0",old:1,...NAVY2,cap:"white",band:"#c7ccd2",h:103},t1:{nm:"水兵",skin:"#eccdb4",hair:"#5a4632",...w,h:97},t2:{nm:"水兵",skin:"#e2bd9d",hair:"#33291f",...w,h:99},t3:{nm:"水兵",skin:"#f3d8c4",hair:"#8a6a3c",...w,h:95},t4:{nm:"水兵",skin:"#d9ae8c",hair:"#26211d",mus:1,...w,h:100},f1:{nm:"家族",skin:"#f3d8c4",hair:"#6b3f28",fem:1,cst:"work",top:"#5d5566",leg:"#4d4656",sc:"#b7a58a",long:1,h:92},f2:{nm:"家族",skin:"#eccdb4",hair:"#c9c4ba",old:1,cst:"work",top:"#5c5a4e",leg:"#4a483f",cap:"flat",capc:"#4a4438",h:97},f3:{nm:"家族",skin:"#f1d3bd",hair:"#8a6a3c",fem:1,cst:"work",top:"#4d5f66",leg:"#41525a",sc:"#a35d50",long:1,h:91},col:{nm:"水兵ジョンの母",skin:"#efd2bc",hair:"#9a8f84",fem:1,old:1,cst:"work",top:"#6a5a4e",leg:"#594b42",sc:"#d9d2bd",long:1,h:90},clk:{nm:"港の事務の人",skin:"#ecccb2",hair:"#4a3a2e",cst:"uni",top:"#39464c",leg:"#39464c",h:98}})}}const N1B={k:"cr",x:880,y:404,s:1.35,burn:0,tilt:0,dn:0};Object.assign(MSOPEN,{async n1_deck(a){const t=a.A,m=t.ctx,b=a.mt,w=Object.assign({},N1B);t.look.me=t.look.nora,a.set("deck",300,{n:.8,alt:1,lim:[120,1900],run:30,seaV:.2,B:[w]});const n=t.me;n.h=97;const s=a.mates(240,1,{h:98,...NAVY2});let l=0;const d=a.add("gil",1010,{dir:-1,z:1}),g=a.add("mor",1130,{dir:-1}),y=a.add("sto",760,{dir:1,sit:1}),h=a.add("pit",1520,{dir:-1,lan:0}),p=a.add("gry",1840,{dir:1});t.over=c=>{t.shells(c,905,3,""),w.lamp=l},a.cap(`同じ日の、夕方
北の海　サクソンの輸送船団`,3.6,"mid"),await a.wait(1.2),await a.fade(0,2.4),a.hint("艦長のいる、艦橋の前まで歩く"),await a.near(560),a.hint(""),await a.bub(y,`甲板に出ると、寒いな。
……今夜は、釜も静かなもんだ`,2.6),await a.near(860),await a.bub(d,"「母」……「さ」……「ん」……と。よし",1.9);const f=async()=>{await a.say("gil",`あっ、ウェイド中尉！　すみません、らくがきじゃ、ないんです。
これ、みんな書くんですよ。撃つ前の砲弾に。`,"o"),await a.say("mor",`敵あての悪口じゃ、ありません。
……空襲で死んだ家族の名前です。「かたきは、これで」というやつですよ。
こいつは、去年、母さんをなくしまして。`),await a.say("gil",`中尉も、どうですか。
1発めは、まだ空いてます。いちばん先に当たるやつです。`,"smile");const c=await a.pick("砲弾に、何と書きますか",["「書く名前は、ないの。」","「あなたのお母さんの名を、もう1つ。」","（首をふる）"]);await a.say(c===1?"gil":"mor",[`……いいことです。
ずっと、そのままで、いてください。`,`……ありがとうございます。
「マーサ」っていうんです。`,`……いいんですよ。
書かなくてすむなら、そのほうが、いいに決まってる。`][c],c===1?"smile":"n"),t.tk=1};a.act(1e3,"砲弾に字を書いている水兵に、話しかける",70).then(f).catch(()=>{}),await a.till(()=>t.tk||n.x>1300),t.tk||(t.act=[]),await a.till(()=>!t.dlg&&!t.hold),t.tk=0,a.till(()=>{const c=400-w.x;return w.x+=Math.sign(c)*Math.min(Math.abs(c),110*t.dt),Math.abs(c)<1}).catch(()=>{}),await a.near(1440),t.hold++,h.dir=-1,await a.bub(h,"中尉。……ちょっと、見てください",2),await a.play("..-",c=>{l=c}),await a.wait(.5),await a.say("pit",`「${C1N.ship}」から、灯の合図です。「ネエサン、ネムイ」。
……ほんとは、違反なんでしょうけど。`,"smile");const i=await a.pick("弟のダニーに、何と返しますか",["「ちゃんと食べた？」","「当直中に、寝るな。」","「いつもの、歌って。」"]);n.lan=1,n.held=t.items.lantern(0),n.arm=[-1.15,.1],await a.mor(".-",MKEY("合図の灯で、返事を送る（短く・長く）",t.touch),{on:c=>{n.held=t.items.lantern(c),t.sigF=c}}),n.arm=null,n.lan=0,n.held=null,await a.wait(.9),await a.play(".-.",c=>{l=c}),await a.say("pit",[`「マメ、バッカリ」。……だそうです。
それから――`,`「ネテナイ。ウタッテル」。……だそうです。
それから――`,`「リョウカイ」。
……はやいな。ほら――`][i],"smile"),a.hum(.036),await a.wait(1.4),await a.bub(h,`聞こえますか。無線の、すきまで歌ってるんです。
毎晩、当直が代わるときに、少しだけ`,3.2),await a.cap(N1N.song[0],4),await a.cap(N1N.song[1],3.2),await a.say("pit",`……最後の1行、うちのばあさんのと、ちがいますね。
うちのは、「夜が明けるまで、消さないで」です。`),await a.say("nora",`弟と、つくったの。
……親が死んで、2人だけになった夜に。`,"smile"),await a.say("pit","あの大きな艦なら、安心ですね。"),await a.say("nora",`ええ。……わたしが、たのんだの。
あの艦に乗せてほしいって。この船団で、いちばん沈みにくい艦だから。`),s.length&&await a.bub(b(0),"いい姉さんだよ、まったく",2),t.hold--,a.hint("艦橋の前へ"),await a.near(1740),a.hint(""),t.hold++,p.dir=-1,await a.wait(.6),await a.say("gry",`ウェイド。船団を見なさい。
輸送船3せきに、1800人が乗っている。守る艦は、3せきだけだ。`),await a.say("gry","今夜、となりの艦がやられたら、どうする。");const k=await a.pick("艦長に、何と答えますか",["「助けに行きます。」","「船団といっしょに、進みます。」","（答えられない）"]);return await a.say("gry",[`だめだ。
味方を助けるために、船団を止めてはならない。規則だ。
……私だって、好きで言っているんじゃない。`,`そうだ。
……まよわずに言える者は、少ない。言ったあとで、まようのだ。`,`……それでいい。
だが、答えは決まっている。止まらない。規則だ。`][k]),await a.say("gry",`私は昔、潜水艦にいた。
あそこからは、海の上の者の顔が、見えなかった。……見えなくて、よかったと思っていた。`),await a.say("gry",`灯はつけるな。声も、出すな。
……さあ、配置につけ。`),await a.fade(1,1.4),{own:{nd:1}}},async n1_light(a){const t=a.A,m=t.ctx,b=a.mt,w=m.v||(()=>0),n=w("sv")||"stop",s=w("lo"),l=Object.assign({},N1B);t.look.me=t.look.nora,a.set("deck",1500,{n:.88,alt:1,lim:[1180,2060],run:22,seaV:.18,B:[l]});const d=t.me;d.h=97;const g=a.mates(1440,1,{h:98,...NAVY2}),y=a.add("pit",1400,{dir:-1}),h=a.add("gry",1700,{dir:-1}),p=a.add("mor",2090,{dir:-1}),f=[["t1",1260],["t2",1330],["t3",1600],["t4",1820],["gil",1900]].map(([r,v])=>a.add(r,v,{dir:v<1500?1:-1}));t.over=r=>t.shells(r,1945,3,""),a.hum(.02),a.cap("21時40分",2,"mid"),await a.wait(.8),await a.fade(0,1.6),a.hint("艦首の砲へ"),await a.till(()=>d.x>1580),a.hint(""),await a.bub(y,"今夜は、いつもより長く歌ってますね",2.2),await a.wait(.7),a.sfx.boom(1),t.quake=.9,t.sigF=1.6,l.burn=.6,d.dir=d.fd=-1,d.face="o";for(const r of t.A)r.face="o",r!==d&&(r.dir=r.x<900?1:-1);for(const r of g)r.face="o";await a.wait(1.1),a.sfx.boom(1),t.quake=.8,t.sigF=1.6,l.burn=1,l.tilt=.06,await a.wait(.9),a.sfx.boom(.9),t.quake=.6,t.sigF=1.2,await a.wait(2.2),await a.bub(f[2],`「${C1N.ship}」だ……`,1.8),await a.bub(f[0],"……3本だ。3本とも、当たった",2.2),await a.wait(1.4),await a.cap("だれも、声を出しませんでした。",3),await a.bub(h,`取りかじ。船団からはなれるな。
針路、そのまま。`,2.8),h.dir=1,g.length&&await a.bub(b(0),"……ノーラ。ダニーが",2),a.hint("艦首の砲へ。照準器で、見る"),await a.act(2030,"照準器を、のぞく",60),a.hint(""),d.dir=d.fd=-1;const i=t.scope({B:l,sv:n,lo:s});t.hold++,await a.cap(t.touch?"画面の左右をおして、照準器をまわす":"A・D で、照準器をまわす",2.4),t.hold--,await a.till(()=>i.seen>.9),await a.cap(`「灯だ……。1つ、見えます。
敵の艦です。甲板に、灯が」`,3.4),i.lock=1,a.sfx.boom(1),t.quake=.7;const k=t.t;i.lock=2,await a.till(()=>{const r=Math.min(1,(t.t-k)/8);return l.tilt=.1+r*.75,l.dn=r*r*96,l.burn=1-r*.97,r>=1}),t.B=[],i.gone=1,await a.wait(1.6),a.hum(.03),await a.cap(`歌が、聞こえました。
海の上からです。`,3.6),i.lock=3,i.swim=1,await a.wait(1.4),await a.cap(`「中尉。あの灯なら、ねらえます。
いま撃てば、当たります。……号令を」`,3.8);const c=["fire","wait","none"][await a.pick("照準器のまん中に、灯があります",["「撃て。」","「……待って。」","（声が出ない）"])];return t.own.lt=c,await a.cap({fire:`「撃ち方、待て！
撃てば、船団の場所が知れる。……それに、よく見なさい」`,wait:`「……そうだ。待て。
撃てば、船団の場所が知れる。……それに、よく見なさい」`,none:`「ウェイド。……撃つな。
撃てば、船団の場所が知れる。それに、よく見なさい」`}[c],4.2),await a.cap("「あの灯のまわりで泳いでいるのは、うちの者だ」",3.8),n==="stop"?(i.st=1,await a.cap("「……止まりました。敵の艦が、止まっています」",3.2),await a.cap("「引きあげてる……のか？　うちの、やつらを」",3.2),await a.cap("その灯は、長いあいだ、動きませんでした。",3.6)):n==="rope"?(i.st=2,await a.cap("「速さを落とした。……何か、投げています」",3.2),await a.cap("その灯は、ゆっくり、遠くなりました。",3.6)):(i.st=3,await a.cap("「進んでいきます。……止まらない」",3),s==="up"&&await a.cap("その灯は、しばらく、高くかかげられていました。",3.4),i.off=1,a.sfx.tap(),await a.wait(1.6),await a.cap(`「……消えた。
あの艦は、見て、行ったのか」`,3.8)),await a.wait(.8),await a.fade(1,1.6),t.nodark=0,t.over=null,{own:{lt:c}}},async n1_float(a){const t=a.A,m=t.ctx,b=a.mt,w=1+(m.mates||[]).length;t.look.me=t.look.nora,a.set("deck",1100,{n:.76,alt:1,lim:[60,1700],run:16,seaV:.24,camy:.6});const n=t.me;n.h=97,n.dir=n.fd=-1;const s=a.mates(1160,-1,{h:98,...NAVY2}),l=a.add("gry",1240,{dir:-1}),d=a.add("gil",420,{dir:-1}),g=a.add("t1",700,{dir:-1}),y=a.add("t2",860,{dir:-1}),h=a.add("mor",1500,{dir:-1});a.cap("艦は、止まりません。",2.4,"mid"),await a.wait(.8),await a.fade(0,1.6),await a.bub(d,`艦長！　止まってください！
まだ、歌ってます！`,2.4),await a.say("gry","……艦は、止めない。1800人が、この艦のうしろにいる。"),await a.say("gry","だが、甲板から落ちた物までは、私は数えん。"),await a.bub(h,"……聞こえたな。浮く物なら、何でもいい！",2.2);for(const[i,k]of[[d,560],[g,900],[y,1010]])i.cy=k;a.till(()=>{for(const i of[d,g,y])i.to==null&&(i.x<120?(i.held&&(t.fall(i.x-20,i.i++%3),i.held=null),i.to=i.cy,i.sp=150):(i.i=i.i||0,i.held=t.floatIt(i.i%3),i.to=80+i.cy%40,i.sp=130));return!1}).catch(()=>{});const f=await a.toss({T:m.short||48,racks:[[560,0],[980,1],[1400,2]],at:150,bar:"歌が、遠くなるまで"});return t.own.rg=f.me,t.hold++,a.hint(""),l.held=t.floatIt(3),await a.go(l,n.x>260?170:n.x+120,170),await a.wait(.5),t.fall(l.x-26,3),l.held=null,await a.bub(l,`……私のいすだ。
風で、落ちた`,2.6),await a.wait(1.2),await a.cap(`${f.all}の浮く物が、暗い海へ流れていきました。
だれが、つかまったのか。それは、わかりません。`.replace(/^(\d+)の/,(i,k)=>k+"個の"),4.6),n.face="sad",await a.cap(`歌は、聞こえなくなるまで、
続いていました。`,4.6),await a.fade(1,2.2),{own:{rg:f.me}}},async n1_port(a){const t=a.A,m=t.ctx,b=a.mt,w=m.v||(()=>0),n=+w("svt")||0;t.look.me=t.look.nora,a.set("quay",1960,{sun:.95,fog:.9,dest:1,alt:1,lim:[430,2050],seaV:.1});const s=t.me;s.h=97,s.dir=s.fd=-1;const l=a.mates(2020,-1,{h:98,...NAVY2}),d=[];for(const[e,u]of[["f1",1600],["f2",1540],["f3",1380],["f1",1180],["f2",1120],["f3",980],["f1",930]])d.push(a.add(e,u,{dir:1,face:"sad",z:-1}));const g=a.add("col",1290,{dir:1,face:"sad",z:1}),y=a.add("clk",560,{dir:1});t.over=e=>{const u=t.C.gy;e.fillStyle="#5a4632",e.fillRect(640,u-150,6,150),e.fillRect(786,u-150,6,150),e.fillStyle="#77604a",e.fillRect(630,u-156,172,96),e.fillStyle="#ece3cc";for(let N=0;N<3;N++){e.fillRect(642+N*52,u-148,44,78),e.fillStyle="#8a8272";for(let o=0;o<9;o++)e.fillRect(647+N*52,u-140+o*7.6,24+(N*7+o*5)%11,2);e.fillStyle="#ece3cc"}},a.cap(`4日後
サクソンの軍港`,2.8,"mid"),await a.wait(.8),await a.fade(0,2),a.sfx.horn(.3),a.hint("待っている人の中を、歩く"),await a.till(()=>s.x<1700),a.hint(""),await a.bub(d[0],"……ちがう。「ウィンダム」じゃない",2),await a.till(()=>s.x<1500),await a.bub(d[1],`「${N1N.ship}」だ。
いっしょに出た艦だよ`,2.4),await a.till(()=>s.x<1370),t.hold++,s.dir=s.fd=-1,await a.say("col",`あの……「ハロウェイ」の、かたですね。
うちの子を、見ませんでしたか。ジョンっていうんです。「ウィンダム」の。`);const h=await a.pick("何と答えますか",["「見ていません。」","「歌が、聞こえました。最後まで。」","「どこかの艦に、助けられたかもしれません。」"]);t.own.mo=["see","song","hope"][h],await a.say("col",[`……そう。
ありがとう。みんな、目をそらすのに。あなたは、言ってくれた。`,`……歌。
あの子、音がはずれるでしょう。……そう。歌っていたの。`,`……そうよね。
そうよね。じゃあ、まだ、寝床は片づけないでおくわ。`][h],h===2?"smile":"sad"),t.hold--,a.hint("掲示板の、名簿のところへ"),await a.act(720,"名簿を、読む",60),a.hint(""),t.hold++,s.dir=s.fd=1,await a.till(()=>!t.dlg);const p=[];for(let e=0;e<N1N.list.length;e++)p.push(N1N.list[e].join("　")),a.list(`「${C1N.ship}」　行方不明者`,p),t.hold--,await a.wait(.35),await a.act(()=>s.x,e?"つぎの名前":"いちばん上から、読む",9),t.hold++;await a.cap(`名簿は、名字の順です。
「ウェイド」は、いちばん下にあります。`,4),t.hold--,await a.act(()=>s.x,"いちばん下を、見る",9),t.hold++,p.push("　……"),p.push(N1N.last.join("　")),a.list(`「${C1N.ship}」　行方不明者`,p),await a.wait(3.4),s.face="sad",await a.cap(n>0?`${C1N.crewSaid}のうち、敵に助けられた${n}人の名前を、
敵のラジオ放送が読みあげました。
その中に、ダニーの名前はありませんでした。`:`乗っていた${C1N.crewSaid}のうち、
生きて見つかった人は、いませんでした。`,5.4),a.list("",[]),await a.go(y,s.x-60,90),s.dir=s.fd=-1,await a.say("clk",`ウェイド中尉ですね。……郵便です。
出した日は、5日前になっています。`);const f=["read","keep"][await a.pick("ダニーの字の、手紙です",["いま、読む","読まずに、しまう"])];t.own.lb=f,f==="read"?(a.paper("姉さんへ",`この艦は大きくて、すごく安心です。
乗せてくれて、ありがとう。
豆ばっかりだけど、歌は毎晩歌ってます。
帰ったら、灯は姉さんが消してね。
　　　　　　　　　　　　　ダニー`),await a.wait(1),t.hold--,await a.act(()=>s.x,"手紙を、たたむ",9),t.hold++,a.paper()):await a.cap(`封は、切れませんでした。
切れば、もう、つぎの手紙はないからです。`,4.6),l.length&&await a.bub(b(0),"……ノーラ。帰ろう",2),await a.fade(1,1.8),t.over=null,a.set("deck",1300,{n:.86,alt:1,lim:[900,1750],run:0,seaV:.1});const i=t.me;i.h=97;const k=a.mates(1240,1,{h:98,...NAVY2});t.LT=[[1800,t.C.gy-70,260,.75],[1e3,t.C.gy-70,220,.6]];const c=a.add("gry",1815,{dir:-1}),r=a.add("gil",1010,{dir:1}),v=a.add("mor",1090,{dir:-1});let C="";t.over=e=>t.shells(e,925,3,C),a.cap("その夜",2.4,"mid"),await a.fade(0,2),a.hint("艦長のところへ"),await a.near(1690),a.hint(""),t.hold++,await a.say("gry","…………眠れないか。"),await a.say("nora",`艦長。あの、灯をつけていた艦を、
わたしに、追わせてください。`),await a.say("gry",`…………。
なぜ、追う。`);const M=["foe","save","hush"][await a.pick("何と答えますか",["「弟を殺した艦を、この手で沈めるため。」","「もうだれも、あんなふうに死なせないため。」","（答えない）"])];t.own.nv=M,await a.say("gry",{foe:`いい答えだ。
だれでも、そう言う。……言われる側に、なったこともある。`,save:`……そうか。
だが、わたすのは、大砲だ。`,hush:`かまわん。
目を見れば、わかる。`}[M]),await a.say("gry",`願いは、上に出しておく。
……ウェイド。あの艦に、あの夜、灯があったことは、おぼえておきなさい。`),t.hold--,a.hint("うしろの砲へ"),await a.till(()=>t.me.x<1260),a.hint(""),await a.bub(r,"中尉。……あの",1.4),await a.act(1050,"ギルのそばへ",60),t.hold++,t.me.dir=t.me.fd=-1,await a.say("gil",`1発めは、まだ空いてます。
……いちばん先に当たるやつです。`,"sad");const x=["dan","ship","no"][await a.pick("砲弾に、何と書きますか",["「ダニー」と書く","「ウィンダム」と書く","書かない"])];return t.own.sh=x,C={dan:"ダニー",ship:"ウィンダム",no:""}[x],x!=="no"&&(a.sfx.tap(),await a.wait(.3),a.sfx.tap()),await a.say("mor",{dan:`「ダニー」。……いい名前です。
大丈夫です。まっすぐ、飛ばしますから。`,ship:`「${C1N.ship}」。
……じゃあ、これ1発に、${C1N.crewSaid}ぶんですね。`,no:`……いいんですよ。
書けない人も、います。書いたら、ほんとうに、いなくなる気がするって。`}[x]),await a.wait(.8),await a.fade(1,2.2),await a.cap(x==="no"?`その砲弾は、何も書かれないまま、
1番の棚に置かれました。`:`その砲弾は、1番の棚に置かれました。
いつか、あの灯の艦へ向けて撃たれます。`,5),await a.cap("その夜、あなたは、窓に灯をつけたまま眠りました。",4.6),{own:{mo:t.own.mo,lb:t.own.lb,nv:M,sh:x}}}});
