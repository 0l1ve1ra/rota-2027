// Fauna XP: rotina em forma de RPG 8-bit. Sem framework e sem etapa de build.
{
/* ---------- util ---------- */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dt=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const add=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return iso(d)};
const diff=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const real=()=>iso(new Date()),demo=()=>real()<INI,hoje=()=>demo()?INI:real();
const br=s=>s.slice(8)+'/'+s.slice(5,7);
const DIAS=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'],D3=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];
const MES=['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
const nf=n=>Math.round(n).toLocaleString('pt-BR');
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const INI='2027-01-04',FIM='2027-12-31',SEM0='2027-01-04';

/* ---------- sprites: metade esquerda, espelhada ---------- */
const INK='#1d1b2e';
const SP={
tam:{n:'Tamandai',p:{a:'#f3dca6',b:'#5a3f31',c:'#e8423f',d:'#d2aa68'},s:`.....aa...
.....aaaaa
....aaaaaa
....aaKaaa
....aaaaaa
......aaaa
.cc....aaa
cccc...ddd
cccc.bbbdd
cWWcbbbbbd
.aa.bbbbbK
.aaabbbbbb
..aabbbbbb
....abbbbb
....aaaaaa
....aaaaaa
....aaa...
...Kaaa...`,h:7},
cap:{n:'Capibolha',p:{a:'#b57a50',b:'#7a4e35',c:'#35b6e6',d:'#ffcf3f'},s:`...bb.....
...bbaaaaa
...aaaaaaa
..aaaaaaaa
..KccccKKK
..accWcaaa
..aaccaaaa
..aaaaabbb
..aaaabbKb
...aaabbbb
...aaaabbb
..daaaaaaa
.dddWWdddd
.dddWWdddd
..aaaaaaaa
...aaaaaaa
...bbb....`,h:10},
cor:{n:'Corujuris',p:{a:'#96613f',b:'#f8e6c2',c:'#ffb52e',d:'#3f6fd8'},s:`...a......
...aa.....
...aaaaaaa
..aaaaaaaa
..aKKKKKaa
..aKWWWKKK
..aKWKWKaa
..aKWWWKac
..aaKKKacc
...aaaaaac
..aaabbbbb
.aaabbabba
.aadddddWW
.aadWWWWWd
..adWKKWWd
..addddddd
...aabbbbb
....cc....`,h:10},
sap:{n:'Pingosapo',p:{a:'#58c24a',b:'#f7f0c4',c:'#e8423f',d:'#3aa7ec'},s:`...aaa....
..aWWWa...
..aWcKa...
..aWWWaaaa
.aaaaaaaaa
.aaaaaaaaa
.aKaaaaaaa
.aaKKKKKKK
..abbbbbbb
...aabbbbb
..aaabbbbb
.aaaabbbdd
.aaaabbddW
.a.aabbddd
daa.abbbdd
dd.aaabbbb
..aaaaa...
.d.d.d....`,h:9},
qua:{n:'Quatigela',p:{a:'#d17d42',b:'#54321f',c:'#f8e3bd',d:'#2fa59a'},s:`...aa.....
...aaa....
...acaaaaa
...aaaaaaa
...abbbaac
...bbWKbcc
...bbbbbcc
....aaaccc
.....aaccK
.bb...accc
.aa..aaaac
.bb.aaaccc
.aaaaaccWW
.bbaaaWWWW
.aaaaddddd
..b.aadddd
....aaaddd
....bbb...`,h:9},
pre:{n:'Soneguiça',p:{a:'#cdb68e',b:'#f7ebd0',c:'#7a5b42',d:'#4d6ee0'},s:`.......ddd
.....ddddd
....dddddd
...WWWWWWW
...aaaaaaa
..aabbbbbb
..abcccbbb
..abcKKKbb
..abccbbbK
..abbbbbbb
..aabbbKKK
...aaaaaaa
.aaaaaaaaa
.aaaaaabbb
.aaaaabbbb
.WWaaaabbb
....aaaaaa
...aaaa...`,h:12},
tat:{n:'Tatuferro',p:{a:'#97a1b8',b:'#f4bba4',c:'#68718a',d:'#e8423f'},s:`....bb....
....bb.ccc
....bbcccc
....aaaaaa
...bbbbbbb
...bbWKbbb
...bbbbbbb
....bbbbbK
dd..cccccc
dddaaaaaaa
ddKKcccKKK
dddbbaaaaa
dd..cccccc
....aaaaaa
....cccccc
....bbbbbb
....bbb...
...Kbbb...`,h:8},
onc:{n:'Onçarrasca',p:{a:'#f2a93b',b:'#4b2d1b',c:'#fbeccb',d:'#ee7f92'},s:`...aa.....
...aba....
...aaaaaaa
..aabaaaab
..aaaaabaa
..baWWaaaa
..aaWKaaad
..aaaacccd
..baaccccK
...aacKKKc
....aaaccc
..aaabaccc
.aabaaaccc
.aaaaabccc
.cc.abaccc
....aaaaac
....aaba..
...cccc...`},
ara:{n:'Ararisca',p:{a:'#e5392f',b:'#2f6fe0',c:'#ffcf3f',d:'#fff6ea'},s:`......aaaa
.....aaaaa
....aaaaaa
....dddaaa
....dKdaKK
....dddKKK
....aaaKKK
.....aaaKK
..aaaaaaaa
.aaaaaaaaa
.accaaaaaa
.cccbaaaaa
.bbbbaaaaa
.bbbbaaaaa
..bb.aaaaa
......aabb
....KK.bbb
.......bbb`},
jac:{n:'Jacamurro',p:{a:'#4c9c58',b:'#dfeaa8',c:'#ffcf3f',d:'#2f6b40'},s:`...aa.....
..acca....
..acKaaaaa
..aaaaaadd
...aaadaaa
...aaaaaaa
..aaaaaKaa
..aaaaaaaa
..KWKWKWKW
..bbbbbbbb
...aabbbbb
.aaaabbbbb
.aaaabbbbb
..a.abbbbb
....aabbbb
...aaabbbb
...aaaaabb
...WaWa...`},
bot:{n:'Botolico',p:{a:'#f58fb0',b:'#ffd0de',c:'#e65a86',d:'#e8423f'},s:`....WWWWWW
....WWWWWW
....dddddd
..WWWWWWWW
...aaaaaaa
..aaaaaaaa
..aaKKaaaa
..aaKWaaaa
..caaaabbb
...aabbbbb
....abbKKK
.aaaaabbbb
aaaaaabbbb
aaa.aabbbb
a...aabbbb
.....aabbb
...aaaaaaa
..aaaaa...`},
mic:{n:'Micofaísca',p:{a:'#f28a1e',b:'#80503a',c:'#ffc45a',d:'#e8423f'},s:`...c..c..c
..cccccccc
.ccaaaaaaa
.caaaaabbb
ccaaabbbbb
.caabWWbbb
ccaabWKbbb
.caabbbbbK
ccaaabbbbb
.ccaaabKKK
..ccaaabbb
...ccaaaaa
..aa.aaaaa
.aa..aaccc
.aa.aaaccc
..b.aaaaaa
....aaa...
...bbb....`},
gua:{n:'Guarábio',p:{a:'#df6f30',b:'#3a3044',c:'#fff3e2',d:'#ffcf3f'},s:`.aa.......
.aaa......
.acaa.....
.accaaaaaa
..acaaaaaa
...aaaaaaa
...aaWKaaa
...aaaaaaa
....aaccca
.....cccKK
......cccc
....aabbcc
....aabbbc
....aaaabb
....aaaaaa
....bbb...
....bbb...
....bbb...`},
tuc:{n:'Tucanhão',p:{a:'#43436a',b:'#ff9a2e',c:'#fff2c9',d:'#46b9f0'},s:`......aaaa
....aaaaaa
...aaaaaaa
...adddaaa
...adKdabb
...adddbbb
...aaaabbb
...accbbbb
...cccbbbb
..aaccbbbb
.aaaaccbbK
.aaaaacccK
.aaaaaaacc
.aaaaaaaaa
..aaaaaaaa
....aaaaaa
.....dd.aa
........aa`},
car:{n:'Guaiamumu',p:{a:'#3a7fd0',b:'#8cc4f2',c:'#f7e9c6',d:'#ff9a2e'},s:`cc........
ccc.......
cc..WWW...
cccaWKW...
.aa.WWW...
.aa..a....
..aaaaaaaa
..aabbbbbb
.aabbbbbbb
.aaaaaaaaa
.aaaaaKaaa
.aaaaaaKKK
a.aaaaaaaa
.aa.aaaaaa
a..aa.cccc
.aa.a.....
a..a......`},
har:{n:'Harpiaura',p:{a:'#6d7690',b:'#f4f6ff',c:'#ffcf3f',d:'#5fe0ee'},s:`a.....a.a.
aa....aaab
aaa...abbb
aada.abbbb
aadaabKcbb
aaddabbbKK
aaaddabbKK
.aaadaabbK
.aaaaaaaaa
..aaaaaaab
...aaabbbb
....aabbdb
....abbbbd
....abbdbb
....bbbbbb
.....bbbbb
.....cc...
....c.cc..`}};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const esc2=(h,k)=>hex(rgb(h).map(v=>v*k));
const gira=(h,g)=>{if(!g)return h;const[r,gg,b]=rgb(h),c=Math.cos(g*Math.PI/180),s=Math.sin(g*Math.PI/180),q=Math.sqrt(1/3),t=(1-c)/3;return hex([r*(c+t)+gg*(t-q*s)+b*(t+q*s),r*(t+q*s)+gg*(c+t)+b*(t-q*s),r*(t-q*s)+gg*(t+q*s)+b*(c+t)])};
const cache={};
const OVO=`........aa
.......aaa
......aaaa
.....aaaca
.....aaccc
....aaaccc
....aaaaca
...aaaaaaa
...accaaaa
...accaaaa
...aaaaaac
....aaaacc
....aaaaac
.....aaaaa
......aaaa`;
/* estagio 0 ovo, 1 filhote, 2 jovem, 3 adulto (coroa e capa) */
function sprite(k,est=2,giro=0,olho=''){
 const id=k+est+'_'+giro+olho;if(cache[id])return cache[id];
 const S=SP[k],p={W:'#ffffff',K:INK,y:'#ffcf3f',z:'#c9302e'};for(const c in S.p)p[c]=gira(S.p[c],giro);
 let r=(est===0?OVO:S.s).split('\n');
 if(est===0){p.c=p.a;p.a='#fff6e2'}
 if(est===1)r=r.slice(0,S.h).concat(r.slice(-3));
 if(olho&&est&&!'pre bot tuc'.includes(k))r=r.map((l,y)=>y<9?l.replace(/W/g,k==='cor'?'K':'a'):l);
 r=r.map(l=>l+[...l].reverse().join(''));
 const H=20,W=22,g=Array.from({length:H},()=>Array(W).fill('.'));
 const off=H-1-r.length;
 r.forEach((l,y)=>[...l].forEach((c,x)=>{g[y+off][x+1]=c}));
 if(est===3){
  for(let y=off+9;y<off+r.length-1;y++){let a=g[y].findIndex(c=>c!=='.');if(a>2)for(let x=Math.max(1,a-2);x<a;x++){g[y][x]='z';g[y][W-1-x]='z'}}
  const t=off;for(const x of[8,10,11,13])if(t>0&&g[t-1])g[t-1][x]='y';for(let x=8;x<14;x++)g[t][x]='y';
 }
 const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');
 const cheio=(x,y)=>g[y]&&g[y][x]&&g[y][x]!=='.';
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=g[y][x];
  if(v==='.'){if(cheio(x-1,y)||cheio(x+1,y)||cheio(x,y-1)||cheio(x,y+1)){q.fillStyle=INK;q.fillRect(x,y,1,1)}continue}
  let cor=p[v]||'#f0f';if(v!=='K'&&(!cheio(x+1,y)||!cheio(x,y+1)))cor=esc2(cor,.78);
  q.fillStyle=cor;q.fillRect(x,y,1,1)}
 return cache[id]={c,url:c.toDataURL()}}
const img=(k,e,g,alt='')=>`<img data-b="${k}" data-e="${e}" data-g="${g||0}" class="spr ${e===0?'ovo':''}" src="${sprite(k,e,g).url}" alt="${esc(alt)}">`;
/* icones 8x8 e insignias */
const bits=(s,cores,n)=>{const c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d');s.split('/').forEach((l,y)=>[...l].forEach((v,x)=>{if(v!=='.'){q.fillStyle=cores[v];q.fillRect(x,y,1,1)}}));return c.toDataURL()};
const IC={hoje:'kk....kk/krk..krk/.krkkrk./..krrk../..krrk../.krkkrk./krk..krk/kk....kk',semana:'k.k..k.k/kkkkkkkk/krrrrrrk/kwwwwwwk/kwkwkwwk/kwwwwwwk/kwkwkkwk/kkkkkkkk',comida:'..ww.ww./.wwwwww./kkkkkkkk/krrrrrrk/krrrrrrk/.krrrrk./..kkkk../........',time:'.kk..kk./krrkkrrk/krrrrrrk/krwrrwrk/krkrrkrk/krrkkrrk/.krrrrk./..kkkk..',jornada:'kk....../krrrrkk./krrrrrrk/krrrrkk./kkkkk.../k......./k......./k.......'};
for(const k in IC)IC[k]=bits(IC[k],{k:INK,r:'#e8423f',w:'#ffffff'},8);
const INS=[['Maré','#2a9fe0'],['Sirene','#e8423f'],['Leão','#f0a020'],['Cofre','#7d8aa5'],['Cipó','#3fa856'],['Fogueira','#ff7a2e'],['Geada','#7fd6ee'],['Ventania','#54c2b0'],['Ipê','#ffcf3f'],['Trovão','#8d62dd'],['Rocha','#a8744e'],['Estrela','#ff6fa5']];
const FORM=['...kkkk.../..kccccc k../.kcwcccck./kcwcccccdk/kccccccddk/kccccccddk/.kccccddk./..kcdddk../...kkkk...',
'....kk..../...kcck.../..kcwcck../.kcwccccck/kccccccddk/.kccccddk./..kccddk../...kddk.../....kk....',
'kkkkkkkkkk/kcwwcccddk/kcwccccddk/kccccccddk/kccccccddk/.kccccddk./..kccddk../...kddk.../....kk....',
'....kk..../...kcwk.../kkkkccckkk/kcwcccccdk/.kccccddk./..kcccdk../.kcckkcdk./.kck..kdk./.kk....kk.'];
FORM[0]='...kkkk.../..kccccck./.kcwccccdk/.kwcccccdk/.kccccccdk/.kcccccddk/..kccccdk./...kcddk../....kkk...';
const insig=i=>bits(FORM[i%4],{k:INK,c:INS[i][1],w:'#ffffff',d:esc2(INS[i][1],.72)},10);

/* ---------- regras ---------- */
const KIND={estudo:{n:'Estudo',b:'cor',cor:'#3f6fd8'},natacao:{n:'Natação',b:'cap',cor:'#35b6e6'},muay:{n:'Muay thai',b:'tam',cor:'#e8423f'},forca:{n:'Musculação',b:'tat',cor:'#7d8aa5'},agua:{n:'Água',b:'sap',cor:'#58c24a'},comida:{n:'Comida',b:'qua',cor:'#d17d42'},sono:{n:'Sono',b:'pre',cor:'#8d62dd'},outro:{n:'Outro',cor:'#ffcf3f'}};
const TREINO=['natacao','muay','forca'];
const REFS=[['cafe','Café da manhã'],['almoco','Almoço'],['lanche','Lanche'],['jantar','Jantar'],['ceia','Ceia']];
const HPSEM=850;
/* rotina de exemplo; a sua fica no banco de dados */
const DEFAG=()=>{let i=0;const x=(kind,t,time,days,dur=60,opt=false)=>({id:'a'+(++i),kind,t,time,days,dur,opt});const T=[0,1,2,3,4,5,6];
 const L=()=>[x('comida','Café da manhã','07:30',T,25),x('estudo','Bloco 1','08:30',T),x('estudo','Bloco 2','09:40',T),x('comida','Almoço','12:30',T,60),x('estudo','Bloco 3','14:00',T),x('comida','Lanche','16:30',T,20),x('muay','Muay thai','18:00',[1,3]),x('natacao','Natação','18:00',[2,4]),x('forca','Musculação','18:00',[5],50),x('comida','Jantar','20:00',T,40),x('comida','Ceia','22:00',T,15),x('sono','Dormir','23:00',T,0)];
 return{ferias:L(),normal:L()}};
const turmas=()=>(cfg().grade||[]).map(g=>[g.k,g.n,g.h,g.d]);
/* um check-in por dia: tudo na mesma ida, com no maximo 45 min entre uma coisa e outra */
const FOLGA=45,mn=h=>h?+h.slice(0,2)*60+ +h.slice(3):null,hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const ida=(L,d)=>L.filter(i=>TREINO.includes(i.kind)&&i.days.includes(d)).sort((a,b)=>(mn(a.time)??1e4)-(mn(b.time)??1e4));
const emenda=(a,b)=>{const g=mn(b.time)-(mn(a.time)+(+a.dur||60));return g>=0&&g<=FOLGA};
const cabe=L=>L.every((x,i)=>!x.time||!i||!L[i-1].time||emenda(L[i-1],x));
const seq=L=>L.map(i=>i.t+(i.time?' '+i.time:'')).join(', depois ');
const DEFMAR=[{id:'m0',d:FIM,t:'Chegada: fim da jornada'}];
const S={cfg:{},days:{},pronto:false,modo:'espera'};
let dia=hoje(),aba='hoje',perfilAg=null,lider=null;
const cfg=()=>({meta:3,focos:'',idade:25,atv:1.6,plano:'fases',...S.cfg,agenda:S.cfg.agenda||DEFAG(),marcos:S.cfg.marcos||DEFMAR});
const day=d=>S.days[d]||{};
const perfilDe=d=>d<=(cfg().ferias||'')?'ferias':'normal';
const agendaDe=d=>cfg().agenda[perfilDe(d)].filter(i=>i.days.includes(dt(d).getDay())).sort((a,b)=>(a.time||'99')<(b.time||'99')?-1:1);
const treinosDe=d=>[...new Set(agendaDe(d).filter(i=>!i.opt).map(i=>i.kind).filter(k=>TREINO.includes(k)))];
const nEst=D=>Object.values(D.e||{}).filter(Boolean).length;
const nRef=D=>Object.values(D.ref||{}).filter(Boolean).length;
const pesoEm=d=>{let p=null,q='';for(const k in S.days)if(S.days[k].kg&&k<=d&&k>q){q=k;p=S.days[k].kg}return p||cfg().kg||null};
const metaAgua=d=>{const k=pesoEm(d);if(!k)return 2500;return Math.min(4000,Math.round((k*35+treinosDe(d).length*400)/250)*250)};
function metas(d){const D=day(d),c=cfg(),m=[{k:'estudo',ok:nEst(D)>=(D.leve?1:c.meta)},{k:'agua',ok:(D.agua||0)>=metaAgua(d)},{k:'comida',ok:nRef(D)>=(D.leve?3:4)},{k:'sono',ok:!!D.sono}];
 if(!D.leve)for(const t of treinosDe(d))m.push({k:t,ok:!!D.tr?.[t]});return m}
const nota=d=>{const m=metas(d);return m.filter(x=>x.ok).length/m.length};
function xp(d){const D=S.days[d];if(!D)return 0;let x=Math.min(6,nEst(D))*20+nRef(D)*6+(D.sono?10:0)+TREINO.filter(t=>D.tr?.[t]).length*40+Math.min(5,(D.ex||[]).filter(e=>e.ok).length)*10;if((D.agua||0)>=metaAgua(d))x+=15;if(!D.leve&&nota(d)===1)x+=25;return x}
const semDe=d=>Math.floor(diff(SEM0,d)/7);
const xpSem=n=>{let s=0;for(let i=0;i<7;i++)s+=xp(add(SEM0,n*7+i));return s};
const NSEM=semDe(FIM)+1,WILD=['onc','ara','jac','bot','mic','gua','tuc','car'];
const selv=n=>({k:WILD[((n%8)+8)%8],g:Math.floor(Math.max(0,n)/8)*50});
const conta=k=>{let n=0;for(const d in S.days){if(TREINO.includes(k))n+=S.days[d].tr?.[k]?1:0;else n+=metas(d).find(m=>m.k===k)?.ok?1:0}return n};
const LIM=k=>TREINO.includes(k)?[1,10,40]:[1,15,60];
const est=k=>{const n=conta(k);return Math.max(demo()?1:0,LIM(k).filter(l=>n>=l).length)};
function sequencia(){let n=0,falta={},d=hoje();if(nota(d)<.6)d=add(d,-1);
 for(;S.days[d]||falta[semDe(d)]===undefined;d=add(d,-1)){if(d<SEM0)break;if(S.days[d]&&nota(d)>=.6)n++;else{const s=semDe(d);if(falta[s])break;falta[s]=1;if(!Object.keys(S.days).some(k=>k<d))break}}return n}
function insigniaMes(m){const pre=`2027-${String(m+1).padStart(2,'0')}-`,tot=new Date(2027,m+1,0).getDate();let ini=m===0?4:1,b=0,q=0;for(let i=ini;i<=tot;i++){q++;const d=pre+String(i).padStart(2,'0');if(S.days[d]&&nota(d)>=.6)b++}return{b,alvo:Math.ceil(q*.7),ok:b>=Math.ceil(q*.7)}}
const focosDe=d=>{const f=cfg().focos.split(',').map(s=>s.trim()).filter(Boolean);if(f.length)return[0,1,2,3,4,5].map(i=>f[i%f.length]);
 const p=(cfg().fases||[]).find(p=>d<=p.ate);return[0,1,2,3,4,5].map(i=>p?.f[i]||'Livre')};

/* ---------- comida: valores por 100 g (kcal, prot, carb, gord), aproximados ---------- */
const F={ovo:['Ovo',146,13.3,.6,9.5,50,'un'],pao:['Pão francês',300,8,58.6,3.1,50,'un'],queijo:['Queijo minas',264,17.4,3.2,20.2],mamao:['Mamão',40,.5,10.4,.1],aveia:['Aveia',394,13.9,66.6,8.5],banana:['Banana',98,1.3,26,.1,85,'un'],iog:['Iogurte natural',51,4.1,1.9,3],whey:['Whey',400,80,8,6],leite:['Leite desnatado (ml)',35,3.4,4.9,.2],cuscuz:['Cuscuz de milho pronto',113,2.2,25.3,.7],tap:['Goma de tapioca',240,0,60,0],frango:['Frango grelhado ou desfiado',159,32,0,2.5],arroz:['Arroz cozido',128,2.5,28.1,.2],feijao:['Feijão cozido',76,4.8,13.6,.5],salada:['Salada à vontade',20,1.2,4,.2],azeite:['Azeite',884,0,0,100],patinho:['Patinho moído ou bife',219,35.9,0,7.3],macarrao:['Macarrão cozido',158,5.8,30.9,.9],peixe:['Tilápia grelhada',128,26,0,2.7],batata:['Batata-doce cozida',77,.6,18.4,.1],mandioca:['Mandioca cozida',125,.6,30.1,.3],atum:['Atum em água',116,26,0,1],amend:['Pasta de amendoim',588,25,20,50],cast:['Castanhas ou amendoim',600,20,16,50],maca:['Maçã',56,.3,15.2,0,130,'un'],leg:['Legumes cozidos',35,2,6.5,.4]};
const CRU={arroz:.4,feijao:.45,frango:1.35,macarrao:.45,patinho:1.35,peixe:1.25,cuscuz:.4};
const M={cafe:[['Ovos com pão e mamão',{ovo:'150p',pao:'50c',mamao:'150f'}],['Cuscuz com ovos e queijo',{cuscuz:'150c',ovo:'100p',queijo:'30f'}],['Mingau de aveia com whey',{aveia:'50c',leite:'250f',whey:'30p',banana:'85f'}],['Tapioca com frango',{tap:'70c',frango:'80p',queijo:'30f'}]],
almoco:[['Frango, arroz e feijão',{frango:'150p',arroz:'150c',feijao:'100f',salada:'100f',azeite:'5f'}],['Carne moída com macarrão',{patinho:'130p',macarrao:'180c',leg:'100f',azeite:'5f'}],['Tilápia, arroz e feijão',{peixe:'180p',arroz:'150c',feijao:'100f',salada:'100f',azeite:'5f'}],['Bife, mandioca e salada',{patinho:'130p',mandioca:'160c',salada:'150f',azeite:'5f'}]],
lanche:[['Vitamina de banana com whey',{whey:'30p',leite:'250f',banana:'85f',aveia:'20c'}],['Sanduíche de atum',{pao:'50c',atum:'80p',salada:'50f'}],['Iogurte, maçã e amendoim',{iog:'200f',maca:'130f',amend:'15f',aveia:'20c'}]],
jantar:[['Omelete com arroz e feijão',{ovo:'150p',arroz:'100c',feijao:'80f',leg:'100f'}],['Frango com batata-doce',{frango:'130p',batata:'220c',leg:'120f',azeite:'5f'}],['Bife com arroz e legumes',{patinho:'120p',arroz:'130c',leg:'120f',azeite:'5f'}],['Tilápia com mandioca',{peixe:'170p',mandioca:'140c',salada:'120f',azeite:'5f'}]],
ceia:[['Iogurte com banana',{iog:'170f',banana:'85f'}],['Ovo cozido e maçã',{ovo:'50p',maca:'130f'}],['Leite com aveia',{leite:'250f',aveia:'25c'}],['Queijo com mamão',{queijo:'40f',mamao:'150f'}]]};
const FASES=[['Secar',12,-250,'Um pouco abaixo do gasto. É aqui que a barriga cede.'],['Firmar',12,0,'Comendo o que gasta. O corpo troca gordura por músculo devagar.'],['Crescer',28,200,'Um pouco acima do gasto, para subir de peso com músculo.']];
function alvo(d){const c=cfg(),kg=pesoEm(d);if(!kg||!c.alt)return null;const m=c.alt/100,imc=kg/m/m,tmb=10*kg+6.25*c.alt-5*c.idade+5,gasto=tmb*c.atv,s=Math.floor(Math.max(0,diff(INI,d))/7),f=s<12?0:s<24?1:2,sem=s-[0,12,24][f]+1;
 let dl=c.plano==='fases'?FASES[f][2]:c.plano==='corte'?-.12*gasto:0,aviso='';if(imc<20&&dl<0){dl=0;aviso='Com esse peso e altura não faz sentido cortar calorias. O cardápio fica em manutenção, com foco em ganhar músculo.'}
 const kcal=Math.max(gasto+dl,tmb*1.1,1600),ref=imc>27?27*m*m+.25*(kg-27*m*m):kg;
 return{kcal:Math.round(kcal/10)*10,prot:Math.round(ref*2/5)*5,gord:ref*.8,gasto:Math.round(gasto/10)*10,f,sem,aviso}}
const opc=(d,r)=>{const v=day(d).menu?.[r];if(Number.isInteger(v)&&M[r][v])return v;const i=REFS.findIndex(x=>x[0]===r);return(dt(d).getDay()+i)%M[r].length};
function cardapio(d){let C=conta4(d,0,5);if(C.A){const alv=C.A.gord;let az=5,ca=0;for(let i=0;i<30&&C.tot[3]<alv-3;i++){if(az<10)az+=5;else if(ca<30)ca+=5;else if(az<15)az+=5;else break;C=conta4(d,ca,az)}}return C}
function conta4(d,ca,az){const its=[];for(const[r]of REFS){const o=M[r][opc(d,r)];for(const f in o[1]){its.push({r,f,g:parseInt(o[1][f]),t:o[1][f].slice(-1)});if(f==='azeite')its.at(-1).g=az}}
 if(ca)its.push({r:'ceia',f:'cast',g:ca,t:'f'});
 const A=alvo(d);let a=1,b=1;if(A){const s=(t,j)=>its.filter(i=>i.t===t).reduce((q,i)=>q+i.g*F[i.f][j]/100,0);
  const Kp=s('p',1),Kc=s('c',1),K=A.kcal-s('f',1),Pp=s('p',2),Pc=s('c',2),P=A.prot-s('f',2),D=Pp*Kc-Pc*Kp;a=(P*Kc-Pc*K)/D;a=Math.max(.5,Math.min(2,a));b=(K-a*Kp)/Kc;b=Math.max(.3,Math.min(3.2,b))}
 const tot=[0,0,0,0];for(const i of its){const u=F[i.f][5],p=i.f==='pao'?25:u||(i.g<40?5:10);let g=i.t==='p'?i.g*a:i.t==='c'?i.g*b:i.g;i.g=i.t==='f'?i.g:Math.max(p,Math.round(g/p)*p);for(let j=0;j<4;j++)tot[j]+=i.g*F[i.f][j+1]/100}
 return{its,tot,A}}
const qtd=i=>{const u=F[i.f][5];if(u){const n=i.g/u;return (n===.5?'½':String(n).replace('.5','½').replace(/^0½/,'½'))+' un'}return i.f==='leite'?i.g+' ml':i.g+' g'};

/* ---------- salvar ---------- */
let ses=null;const fila={},sujo=new Set();
function sync(t){$('#sync').textContent=(demo()&&S.modo==='nuvem'?'Prévia. ':'')+t}
async function grava(id){if(S.modo!=='nuvem'){sync('Demonstração, nada é salvo');return}
 sujo.add(id);if(fila[id])return;fila[id]=true;sync('Salvando…');
 while(sujo.has(id)){sujo.delete(id);const v=JSON.parse(JSON.stringify(id==='cfg'?S.cfg:S.days[id.slice(2)]||{}));
  try{await ses.gravar(id,v)}catch(e){fila[id]=false;sync(Nuvem.explica(e));return}}
 fila[id]=false;if(!Object.values(fila).some(Boolean))sync(ses.estado())}
const mudaCfg=o=>{if(!S.pronto)return;S.cfg={...S.cfg,...o};grava('cfg');render()};
function muda(fn,kind){if(!S.pronto){diz('Calma, ainda estou carregando o seu progresso.');return}
 const n=semDe(dia),ax=xpSem(n),ant=Object.keys(KIND).filter(k=>KIND[k].b).map(k=>[k,est(k)]),nt=nota(dia),ma=metas(dia).filter(m=>m.ok).map(m=>m.k),ii=INS.map((_,m)=>insigniaMes(m).ok);
 const D=JSON.parse(JSON.stringify(day(dia)));fn(D);S.days={...S.days,[dia]:D};if(!demo())grava('d-'+dia);
 if(kind&&KIND[kind]?.b)lider=kind;const g=xpSem(n)-ax;render();
 if(g>0){golpe(g,kind||'outro');diz(frase(kind,g));for(const m of metas(dia))if(m.ok&&!ma.includes(m.k))document.querySelector(`[data-m="${TREINO.includes(m.k)?'treino':m.k}"]`)?.classList.add('pop')}
 if(ax<HPSEM&&xpSem(n)>=HPSEM){const w=selv(n);festa({tipo:'cap',k:w.k,g:w.g,t0:'Ele parou de lutar…',t:`${SP[w.k].n} capturado!`,s:'Entrou no álbum e agora vive no acampamento. O que você fizer até domingo ainda soma.'})}
 for(const[k,e]of ant)if(est(k)>e){const v=est(k),b=KIND[k].b;festa({tipo:'evo',k:b,de:e,pra:v,t0:e?'O que está acontecendo?':'O ovo está se mexendo…',t:e?`${SP[b].n} evoluiu!`:`Nasceu: ${SP[b].n}!`,s:e===0?`${KIND[k].n} agora tem um parceiro no time.`:v===2?'Cresceu. Próxima parada: a forma final.':'Forma final, com coroa e capa.'})}
 const mi=INS.findIndex((x,m)=>!ii[m]&&insigniaMes(m).ok);if(mi>=0)festa({tipo:'ins',i:mi,t0:'Algo está brilhando…',t:`Insígnia ${INS[mi][0]}!`,s:`Você fechou ${MES[mi]} com pelo menos 70% de dias bons.`});
 if(nt<1&&nota(dia)===1)festa({tipo:'dia',t0:'Olha quem veio comemorar',t:D.leve?'Dia leve cumprido!':'Dia perfeito!',s:D.leve?'Dia difícil também conta. A sequência continua.':'Todas as metas do dia batidas: 25 XP de bônus.'})}

/* ---------- falas ---------- */
const FR={estudo:['Corujuris fechou o livro na cara do adversário!','Mais um bloco no bolso. A banca que lute.','Página virada, dano causado.'],natacao:['Capibolha mandou um jato de cloro!','Braçada, respira, braçada.'],muay:['Tamandai acertou uma joelhada!','Oss! Que caneleira foi essa.'],forca:['Tatuferro largou o halter no pé do bicho!'],agua:['Pingosapo está hidratado e perigoso.','Meta de água batida!'],comida:['Quatigela raspou o prato.','Refeição no plano. Segue o jogo.'],sono:['Soneguiça acordou com energia. Raridade.'],outro:['Missão extra concluída!']};
const frase=(k,g)=>{const f=FR[k]||FR.outro;return f[Math.floor(Math.random()*f.length)]+(g?` ${g} de dano.`:'')};
let texto='',letra=0;const diz=t=>{texto=t;letra=0;$('#falasr').textContent=t;if(calmo.matches)$('#fala').textContent=t};
function humor(){const h=new Date().getHours(),t=hoje();if(demo()){const n=diff(real(),INI);return`${n===1?'Falta 1 dia':`Faltam ${n} dias`} para a largada. Isto é uma prévia: toque nos bichos, no chão e nas metas à vontade.`}const f=metas(t).filter(m=>!m.ok);if(day(t).leve)return'Modo leve ligado. Um bloco de estudo, água, três refeições e cama.';if(!f.length)return'Tudo feito por hoje. Vai descansar sem culpa.';if(nota(t)>=.6)return'O dia já conta para a sequência. O que vier agora é lucro.';if(h<11)return'Bom dia! O primeiro bloco de estudo é o golpe mais forte da manhã.';if(h<18)return`Faltam: ${f.map(m=>KIND[m.k].n.toLowerCase()).join(', ')}.`;return'Ainda dá tempo. Se o dia foi pesado, liga o modo leve e salva a sequência.'}

/* ---------- som 8-bit (opcional) ---------- */
let somOn=!!ls.get('rota27som'),ac=null;
const NOTAS={ok:[[660,.05],[880,.07]],hit:[[180,.04],[120,.08]],evo:[[392,.1],[494,.1],[587,.1],[784,.22]],cap:[[523,.09],[659,.09],[784,.09],[1047,.25]],oi:[[740,.05],[988,.08]]};
function som(n){if(!somOn)return;try{ac=ac||new AudioContext();ac.resume();let t=ac.currentTime+.01;for(const[f,d]of NOTAS[n]){const o=ac.createOscillator(),g=ac.createGain();o.type='square';o.frequency.value=f;g.gain.setValueAtTime(.05,t);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);t+=d}}catch{}}

let mov=ls.get('fxmov');
function aplicaMov(){document.documentElement.classList.toggle('calmo',calmo.matches);$('#bmov').textContent='Movimento: '+(calmo.matches?'não':'sim');$('#aviso').hidden=!(calmo.matches&&mov===null);$('main').style.transform='';if(I.w){quadro();quadroPasseio()}paisagem()}
function mudaMov(v){mov=v;ls.set('fxmov',v);aplicaMov();if(S.pronto&&S.modo==='nuvem'){S.cfg={...S.cfg,mov:v};grava('cfg')}}
/* tema claro e escuro */
const escuro=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const SOL=bits('...k..k./.k.yy.../..yyyyk./.yyyyyy./.yyyyyy./k.yyyy../...yy.k./.k..k...',{k:'#f0a020',y:'#ffcf3f'},8),LUA=bits('..kkk.../.kwwk.../kwwk..../kwwk..../kwwwk..k/.kwwwkwk/..kwwwk./...kkk..',{k:INK,w:'#ffcf3f'},8);
function aplicaTema(){const e=escuro();$('#btema').innerHTML=`<img class="spr" src="${e?SOL:LUA}" alt="">`;$('#btema').setAttribute('aria-label',e?'Mudar para o tema claro':'Mudar para o tema escuro');$('#btema').title=e?'Tema claro':'Tema escuro';$$('meta[name=theme-color]').forEach(m=>{m.removeAttribute('media');m.content=e?'#0c3a42':'#8fd8e6'});paisagem()}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>aplicaTema());
/* data e hora */
function relogio(){const d=new Date(),z=n=>String(n).padStart(2,'0');$('#relogio b').textContent=`${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;$('#relogio span').textContent=`${D3[d.getDay()].toLowerCase()}, ${d.getDate()} ${MES[d.getMonth()].toLowerCase()} ${d.getFullYear()}`}
relogio();setInterval(relogio,1000);

/* ---------- motor de animacao: 30 quadros por segundo, tela de 104x66 ---------- */
const LW=104,LH=66,sistemaCalmo=matchMedia('(prefers-reduced-motion:reduce)'),calmo={get matches(){return mov==='n'||mov!=='s'&&sistemaCalmo.matches}},cv=$('#cv'),q=cv.getContext('2d'),mini=$('#mini'),mq=mini.querySelector('canvas').getContext('2d');
const rnd=(a,b)=>a+Math.random()*(b-a),um=a=>a[Math.floor(Math.random()*a.length)];
const fig=(s,c)=>{const l=s.split('/'),k=document.createElement('canvas');k.width=Math.max(...l.map(x=>x.length));k.height=l.length;const x=k.getContext('2d');l.forEach((r,y)=>[...r].forEach((v,i)=>{if(v!=='.'){x.fillStyle=c[v];x.fillRect(i,y,1,1)}}));return k};
const PC={k:INK,w:'#fff',b:'#3f6fd8',a:'#3aa7ec',r:'#e8423f',y:'#ffcf3f',g:'#58c24a',z:'#cfd8ff',o:'#d17d42'};
const FG={livro:fig('kkkkkkk/kbbbbbk/kbwwwbk/kbbbbbk/kbbbbbk/kwwwwwk/kkkkkkk',PC),gota:fig('..k../.kak./kawak/kaaak/.kkk.',PC),maca:fig('...k.../.kkgkk./krrrrrk/krwrrrk/krrrrrk/.krrrk./..kkk..',PC),pao:fig('.kkkkkk./kooooook/kowowook/kooooook/.kkkkkk.',PC),estrela:fig('...y.../..yyy../yyyyyyy/.yyyyy./.yy.yy./yy...yy',PC),zz:fig('kkkkkk/kzzzzk/kkkzkk/kkzkkk/kzzzzk/kkkkkk',PC),halter:fig('kkkk.......kkkk/krrk.......krrk/krrkkkkkkkkkrrk/krrkwwwwwwwkrrk/krrkkkkkkkkkrrk/krrk.......krrk/kkkk.......kkkk',PC),amor:fig('.rr.rr./rrrrrrr/rrrrrrr/.rrrrr./..rrr../...r...',PC),ai:fig('.rr./.rr./.rr./..../.rr.',PC),nota:fig('..kkk/..k.k/..k../kkk../kkk..',PC),dorme:fig('kkkk/..k./.k../kkkk',PC)};
const GOLPE={estudo:['livro',4],agua:['gota',9],comida:['maca',5],sono:['zz',4],outro:['estrela',5]};
/* o que flutua no ar, conforme o bicho da semana */
const AR={onc:['#7ed06a','#f2a93b'],ara:['#e5392f','#2f6fe0','#ffcf3f'],jac:['#bfe9ff'],bot:['#ffd0de','#ffffff'],mic:['#ffcf3f','#ff9a2e'],gua:['#e8c48a','#df6f30'],tuc:['#ffb5cf','#ffffff'],car:['#d8f4ff','#8cc4f2']};
const mudo={};const chapado=(c,cor,id)=>{id+=cor;if(mudo[id])return mudo[id];const k=document.createElement('canvas');k.width=c.width;k.height=c.height;const x=k.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=cor;x.fillRect(0,0,k.width,k.height);return mudo[id]=k};
const par={x:0,y:0,ax:0,ay:0,m:0};
let tq=40,origem=null,hpChave='',hpVis=null,aguaVis=0,I={},fx=[],golpes=[],G=null,voo=0,treme=0,miniAte=0,espera=[];
const A={x:9,tx:9,z:0,vz:0,dx:0,dy:0,em:null},B={x:72,y:15,z:0,vz:0,dx:0,sh:0,fl:0,em:null};
function infoCena(){const n=Math.max(0,semDe(dia)),w=selv(n),x=xpSem(n);I={n,w,hp:Math.max(0,HPSEM-x),e:Object.fromEntries(Object.keys(KIND).filter(k=>KIND[k].b).map(k=>[k,est(k)]))};if(hpVis===null||hpVis<I.hp||calmo.matches)hpVis=I.hp}
function vida(){const e=$('#hpw i');if(!e)return;const v=Math.round(hpVis);e.style.width=v/HPSEM*100+'%';e.style.background=v<HPSEM*.25?'#e8423f':v<HPSEM*.5?'#f0a020':'#2f9e4f';$('#hpw span').textContent=v?`Vida ${v}/${HPSEM}`:'Capturado!'}
const solta=(o)=>{if(fx.length<160)fx.push({vx:0,vy:0,g:0,l:20,s:1,...o})};
const estouro=(x,y,n,cs,f=2.2)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=rnd(.6,f);solta({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-.6,g:.12,l:rnd(10,22),c:um(cs),s:Math.random()<.4?2:1})}};
const emote=(o,f,l=40)=>{o.em={f,l}};
const pulo=(o,v=2.4)=>{if(o.z<=0)o.vz=v};

function ceu(R,W,H,hz,t){const h=new Date().getHours(),p=h>=5&&h<17?0:h>=17&&h<19?1:2,C=[['#6fcbf2','#a4e2f9','#d8f5fd','#78b6cd','#4a8fae','#3f9fd0','#86d873','#5cb551'],['#ff9266','#ffb97a','#ffe1a0','#b56f82','#7d4a68','#e58a7a','#93c462','#6d9c48'],['#18204a','#26356c','#3a4f8e','#26355f','#141f42','#2b4c8a','#347f5d','#245f47']][p];
 const a=Math.round(hz*.36),b=Math.round(hz*.66);R(C[0],0,0,W,a);R(C[1],0,a,W,b-a);R(C[2],0,b,W,H);for(let x=0;x<W;x+=2){R(C[1],x,a-1,1,1);R(C[2],x,b-1,1,1);R(C[1],x+1,a-3,x%4?1:0,1)}
 const sx=Math.round(W*.6-par.x*1.5),sy=p===1?Math.round(hz*.5):9,cs=p===2?'#fdf6d8':p===1?'#fff0b8':'#fff6b0';R(cs,sx-3,sy-5,7,11);R(cs,sx-5,sy-3,11,7);R(cs,sx-4,sy-4,9,9);if(p===2){R(C[0],sx,sy-4,5,5);for(let i=0;i<W/5;i++){const x=(i*37+11)%W,y=(i*17+3)%(b-2);if((t+i*13)%70>9)R('#fff',x,y,1,1)}}
 else for(let i=0;i<Math.ceil(W/52);i++){const x=((t*(.06+i%2*.03)+i*52)%(W+24))-20,y=6+(i*7)%12;R('#fff',x,y+2,14,3);R('#fff',x+3,y,6,3);R(C[1],x+2,y+5,10,1)}
 return{C,p}}
function fundo(){const R=(c,x,y,w,h)=>{q.fillStyle=c;q.fillRect(Math.round(x),Math.round(y),w,h)},{C,p}=ceu(R,LW,LH,38,tq),l1=Math.round(par.x*2),l2=Math.round(par.x*5),l3=Math.round(par.x*7);
 for(let x=0;x<LW;x++){const a=Math.max(0,9-Math.abs(x+l1-15)*.45),b=Math.max(0,6-Math.abs(x+l1-36)*.3);R(C[3],x,38-Math.max(a,b,2),1,12);const u=(x+l2-55)/8,v=(x+l2-70)/9,c=Math.max(Math.abs(u)<1?18*Math.sqrt(1-u**2):0,Math.abs(v)<1?10*Math.sqrt(1-v**2):0);if(c)R(C[4],x,39-c,1,Math.ceil(c)+2)}
 /* bondinho */
 const bt=(Math.sin(tq/140)+1)/2,xa=36-l1,xb=53-l2,bx=xa+bt*(xb-xa),by=31-bt*9;for(let x=xa;x<=xb;x++)R(p===2?'#8a97c4':'#33415e',x,31-(x-xa)/(xb-xa)*9,1,1);R('#e8423f',bx-1,by+1,4,3);R(p===2?'#ffe58a':'#fff',bx,by+2,2,1);
 R(C[5],0,38,LW,6);for(let y=0;y<3;y++)for(let x=((tq>>3)*(y%2?1:-1)+y*5)%9-9;x<LW;x+=9)R('#ffffffb0',x,39+y*2,3,1);
 R(C[6],0,44,LW,22);R('#f3e3a6',0,44,LW,1);for(let i=0;i<20;i++){const x=(((i*23+5-l3)%LW)+LW)%LW,y=47+(i*11)%18,v=((tq>>4)+i)%4===0?1:0;R(C[7],x+v,y,1,2);R(C[7],x+2,y+1,1,1)}
 if(p!==2)for(let i=0;i<2;i++){const x=(tq*.35+i*46)%(LW+20)-10,y=10+i*5+Math.sin(tq/18+i)*2,f=(tq>>3)%2;R(INK,x,y,1,1);R(INK,x-1,y-f,1,1);R(INK,x+1,y-f,1,1);R(INK,x-2,y-(f?0:1),1,1);R(INK,x+2,y-(f?0:1),1,1)}
 const plat=(cx,cy,w)=>{for(let i=-3;i<=3;i++){const l=Math.round(w*Math.sqrt(1-(i/3.6)**2));R(i>1?C[7]:p===2?'#4a9a70':'#bdeb94',cx-l,cy+i,l*2,1)}};plat(B.x+11,B.y+19,17);
 return R}
/* desenha com respiro, piscada, sombra e achatamento */
function bicho(c,k,e,g,x,y,z,t,o={}){const pis=!o.sil&&e&&(t%97<4||t%97>8&&t%97<11),s=sprite(k,e,g,pis?'z':'');let im=s.c;if(o.sil)im=chapado(im,o.sil,k+e+g);const ar=!e?0:(t>>4)%2,tr=!e&&(t%80)<12?((t>>1)%2?1:-1):0;
 c.fillStyle='#0000002e';const w=Math.max(6,16-Math.round(z/3));c.fillRect(Math.round(x+11-w/2),Math.round(y+19),w,2);
 x=Math.round(x+tr);y=Math.round(y-z);if(ar&&z<=0)c.drawImage(im,x,y+1,22,19);else c.drawImage(im,x,y);return y}
function balao(c,o,x,y){if(!o.em)return;const f=FG[o.em.f],w=f.width+4,h=f.height+4;x=Math.round(x+16);y=Math.round(Math.max(0,y-6)-(o.em.l>34?0:1));c.fillStyle=INK;c.fillRect(x-1,y-1,w+2,h+2);c.fillStyle='#fff';c.fillRect(x,y,w,h);c.fillRect(x+1,y+h,2,2);c.drawImage(f,x+2,y+2);if(--o.em.l<=0)o.em=null}

function impacto(){const x=B.x+11,y=B.y+10,cs={agua:['#3aa7ec','#bfe9ff'],natacao:['#35b6e6','#fff'],comida:['#e8423f','#ffcf3f'],sono:['#cfd8ff','#8d62dd']}[G.k]||['#ffcf3f','#fff','#e8423f'];B.fl=4;B.sh=10;treme=7;pulo(B,G.k==='sono'?0:2);estouro(x,y,18,cs);if(G.g){for(const alvo of[$('#palco'),mini]){const e=document.createElement('div');e.className='dano';e.textContent='-'+G.g;alvo.append(e);setTimeout(()=>e.remove(),1000)}}G.hit=1;som('hit');emote(B,G.k==='sono'?'dorme':'ai',36)}
function golpear(){if(!G){if(!golpes.length)return;G={...golpes.shift(),t:0};if(aba==='hoje'){const r=$('#palco').getBoundingClientRect();if(r.bottom<110||r.top>innerHeight-120)abreMini()}else abreMini()}
 const t=++G.t,k=G.k,ax=A.x+11,ay=38,bx=B.x+11,by=B.y+10;
 if(t<8)A.dx=-Math.round(t/2);
 if(k==='muay'||k==='forca'&&0){if(t>=8&&t<=17){const u=(t-8)/9;A.dx=(bx-22-A.x)*u;A.dy=(B.y+2-34)*u-Math.sin(u*3.14)*10;solta({x:ax+A.dx,y:ay+A.dy,c:'#fff',l:6,s:2})}if(t===17)impacto();if(t>22){A.dx*=.78;A.dy*=.78}}
 else if(k==='natacao'){if(t>=8&&t<=22){const u=(t-8)/14;A.dx=0;for(let i=0;i<9;i++)solta({x:ax+(bx-ax)*u-i*2+rnd(-1,1),y:ay+(by-ay)*u+Math.cos(i/2)*5-4,c:um(['#35b6e6','#8fe0ff','#fff','#2a86c9']),l:7,s:i<4?3:2,vy:.3})}if(t===22)impacto()}
 else if(k==='forca'){if(t===8){pulo(A,3.2);A.dx=0;solta({x:bx-7,y:-10,vy:1.1,g:.2,l:14,f:'halter'})}if(t===22)impacto()}
 else{const[f,n]=GOLPE[k]||GOLPE.outro;if(t===8){A.dx=2;pulo(A,1.8)}if(t>=8&&t<8+n*2&&t%2===0){const T=14;solta({x:ax,y:ay-6,vx:(bx-ax+rnd(-3,3))/T,vy:(by-ay+rnd(-3,3))/T-.12*T/2-.6,g:.12+1.2/T*.5,l:T,f:k==='comida'&&t%4?'pao':f})}if(t===22)impacto()}
 if(t>26&&k!=='muay')A.dx=0;
 if(t>=42||golpes.length>1&&t>=28){A.dx=A.dy=0;G=null}}
function passo(){tq++;
 for(const o of[A,B])if(o.vz||o.z>0){o.z+=o.vz;o.vz-=.32;if(o.z<=0){o.z=0;o.vz=0}}
 if(!G&&!golpes.length){const d=A.tx-A.x;if(Math.abs(d)>.8){A.x+=Math.sign(d)*.9;if(A.z<=0)A.vz=1.1}else if(tq%230===0&&Math.random()<.6)A.tx=rnd(3,26);
  if(tq%170===60)Math.random()<.5?pulo(B,2):emote(B,um(['nota','ai','dorme']));if(tq%260===130)emote(A,um(['amor','nota']));
  if(espera.length&&!voo&&!$('#dlg').open)abreFesta()}
 golpear();
 if(B.sh)B.sh--;if(B.fl)B.fl--;if(treme)treme--;
 if(tq%14===0){const c=AR[I.w.k];const chuva=I.w.k==='jac';if(chuva)for(let i=0;i<4;i++)solta({x:rnd(0,LW+20),y:-2,vx:-.7,vy:3.2,l:20,c:c[0],ar:1});else solta({x:rnd(0,LW),y:I.w.k==='bot'||I.w.k==='car'?LH:-2,vx:rnd(-.35,-.05),vy:I.w.k==='bot'||I.w.k==='car'?-.4:.35,l:110,c:um(c),s:Math.random()<.3?2:1,ar:1})}
 fx=fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=f.g;return--f.l>0});
 if(hpVis>I.hp&&(!G||G.hit)){hpVis=Math.max(I.hp,hpVis-Math.max(1,(hpVis-I.hp)*.12));vida()}
 if(letra<texto.length){letra+=2;$('#fala').textContent=texto.slice(0,letra)}}
function quadro(){if(!I.w)return;q.setTransform(1,0,0,1,0,0);if(treme)q.translate(treme%2?1:-1,0);fundo();const venc=I.hp<=0&&hpVis<1&&!G,k=G?(KIND[G.k].b?G.k:lider||'estudo'):lider||'estudo',b=KIND[k].b,sx=B.sh?(B.sh%4<2?1:-1):0;
 for(const f of fx)if(f.ar){q.fillStyle=f.c;q.fillRect(Math.round(f.x+Math.sin((f.l+f.y)/9)),Math.round(f.y),f.s,f.s>1?1:f.vy>2?3:1)}
 const yb=bicho(q,I.w.k,2,I.w.g,B.x+sx,B.y,B.z,tq+31,B.fl?{sil:'#fff'}:{});if(venc&&tq%40===0)emote(B,'amor',30);
 const ya=bicho(q,b,I.e[k]??1,0,A.x+A.dx,43+A.dy-1,A.z,tq);
 for(const f of fx)if(!f.ar){if(f.f){const i=FG[f.f];q.drawImage(i,Math.round(f.x-i.width/2),Math.round(f.y-i.height/2))}else{q.fillStyle=f.c;q.fillRect(Math.round(f.x),Math.round(f.y),f.s,f.s)}}
 balao(q,B,B.x-4,yb);balao(q,A,A.x+A.dx,ya);
 if(!mini.hidden)mq.drawImage(cv,0,0)}
function abreMini(){if(calmo.matches)return;mini.hidden=false;miniAte=performance.now()+2300}
function fechaMini(){mini.hidden=true}
function orbes(k,n,fim){if(calmo.matches||!origem||!origem.width){fim();return}const p=$('#palco').getBoundingClientRect(),vis=aba==='hoje'&&p.bottom>110&&p.top<innerHeight-120,d=vis?{x:p.left+p.width*.2,y:p.top+p.height*.78}:{x:innerWidth-130,y:innerHeight-150};
 for(let i=0;i<n;i++){const e=document.createElement('div');e.className='orb';e.style.background=KIND[k]?.cor||'#ffcf3f';const x=origem.left+origem.width/2+rnd(-20,20),y=origem.top+origem.height/2;e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);e.animate([{transform:'none'},{transform:`translate(${rnd(-50,50)}px,-46px)`,offset:.3},{transform:`translate(${d.x-x}px,${d.y-y}px) scale(.6)`}],{duration:430+i*35,easing:'steps(14)'}).onfinish=()=>e.remove()}
 setTimeout(fim,430)}
function golpe(g,k){if(calmo.matches){hpVis=I.hp;vida();quadro();return}origem=origem||null;voo++;orbes(k,6,()=>{voo--;golpes.push({g,k:KIND[k]?k:'outro'})});origem=null}

/* toque na cena */
const FALAW={onc:'Onçarrasca rosnou, mas foi de charme.',ara:'Ararisca repetiu tudo que você falou.',jac:'Jacamurro só abre a boca para tomar sol.',bot:'Botolico ajeitou o chapéu.',mic:'Micofaísca roubou sua caneta.',gua:'Guarábio olhou torto e pediu uma fruta.',tuc:'Tucanhão bateu o bico na sua agenda.',car:'Guaiamumu andou de lado e fingiu que não viu.'};
function cutuca(){pulo(B,2.8);emote(B,um(['ai','nota']));estouro(B.x+11,B.y+4,6,['#fff','#ffcf3f'],1.4);diz(FALAW[I.w.k]);som('oi');if(calmo.matches)quadro()}
function carinho(){pulo(A,2.8);emote(A,'amor',50);for(let i=0;i<4;i++)solta({x:A.x+rnd(4,18),y:40,vy:-.7,vx:rnd(-.3,.3),l:26,f:'amor'});const k=lider||'estudo';diz(I.e[k]?conversa(k):'O ovo tremeu. Falta pouco para nascer.');som('oi')}
function conversa(k){const D=day(dia),n=SP[KIND[k].b].n,o=metas(dia).find(m=>m.k===k)?.ok;if(o)return`${n} está orgulhoso: ${KIND[k].n.toLowerCase()} feito hoje.`;const f=Math.max(0,metaAgua(dia)-(D.agua||0));return{estudo:`${n} abriu o livro em ${focosDe(dia)[nEst(D)]||'Revisão'}. Bora?`,agua:`${n} está seco. Faltam ${nf(f)} ml.`,comida:`${n} quer saber o que tem para comer.`,sono:`${n} bocejou. Dormiu bem?`,natacao:`${n} já está de óculos na beira da piscina.`,muay:`${n} está chutando o ar sozinho.`,forca:`${n} guardou um halter para você.`}[k]}
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*LW,y=(e.clientY-r.top)/r.height*LH;if(x>B.x-3&&x<B.x+25&&y>B.y-6&&y<B.y+22)cutuca();else if(x>A.x-4&&x<A.x+26&&y>34)carinho();else if(y>42){A.tx=Math.max(1,Math.min(40,x-11));estouro(x,y,5,['#fff','#ffcf3f'],1)}else estouro(x,y,8,['#fff','#ffcf3f','#ff6fa5'],1.6)});

cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=cv.getBoundingClientRect();A.tx=Math.max(1,Math.min(26,(e.clientX-r.left)/r.width*LW-11))});

/* ---------- a tela acompanha o mouse ---------- */
let mouse={x:null,q:0};
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.q=performance.now();if(e.pointerType!=='mouse'||calmo.matches)return;par.ax=e.clientX/innerWidth*2-1;par.ay=e.clientY/innerHeight*2-1;inclina(e)},{passive:true});
document.documentElement.addEventListener('mouseleave',()=>{par.ax=par.ay=0;solto()});
let caixa=null;function solto(){if(caixa){caixa.style.transform='';caixa=null}}
function inclina(e){const c=e.target.closest?.('main .px');if(c!==caixa)solto();if(!c||c.offsetHeight>620||c.matches('.tela,.camp')||c.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;caixa=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(1000px) translateY(-3px) rotateX(${(-y*3).toFixed(1)}deg) rotateY(${(x*3).toFixed(1)}deg)`}
function passoMouse(){par.x+=(par.ax-par.x)*.14;par.y+=(par.ay-par.y)*.14;const x=Math.round(par.x*-7);if(x!==par.m){par.m=x;$('main').style.transform=x?`translateX(${x}px)`:''}}

/* paisagem de fundo, em pixels grandes */
const pc=$('#paisagem'),pq=pc.getContext('2d'),PX=5;
function paisagem(){const W=Math.ceil(innerWidth/PX),H=Math.ceil(innerHeight/PX);if(pc.width!==W||pc.height!==H){pc.width=W;pc.height=H}const e=escuro(),C=e?['#0c3a42','#114852','#0f434c','#135059','#1a5f69']:['#8fd8e6','#b0e8f1','#81cddd','#71c0d2','#5fb2c5'],R=(c,x,y,w,h)=>{pq.fillStyle=c;pq.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},s=scrollY/PX,ch=innerWidth<900?H-13:H;
 R(C[0],0,0,W,H);if(e)for(let i=0;i<W/6;i++){const x=(i*41+7)%W,y=(i*29+5)%(H*.7);if((tq+i*17)%90>14)R('#3b7d86',x-par.x*2,y-par.y,1,1)}
 for(let i=0;i<Math.ceil(W/40);i++){const x=((((i*53+tq*(.05+i%3*.03)-par.x*5)%(W+30))+W+30)%(W+30))-24,y=6+(i*31)%Math.max(20,H*.55)-par.y*2;R(C[1],x,y+3,20,4);R(C[1],x+4,y,9,4)}
 for(let x=0;x<W;x++){const a=x+par.x*7+s*.12;R(C[2],x,ch-26-Math.sin(a/19)*9-Math.sin(a/7)*2,1,60)}
 for(let x=0;x<W;x++){const a=x+par.x*13+s*.25+40;R(C[3],x,ch-13-Math.sin(a/27)*6-Math.sin(a/9)*2,1,60)}
 const o=par.x*22+s*.4;for(let i=-1;i<W/16+1;i++){const x=i*16-(((o%16)+16)%16),n=Math.abs(Math.floor(o/16)+i)%4,v=((tq>>4)+n)%5===0?1:0;R(C[4],x+5,ch-9,2,12);R(C[4],x+1+v,ch-13-n,10,7+n);R(C[4],x+3+v,ch-17-n,6,5)}R(C[4],0,ch-2,W,60)}
addEventListener('resize',()=>{paisagem();quadroPasseio()});

/* ---------- o time passeando no topo ---------- */
const ps=$('#passeio'),pz=ps.getContext('2d'),PH=30;let bando=[],PW=0;
function montaPasseio(){const ks=Object.keys(KIND).filter(k=>KIND[k].b);PW=Math.max(170,Math.ceil(ps.clientWidth/2));if(ps.width!==PW){ps.width=PW;ps.height=PH;pz.imageSmoothingEnabled=false}if(!bando.length)bando=ks.map((k,i)=>({h:k,k:KIND[k].b,x:6+i*(PW-34)/6,z:0,vz:0,tx:null,p:20+i*23,t:i*31,v:.8+(i*5%7)*.13,em:null}));for(const o of bando)o.x=Math.min(o.x,PW-23)}
function passoPasseio(){if(!bando.length)montaPasseio();const perto=mouse.x!==null&&performance.now()-mouse.q<1600,mx=mouse.x/2;bando.forEach((o,i)=>{o.t++;if(o.vz||o.z>0){o.z+=o.vz;o.vz-=.32;if(o.z<=0){o.z=0;o.vz=0}}if(!I.e[o.h])return;
  if(perto){o.tx=Math.max(1,Math.min(PW-23,mx-11+(i-3)*17))}
  if(o.tx!==null){const d=o.tx-o.x;if(Math.abs(d)<1.5){o.tx=null;o.p=rnd(30,160)}else{o.x+=Math.sign(d)*Math.min(Math.abs(d),o.v*(Math.abs(d)>60?2.4:1.2));if(o.z<=0)o.vz=1}}
  else if(!perto&&--o.p<=0){const v=Math.random();if(v<.6)o.tx=rnd(1,PW-23);else if(v<.8){pulo(o,1.9);o.p=40}else{emote(o,um(['amor','nota','dorme']),46);o.p=70}}})}
function quadroPasseio(){montaPasseio();pz.clearRect(0,0,PW,PH);for(const o of bando){const y=bicho(pz,o.k,I.e[o.h]??1,0,o.x,10,o.z,o.t);if(o.em)balao(pz,o,o.x,y)}}
ps.addEventListener('pointerdown',e=>{const x=(e.clientX-ps.getBoundingClientRect().left)/2,o=[...bando].sort((a,b)=>Math.abs(a.x+11-x)-Math.abs(b.x+11-x))[0];if(o){pulo(o,2.2);emote(o,I.e[o.h]?'amor':'ai',50);som('oi');if(aba==='hoje')diz(I.e[o.h]?conversa(o.h):'O ovo tremeu. Falta pouco para nascer.');if(calmo.matches)quadroPasseio()}});
/* os retratos dos cartoes piscam e pulam */
setInterval(()=>{if(document.hidden||calmo.matches)return;const L=$$('main .spr[data-b]').filter(e=>e.dataset.e!=='0'&&!e.closest('.fut,.fug')&&e.getClientRects().length);for(let i=0;i<Math.min(3,L.length);i++){const e=um(L),{b,e:n,g}=e.dataset;if(Math.random()<.65){e.src=sprite(b,+n,+g,'z').url;setTimeout(()=>{e.src=sprite(b,+n,+g).url},170)}else{e.classList.add('salta');setTimeout(()=>e.classList.remove('salta'),560)}}},480);

/* ---------- acampamento ---------- */
let gente=[],cc=null,cq=null,CW=0,brasa=[];const CH=84;
function montaCamp(){cc=$('#cc');cq=cc.getContext('2d');CW=Math.round(cc.clientWidth/(cc.clientWidth<600?2.6:4))||140;cc.width=CW;cc.height=CH;cc.style.aspectRatio=CW+'/'+CH;cq.imageSmoothingEnabled=false;
 const ks=Object.keys(KIND).filter(k=>KIND[k].b).map(k=>({h:k,k:KIND[k].b,e:est(k),g:0})),cap=[];for(let n=0;n<NSEM&&SEM0&&n<=semDe(hoje());n++)if(xpSem(n)>=HPSEM)cap.push({k:selv(n).k,g:selv(n).g,e:2});
 const L=[...ks,...cap.slice(-6)];gente=L.map((o,i)=>{const v=gente.find(x=>x.k===o.k&&x.g===o.g&&x.h===o.h);return v?{...v,...o,x:Math.min(v.x,CW-22)}:{...o,x:4+i*(CW-30)/Math.max(1,L.length-1),y:36+(i*3%5)*6,z:0,vz:0,tx:null,p:Math.floor(rnd(20,160)),t:i*29,em:null}});quadroCamp()}
function passoCamp(){for(const o of gente){o.t++;if(o.vz||o.z>0){o.z+=o.vz;o.vz-=.32;if(o.z<=0){o.z=0;o.vz=0}}if(!o.e)continue;
  if(o.tx!=null){const a=o.tx-o.x,b=o.ty-o.y,m=Math.hypot(a,b);if(m<1.2){o.tx=null;o.p=Math.floor(rnd(50,220))}else{o.x+=a/m*.6;o.y+=b/m*.6;if(o.z<=0)o.vz=1}}
  else if(--o.p<=0){const v=Math.random();if(v<.6){o.tx=rnd(1,CW-23);o.ty=rnd(35,62)}else if(v<.8){pulo(o,2.2);o.p=50}else{emote(o,um(['amor','nota','dorme']),50);o.p=80}}}
 if(tq%4===0)brasa.push({x:CW/2+rnd(-3,3),y:50,l:26,v:rnd(-.2,.2)});brasa=brasa.filter(b=>{b.y-=.7;b.x+=b.v;return--b.l>0})}
function quadroCamp(){const c=cq,R=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)},{C,p}=ceu(R,CW,CH,34,tq);
 for(let x=0;x<CW;x++)R(C[3],x,34-Math.abs(Math.sin(x/19))*7-Math.sin(x/7)*2,1,12);
 for(let i=0;i<Math.ceil(CW/17)+1;i++){const x=i*17-6+(i*5)%7,v=((tq>>4)+i)%5===0?1:0;R('#5b3d2c',x+5,31,3,10);R(C[4],x+v,22,13,8);R(C[4],x+2+v,17,9,6);R(C[4],x+4+v,13,5,5);R(C[7],x-1,28,15,5)}
 R(C[6],0,39,CW,CH);for(let i=0;i<CW/4;i++){const x=(i*29+3)%CW,y=42+(i*13)%40;R(C[7],x,y,1,2);if(i%7===0){R('#fff',x+3,y,1,1);R('#ffcf3f',x+3,y+1,1,1)}}
 const tx=Math.round(CW*.78);for(let y=0;y<17;y++){R('#e8423f',tx-y,26+y,y*2+1,1);R('#b52f2d',tx+Math.floor(y*.25),26+y,Math.ceil(y*.75)+1,1)}for(let y=6;y<17;y++)R('#3a1d2c',tx-Math.floor((y-6)/2.4),26+y,Math.floor((y-6)/1.2)+1,1);
 const fx0=Math.round(CW/2),f=(tq>>2)%3;if(p){c.fillStyle='#ffb84222';for(const s of[34,24,14])c.fillRect(fx0-s,54-s/3|0,s*2,s*.66|0)}
 const fogo={y:56,fogo:1},ord=[...gente,fogo].sort((a,b)=>(a.fogo?38:a.y)-(b.fogo?38:b.y));
 for(const o of ord)if(o.fogo){R('#5b3d2c',fx0-7,55,14,3);R('#7a5138',fx0-5,54,10,1);R('#ff7a2e',fx0-4,48-f%2,8,7+f%2);R('#ff7a2e',fx0-2+(f-1),44+f,4,5);R('#ffcf3f',fx0-2,50,4,5);R('#fff6d0',fx0-1,52,2,3);for(const b of brasa)R(b.l>12?'#ffcf3f':'#ff7a2e',b.x,b.y,1,1)}
 else{const y=bicho(c,o.k,o.e,o.g,o.x,o.y,o.z,o.t);balao(c,o,o.x,y)}}
document.addEventListener('pointerdown',e=>{if(e.target.id!=='cc')return;const r=cc.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*CW,y=(e.clientY-r.top)/r.height*CH,o=[...gente].sort((a,b)=>Math.hypot(a.x+11-x,a.y+10-y)-Math.hypot(b.x+11-x,b.y+10-y))[0];
 if(o&&Math.hypot(o.x+11-x,o.y+10-y)<18){pulo(o,3);emote(o,o.e?'amor':'ai',50);o.tx=null;o.p=70;som('oi');$('#cfala').textContent=o.e?(o.h?conversa(o.h):FALAW[o.k]):`O ovo de ${KIND[o.h].n.toLowerCase()} tremeu. Cumpra a primeira meta para ele nascer.`}
 else{for(const g of gente)if(g.e&&Math.random()<.5){g.tx=Math.max(1,Math.min(CW-23,x-11+rnd(-22,22)));g.ty=Math.max(35,Math.min(62,y-14+rnd(-8,8)))}$('#cfala').textContent='Metade da turma foi ver o que você apontou.'}if(calmo.matches)quadroCamp()});

/* ---------- festas ---------- */
let FE=null,ff=[];
function festa(o){espera.push(o);if(calmo.matches||aba!=='hoje'&&!golpes.length&&!G)setTimeout(()=>{if(espera.length&&!$('#dlg').open)abreFesta()},1900)}
function abreFesta(){const o=espera.shift(),d=$('#dlg');if(!o||d.open)return;FE={...o,at:0};ff=[];d.innerHTML=`<div class="px festa"><canvas id="cf" width="80" height="56" role="img" aria-label=""></canvas><h2 id="ft">${esc(calmo.matches?o.t:o.t0)}</h2><p id="fs" style="min-height:52px">${calmo.matches?esc(o.s):''}</p><button class="btn" data-a="fecha">Continuar</button></div>`;if(calmo.matches)FE.at=200;d.showModal();quadroFesta()}
function fimFesta(){FE=null;$('#dlg').close();if(espera.length)setTimeout(abreFesta,350)}
$('#dlg').addEventListener('close',()=>{FE=null});
const VIRA={evo:84,cap:70,ins:44,dia:12};
function quadroFesta(){const e=$('#cf');if(!e||!FE)return;const c=e.getContext('2d'),t=++FE.at,v=VIRA[FE.tipo],R=(k,x,y,w,h)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),w,h)},cs=['#ffcf3f','#e8423f','#58c24a','#3aa7ec','#fff'];
 const bg=FE.tipo==='evo'?['#23306b','#2d3d85']:FE.tipo==='cap'?['#1d6b6a','#25817e']:FE.tipo==='ins'?['#5b2a63','#6e3577']:['#1c2756','#26356c'];R(bg[0],0,0,80,56);for(let i=0;i<8;i++)R(bg[1],((i*11+t/3)%88)-8,0,5,56);
 const bur=(x,y,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,s=rnd(.5,2.4);ff.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-.5,l:rnd(18,40),c:um(cs)})}};
 if(FE.tipo==='evo'){for(let i=0;i<3;i++){const a=(t*1.4+i*26)%78;if(t<v)for(let j=0;j<14;j++)R('#8fa2f0',40+Math.cos(j*.449)*a*.6,30+Math.sin(j*.449)*a*.4,2,2)}
  if(t<v){const alt=t>16&&Math.floor(t/13)%2,sp=sprite(FE.k,alt?FE.pra:FE.de);c.drawImage(t>16?chapado(sp.c,'#fff',FE.k+(alt?FE.pra:FE.de)+'0'):sp.c,29+(t<16&&t%4<2?1:0),20)}else{R('#ffffff30',24,38,32,3);const z=Math.abs(Math.sin((t-v)/7))*6;c.drawImage(sprite(FE.k,FE.pra).c,29,20-z|0)}}
 if(FE.tipo==='cap'){const s=sprite(FE.k,2,FE.g).c;if(t<v){c.drawImage(s,29+(t<30&&t%8<4?1:0),20);for(let i=0;i<10;i++){const a=i*.628+t/9,d=Math.max(12,46-t*.5);R(i%2?'#ffcf3f':'#fff',40+Math.cos(a)*d,30+Math.sin(a)*d*.7,2,2)}}else{R('#fff',24,14,32,32);R('#cfeeea',26,16,28,24);R(INK,30,42,20,2);c.drawImage(s,29,18-Math.abs(Math.sin((t-v)/7))*3|0);if(t%22===0)ff.push({x:rnd(26,54),y:30,vx:0,vy:-.7,l:34,f:'amor'})}}
 if(FE.tipo==='ins'){const im=new Image();im.src=insig(FE.i);FE.im=FE.im||im;const u=Math.min(1,t/v),y=-34+(46)*(u<1?1-Math.abs(Math.cos(u*4.7))*(1-u):1);c.imageSmoothingEnabled=false;c.drawImage(FE.im,24,y,32,32);if(t>v&&(t-v)%50<12)for(let i=0;i<20;i++)R('#ffffff90',24+((t-v)%50)*2.6+i*.4,14+i*1.4,2,1)}
 if(FE.tipo==='dia'){R('#2f7a58',0,44,80,12);const ks=Object.keys(KIND).filter(k=>KIND[k].b);ks.forEach((k,i)=>{const x=((t*.7+i*26)%182)-24;c.drawImage(sprite(KIND[k].b,I.e[k]).c,Math.round(x),Math.round(27-Math.abs(Math.sin(t/5+i))*6))});if(t%26===0)bur(rnd(10,70),rnd(6,20),16)}
 if(t===v){$('#ft').textContent=FE.t;$('#fs').textContent=FE.s;if(FE.tipo!=='dia')bur(40,28,46);som(FE.tipo==='cap'||FE.tipo==='dia'?'cap':'evo')}
 ff=ff.filter(f=>{f.x+=f.vx;f.y+=f.vy;if(!f.f)f.vy+=.06;if(f.f)c.drawImage(FG[f.f],Math.round(f.x),Math.round(f.y));else R(f.c,f.x,f.y,2,2);return--f.l>0})}

/* ---------- cortina e abertura ---------- */
const veu=$('#veu'),vq=veu.getContext('2d');let V=null;
function cortina(fn){if(V){V.fn();}V={t:0,fn,fez:0};veu.hidden=false;veu.width=innerWidth;veu.height=innerHeight}
function quadroVeu(){const n=9,w=Math.ceil(veu.width/n),h=veu.height,t=V.t++;vq.clearRect(0,0,veu.width,h);let cheio=1;for(let i=0;i<n;i++){const u=t<=9?Math.max(0,Math.min(1,(t-i*.35)/6)):1-Math.max(0,Math.min(1,(t-10-i*.35)/6));if(u<1)cheio=0;const a=Math.ceil(h*u/40)*40;vq.fillStyle=i%2?'#1d1b2e':'#2a2744';vq.fillRect(i*w,i%2?0:h-a,w,a)}if(t===9){V.fez=1;V.fn()}if(t>=20){V=null;veu.hidden=true}}
function abertura(){const e=$('#abre');if(calmo.matches||ls.get('rota27abre')===real()+'c')return;ls.set('rota27abre',real()+'c');e.innerHTML=`<strong>${[...'Fauna'].map((c,i)=>`<span style="animation-delay:${i*.07}s">${c}</span>`).join('')}<br>${[...'XP'].map((c,i)=>`<span style="animation-delay:${.3+i*.07}s">${c}</span>`).join('')}</strong><div>${Object.keys(KIND).filter(k=>KIND[k].b).map((k,i)=>`<img class="spr" style="animation-delay:${i*.1}s" src="${sprite(KIND[k].b,2).url}" alt="">`).join('')}</div><em>Toque para começar</em>`;e.hidden=false;let foi=0;const sai=()=>{if(foi)return;foi=1;cortina(()=>{e.hidden=true;diz(humor())})};e.onclick=sai;setTimeout(sai,4200)}

/* ---------- relogio unico ---------- */
let acum=0,antes=0;
function laco(n){requestAnimationFrame(laco);const d=Math.min(120,n-antes);antes=n;if(document.hidden||calmo.matches||!I.w)return;acum+=d;let k=0;const cen=aba==='hoje'||!mini.hidden||golpes.length||G;while(acum>=33){acum-=33;k=1;passoMouse();passoPasseio();if(cen)passo();else tq++;if(aba==='time'&&cq)passoCamp();if(V)quadroVeu();if(FE)quadroFesta()}
 if(!k)return;quadroPasseio();if(tq&1||Math.abs(par.ax-par.x)>.02)paisagem();if(cen)quadro();if(aba==='time'&&cq)quadroCamp();if(!mini.hidden&&performance.now()>miniAte&&!G&&!golpes.length)fechaMini()}
requestAnimationFrame(laco);

/* ---------- cronometro ---------- */
let tim=ls.get('rota27t');
const FOCO=50*6e4;
function tempo(){const e=$('#tempo');if(!tim)return;const r=tim.fim-Date.now();if(r<=0){const t=tim;tim=null;ls.set('rota27t',null);if(S.pronto){const g=dia;dia=t.d;muda(D=>{D.e={...D.e};let i=0;while(D.e[i])i++;D.e[i]=true},'estudo');dia=g;render();diz('50 minutos de foco! Bloco marcado. Agora 10 de pausa.')}return}
 if(e)e.textContent=`${String(Math.floor(r/6e4)).padStart(2,'0')}:${String(Math.floor(r/1e3)%60).padStart(2,'0')}`}
setInterval(()=>{if(S.pronto)tempo()},1000);

/* ---------- telas ---------- */
const NAV=[['hoje','Hoje'],['semana','Semana'],['comida','Comida'],['time','Time'],['jornada','Jornada']];
const barra=(v,t,c)=>`<div class="bar"><i style="width:${Math.max(0,Math.min(100,v/t*100))}%${c?';background:'+c:''}"></i></div>`;
function navega(ini){if(ini!==1&&!calmo.matches){cortina(troca);return}troca()}
function troca(){aba=NAV.some(n=>'#'+n[0]===location.hash)?location.hash.slice(1):'hoje';fechaMini();$('#nav').innerHTML=NAV.map(([k,n])=>`<a href="#${k}" ${k===aba?'aria-current="page"':''}><img class="spr" src="${IC[k]}" alt="">${n}</a>`).join('');for(const[k]of NAV)$('#s-'+k).hidden=k!==aba;render();scrollTo(0,0)}
const cab=(k,ok,sub,x)=>`<div class="top">${img(KIND[k].b,est(k))}<div><b>${KIND[k].n}</b><div class="mut">${sub}</div></div><span class="xp">${x}</span></div>`;
const tg=(a,v,on,t,s='',c='')=>`<button class="t ${c}" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(t)}${s?`<small>${esc(s)}</small>`:''}</button>`;
function rHoje(){const D=day(dia),c=cfg(),n=semDe(dia),w=selv(n),x=xpSem(n),hp=Math.max(0,HPSEM-x),k=lider||'estudo',e=est(k),nx=LIM(k)[e],ct=conta(k),t=hoje();
 const chave=w.k+w.g+k+e;if(hpChave!==chave){hpChave=chave;$('#hpw').innerHTML=`<b>${SP[w.k].n}</b>${barra(1,1)}<span></span>`;$('#hpa').innerHTML=`<b>${e?SP[KIND[k].b].n:'Ovo'}</b>${barra(0,1,'#2a73d6')}<span></span>`}
 $('#hpa i').style.width=Math.min(100,ct/(nx||ct||1)*100)+'%';$('#hpa span').textContent=nx?`Nível ${ct} de ${nx}`:`Nível ${ct}, final`;vida();
 const pv=$('#previa');pv.hidden=!demo();if(demo())pv.innerHTML=`<h3>Prévia até 03/01</h3><p class="mut" style="margin:8px 0">Nada do que você marcar agora conta. No dia 04 tudo zera e o time volta a ser ovo. Veja os golpes:</p><div class="row">${Object.keys(KIND).filter(x=>KIND[x].b).map(x=>`<button class="btn alt" data-a="mostra" data-v="${x}">${KIND[x].n}</button>`).join('')}<button class="btn" data-a="mostra" data-v="evo">Evolução</button><button class="btn" data-a="mostra" data-v="cap">Captura</button><button class="btn" data-a="mostra" data-v="dia">Dia perfeito</button></div>`;
 const ms=metas(dia),ok=ms.filter(m=>m.ok).length;
 $('#dia').innerHTML=`<div class="row sp" style="flex-wrap:nowrap"><button class="btn alt" data-a="dia" data-v="-1" aria-label="Dia anterior">&lt;</button><div style="text-align:center"><h2 style="font-size:16px">${demo()?'Dia 1':dia===t?'Hoje':DIAS[dt(dia).getDay()]}, ${br(dia)}</h2><span class="mut">${ok} de ${ms.length} metas, ${xp(dia)} XP</span></div><button class="btn alt" data-a="dia" data-v="1" aria-label="Próximo dia" ${dia>=t?'disabled style="opacity:.35"':''}>&gt;</button></div><div style="margin:12px 0">${barra(ok,ms.length)}</div>${tg('leve','',D.leve,D.leve?'Modo leve ligado':'Hoje tá puxado','Um bloco de estudo, água, 3 refeições e sono já valem o dia')}`;
 const f=focosDe(dia),ne=nEst(D),nb=Math.max(c.meta+1,Object.keys(D.e||{}).filter(i=>D.e[i]).length?Math.max(...Object.keys(D.e).filter(i=>D.e[i]).map(Number))+1:0);
 const T=treinosDe(dia),ma=metaAgua(dia),ag=D.agua||0,is=k=>ms.find(m=>m.k===k)?.ok?'ok':'';
 const rotulo=k=>{const i=agendaDe(dia).filter(x=>x.kind===k),a=i.find(x=>!x.opt)||i[0];return a?[(a.opt?'Opcional':'No plano')+(a.time?', '+a.time:''),a.opt?'bonus':'']:['Extra','bonus']};const trk=TREINO.map(k=>[k,D.tr?.[k]]),fez=trk.filter(a=>a[1]).length,tOk=T.length&&T.every(k=>D.tr?.[k]);
 $('#missoes').innerHTML=`<div class="px m ${is('estudo')}" data-m="estudo">${cab('estudo',0,`${ne} h ${ne===1?'feita':'feitas'}. Meta ${D.leve?1:c.meta} h, bônus na ${c.meta+1}ª`,'20 XP/h')}<div class="tg">${Array.from({length:nb},(_,i)=>tg('est',i,D.e?.[i],f[i]||'Livre',i>=c.meta?'Bônus':`Bloco ${i+1}`,i>=c.meta?'bonus':'')).join('')}</div>${dia===t?`<div class="row" style="margin-top:10px">${tim?`<b id="tempo" style="font:22px 'Press Start 2P',monospace">--:--</b><button class="btn alt" data-a="tstop">Parar cronômetro</button>`:`<button class="btn go" data-a="tgo">Começar 50 min de foco</button><span class="mut">Marca o bloco sozinho no fim</span>`}</div>`:''}</div>
 <div class="px m ${tOk||(!T.length&&fez)?'ok':''}" data-m="treino"><div class="top">${img(KIND[T[0]||'muay'].b,est(T[0]||'muay'))}<div><b>Treino</b><div class="mut">${T.length?'1 check-in: '+esc(seq(ida(agendaDe(dia),dt(dia).getDay()).filter(i=>!i.opt))):'Dia de descanso. Se treinar, soma do mesmo jeito'}</div></div><span class="xp">40 XP cada</span></div><div class="tg">${trk.map(([k,o])=>tg('tr',k,o,KIND[k].n,...rotulo(k))).join('')}</div></div>
 <div class="px m ${is('agua')}" data-m="agua">${cab('agua',0,`${nf(ag)} de ${nf(ma)} ml`,'15 XP')}<div class="tanque"><i id="nivel" style="height:${aguaVis}%"></i></div><div class="row" style="margin-top:10px"><button class="btn" data-a="agua" data-v="250">+250 ml</button><button class="btn" data-a="agua" data-v="500">+500 ml</button><button class="btn alt" data-a="agua" data-v="-250">Tirar 250</button></div></div>
 <div class="px m ${is('comida')}" data-m="comida">${cab('comida',0,`${nRef(D)} de 5 refeições. Com ${D.leve?3:4} já bate a meta`,'6 XP cada')}<div class="tg" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">${REFS.map(([r,n])=>tg('ref',r,D.ref?.[r],n,M[r][opc(dia,r)][0])).join('')}</div></div>
 <div class="px m ${is('sono')}" data-m="sono">${cab('sono',0,'A noite que terminou hoje','10 XP')}<div class="tg">${tg('sono','',D.sono,'Dormi 7 horas ou mais')}</div></div>
 <div class="px m"><div class="top"><div><b>Missões extras</b><div class="mut">Mercado, consulta, projeto, o que aparecer</div></div><span class="xp">10 XP cada</span></div><div class="stack" style="gap:8px">${(D.ex||[]).map((x,i)=>`<div class="row" style="flex-wrap:nowrap"><button class="t" style="flex:1" data-a="ex" data-v="${i}" aria-pressed="${!!x.ok}">${esc(x.t)}</button><button class="btn alt" data-a="exdel" data-v="${i}" aria-label="Apagar ${esc(x.t)}">X</button></div>`).join('')}<form id="fex" class="row" style="flex-wrap:nowrap"><input id="iex" maxlength="80" placeholder="Nova missão de hoje" aria-label="Nova missão de hoje" autocomplete="off"><button class="btn">Adicionar</button></form></div></div>
 <div class="px m"><div class="top"><div><b>Rotina ${dia===t?'de hoje':'do dia'}</b></div><a href="#semana" style="color:inherit">Ajustar</a></div><div class="ag">${agendaDe(dia).map(i=>`<span class="mut">${esc(i.time)||'livre'}</span><span>${esc(i.t)}${i.opt?' <span class="mut">(opcional)</span>':''}</span><span class="mut">${i.dur?i.dur+' min':''}</span>`).join('')}</div></div>`;
 tempo();aguaVis=Math.min(100,ag/ma*100);requestAnimationFrame(()=>{const e=$('#nivel');if(e){e.offsetHeight;e.style.height=aguaVis+'%'}});if(calmo.matches)quadro()}
function rSemana(){const pf=perfilAg||perfilDe(hoje()),A=cfg().agenda[pf],hj=dt(hoje()).getDay();
 $('#semana').innerHTML=`<div class="px"><div class="row sp"><h2>Sua semana</h2><button class="btn" data-a="novo">Nova atividade</button></div><div class="row" style="margin:12px 0"><button class="btn ${pf==='ferias'?'':'alt'}" data-a="pf" data-v="ferias">Férias${cfg().ferias?', até '+br(cfg().ferias):''}</button><button class="btn ${pf==='normal'?'':'alt'}" data-a="pf" data-v="normal">Depois das férias</button></div><p class="mut">Toque numa atividade para mudar nome, horário ou dias. O que estiver sem horário aparece como “livre”.</p></div>${grade(A)}<div class="dias">${[1,2,3,4,5,6,0].map(d=>`<div class="px"><div class="row sp"><h3>${DIAS[d]}</h3>${d===hj&&pf===perfilDe(hoje())?'<span class="hojeb">hoje</span>':''}</div>${ida(A,d).length?`<p class="${cabe(ida(A,d))?'mut':'dois'}">${cabe(ida(A,d))?'1 check-in':'Não cabe num check-in só'}: ${esc(seq(ida(A,d)))}</p>`:'<p class="mut">Sem treino</p>'}${A.filter(i=>i.days.includes(d)).sort((a,b)=>(a.time||'99')<(b.time||'99')?-1:1).map(i=>`<button class="it" style="--k:${KIND[i.kind]?.cor||'#ffcf3f'}" data-a="edit" data-v="${esc(i.id)}"><span class="mut">${esc(i.time)||'livre'}</span><span>${esc(i.t)}${i.opt?' <span class="mut">(opcional)</span>':''}</span></button>`).join('')||'<p class="mut">Nada marcado.</p>'}</div>`).join('')}</div>`}
let avisoSem='';
function grade(A){if(!turmas().length)return'';return`<div class="px"><h2>Aulas da academia</h2><p class="mut" style="margin:8px 0">Um check-in por dia. Toque para pôr ou tirar: se a aula não emendar com a que já está no dia, ela entra no lugar da outra.</p><p role="status" style="min-height:27px;margin-bottom:8px">${esc(avisoSem)}</p><div class="gr">${[1,2,3,4,5].map(d=>{const D=ida(A,d);return`<div><h3>${DIAS[d]}</h3>${turmas().map((g,i)=>[g,i]).filter(([g])=>g[3].includes(d)).sort((a,b)=>a[0][2]<b[0][2]?-1:1).map(([g,i])=>tg('aula',i+'|'+d,D.some(x=>x.kind===g[0]&&x.time===g[2]),g[1],g[2])).join('')}${tg('aula','m|'+d,D.some(x=>x.kind==='forca'),'Musculação',D.find(x=>x.kind==='forca')?.time||'na mesma ida')}</div>`}).join('')}</div></div>`}
function editor(it){const n=!it;it=it||{id:'a'+Date.now().toString(36),kind:'outro',t:'',time:'',days:[dt(hoje()).getDay()],dur:60};const d=$('#dlg');
 d.innerHTML=`<form class="px" id="fag"><h2>${n?'Nova atividade':'Editar atividade'}</h2><label>Nome<input id="agt" required maxlength="60" value="${esc(it.t)}"></label><label>Tipo<select id="agk">${Object.keys(KIND).map(k=>`<option value="${k}" ${k===it.kind?'selected':''}>${KIND[k].n}</option>`).join('')}</select></label><div class="form"><label>Horário<input id="agh" type="time" value="${esc(it.time)}"></label><label>Duração (min)<input id="agd" type="number" min="0" max="600" step="5" value="${+it.dur||0}"></label></div><button type="button" class="t" id="ago" aria-pressed="${!!it.opt}">Opcional: não conta como meta do dia</button><fieldset><legend>Dias</legend>${[1,2,3,4,5,6,0].map(i=>`<button type="button" class="t dw" data-dw="${i}" aria-pressed="${it.days.includes(i)}">${D3[i]}</button>`).join('')}</fieldset><div class="row"><button class="btn">Salvar atividade</button><button type="button" class="btn alt" data-a="fecha">Cancelar</button>${n?'':'<button type="button" class="btn red" id="agx">Apagar</button>'}</div></form>`;
 d.showModal();$$('.dw').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
 $('#ago').onclick=e=>{const b=e.currentTarget;b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')};
 const pf=perfilAg||perfilDe(hoje()),salva=fn=>{const A=cfg().agenda;d.close();mudaCfg({agenda:{...A,[pf]:fn(A[pf])}})};
 $('#fag').onsubmit=e=>{e.preventDefault();const o={id:it.id,kind:$('#agk').value,t:$('#agt').value.trim(),time:$('#agh').value,dur:+$('#agd').value||0,opt:$('#ago').getAttribute('aria-pressed')==='true',days:$$('.dw').filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>+b.dataset.dw)};salva(L=>n?[...L,o]:L.map(i=>i.id===it.id?o:i))};
 if(!n)$('#agx').onclick=()=>salva(L=>L.filter(i=>i.id!==it.id))}
function compras(){const s={};for(let i=0;i<7;i++)for(const x of cardapio(add(hoje(),i)).its)s[x.f]=(s[x.f]||0)+x.g;return Object.entries(s).map(([f,g])=>{const u=F[f][5];const n=F[f][0].replace(/ (cozid[oa]s?|grelhad[oa]|pronto|grelhado ou desfiado|à vontade|\(ml\))/g,'').replace('Frango ou desfiado','Peito de frango').replace('Legumes','Legumes variados');if(u)return[n,Math.ceil(g/u)+' un'];g*=CRU[f]||1;const un=f==='leite'?['L','ml']:['kg','g'];return[n,g>=1000?(g/1000).toLocaleString('pt-BR',{maximumFractionDigits:1})+' '+un[0]:Math.ceil(g/50)*50+' '+un[1]]}).sort((a,b)=>a[0].localeCompare(b[0],'pt'))}
function rComida(){const c=cfg(),C=cardapio(dia),A=C.A,kg=pesoEm(dia);
 $('#comida').innerHTML=`<div class="px"><div class="row sp"><h2>${A?'Do '+nf(c.kg0||kg)+' ao '+nf(c.metaKg||kg)+', limpo':'Monte sua ficha'}</h2></div>
 ${A?`<div class="mac" style="margin:14px 0"><div><b>${nf(A.kcal)}</b>kcal por dia</div><div><b>${A.prot} g</b>de proteína</div><div><b>${(metaAgua(dia)/1000).toLocaleString('pt-BR')} L</b>de água hoje</div><div><b>${nf(A.gasto)}</b>kcal que você gasta, estimado</div></div>${A.aviso?`<p>${A.aviso}</p>`:c.plano==='fases'?`<div class="fases">${FASES.map(([n,w,k,t],i)=>`<div class="${i===A.f?'on':''}"><b>${n}</b>${i===A.f?`Semana ${A.sem} de ${w}`:w+' semanas'}, ${k>0?'+':''}${k||'0'} kcal<br>${t}</div>`).join('')}</div><p class="mut">No Secar o peso pode cair antes de subir: é esperado. Só entre no Crescer se a cintura tiver baixado. Se não baixou, repita o Secar em “Plano”.</p>`:''}`:'<p style="margin:10px 0">Com peso e altura eu calculo calorias, proteína, água e as porções de cada prato.</p>'}
 <form id="ffi" class="form" style="margin-top:14px"><label>Peso (kg)<input id="fkg" type="number" inputmode="decimal" step="0.1" min="35" max="250" required value="${kg||''}"></label><label>Altura (cm)<input id="falt" type="number" inputmode="numeric" min="130" max="220" required value="${c.alt||''}"></label><label>Idade<input id="fid" type="number" min="18" max="90" required value="${+c.idade}"></label><label>Treinos na semana<select id="fatv"><option value="1.4">Até 2</option><option value="1.5">3 a 5</option><option value="1.6">6 ou mais</option></select></label><label>Meta (kg)<input id="fmk" type="number" inputmode="decimal" step="0.5" min="40" max="200" value="${c.metaKg||''}"></label><label>Plano<select id="frit"><option value="fases">3 fases até dezembro</option><option value="corte">Só secar</option><option value="manter">Só manter</option></select></label><button class="btn">Salvar ficha</button></form></div>
 <div class="px"><div class="row sp"><h2>Cardápio de ${dia===hoje()?'hoje':DIAS[dt(dia).getDay()].toLowerCase()+', '+br(dia)}</h2><span class="mut">Soma: ${nf(C.tot[0])} kcal, ${nf(C.tot[1])} g de proteína, ${nf(C.tot[2])} g de carboidrato, ${nf(C.tot[3])} g de gordura</span></div></div>
 <div class="refs">${REFS.map(([r,n])=>`<div class="px"><div class="row sp"><h3>${n}</h3><button class="btn alt" data-a="troca" data-v="${r}">Trocar</button></div><p style="font-size:23px">${M[r][opc(dia,r)][0]}</p><ul>${C.its.filter(i=>i.r===r).map(i=>`<li><span>${F[i.f][0]}</span><b>${qtd(i)}</b></li>`).join('')}</ul>${tg('ref',r,day(dia).ref?.[r],day(dia).ref?.[r]?'Comi essa':'Marcar que comi')}</div>`).join('')}
 <div class="px"><h3>Regras da mesa</h3><p style="margin-top:8px">Comida sozinha não faz músculo: a musculação 3 vezes por semana é o que leva você à meta. Abdominal fortalece a barriga, mas quem seca é o conjunto: comida, treino e sono. Café e chá sem açúcar são livres. Uma refeição solta por semana cabe no plano: marque como feita e siga. Se perder mais de 800 g por semana durante três semanas, coma um pouco mais.</p></div></div>
 <div class="px"><div class="row sp"><h2>Compras dos próximos 7 dias</h2><button class="btn alt" data-a="copia">Copiar lista</button></div><ul class="lista">${compras().map(([n,g])=>`<li><span>${n}</span><b>${g}</b></li>`).join('')}</ul><p class="mut">Carnes e grãos já convertidos para peso cru, aproximado.</p></div>
 <p class="mut" style="padding:0 8px">Contas pela fórmula de Mifflin-St Jeor e valores aproximados de tabelas de composição de alimentos. É uma estimativa para adulto saudável; se você tem alergia, condição de saúde ou usa remédio, passe o plano por nutricionista antes.</p>`;
 $('#fatv').value=String(c.atv);$('#frit').value=c.plano}
function rTime(){const ks=Object.keys(KIND).filter(k=>KIND[k].b),ns=semDe(hoje()),ok=INS.filter((_,m)=>insigniaMes(m).ok).length;
 $('#time').innerHTML=`<div class="px camp"><canvas id="cc" role="img" aria-label="Acampamento do time. Toque num bicho para falar com ele"></canvas><p id="cfala" aria-live="polite">O acampamento do time. Toque em alguém.</p></div><h2 style="padding:0 4px">Seu time</h2><div class="time">${ks.map(k=>{const e=est(k),n=conta(k),nx=LIM(k)[e],b=KIND[k].b;return`<button class="px bicho" data-a="lider" data-v="${k}">${img(b,e,0)}<span><b style="font:14px/1.7 'Press Start 2P',monospace">${e?SP[b].n:'Ovo'}</b><br>${KIND[k].n}, nível ${n}${barra(n,nx||n||1,'#2a73d6')}<span class="mut">${nx?`${nx-n} ${TREINO.includes(k)?'treino':'dia'}${nx-n>1?'s':''} para ${e?'evoluir':'chocar'}`:'Forma final'}</span></span></button>`}).join('')}</div><p class="mut" style="padding:0 8px">Toque num parceiro para ele entrar na batalha.</p>
 <div class="px lenda">${`<img class="spr ${ok===12?'':'off'}" src="${sprite('har',2).url}" alt="Lendário da rota">`}<div><h2>${ok===12?'Harpiaura':'O lendário da rota'}</h2><p style="margin:8px 0">${ok===12?'Doze insígnias. Ela é sua.':'Só aparece para quem juntar as 12 insígnias do ano.'}</p>${barra(ok,12,'#ffcf3f')}<p style="margin-top:6px">${ok} de 12 insígnias</p></div></div>
 <div class="px"><h2>Insígnias</h2><p class="mut" style="margin:6px 0 14px">Uma por mês, com 70% de dias bons. Dia bom é o que bate 60% das metas.</p><div class="ins">${INS.map(([n],m)=>{const i=insigniaMes(m);return`<div class="${i.ok?'':'off'}"><img class="spr" src="${insig(m)}" alt=""><b>${n}</b><br><span class="mut">${MES[m]}, ${Math.min(i.b,i.alvo)}/${i.alvo}</span></div>`}).join('')}</div></div>
 <div class="px"><h2>Álbum de selvagens</h2><p class="mut" style="margin:6px 0 14px">Um por semana. Cause ${HPSEM} de dano de segunda a domingo para capturar.</p><div class="alb">${Array.from({length:NSEM},(_,n)=>{const w=selv(n),cap=xpSem(n)>=HPSEM,cl=cap?'':n<ns?'fug':'fut';return`<div class="${cl} ${n===ns?'agora':''}">${img(w.k,2,w.g,cap?SP[w.k].n:'')}Sem. ${n+1}</div>`}).join('')}</div></div>`;montaCamp()}
function rJornada(){const c=cfg(),t=real(),mk=[...c.marcos].sort((a,b)=>a.d<b.d?-1:1),px=mk.find(m=>m.d>=t),fe=t<INI?`${diff(t,INI)===1?'Falta 1 dia':`Faltam ${diff(t,INI)} dias`} para a largada`:t<=(c.ferias||'')?`Férias: dia ${diff(INI,t)+1} de ${diff(INI,c.ferias)+1}`:px?`${esc(px.t)}: ${diff(t,px.d)===0?'é hoje':'faltam '+diff(t,px.d)+' dias'}`:'Rota concluída';
 $('#jornada').innerHTML=`<div class="px"><h2>${fe}</h2><p class="mut" style="margin:8px 0">Da largada em 04/01 até a chegada em 31/12/2027</p>${barra(Math.max(0,diff(INI,t)),diff(INI,FIM),'#e8423f')}</div>
 <div class="duo"><div class="px"><div class="row sp"><h2>Próximas paradas</h2><button class="btn" data-a="mnovo">Nova data</button></div><ul class="marcos">${mk.map(m=>`<li class="${m.d<t?'foi':''}"><b>${br(m.d)}</b><span>${esc(m.t)}</span><button data-a="medit" data-v="${esc(m.id)}" aria-label="Editar ${esc(m.t)}" style="text-decoration:underline">Editar</button></li>`).join('')}</ul><p class="mut" style="margin-top:10px">Confirme as datas de prova no edital.</p></div>
 <div class="px"><h2>Peso e cintura</h2><form id="fpe" class="form" style="margin:12px 0"><label>Peso (kg)<input id="ipe" type="number" inputmode="decimal" step="0.1" min="35" max="250"></label><label>Cintura (cm)<input id="ici" type="number" inputmode="decimal" step="0.5" min="50" max="180"></label><button class="btn">Registrar</button></form><h3>Peso</h3><svg id="graf" role="img" aria-label="Gráfico de peso"></svg><h3>Cintura, na altura do umbigo</h3><svg id="grac" role="img" aria-label="Gráfico de cintura"></svg><p class="mut">Uma vez por semana, em jejum, no mesmo dia. Peso subindo com cintura parada ou caindo é sinal de músculo.</p></div></div>
 <div class="px"><h2>Ajustes do estudo</h2><form id="fes" class="form" style="margin-top:12px"><label>Meta por dia<select id="eme">${[1,2,3,4,5].map(i=>`<option value="${i}" ${i===c.meta?'selected':''}>${i} h</option>`).join('')}</select></label><label style="grid-column:span 2">Matérias dos blocos, separadas por vírgula<input id="efo" maxlength="160" value="${esc(c.focos)}" placeholder="Vazio: segue o calendário de provas"></label><button class="btn">Salvar ajustes</button></form></div>
 <div class="px"><h2>Seus dados</h2><p class="mut" style="margin:8px 0 12px">Ficam no seu banco e neste aparelho. Baixe uma cópia de vez em quando.</p><div class="row"><button class="btn" data-a="baixa">Baixar cópia</button><button class="btn alt" data-a="traz">Trazer dados de um arquivo</button>${S.modo==='nuvem'?'<button class="btn alt" data-a="sai">Sair da conta</button>':'<button class="btn alt" data-a="sai">Sair da demonstração</button>'}</div></div>`;grafico()}
function marco(m){const n=!m;m=m||{id:'m'+Date.now().toString(36),d:hoje(),t:''};const d=$('#dlg');d.innerHTML=`<form class="px" id="fma"><h2>${n?'Nova data':'Editar data'}</h2><label>O que é<input id="mat" required maxlength="90" value="${esc(m.t)}"></label><label>Dia<input id="mad" type="date" required value="${esc(m.d)}"></label><div class="row"><button class="btn">Salvar data</button><button type="button" class="btn alt" data-a="fecha">Cancelar</button>${n?'':'<button type="button" class="btn red" id="max">Apagar</button>'}</div></form>`;d.showModal();const L=cfg().marcos;$('#fma').onsubmit=e=>{e.preventDefault();const o={id:m.id,d:$('#mad').value,t:$('#mat').value.trim()};d.close();mudaCfg({marcos:n?[...L,o]:L.map(x=>x.id===m.id?o:x)})};if(!n)$('#max').onclick=()=>{d.close();mudaCfg({marcos:L.filter(x=>x.id!==m.id)})}}
function grafico(){const c=cfg(),L=k=>Object.keys(S.days).filter(d=>S.days[d][k]).sort().map(d=>[d,+S.days[d][k]]),P=L('kg');if(c.kg0&&(!P.length||P[0][0]>INI))P.unshift([INI,+c.kg0]);linha($('#graf'),P,'kg',c.metaKg);linha($('#grac'),L('cin'),'cm')}
function linha(g,P,un,meta){if(!g||!g.clientWidth)return;const W=g.clientWidth,H=190,f=n=>n.toLocaleString('pt-BR');g.setAttribute('viewBox',`0 0 ${W} ${H}`);
 if(!P.length){g.innerHTML=`<text x="${W/2}" y="95" text-anchor="middle" fill="var(--mut)" font-size="21">Registre a primeira medida</text>`;return}
 const v=P.map(p=>p[1]),al=meta?[...v,meta]:v,lo=Math.floor(Math.min(...al)-1),hi=Math.ceil(Math.max(...al)+1),D=Math.max(1,diff(P[0][0],P.at(-1)[0])),X=d=>54+diff(P[0][0],d)/D*(W-126),Y=k=>14+(hi-k)/(hi-lo)*(H-48);
 g.innerHTML=[lo,hi].map(k=>`<line x1="54" x2="${W-6}" y1="${Y(k)}" y2="${Y(k)}" stroke="var(--mut)" stroke-dasharray="4 6" opacity=".6"/><text x="46" y="${Y(k)+6}" text-anchor="end" font-size="18" fill="var(--mut)">${f(k)}</text>`).join('')+(meta?`<line x1="54" x2="${W-6}" y1="${Y(meta)}" y2="${Y(meta)}" stroke="var(--grn)" stroke-width="4" stroke-dasharray="8 8"/><text x="${W-6}" y="${Y(meta)-8}" text-anchor="end" font-size="20" fill="var(--grn)">Meta ${f(meta)} ${un}</text>`:'')+`<polyline fill="none" stroke="var(--red)" stroke-width="4" points="${P.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>`+P.map(p=>`<rect x="${X(p[0])-5}" y="${Y(p[1])-5}" width="10" height="10" fill="var(--red)" stroke="var(--line)" stroke-width="2"><title>${br(p[0])}: ${f(p[1])} ${un}</title></rect>`).join('')+`<text x="${X(P.at(-1)[0])+11}" y="${Y(v.at(-1))+6}" font-size="20" fill="var(--ink)">${f(v.at(-1))}</text><text x="54" y="${H-6}" font-size="18" fill="var(--mut)">${br(P[0][0])}</text>${P.length>1?`<text x="${W-72}" y="${H-6}" font-size="18" text-anchor="middle" fill="var(--mut)">${br(P.at(-1)[0])}</text>`:''}`}
const TELA={hoje:rHoje,semana:rSemana,comida:rComida,time:rTime,jornada:rJornada};
function render(){infoCena();if(calmo.matches)quadroPasseio();const s=sequencia();$('#streak').textContent=s?`Sequência: ${s} ${s===1?'dia':'dias'}`:'';const a=document.activeElement,id=a?.id,v={};$$('main input,main select').forEach(e=>{if(e.dataset.mexeu)v[e.id]=e.value});TELA[aba]();for(const k in v){const e=document.getElementById(k);if(e){e.value=v[k];e.dataset.mexeu=1}}if(id&&document.getElementById(id)!==a)document.getElementById(id)?.focus()}
/* ---------- eventos ---------- */
const ACT={
 tema(){const t=escuro()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('fxtema',t)}catch{}aplicaTema();som('ok')},mov(){mudaMov(calmo.matches?'s':'n')},
 baixa(){baixaCopia()},traz(){trazer('Trazer dados','O que vier no arquivo entra no lugar da ficha, da semana e das datas atuais.','Cancelar')},sai(){if(S.modo!=='nuvem')location.reload();else if(ses.pendente()||Object.values(fila).some(Boolean))sync('Ainda falta sincronizar. Conecte à internet antes de sair.');else Nuvem.sair()},
 carinho(){carinho()},provoca(){cutuca()},som(){somOn=!somOn;ls.set('rota27som',somOn);$('#bsom').textContent='Som: '+(somOn?'sim':'não');som('ok')},
 mostra(v){const w=selv(semDe(dia));if(v==='evo'){const b=KIND[lider||'estudo'].b;festa({tipo:'evo',k:b,de:1,pra:2,t0:'O que está acontecendo?',t:`${SP[b].n} evoluiu!`,s:'É assim que vai ser quando ele crescer de verdade.'})}else if(v==='cap')festa({tipo:'cap',k:w.k,g:w.g,t0:'Ele parou de lutar…',t:`${SP[w.k].n} capturado!`,s:'Na rota de verdade, isso custa 850 de dano na semana.'});else if(v==='dia')festa({tipo:'dia',t0:'Olha quem veio comemorar',t:'Dia perfeito!',s:'Acontece quando você bate todas as metas do dia.'});else{lider=v;render();golpe(0,v);diz(frase(v,0))}},
 aula(v){const[i,ds]=v.split('|'),d=+ds,pf=perfilAg||perfilDe(hoje()),C=cfg().agenda;let L=C[pf].map(x=>({...x,days:[...x.days]}));
  const tira=x=>{x.days=x.days.filter(y=>y!==d)},poe=(kind,t,time,dur)=>{const e=L.find(x=>x.kind===kind&&x.t===t&&x.time===time&&!x.opt);if(e)e.days.push(d);else L.push({id:'a'+Date.now().toString(36)+L.length,kind,t,time,days:[d],dur,opt:false})};
  const dia0=ida(L,d),musc=dia0.filter(x=>x.kind==='forca'),aulas=dia0.filter(x=>x.kind!=='forca');let msg='';
  const depois=()=>{const a=ida(L,d).filter(x=>x.kind!=='forca'),u=a.at(-1),h=u&&u.time?mn(u.time)+(+u.dur||60):null;return h===null?(pf==='ferias'?'08:00':'19:00'):h<=1260?hm(h):null};
  if(i==='m'){if(musc.length){musc.forEach(tira);msg=`Musculação saiu de ${DIAS[d].toLowerCase()}.`}else{const h=depois();if(h){poe('forca','Musculação',h,50);msg=`Musculação às ${h} de ${DIAS[d].toLowerCase()}, na mesma ida.`}else msg='Depois dessa aula já fica tarde para musculação. Deixe para outro dia.'}}
  else{const g=turmas()[+i],on=aulas.find(x=>x.kind===g[0]&&x.time===g[2]);musc.forEach(tira);
   if(on){tira(on);msg=`${g[1]} das ${g[2]} saiu de ${DIAS[d].toLowerCase()}.`}
   else{const nova={kind:g[0],t:g[1],time:g[2],dur:60},fora=aulas.filter(x=>x.kind===g[0]||!x.time||!(emenda(x,nova)||emenda(nova,x)));fora.forEach(tira);poe(g[0],g[1],g[2],60);msg=fora.length?`Troquei ${fora.map(x=>x.t.toLowerCase()+' '+x.time).join(' e ')} por ${g[1].toLowerCase()} ${g[2]}: não dá para fazer os dois num check-in só.`:aulas.length?`${g[1]} emenda com o que já tinha: mesmo check-in.`:`${g[1]} às ${g[2]} entrou em ${DIAS[d].toLowerCase()}.`}
   if(musc.length){const h=depois();if(h)poe('forca','Musculação',h,50);else msg+=' A musculação saiu, porque ficaria tarde.'}}
  avisoSem=msg;mudaCfg({agenda:{...C,[pf]:L.filter(x=>x.days.length)}});som('ok')},
 dia(v){const n=add(dia,+v);if(n>hoje()||n<SEM0)return;dia=n;render();diz(dia===hoje()?humor():`Editando ${br(dia)}.`)},
 est(v){muda(D=>{D.e={...D.e,[v]:!D.e?.[v]}},'estudo')},tr(v){muda(D=>{D.tr={...D.tr,[v]:!D.tr?.[v]}},v)},
 agua(v){muda(D=>{D.agua=Math.max(0,Math.min(8000,(D.agua||0)+ +v))},'agua')},ref(v){muda(D=>{D.ref={...D.ref,[v]:!D.ref?.[v]}},'comida')},
 sono(){muda(D=>{D.sono=!D.sono},'sono')},leve(){muda(D=>{D.leve=!D.leve});diz(humor())},
 ex(v){muda(D=>{D.ex[v].ok=!D.ex[v].ok},'outro')},exdel(v){muda(D=>{D.ex.splice(v,1)})},
 tgo(){tim={fim:Date.now()+FOCO,d:hoje()};ls.set('rota27t',tim);render();diz('Foco ligado. Celular longe, água perto.')},tstop(){tim=null;ls.set('rota27t',null);render()},
 pf(v){perfilAg=v;render()},novo(){editor()},edit(v){editor(cfg().agenda[perfilAg||perfilDe(hoje())].find(i=>i.id===v))},
 troca(v){const n=(opc(dia,v)+1)%M[v].length;muda(D=>{D.menu={...D.menu,[v]:n}})},
 async copia(b,e){const t=compras().map(x=>x.join(': ')).join('\n');try{await navigator.clipboard.writeText(t);e.textContent='Lista copiada'}catch{e.textContent='Não deu para copiar'}},
 lider(v){lider=v;location.hash='hoje';diz(`${est(v)?SP[KIND[v].b].n:'O ovo de '+KIND[v].n.toLowerCase()} entrou na batalha.`)},
 mnovo(){marco()},medit(v){marco(cfg().marcos.find(m=>m.id===v))},fecha(){fimFesta()}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){origem=b.getBoundingClientRect();ACT[b.dataset.a](b.dataset.v,b)}});
document.addEventListener('input',e=>{if(e.target.id)e.target.dataset.mexeu=1});
document.addEventListener('submit',e=>{const id=e.target.id,limpa=()=>$$('main [data-mexeu]').forEach(x=>delete x.dataset.mexeu);
 if(!['fex','ffi','fpe','fes'].includes(id))return;e.preventDefault();if(!S.pronto){sync('Espere carregar para salvar');return}
 if(id==='fex'){const t=$('#iex').value.trim();if(t){limpa();$('#iex').value='';muda(D=>{D.ex=[...(D.ex||[]),{t,ok:false}]})}}
 if(id==='ffi'){const kg=+$('#fkg').value,o={kg,alt:+$('#falt').value,idade:+$('#fid').value,atv:+$('#fatv').value,plano:$('#frit').value,metaKg:+$('#fmk').value||kg,kg0:S.cfg.kg0||kg},mud=kg!==pesoEm(hoje());limpa();S.cfg={...S.cfg,...o};grava('cfg');if(mud&&!demo())pesa(kg);render()}
 if(id==='fpe'){const kg=+$('#ipe').value,cin=+$('#ici').value;if(!kg&&!cin)return;limpa();$('#ipe').value=$('#ici').value='';pesa(kg,cin);render();som('ok')}
 if(id==='fes'){const o={meta:+$('#eme').value,focos:$('#efo').value.trim()};limpa();mudaCfg(o)}});
function pesa(kg,cin){const t=hoje();if(demo()){if(kg){S.cfg={...S.cfg,kg,kg0:kg};grava('cfg')}return}const D={...day(t)};if(kg)D.kg=kg;if(cin)D.cin=cin;S.days={...S.days,[t]:D};grava('d-'+t)}
addEventListener('hashchange',navega);
const ro=new ResizeObserver(()=>{if(aba==='jornada')grafico()});ro.observe($('main'));
let ult=real(),eraDemo=demo();setInterval(()=>{const t=real();if(t!==ult){if(eraDemo&&!demo()){eraDemo=false;S.days=S.real||{};lider=null}if(dia===ult||dia<hoje())dia=dia===ult?hoje():dia;ult=t;render();diz(humor())}},3e4);


/* ---------- inicio ---------- */
$('#bsom').textContent='Som: '+(somOn?'sim':'não');
const time2=()=>`<div class="time2">${Object.keys(KIND).filter(k=>KIND[k].b).map((k,i)=>`<img class="spr" style="animation-delay:${i*.1}s" src="${sprite(KIND[k].b,2).url}" alt="">`).join('')}</div>`;
let entrou=false;
function telaLogin(){const e=$('#login');e.innerHTML=`<div class="px">${time2()}<h1>Fauna XP</h1>${Nuvem.configurado?`<form id="flo"><label>E-mail<input id="lem" type="email" autocomplete="username" required></label><label>Senha<input id="lse" type="password" autocomplete="current-password" required></label><button class="btn go">Entrar</button></form><button class="liga" id="lesq">Esqueci a senha</button>`:'<p>Falta ligar o site ao seu Firebase: preencha o arquivo firebase-config.js e atualize a página.</p>'}<p class="erro" id="ler" role="alert"></p><button class="btn alt" id="lde">Ver demonstração</button></div>`;e.hidden=false;
 const erro=t=>$('#ler').textContent=t;$('#lde').onclick=vitrine;
 if(!Nuvem.configurado)return;
 $('#flo').onsubmit=async ev=>{ev.preventDefault();erro('');const b=ev.submitter||$('#flo .btn');b.disabled=true;b.textContent='Entrando…';try{await Nuvem.entrar($('#lem').value.trim(),$('#lse').value)}catch(x){erro(Nuvem.explica(x));b.disabled=false;b.textContent='Entrar'}};
 $('#lesq').onclick=async()=>{const m=$('#lem').value.trim();if(!m){erro('Escreva o e-mail primeiro.');return}try{await Nuvem.esqueci(m);erro('Se esse e-mail tiver conta, o link para trocar a senha chega em instantes.')}catch(x){erro(Nuvem.explica(x))}}}
function comeca(){$('#login').hidden=true;$('#login').innerHTML='';if(!entrou){entrou=true;abertura()}}
function conecta(u){S.modo='nuvem';comeca();sync('Carregando…');
 ses=Nuvem.abrir(u.uid,{aoEstado:t=>{if(!Object.values(fila).some(Boolean))sync(t)},aoErro:t=>{sync(t);diz(t)},aoMudar(docs){const D={};let c={};for(const x of docs){if(x.id==='cfg')c=x.dados;else if(x.id.startsWith('d-')&&x.id.slice(2)>=INI)D[x.id.slice(2)]=x.dados}
  for(const id in fila)if(fila[id]||sujo.has(id)){if(id==='cfg')c=S.cfg;else if(!demo())D[id.slice(2)]=S.days[id.slice(2)]}
  S.real=D;const E=demo()?S.days:D,novo=JSON.stringify([c,E])!==JSON.stringify([S.cfg,S.days]);S.cfg=c;S.days=E;if(c.mov&&c.mov!==mov){mov=c.mov;ls.set('fxmov',mov);aplicaMov()}
  if(!S.pronto){S.pronto=true;render();diz(humor());if(!Object.keys(c).length&&!Object.keys(D).length){const abre=()=>{if(Object.keys(S.cfg).some(k=>k!=='mov'))return;$('#abre').hidden&&!V?boasVindas():setTimeout(abre,300)};abre()}}else if(novo&&!$('#dlg').open)render()}})}
/* demonstração: 12 dias inventados, só na memória */
function vitrine(){S.modo='vitrine';S.cfg={kg:78,kg0:80,alt:176,metaKg:80};const h=hoje();S.days={};if(!demo())for(let i=1;i<=12;i++){const d=add(h,-i);if(d<INI)break;S.days[d]={e:{0:true,1:true,2:i%4>0},agua:i%5?4000:1500,sono:i%3>0,ref:{cafe:true,almoco:true,lanche:i%2>0,jantar:true,ceia:i%3>0},tr:{natacao:i%3===0,muay:i%3===1,forca:i%4===0},kg:78+i*.1,cin:88+i*.1}}
 S.pronto=true;comeca();sync('Demonstração, nada é salvo');render();diz(humor())}
function trazer(titulo,texto,sair){const d=$('#dlg');if(d.open)d.close();d.innerHTML=`<form class="px" id="ftz"><h2>${titulo}</h2><p>${texto}</p><button type="button" class="btn go" id="tzarq">Escolher arquivo</button><label>Ou cole o conteúdo do arquivo aqui<textarea id="tztxt" rows="4" spellcheck="false"></textarea></label><p class="erro" id="tzer" role="alert"></p><div class="row"><button class="btn">Trazer texto colado</button><button type="button" class="btn alt" data-a="fecha">${sair}</button></div></form>`;d.showModal();
 $('#tzarq').onclick=()=>$('#arq').click();$('#ftz').onsubmit=e=>{e.preventDefault();recebe($('#tztxt').value,t=>$('#tzer').textContent=t)}}
const boasVindas=()=>trazer('Primeira vez aqui','Se você tem os dados da sua rotina, traga agora. Eles vão direto para o seu banco.','Começar do zero');
function baixaCopia(){const b=new Blob([JSON.stringify({app:'rota-2027',versao:1,cfg:S.cfg,days:S.real&&demo()?S.real:S.days},null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`fauna-xp-copia-${real()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
$('#arq').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(f)recebe(await f.text(),t=>{if($('#tzer'))$('#tzer').textContent=t;else diz(t)})});
function recebe(txt,erro){if(!S.pronto){erro('Espere carregar para trazer os dados.');return}
 let o;try{o=JSON.parse(txt)}catch{}if(o?.app!=='rota-2027'||!o.cfg||typeof o.cfg!=='object'){erro('Isso não é uma cópia dos dados deste site. Nada foi mudado.');return}
 if($('#dlg').open)$('#dlg').close();S.cfg={...S.cfg,...o.cfg};grava('cfg');
 const dias=Object.entries(o.days||{}).filter(([d])=>/^\d{4}-\d\d-\d\d$/.test(d)&&d>=INI);if(!demo())for(const[d,v]of dias){S.days={...S.days,[d]:v};grava('d-'+d)}
 render();diz(`Dados no lugar: ficha, semana e datas${dias.length&&!demo()?`, mais ${dias.length} dias`:''}.`)}
navega(1);aplicaMov();aplicaTema();
if(window.Nuvem)ligar();else{const t=setTimeout(()=>sync('Não carregou. Atualize a página.'),1e4);addEventListener('nuvem',()=>{clearTimeout(t);ligar()},{once:true})}
function ligar(){if(Nuvem.configurado)Nuvem.observar(u=>{if(u){if(!ses)conecta(u)}else if(S.modo!=='vitrine'&&!entrou)telaLogin()});else telaLogin()}

/* ---------- site sempre atual ---------- */
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let saiu=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){saiu=Date.now();return}if(saiu&&Date.now()-saiu>12e5&&navigator.onLine&&S.modo==='nuvem'&&!$('#dlg').open&&!$$('main [data-mexeu]').length&&!Object.values(fila).some(Boolean))location.reload()});
}
