const $=s=>document.querySelector(s),app=$("#app"),cl=(v,a=0,b=100)=>Math.max(a,Math.min(b,v)),R=a=>a[Math.random()*a.length|0],FC=n=>Math.round(n).toLocaleString("fr-FR")+" FC";
const CITY={"Kinshasa":{u:["UNIKIN","UPN","ISC Gombe","ISTA"],m:"Marché Central",l:"Fleuve Congo",w:1},"Matadi":{u:["Université de Matadi"],m:"Marché Central de Matadi",l:"Port de Matadi · Fleuve Congo",w:1},"Lubumbashi":{u:["UNILU","ISP Lubumbashi"],m:"Marché Kenya",l:"Av. Lumumba",w:0},"Goma":{u:["UNIGOM","ULPGL"],m:"Marché Virunga",l:"Lac Kivu",w:1},"Kisangani":{u:["UNIKIS","ISP Kisangani"],m:"Marché Central",l:"Fleuve Congo",w:1},"Mbuji-Mayi":{u:["Université de Mbuji-Mayi","ISP Mbuji-Mayi"],m:"Marché Central",l:"Av. de l’Université",w:0},"Kananga":{u:["UNIKAN"],m:"Marché Central",l:"Av. de la Paix",w:0},"Bukavu":{u:["UOB","ISP Bukavu"],m:"Marché de Nyawera",l:"Lac Kivu",w:1}};
const JOBS={"Aucun":[0,0],"Wewa (moto-taxi)":[12000,25],"Vendeur de beignets":[8000,15],"Cybercafé":[6000,10],"Répétiteur":[12000,12],"Couture / coiffure":[9000,14],"Lavage de voitures":[7000,18]};
const B=[["kot",1,1,4,4,2,5,"#b5523b"],["bib",6,1,3,4,7,5,"#7a5ab8"],["camp",12,1,7,4,15,5,"#2b5fa8"],["cyb",1,9,4,4,2,8,"#2a9a8a"],["mar",6,9,5,4,8,8,"#d98a2b"],["arr",12,9,3,4,13,8,"#c4a82a"],["job",16,9,3,4,17,8,"#8a4a6a"]];
const DR={};B.forEach(b=>DR[b[5]+","+b[6]]=b[0]);
let S,t,px,py,moto,cd,dir,paused,indoor,st,fo,lm=0,tx="",tu=0;
const sv=()=>{try{localStorage.setItem("ck2",JSON.stringify(S))}catch(e){}},ld=()=>{try{return JSON.parse(localStorage.getItem("ck2"))}catch(e){return null}};
function face(c,g,w){const m=w/2,k=w/100;c.clearRect(0,0,w,w*1.2);
 if(g=="f"){c.fillStyle="#0b0b0b";c.beginPath();c.ellipse(m,48*k,27*k,32*k,0,0,7);c.fill();c.fillRect(m-30*k,50*k,10*k,50*k);c.fillRect(m+20*k,50*k,10*k,50*k)}
 c.fillStyle="#2b2fa8";c.beginPath();c.moveTo(m-46*k,120*k);c.lineTo(m-36*k,86*k);c.lineTo(m+36*k,86*k);c.lineTo(m+46*k,120*k);c.fill();
 c.fillStyle="#4a2c1b";c.fillRect(m-8*k,70*k,16*k,20*k);c.beginPath();c.ellipse(m,46*k,20*k,25*k,0,0,7);c.fill();
 c.fillStyle="#0b0b0b";c.beginPath();c.ellipse(m,38*k,21*k,17*k,0,Math.PI,0);c.fill();c.fillRect(m-9*k,45*k,5*k,3*k);c.fillRect(m+4*k,45*k,5*k,3*k);
 c.fillStyle="#f5c518";[100,108,116].forEach(y=>{c.beginPath();c.arc(m,y*k,2.5*k,0,7);c.fill()})}
const G=(i,s,p,c)=>`<div class=gi><span>${i} ${s}</span><i style="width:${cl(p)}%;background:${c}"></i></div>`,hh=()=>{const m=Math.floor(t)%1440;return String(m/60|0).padStart(2,"0")+"h"+String(m%60|0).padStart(2,"0")};
function hud(){if(!$("#gg"))return;$("#hi").innerHTML=`<b>${S.nm}</b> · ${S.un}<br><small>${S.ci} · 📅 Jour ${S.d}/12 · 🕒 ${hh()} · 📖 ${S.syl}/5</small>`;$("#gg").innerHTML=G("💵",FC(S.m),S.m/1000,"#22a45d")+G("⚡",Math.round(S.e),S.e,"#f5c518")+G("📚",Math.round(S.g)+"%",S.g,"#4c6fff")+G("😰",Math.round(S.s),S.s,"#e5484d")}
function fx(o){S.m=cl(S.m+(o.m||0),0,9e6);S.e=cl(S.e+(o.e||0));S.g=cl(S.g+(o.g||0));S.s=cl(S.s+(o.s||0));S.syl=Math.min(5,S.syl+(o.y||0))}
const sm=o=>[["m","💵"],["e","⚡"],["g","📚"],["s","😰"]].filter(a=>o[a[0]]).map(a=>a[1]+(o[a[0]]>0?"+":"")+(a[0]=="m"?FC(o.m):o[a[0]])).join(" ");
const tm=m=>{t+=m;hud()};
function menu(h,x,o){paused=1;const v=$("#ov");v.hidden=0;v.innerHTML=`<h2>${h}</h2><p>${x}</p>`+o.map((a,i)=>`<button data-i=${i} ${a[2]?"disabled":""}>${a[0]}</button>`).join("");v.querySelectorAll("button").forEach(b=>b.onclick=()=>o[b.dataset.i][1]())}
function close(){$("#ov").hidden=1;paused=0;if((t>=1380||S.e<=0)&&!fo)force()}
function act(o,x,m){fx(o);tm(m);menu("Bilan",x+"<br><small>"+sm(o)+"</small>",[["OK",close]])}
const toast=s=>{tx=s;tu=performance.now()+2800};
const CL=[
{t:"Le syllabus obligatoire",x:"« Bino bonso, syllabus na ngai ezali 20 000 FC. Oyo azui te, akoleka te ! » Silence dans l’amphi.",c:[["Acheter le syllabus (20 000 FC)",{m:-20000,g:6,y:1},"« Malamu, mwana ! » Le prof sourit."],["Le photocopier chez un ami (5 000 FC)",{m:-5000,g:3,s:4,y:1},"Pages floues, mais ça passe. « Esili ! »"],["Étudier sans, on verra",{g:-5,s:8},"Le prof note ton nom : « Yo, syllabus wapi ? »"]]},
{t:"Le prof te pointe du doigt",x:"« Yo, moto ya liboso ! Syllabus na yo wapi ? » Tout le monde se retourne.",c:[["« Nabungisi yango, Profésɛlɛ… »",{g:-2,s:5},"Il rit : « Mpo na nini ozali kobungisa toujours ? »"],["« Nazali na mbongo te. »",{g:1,s:2},"Il hoche la tête : « Zua yango na week-end. »"],["« Demain sans faute ! »",{s:3},"« Lobi, lobi… » Il soupire."]]},
{t:"Amphi plein",x:"« Amphi etonda ! Esika ezali te ! » Des étudiants sont assis sur les marches et aux fenêtres.",c:[["Suivre depuis la fenêtre",{e:-8,g:2},"Tu entends la moitié, tu notes le reste."],["Prendre une chaise dehors",{e:-4,g:1},"Au moins tu es assis !"],["Partir et réviser seul",{g:-2,e:5},"Pas de place, pas de cours."]]},
{t:"Grève !",x:"« Basali ya université bazali na grève ! Lelo cours ezali te. »",c:[["Rester discuter avec les amis",{s:-6,g:1},"Les nouvelles circulent plus vite que le cours."],["Travailler un peu (+15 000 FC)",{m:15000,e:-12,g:-1},"« Mbongo ya mwana ! »"],["Faire la sieste sur le banc",{e:20,g:-2},"Le corps dit merci."]]},
{t:"Interrogation surprise",x:"« Question 1 : page 47 du syllabus ! » Ton voisin te regarde en souriant…",c:[["Répondre avec ce que tu sais",{g:3,s:4},"Tu as fait de ton mieux."],["Copier discrètement le voisin",{g:5,s:10},"Le prof tousse. Tu as eu chaud !"],["Demander de répéter en lingala",{g:1,s:-3},"Toute la classe rit, le prof aussi."]]},
{t:"Le prof exige le lingala",x:"« Nani ayebi koloba na lingala ? Répondez en lingala ! »",c:[["« Nazali malamu, Profésɛlɛ ! »",{g:3,s:-2},"« Malamu mingi ! »"],["Répondre en français",{g:-1,s:3},"« Lingala, mwana ! »"]]}];
const FR={t:"Frais académiques",x:"Mama ya caisse : « Frais ya semestre bapesa te, okoki kokɔta te ! »",c:[["Payer 25 000 FC",{m:-25000,g:2,s:-3},"Reçu en main. Tu respires."],["Négocier : « Pesa ngai mwa tango »",{m:-8000,s:6,g:-1},"Elle accepte 8 000 FC d’acompte. « Lobi nde ! »"],["Supplier",{g:-3,s:4},"« Lobi ! » Pas de réponse."]]};
const H={
kot(){const n=t>=1080;menu("🏠 Ton kot",n?(Math.random()<.6?"Coupure de courant dans le quartier ! La nuit est noire.":"Il fait nuit, tu es chez toi."):"Ton petit kot. Il est trop tôt pour dormir.",[["🕯️ Réviser à la bougie (1 000 FC)",()=>act({m:-1000,g:3,e:-5},"Tu avances dans le syllabus à la lueur de la bougie.",60),!n||S.m<1000],["🛏️ Se reposer 1h",()=>act({e:12},"Tu fermes les yeux un moment.",60)],["🌙 Dormir (finir la journée)",()=>{close();endDay()},!n]])},
bib(){if(t<480||t>=1020)return menu("📚 Bibliothèque","Fermée. Ouverte de 8h à 17h.",[["OK",close]]);menu("📚 Bibliothèque "+S.un,"Silence, tables en bois, un ventilateur qui tourne quand il y a du courant.",[["Étudier 2h",()=>act({g:4,e:-8,s:-2},"Tu relis tes notes et le syllabus.",120)]])},
cyb(){menu("🖨️ Cyber & Photocopie","« Mwana, syllabus ezali awa ! »",[["Acheter le syllabus (20 000 FC)",()=>act({m:-20000,g:6,y:1},"Tu as ton syllabus tout neuf !",20),S.m<20000],["Photocopier celui d’un ami (5 000 FC)",()=>act({m:-5000,g:3,s:4,y:1},"Copie un peu floue mais lisible.",30),S.m<5000],["Forfait internet (1 000 FC)",()=>act({m:-1000,s:-4},"Tu recharges et envoies des messages.",10),S.m<1000]])},
mar(){menu("🛒 "+CITY[S.ci].m,"Odeur de beignets, cris des vendeuses : « Mama, pesa ngai ! »",[["🍞 Pain et beignets (1 500 FC)",()=>act({m:-1500,e:15},"Ça cale bien.",20),S.m<1500],["🥤 Eau et jus (500 FC)",()=>act({m:-500,e:5,s:-1},"Bien frais.",10),S.m<500]])},
arr(){const o=[];if(!moto)o.push(["🏍️ Prendre un wewa pour la journée (2 000 FC)",()=>{moto=1;act({m:-2000},"Le wewa démarre : « Kende noki ! » Tu te déplaces deux fois plus vite.",0)},S.m<2000]);
 if(S.jb[0]=="W")o.push(["💼 Conduire des clients (3h)",()=>act({m:JOBS[S.jb][0],e:-25,s:3},"Embouteillages, klaxons : « Wewa ! » Tu ramènes des francs.",180)]);
 menu("🏍️ Arrêt wewa","Les motos attendent. « Wewa, wewa ! »",o.length?o:[["OK",close]])},
job(){if(S.jb=="Aucun")return menu("⚽ Terrain du quartier","Des amis jouent au foot.",[["Jouer 1h30",()=>act({e:-10,s:-10},"Tu transpires et tu ris.",90)]]);
 if(S.jb[0]=="W")return menu("Ton travail","Ton travail de wewa se fait à l’arrêt wewa (en face).",[["OK",close]]);
 menu("💼 "+S.jb,"Ton lieu de travail.",[["Travailler 3h",()=>act({m:JOBS[S.jb][0]+R([-1000,0,3000]),e:-JOBS[S.jb][1],s:2},R(["Un client paie en retard.","Belle journée, beaucoup de clients !","Le courant coupe en plein travail."]),180)]])},
camp(){if(t>=720)return menu("🎓 "+S.un,"Les cours sont terminés pour aujourd’hui.",[["OK",close]]);if(cd)return menu("🎓 "+S.un,"Tu as déjà assisté au cours aujourd’hui.",[["OK",close]]);
 const late=t>485,sc=S.d%4==0?FR:R(CL);fx({g:late?-3:1,s:late?5:-2});cd=1;if(t<480)t=480;hud();
 menu(sc.t,(late?"Tu arrives en retard : « Okoti sikoyo ? Libanda ! »":"Tu es à l’heure : « Mbote, Profésɛlɛ ! »")+"<br><br>"+sc.x,sc.c.map(c=>[c[0],()=>{fx(c[1]);fx({g:S.syl*.6});tm(180);menu("Résultat",c[2]+"<br><small>"+sm(c[1])+"</small>",[["OK",close]])},c[1].m<0&&S.m+c[1].m<0]))}};
function force(){fo=1;menu("😴 Épuisé","Il est tard ou tu n’as plus de force. Tu rentres au kot en traînant les pieds.",[["Dormir",()=>{S.g=cl(S.g-2);fo=0;close();endDay()}]])}
function endDay(){S.d++;if(S.d>12)return fin();t=390;S.e=cl(S.e+40);S.s=cl(S.s-8);moto=0;cd=0;px=3;py=6;sv();hud();menu("🌅 Jour "+S.d,`Nouveau jour à ${S.ci}. Cours à 8h à ${S.un} : marche jusqu’à l’université (bâtiment bleu) ou prends un wewa à l’arrêt jaune.`,[["Commencer",close]])}
function fin(){const g=Math.round(S.g);try{localStorage.removeItem("ck2")}catch(e){}menu("🎓 Fin de session",`Note finale : <b>${g} %</b><br>${g>=75?"Excellent ! 🎓":g>=55?"Réussite ! 🎉":g>=40?"Repêchage… 💪":"Ajourné, mais la débrouille continue ! 🔥"}`,[["📲 Partager sur WhatsApp",()=>window.open("https://wa.me/?text="+encodeURIComponent(`J’ai fini la session avec ${g} % dans Campus Kongo !`))],["🔁 Rejouer",setup]])}
const blk=(x,y)=>x<0||y<0||x>19||y>15||(CITY[S.ci].w&&y>=14)||B.some(b=>x>=b[1]&&x<b[1]+b[3]&&y>=b[2]&&y<b[2]+b[4]);
const TO=["Un wewa klaxonne : « Wewa ! »","Odeur de beignets…","Coupure d’eau dans le quartier.","Un taxi-bus s’arrête : « Kende, kende ! »"];
function mv(dx,dy){const nx=px+dx,ny=py+dy;if(blk(nx,ny))return;px=nx;py=ny;st++;t+=moto?.5:1;if(st%10==0)S.e=cl(S.e-(moto?.3:1));if(st%45==0)toast(R(TO));hud();const d=DR[nx+","+ny];if(d&&!indoor){indoor=1;H[d]()}else if(!d)indoor=0;if((t>=1380||S.e<=0)&&!paused&&!fo)force()}
function game(){app.innerHTML=`<div class=hd><canvas id=av width=36 height=44></canvas><div id=hi></div></div><div class=g id=gg></div><div id=wr><canvas id=cv width=360 height=288></canvas><div id=ov hidden></div></div><div id=pad><div id=dp><b data-d="0,-1" style="grid-area:1/2">▲</b><b data-d="-1,0" style="grid-area:2/1">◀</b><b data-d="1,0" style="grid-area:2/3">▶</b><b data-d="0,1" style="grid-area:3/2">▼</b></div><div id=ab><b id=bB>B</b><b id=bA>A</b></div></div>`;
 face($("#av").getContext("2d"),S.f,36);dir=null;paused=0;indoor=0;st=0;fo=0;moto=0;cd=0;t=390;px=3;py=6;
 const dp=$("#dp");dp.onpointerdown=e=>{const d=e.target.dataset.d;if(d)dir=d.split(",").map(Number)};onpointerup=onpointercancel=()=>dir=null;
 $("#bA").onclick=()=>{if(!paused&&DR[px+","+py])H[DR[px+","+py]]()};$("#bB").onclick=()=>{if(paused&&!fo)close()};
 const K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0],w:[0,-1],s:[0,1],a:[-1,0],d:[1,0]};
 onkeydown=e=>{if(K[e.key])dir=K[e.key];if(e.key=="Enter"||e.key==" ")$("#bA").onclick()};onkeyup=()=>dir=null;
 hud();menu("🌅 Jour 1",`Bienvenue à ${S.ci}, ${S.nm} ! Cours à 8h à ${S.un} (bâtiment bleu). Marche avec la croix directionnelle : entre dans un bâtiment par sa porte pour agir. Moto wewa à l’arrêt jaune.`,[["Commencer",close]]);
 const c=$("#cv"),x=c.getContext("2d"),T=18;
 function draw(n){x.fillStyle=S.ci=="Goma"?"#6b5b4e":S.ci=="Lubumbashi"?"#c98a4a":"#c9a56a";x.fillRect(0,0,360,288);
  x.fillStyle="#5a5f6e";x.fillRect(0,6*T,360,2*T);x.fillStyle="#e8e4d0";for(let i=0;i<20;i+=2)x.fillRect(i*T+4,7*T-1,T,2);
  const C=CITY[S.ci];if(C.w){x.fillStyle="#3b78c8";x.fillRect(0,14*T,360,2*T)}else{x.fillStyle="#4c8a3c";[2,6,11,15,18].forEach(i=>{x.beginPath();x.arc(i*T+9,15*T,8,0,7);x.fill()})}
  x.fillStyle="#fff";x.font="bold 10px sans-serif";x.textAlign="center";x.fillText(C.l,180,15*T+4);
  B.forEach(b=>{const bx=b[1]*T,by=b[2]*T,w=b[3]*T,h=b[4]*T,lab={kot:"Kot",bib:"Biblio",camp:S.un,cyb:"Cyber&Photocopie",mar:C.m,arr:"Arrêt wewa",job:S.jb=="Aucun"?"Foot":S.jb}[b[0]];
   x.fillStyle="rgba(0,0,0,.35)";x.fillRect(bx+3,by+3,w,h);x.fillStyle=b[7];x.fillRect(bx,by,w,h-T);x.fillStyle="rgba(0,0,0,.35)";x.fillRect(bx,by+h-T,w,T);x.fillStyle="#fff";x.font="bold 9px sans-serif";x.fillText(lab,bx+w/2,by+h/2-T/2+3,w-4);
   const dx=b[5]*T,dy=b[6]*T;x.fillStyle=(n/400|0)%2?"#f5c518":"#fff";x.fillRect(dx+4,dy+T/2-1,T-8,3)});
  const X=px*T+T/2,Y=py*T+T/2+(dir?Math.sin(n/60)*1.5:0);
  if(moto){x.fillStyle="#222";x.fillRect(X-4,Y-1,8,12);x.fillStyle="#8a1f1f";x.fillRect(X-6,Y+2,12,6)}
  x.fillStyle="#2b2fa8";x.fillRect(X-5,Y-8,10,11);x.fillStyle="#f5c518";x.fillRect(X-1,Y-6,2,2);x.fillRect(X-1,Y-2,2,2);
  if(S.f=="f"){x.fillStyle="#0b0b0b";x.fillRect(X-6,Y-16,12,12)}x.fillStyle="#4a2c1b";x.beginPath();x.arc(X,Y-12,5,0,7);x.fill();x.fillStyle="#0b0b0b";x.beginPath();x.arc(X,Y-13,5,Math.PI,0);x.fill();
  const a=t>=1080?Math.min(.5,(t-1080)/360*.5):t<420?.25:0;if(a){x.fillStyle=`rgba(10,15,50,${a})`;x.fillRect(0,0,360,288)}
  if(n<tu){x.fillStyle="rgba(0,0,0,.7)";x.fillRect(10,4,340,18);x.fillStyle="#fff";x.font="11px sans-serif";x.fillText(tx,180,16)}}
 (function loop(n){if(!paused&&dir&&n-lm>(moto?80:140)){lm=n;mv(dir[0],dir[1])}draw(n);requestAnimationFrame(loop)})(0)}
function setup(){let f="m";onkeydown=onkeyup=null;const o=ld();
 app.innerHTML=`<div class=p><h1>🇨🇩 Campus Kongo</h1><p class=s>Syllabus Rush : vis une journée d’étudiant congolais !</p><canvas id=av width=120 height=144 style="display:block;margin:auto;background:#2a3050;border-radius:14px"></canvas><input id=nm placeholder="Ton nom" maxlength=16><div class=r><button id=bm class=on>👦 Garçon</button><button id=bf>👧 Fille</button></div><label>Ville</label><select id=ci>${Object.keys(CITY).map(c=>`<option>${c}</option>`).join("")}</select><label>Université</label><select id=un></select><label>Travail à côté des études</label><select id=jb>${Object.keys(JOBS).map(j=>`<option>${j}</option>`).join("")}</select><button class=go id=go>Commencer l’aventure</button>${o?'<button id=ct>▶ Continuer ma partie</button>':""}</div>`;
 const dr=()=>face($("#av").getContext("2d"),f,120),uu=()=>$("#un").innerHTML=CITY[$("#ci").value].u.map(u=>`<option>${u}</option>`).join("");
 uu();dr();$("#ci").onchange=uu;$("#bm").onclick=()=>{f="m";$("#bm").className="on";$("#bf").className="";dr()};$("#bf").onclick=()=>{f="f";$("#bf").className="on";$("#bm").className="";dr()};
 $("#go").onclick=()=>{S={nm:$("#nm").value.trim()||"Étudiant",f,ci:$("#ci").value,un:$("#un").value,jb:$("#jb").value,d:1,m:80000,e:80,g:40,s:10,syl:0};game()};
 if(o)$("#ct").onclick=()=>{S=o;game();if(S.d>1)endDay2()}}
function endDay2(){S.d--;endDay()}
setup();