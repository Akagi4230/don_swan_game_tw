// Game rules. No DOM here, so the whole game can be simulated outside a browser.
let S=null;
const clamp=(x,a=0,b=100)=>Math.max(a,Math.min(b,x));
function rnd(){S.seed=(S.seed+0x6D2B79F5)|0;let t=Math.imul(S.seed^S.seed>>>15,1|S.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
const gauss=()=>(rnd()+rnd()+rnd()+rnd()-2)*1.2,pick=a=>a[Math.floor(rnd()*a.length)],R=(a,b)=>a+(b-a)*rnd();
const PN=['kmt','dpp','tpp','npp'];
const party=id=>id==='own'&&S&&S.own?{n:[S.own.n,S.own.n],c:S.own.c,s:S.own.s}:PARTIES[id]||{n:['已解散政黨','Defunct party'],c:'#7c7078',s:0};
const mkName=()=>{const a=pick(SN),b=pick(GN);return[a[0]+b[0],b[1]+' '+a[1]]};
const mkAv=()=>{const p=(q,n)=>rnd()<q?1+Math.floor(rnd()*(n-1)):0,n=k=>Math.floor(rnd()*k);return{f:n(4),s:n(4),h:n(16),c:rnd()<.85?n(5):n(10),e:n(6),b:p(.16,5),g:p(.4,6),t:p(.12,8),o:rnd()<.45?0:n(12),x:p(.18,7)}};
const ym=(t=S.turn)=>{const m=S.y0*12+t*2;return{y:Math.floor(m/12),m:m%12+1}};
const say=(zh,en,k='')=>{const d=ym();S.log.unshift({y:d.y,m:d.m,x:[zh,en],k});S.log.length=Math.min(S.log.length,70)};
const oppMaj=s=>govSeats(s)<57;
function govSeats(s){let n=s.leg[s.p.party]||0;if(s.gov&&s.gov.prem==='coal')n+=Math.round((s.leg.tpp||0)*.7+(s.leg.npp||0)*.7);return n}

function newGame(o){
 S={v:1,id:Date.now(),seed:(Math.random()*2**31)|0,scn:o.scn,y0:o.scn==='b'?2027:2026,turn:0,ap:3,acts:{},q:[],log:[],news:null,over:null,
  p:{name:o.name,age:o.age,bg:o.bg,home:o.home,town:o.town&&TOWNS[o.town]&&TOWNS[o.town].c===o.home?o.town:seatOf(o.home),av:o.av,att:{cha:28,pol:28,org:28,int:48},money:BACK[o.bg].m,fame:6,appr:52,std:12,stress:10,stance:0,dirt:0,grp:Object.fromEntries(GK.map(k=>[k,0])),party:'ind'},
  own:null,office:null,run:null,gov:null,
  nat:{eco:55,live:44,hous:32,ener:46,def:46,welf:52,env:44,intl:46,fisc:56,ten:46},
  sup:o.scn==='b'?{kmt:29,dpp:37,tpp:17,npp:3}:{kmt:33,dpp:35,tpp:14,npp:3},
  leg:{kmt:54,dpp:51,tpp:8,npp:0},cty:{},cou:o.scn==='b'?{kmt:344,dpp:309,tpp:34,npp:5,ind:227}:{kmt:367,dpp:277,tpp:14,npp:6,ind:246},
  pres:{p:'dpp',n:null,appr:44,term:1},cd:{},seen:{},bills:{},lp:LP24,st:{wins:0,losses:0,streak:0,bills:0,proj:0,parties:[],held:[],presT:0,peak:0,nat0:null,db:0},terms:{},seen2:0};
 S.pres.n=mkName();S.rival={n:mkName(),p:pick(['kmt','dpp']),av:mkAv()};
 for(const c of CK)S.cty[c]=COUNTIES[c][o.scn==='b'?'b':'a'];
 for(const k in o.att)S.p.att[k]+=o.att[k];
 for(const[k,v]of Object.entries(BACK[o.bg].fx)){if(k in S.p.att)S.p.att[k]+=v;else if(k in S.p.grp)S.p.grp[k]+=v;else S.p[k]+=v}
 if(o.scn==='b'){S.p.fame+=6;S.p.money+=80}
 if(o.party==='own')foundParty(o.own,true);else joinParty(o.party,true);
 say(`${S.p.name}宣布投入政治。`,`${S.p.name} enters politics.`,'me');
 return S}
function joinParty(id,first){
 const old=S.p.party;
 if(!first){if(old==='own'){const s=S.leg.own||0;S.leg.ind=(S.leg.ind||0)+s;delete S.leg.own;delete S.sup.own;S.own=null}
  if(old!=='ind'){fx('appr-6 int-4');say(`${S.p.name}退出${party(old).n[0]}。`,`${S.p.name} leaves the ${party(old).n[1]}.`,'me')}
  S.p.std=id==='ind'?0:clamp(8+S.p.fame*.25)}
 S.p.party=id;if(id==='ind'){S.p.std=0;return}
 S.p.stance=Math.round(S.p.stance*.4+PARTIES[id].s*.6);S.p.std=Math.max(S.p.std,12);
 if(!S.st.parties.includes(id))S.st.parties.push(id);
 if(S.st.parties.length>=3)ach('switch');
 say(`${S.p.name}加入${party(id).n[0]}。`,`${S.p.name} joins the ${party(id).n[1]}.`,'me')}
const canFound=()=>S.p.money>=60&&S.p.party!=='own';
function foundParty(o,first){
 if(!first){if(S.p.party!=='ind')fx('appr-4');fx('fame+4')}
 S.p.money-=first?40:60;S.p.party='own';S.p.std=100;S.p.stance=o.s;
 S.own={n:o.n,c:o.c,s:o.s,org:8+S.p.att.org*.1,q:false};S.sup.own=1.2+S.p.fame*.03;S.leg.own=0;
 if(!S.st.parties.includes('own'))S.st.parties.push('own');ach('found');if(S.st.parties.length>=3)ach('switch');
 say(`${o.n}成立大會登場，${S.p.name}出任黨主席。`,`${o.n} holds its founding congress with ${S.p.name} as chair.`,'me')}

// Apply an effect string such as "fame+3 money-20". Returns the real changes, for display.
function fx(str,o={}){
 const out=[],p=S.p;if(!str)return out;
 for(const tok of str.split(' ')){const m=tok.match(/^([a-z]+)([+-][\d.]+)$/);if(!m)continue;let k=m[1],v=+m[2];
  if(o.mul&&(v>0)!==(k==='stress'||k==='dirt'))v*=o.mul;
  const set=(ob,key,a=0,b=100)=>{const was=ob[key];ob[key]=clamp(was+v,a,b);const d=ob[key]-was;if(Math.abs(d)>.04)out.push([k,d])};
  if(k==='fame'){if(v>0)v*=Math.max(.05,.95-p.fame/106);set(p,k)}
  else if(k==='appr'){if(v>0)v*=Math.max(.08,1.28-p.appr/88);else v*=.45+p.appr/100;set(p,k,2,97)}
  else if(k==='std'){if(p.party==='ind'||p.party==='own')continue;if(v>0)v*=1.15-p.std/110;set(p,k)}
  else if(k==='money'){v=Math.round(v);p.money+=v;if(v)out.push([k,v])}
  else if(k==='stress'){if(v>0)v*=1.12-p.att.org/500;set(p,k)}
  else if(k==='dirt')p.dirt=clamp(p.dirt+v);
  else if(k==='stance')set(p,k,-100,100);
  else if(k in ATT){if(v>0)v*=1.35-p.att[k]/95;set(p.att,k)}
  else if(k in GROUPS){if(v>0)v*=1-p.grp[k]/65;set(p.grp,k,-50,50)}
  else if(k==='cap'){if(S.gov)set(S.gov,k)}
  else if(k==='mom'){if(S.run)set(S.run,k,-20,60)}
  else if(k==='orgz'){if(S.own){if(v>0)v*=1.15-S.own.org/110;const w=S.own.org;S.own.org=clamp(w+v);if(S.own.org!==w)out.push([k,S.own.org-w])}}
  else if(k==='mine'){if(S.sup[p.party]!=null)set(S.sup,'x'in S.sup?'x':p.party,0,60)}
  else if(k==='rul'){if(S.sup[S.pres.p]!=null)set(S.sup,S.pres.p,0,60)}
  else if(k in CITY||k==='cfis'){if(S.office&&S.office.k==='mayor'&&S.gov){if(k==='cfis')set(S.gov,'f');else set(S.gov.m,k)}}
  else if(k in S.nat){if(!o.full&&!isP(S))v*=.35;set(S.nat,k);if(k==='fisc'&&isP(S))S.gov.f=S.nat.fisc}
 }
 return out}

// ── Support model
const TILT={kmt:l=>1-l/36,dpp:l=>1+l/36,tpp:(l,c)=>geo(c).tp,npp:l=>1+l/70,own:(l,c)=>(1+S.own.s/100*l/25)*(cof(c)===S.p.home?1.35:1)*(c===S.p.town?1.3:1),ind:()=>1};
const ps=(id,c)=>(S.sup[id]||0)*clamp(TILT[id](geo(c).l,c),.12,2);
const leanBand=c=>{const d=ps('dpp',c)-ps('kmt',c);return d>14?'G':d>4?'g':d<-14?'B':d<-4?'b':'x'};
const gmatch=c=>{const g=geo(c).g;let t=0,w=0;GK.forEach((k,i)=>{t+=g[i]*(50+S.p.grp[k]);w+=g[i]});return t/w};
function pers(k,c){const p=S.p,o=OFFICES[k],f=Math.min(100,p.fame*(o.f||1.6)*(k!=='pres'&&cof(c)!==p.home?.85:1));
 const pen=Math.max(0,Math.abs(p.stance-geo(c).l*2.2)-52)*.12;
 return f*.34+p.appr*.3+gmatch(c)*.2+p.att.cha*.1+p.att.int*.06+(S.run?S.run.mom:0)*(k==='pres'?.18:.27)+(cof(c)===p.home?3:0)+(c===p.town?4:0)+(S.office&&S.office.k===k?4:0)-pen-(p.stress>80?3:0)}
function meStr(k,c){const id=S.p.party,minor=!['kmt','dpp','ind'].includes(id),a=OFFICES[k].a*(id==='ind'?.62:minor?.82:1);return a*(id==='ind'?22:Math.max(ps(id,c)*1.4,minor?15:0))+(1-a)*pers(k,c)}
const rulAdj=id=>id===S.pres.p?clamp((S.pres.appr-46)*.12,-3,3):0;
const npcStr=(n,k,c)=>{const a=OFFICES[k].a*(n.p==='ind'?.45:1);return a*(n.p==='ind'?24:ps(n.p,c)*1.4)+(1-a)*(n.q+rulAdj(n.p))};
function mkOpp(k,c){
 const me=S.p.party,q=OFFICES[k].q,out=[],add=(p,b=0)=>out.push({n:mkName(),p,q:R(q[0],q[1])+b,av:mkAv()});
 const mj=['kmt','dpp'].filter(x=>x!==me);
 if(k==='village'){add(rnd()<.5?'ind':pick(['kmt','dpp']),2);if(rnd()<.6)add('ind',-4)}
 else if(k==='council'){const n=COUNTIES[c].s?14:10;for(let i=0;i<n;i++){const r=rnd()*100,a=ps('kmt',c),b=a+ps('dpp',c),d=b+ps('tpp',c)*.6;add(r<a?'kmt':r<b?'dpp':r<d?'tpp':rnd()<.12?'npp':'ind')}}
 else{mj.forEach(x=>add(x,k==='pres'?5:k==='mayor'&&S.cty[c]===x?5:0));
  if(k==='pres'){if(me!=='tpp'&&rnd()<.75)add('tpp',-3)}
  else{if(me!=='tpp'&&rnd()<.3)add('tpp',-3);if(rnd()<.3)add('ind',-1)}}
 const r=out.find(x=>x.p===S.rival.p);if(r&&k!=='village'){r.n=S.rival.n;r.av=S.rival.av;r.rv=1;r.q+=clamp(S.turn*.12,1,4)}
 return out}
// Vote shares for the player's race. nz: election-day noise
function race(run,nz=0){
 const all=[{me:1,n:[S.p.name,S.p.name],p:S.p.party,av:S.p.av},...run.opp],k=run.k,N=all.map(()=>gaussIf(nz)*nz),E=k==='council'?1.7:3;
 const at=c=>{const w=all.map((x,i)=>Math.max(4,(x.me?meStr(k,c):npcStr(x,k,c))+N[i]+gaussIf(nz)*nz*.35)**E),t=w.reduce((a,b)=>a+b);return w.map(x=>x/t)};
 const rows=all.map(x=>({n:x.n,p:x.p,me:x.me,av:x.av,v:0,votes:0})),byC={};
 if(k==='pres'){let T=0;for(const c of TK){const sh=at(c),e=TOWNS[c].v;let b=0;sh.forEach((s,i)=>{rows[i].votes+=s*e;if(s>sh[b])b=i});T+=e;byC[c]={p:rows[b].p,v:sh[b],me:sh[0]}}rows.forEach(r=>r.v=r.votes/T)}
 else{const C=geo(run.c),T={village:1900,town:C.e*6300,council:C.e*6200/(C.s?7:4),mayor:C.e*6500,leg:C.e*7200/C.d}[k];at(run.c).forEach((s,i)=>{rows[i].v=s;rows[i].votes=s*T})}
 rows.forEach(r=>r.votes=Math.round(r.votes));rows.sort((a,b)=>b.votes-a.votes);
 const seats=k==='council'?(C2(run.c)?8:6):1;rows.forEach((r,i)=>r.win=i<seats);
 return{rows,byC,seats}}
const C2=c=>geo(c).s;
const gaussIf=n=>n?gauss():0;
function poll(){if(!S.run||S.run.k==='list')return null;const sd=S.seed,r=race(S.run,0);S.seed=sd;return r}

const placeN=c=>TOWNS[c]?[COUNTIES[TOWNS[c].c].n[0]+TOWNS[c].n[0],TOWNS[c].n[1]+', '+COUNTIES[TOWNS[c].c].n[1]]:COUNTIES[c].n;
// ── Elections calendar: local votes in November (2026, 2030…), national in January (2028, 2032…)
const isLocal=t=>{const d=ym(t);return d.m===11&&d.y%4===2},isNat=t=>{const d=ym(t);return d.m===1&&d.y%4===0};
const nextOf=k=>{for(let t=S.turn+1;t<S.turn+30;t++)if(k==='local'?isLocal(t):isNat(t))return t};
const BY=['txg','cha','yun','cyh','cyc','tnn','khh','kin'];
const isBy=t=>S.scn==='b'&&t===1;
const LEAD=6;
// Which offices can be registered for now, and why not
function openings(){const out=[];
 for(const k in OFFICES){const o=OFFICES[k];let t=nextOf(o.k),by=false;
  if(k==='leg'&&S.scn==='b'&&S.turn===0){t=1;by=true}
  const why=[];
  if(t-S.turn>LEAD-1)why.push(['wait',t-S.turn-LEAD+1]);
  if(S.p.age+(t-S.turn)/6<o.age)why.push(['age',o.age]);
  if(o.lim&&S.office&&S.office.k===k&&(S.terms[k]||0)>=o.lim)why.push(['lim']);
  if(k==='list'&&S.p.party==='ind')why.push(['party']);
  if(S.run)why.push(['run']);
  if(k!=='pres'&&S.office&&S.office.k==='pres')why.push(['pres']);
  out.push({k,t,by,why})}
 return out}
const depOf=(k,c)=>k==='mayor'&&c&&C2(c)?120:k==='council'&&c&&C2(c)?16:OFFICES[k].dep;
const subsidy=k=>({kmt:1,dpp:1,tpp:.6,npp:.4}[S.p.party]||0)*(k==='pres'?1:.5);
const costOf=(k,c)=>Math.round(depOf(k,c)*(1-subsidy(k)))+(k==='pres'&&needSign()?100:0);
const needSign=()=>S.p.party==='ind'||S.p.party==='npp'||(S.p.party==='own'&&!S.own.q);
function nomScore(k,c){const p=S.p,o=OFFICES[k];if(['ind','own'].includes(p.party)||!o.nom)return 100;
 if(S.office&&S.office.k===k&&p.appr>38)return 100;
 const strong=k==='pres'||k==='list'?0:(ps(p.party,c)-33)*.35;
 const need=(o.nom+Math.max(-10,strong))*({kmt:1,dpp:1,tpp:.72,npp:.45}[p.party])+(k==='mayor'&&S.cty[c]===p.party?8:0);
 const have=p.std*.5+p.fame*.42+p.appr*.12+p.att.cha*.08;
 return clamp(50+(have-need)*3.2,2,98)}
const signScore=()=>clamp(50+(S.p.fame*.62+S.p.att.org*.3+(S.own?S.own.org*.35:0)+Math.max(0,S.p.appr-45)*.3-58)*3,2,98);
function declare(k,c){
 const o=openings().find(x=>x.k===k),cost=costOf(k,c);if(!o||o.why.length||S.p.money<cost)return false;
 if(k==='pres'&&needSign()){const ok=rnd()*100<signScore();const n=Math.round((ok?R(29.4,44):R(9,28.2))*10)/10;
  if(!ok){S.p.money-=100;S.q.push({t:'msg',x:['連署未達門檻',`Petition falls short`],b:[`你收到${n}萬份連署，門檻約29萬份。100萬元保證金花掉了，但有些人記住了你的名字。`,`You collect ${n*10},000 signatures; about 290,000 were needed. The NT$1 million is gone, but some people remember your name.`],ch:fx('fame+4 stress+10')});return true}
  S.q.push({t:'msg',x:['連署成功',`Petition succeeds`],b:[`${n}萬份連署送進中選會，你正式成為總統候選人。`,`${n*10},000 signatures reach the election commission. You’re on the presidential ballot.`],ch:fx('fame+6')})}
 const s=nomScore(k,c);
 if(rnd()*100>=s){S.q.push({t:'sp',id:'primary',k,c,at:o.t});return true}
 S.p.money-=cost;startRun(k,c,o.t,o.by);return true}
function startRun(k,c,at,by){
 if(k==='list'){const r=S.p.party==='own'?1:Math.max(1,Math.round(({kmt:22,dpp:22,tpp:10,npp:4}[S.p.party])*(1.15-S.p.std/100)));S.run={k,c:S.p.home,at,mom:0,opp:[],rank:r};
  say(`${S.p.name}列入不分區名單第${r}名。`,`${S.p.name} is placed no. ${r} on the party list.`,'me');return}
 S.run={k,c:k==='pres'?S.p.home:c,at,by:!!by,mom:0,opp:mkOpp(k,k==='pres'?S.p.home:c)};
 const w=k==='pres'?['','']:placeN(c);say(`${S.p.name}登記參選${w[0]}${OFFICES[k].n[0]}。`,`${S.p.name} registers to run for ${OFFICES[k].n[1].toLowerCase()}${w[1]?' in '+w[1]:''}.`,'me')}

function seatsLeg(over){ // whole-legislature simulation, returns {party:seats}, list seats and party vote
 const L={},add=(p,n=1)=>L[p]=(L[p]||0)+n;
 for(const c of CK)for(let i=0;i<COUNTIES[c].d;i++){
  if(over&&over.c===c&&i===0){add(over.p);continue}
  const cand=[['kmt',R(46,60)],['dpp',R(46,60)]];if(rnd()<.35)cand.push(['tpp',R(44,56)]);
  if(S.own&&S.own.org>=22&&rnd()<S.own.org/90)cand.push(['own',31+S.own.org*.24+R(0,6)]);if(rnd()<.12)cand.push(['ind',R(48,60)]);
  let b=null,m=-1;for(const[p,q]of cand){const s=npcStr({p,q},'leg',c)+gauss()*3;if(s>m){m=s;b=p}}add(b)}
 add('kmt',3);add('dpp',1);add(rnd()<.5?'kmt':'dpp');add('ind');
 const V={};let T=0;for(const p of[...PN,'own']){if(S.sup[p]!=null){V[p]=Math.max(.3,S.sup[p]*(1+gauss()*.05));T+=V[p]}}T*=1.06;
 const pv={};let e=0;for(const p in V){pv[p]=V[p]/T*100;if(pv[p]>=5)e+=pv[p]}
 const ls={};let left=34;const rem=[];for(const p in pv)if(pv[p]>=5){const q=pv[p]/e*34;ls[p]=Math.floor(q);left-=ls[p];rem.push([q%1,p])}
 rem.sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(r=>ls[r[1]]++);
 for(const p in ls)add(p,ls[p]);
 return{L,ls,pv}}
function simMayors(skip,res){const prev={...S.cty};for(const c of CK){if(c===skip){S.cty[c]=res;continue}
  const cand=['kmt','dpp'].map(p=>[p,R(48,62)+(prev[c]===p?4:0)]);
  if(rnd()<.2||prev[c]==='tpp')cand.push(['tpp',R(46,60)+(prev[c]==='tpp'?6:0)]);
  if(rnd()<.18||prev[c]==='ind')cand.push(['ind',R(50,66)+(prev[c]==='ind'?6:0)]);
  if(S.own&&S.own.org>20&&rnd()<S.own.org/110)cand.push(['own',33+S.own.org*.25+R(0,8)]);
  let b='',m=-1;for(const[p,q]of cand){const s=npcStr({p,q},'mayor',c)+gauss()*3;if(s>m){m=s;b=p}}S.cty[c]=b}
 return prev}
function runElection(kind){
 const run=S.run,mine=run&&run.at===S.turn?run:null,d={kind,y:ym().y,m:ym().m,my:null,prev:{...S.cty},map:null,leg:null,pv:null,pres:null};
 let won=null,over=null;
 if(mine&&mine.k!=='list'){const r=race(mine,mine.k==='pres'?4.5:3);const me=r.rows.find(x=>x.me);won=me.win;
  d.my={k:mine.k,c:mine.c,rows:r.rows.slice(0,Math.max(r.seats+3,5)).concat(r.rows.indexOf(me)>=Math.max(r.seats+3,5)?[me]:[]),seats:r.seats,win:won,rank:r.rows.indexOf(me)+1};
  const o=r.rows.find((x,i)=>!x.me&&(won?i>0:true));d.my.gap=won&&r.seats===1?me.v-o.v:null;
  if(mine.k==='pres'){d.pres=r.rows;S.lp=d.mp=TK.map(c=>PCODE[r.byC[c].p]).join('')}
  if(mine.k==='leg')over={c:mine.c,p:won?S.p.party:r.rows[0].p};
  // refunds and vote subsidies
  const thr={pres:.05,council:.012}[mine.k]||.1;if(me.v>=thr)S.p.money+=depOf(mine.k,mine.c);
  const w=r.rows[0].votes;if(me.votes>=w/3||won)S.p.money+=Math.round(me.votes*.003*(mine.k==='pres'?(S.p.party==='own'||S.p.party==='ind'?.12:.03):.22))}
 if(kind==='local'){d.prev=simMayors(mine&&mine.k==='mayor'?mine.c:null,mine&&mine.k==='mayor'?d.my.rows[0].p:null);d.map=Object.fromEntries(CK.map(c=>[c,{p:S.cty[c]}]));
  const w={};let T=0;for(const p of[...PN,'own']){if(S.sup[p]==null)continue;w[p]=(S.cou[p]||0)*.6+919*.4*S.sup[p]/118*(p==='tpp'?.35:p==='npp'?.4:p==='own'?S.own.org/55:1.05);T+=w[p]}
  const C={};let u=0;for(const p in w){C[p]=Math.round(Math.min(w[p],w[p]/Math.max(1,T/840)));u+=C[p]}C.ind=919-u;S.cou=C;d.cou=C}
 if(kind==='nat'){
  const s=seatsLeg(over);S.leg=s.L;d.leg=s.L;d.ls=s.ls;d.pv=s.pv;
  if(S.own){S.own.q=(s.pv.own||0)>=5;if(s.ls.own)ach('own5');const o=S.leg.own||0;if(o&&Object.keys(S.leg).every(p=>p==='own'||S.leg[p]<o))ach('ownbig')}
  if(mine&&mine.k==='list'){won=(s.ls[S.p.party]||0)>=mine.rank;d.my={k:'list',rank:mine.rank,seats:s.ls[S.p.party]||0,win:won}}
  if(!d.pres){const opp=['kmt','dpp','tpp'].filter(p=>p!=='tpp'||rnd()<.8).map(p=>({n:p===S.pres.p&&S.pres.term<2&&!S.pres.me?S.pres.n:mkName(),p,q:R(66,80),av:mkAv()}));
   const rows=opp.map(x=>({n:x.n,p:x.p,av:x.av,v:0,votes:0,z:gauss()*3}));let mp='';let T=0;
   for(const c of TK){const w=opp.map((x,i)=>Math.max(4,npcStr(x,'pres',c)+rows[i].z+gauss())**3),t=w.reduce((a,b)=>a+b),e=TOWNS[c].v;let b=0;w.forEach((x,i)=>{rows[i].votes+=x/t*e;if(x>w[b])b=i});T+=e;mp+=PCODE[rows[b].p]}
   rows.forEach(r=>{r.v=r.votes/T;r.votes=Math.round(r.votes)});rows.sort((a,b)=>b.v-a.v);rows[0].win=true;d.pres=rows;S.lp=d.mp=mp}
  const w=d.pres[0];const same=S.pres.p===w.p&&String(S.pres.n)===String(w.n);
  S.pres=w.me?{p:S.p.party,n:w.n,appr:S.p.appr,term:S.pres.me?2:1,me:1}:{p:w.p,n:w.n,appr:56,term:same?2:1};
 }
 S.run=mine?null:S.run;d.ch=[];
 const scope=k=>OFFICES[k].k,ends=S.office&&(kind==='local'?scope(S.office.k)==='local':kind==='nat'?scope(S.office.k)==='nat':false);
 const old=S.office;
 if(mine){if(won){d.ch=onWin(mine,d,old)}else{S.st.losses++;S.st.streak++;ach('lost');d.ch=fx('appr-2 std-4 stress+10 fame+2')}}
 if(ends&&!(mine&&won)){S.office=null;S.gov=null;if(old.k==='pres'&&!(mine&&mine.k==='pres'))d.out=1}
 S.q.push({t:'night',d});
 const lb={local:['九合一選舉開票','Local elections counted'],nat:['總統與立委選舉開票','Presidential and legislative elections counted'],by:['立委補選開票','Legislative by-elections counted']}[kind];
 say(lb[0]+(d.my?(won?'，你當選了。':'，你落選了。'):'。'),lb[1]+(d.my?(won?': you won.':': you lost.'):'.'),'vote');
 if(mine&&won&&mine.k==='pres')S.q.push({t:'sp',id:'premier'});
 if(d.out)S.q.push({t:'sp',id:'leave'})}
function onWin(m,d,old){
 const k=m.k,st=S.st,o=OFFICES[k],same=old&&old.k===k&&(k==='pres'||old.c===m.c);
 st.wins++;if(st.streak>=2)ach('come');st.streak=0;if(!st.held.includes(k))st.held.push(k);st.peak=Math.max(st.peak,o.lv);
 S.terms[k]=same?(S.terms[k]||1)+1:1;S.office={k,c:m.c,since:S.turn};
 ach('first');ach(k==='list'?'leg':k);
 if(S.p.money<25)ach('broke');
 if(d.my.seats===1&&d.my.rows&&d.my.rows[0].v>.65)ach('land');if(d.my.gap!=null&&d.my.gap<.01)ach('close');
 if(['mayor','leg'].includes(k)){const b=leanBand(m.c),pp=S.p.party;if((pp==='kmt'&&b==='G')||(pp==='dpp'&&b==='B')||(!['kmt','dpp'].includes(pp)&&(b==='B'||b==='G')))ach('flip')}
 if(k==='pres'){st.presT++;if(st.held.includes('village'))ach('ladder');if(S.p.party==='ind')ach('indpres');if(S.p.party==='own')ach('ownwin');if(S.p.att.int>=80)ach('clean');if(S.terms.pres>=2)ach('pres2')}
 if(k==='mayor'&&!same){const r=()=>Math.round(R(36,56));S.gov={m:Object.fromEntries(Object.keys(CITY).map(x=>[x,r()])),f:Math.round(R(42,60)),bud:Object.fromEntries(Object.keys(CITY).map(x=>[x,5])),cap:55,proj:[],done:[],cd:{}};S.gov.m0={...S.gov.m}}
 else if(k==='pres'&&!same){S.gov={bud:Object.fromEntries(Object.keys(NAT).map(x=>[x,5])),cap:65,f:S.nat.fisc,proj:[],done:[],cd:{},prem:'tech'};S.st.nat0=S.st.nat0||{...S.nat}}
 else if(!['mayor','pres'].includes(k))S.gov=null;else S.gov.cap=clamp(S.gov.cap+20);
 return fx(`fame+${3+o.lv*3} appr+3 std+${4+o.lv*2} stress-8 orgz+${o.lv*2} mine+${o.lv*.4}`)}

// ── Governing
const metrics=()=>isP(S)?S.nat:S.gov.m,mkeys=()=>Object.keys(isP(S)?NAT:CITY);
const budSum=()=>Object.values(S.gov.bud).reduce((a,b)=>a+b,0),budCap=()=>mkeys().length*5;
const govScore=()=>{const m=metrics();return mkeys().reduce((a,k)=>a+m[k],0)/mkeys().length};
function govTurn(){
 const g=S.gov,m=metrics();
 for(const k of mkeys())m[k]=clamp(m[k]+(g.bud[k]-5)*.55+(46-m[k])*.035+gauss()*.9+(S.p.att.pol-45)*.008+(g.prem==='tech'?.35:0)+(g.prem==='fin'&&k==='eco'?.8:0));
 let f=isP(S)?S.nat.fisc:g.f;f=clamp(f+(budCap()-budSum())*.55+(52-f)*.03+(m[isP(S)?'eco':'ceco']-50)*.03+(g.prem==='fin'?.8:0));g.f=f;if(isP(S))S.nat.fisc=f;
 if(f<12)for(const k of mkeys())m[k]=clamp(m[k]-1.2);
 for(const j of g.proj)j.left--;
 const done=g.proj.filter(j=>j.left<=0);g.proj=g.proj.filter(j=>j.left>0);
 for(const j of done){fx(PROJECTS[j.id].fx);g.done.push(j.id);S.st.proj++;if(S.st.proj>=6)ach('proj6');say(`${PROJECTS[j.id].n[0]}完工。`,`${PROJECTS[j.id].n[1]}: completed.`,'gov')}
 for(const k in g.cd)if(--g.cd[k]<=0)delete g.cd[k];
 g.cap=clamp(g.cap+4+S.p.appr/14);
 const target=govScore()+2-(f<30?(30-f)*.35:0)-(isP(S)?Math.max(0,S.nat.ten-65)*.25:0)+S.p.att.cha*.05;
 S.p.appr=clamp(S.p.appr+(target-S.p.appr)*.13,3,97);
 if(isP(S))S.pres.appr=S.p.appr}
function startProject(id){const P=PROJECTS[id],g=S.gov;if(!P||g.cap<P.c||g.proj.some(j=>j.id===id)||g.cd[id]||g.proj.length>=3)return false;
 g.cap-=P.c;g.proj.push({id,left:P.t,t:P.t});g.cd[id]=P.t+(P.t>=3?14:7);say(`啟動市政計畫：${P.n[0]}。`,`Project launched: ${P.n[1]}.`,'gov');return true}
function decree(id){const D=DECREES[id],g=S.gov;if(!D||g.cap<D.c||g.cd[id])return null;g.cap-=D.c;g.cd[id]=4;const ch=fx(D.fx);say(`總統拍板：${D.n[0]}。`,`Presidential decision: ${D.n[1]}.`,'gov');return ch}
// Expected yes-votes per party
function whip(id,lobby=0){const B=BILLS[id],pr=isP(S),out=[];let y=0;
 for(const p in S.leg){const n=S.leg[p];if(!n)continue;let a;
  if(p===S.p.party&&p!=='ind')a=pr?(S.gov.prem==='elder'?.97:.9):clamp(.55+(B.aff[p]??.5)*.35+S.p.std/400,.05,.97);
  else a=.4+(B.aff[p]??0)*.42+lobby*.09+(pr&&S.gov.prem==='coal'&&['tpp','npp'].includes(p)?.25:0)+(S.p.att.org-40)/400-(pr&&p!=='ind'?.07:0);
  if(B.need&&p!==S.p.party)a-=.14;a=clamp(a,.02,.98);out.push({p,n,y:n*a});y+=n*a}
 return{out,y,need:Math.ceil(113*(B.need||.5)+(B.need?0:.01))}}
const lobbyCost=l=>12+l*11;
function voteBill(id,lobby){const B=BILLS[id],pr=isP(S);
 if(pr){if(S.gov.cap<lobbyCost(lobby))return false;S.gov.cap-=lobbyCost(lobby)}else{if(S.ap<1)return false;S.ap--;S.acts.bill=1;fx('stress+9')}
 const w=whip(id,lobby);let y=0;const rows=w.out.map(r=>{const v=Math.round(clamp(r.y+gauss()*Math.sqrt(r.n)*.45,0,r.n));y+=v;return{p:r.p,n:r.n,y:v}});
 const ok=y>=w.need;let ch;S.bills[id]=S.turn+(ok?30:5);
 if(ok){S.st.bills++;ach('bill');if(S.st.bills>=8)ach('bill8');if(id==='vote18')ach('amend');ch=fx(B.fx,{full:1});ch.push(...fx(pr?'appr+2 fame+1':'fame+7 appr+4 std+4'));say(`三讀通過：${B.n[0]}。`,`Passed: ${B.n[1]}.`,'gov')}
 else{ch=fx(pr?'appr-2 cap-3':'fame+3 std-1');say(`表決未過：${B.n[0]}。`,`Voted down: ${B.n[1]}.`,'gov')}
 S.q.push({t:'vote',id,rows,y,need:w.need,ok,ch});return true}

// ── Actions
const actCost=k=>{const a=ACTIONS[k];if(a.sc)return Math.round(a.c*OFFICES[S.run?S.run.k:'council'].sc);const m=a.fx.match(/money-([\d.]+)/);return m?+m[1]:0};
const actOpen=k=>!ACTIONS[k].if||!!ACTIONS[k].if(S);
function act(k){const a=ACTIONS[k];if(S.ap<1||S.q.length||S.over||!actOpen(k))return null;const c=actCost(k);if(c>Math.max(0,S.p.money))return null;
 S.ap--;const n=S.acts[k]||0;S.acts[k]=n+1;
 let mul=(a.at?.62+S.p.att[a.at]/110:1)*[1,.6,.35][Math.min(n,2)]*R(.85,1.15)*(S.p.stress>85?.7:1),tag='';
 if(a.sc)S.p.money-=c;
 let f=a.fx;
 if(a.chk&&rnd()*100>50+(S.p.att[a.chk[0]]-a.chk[1])*1.6){f=a.bad;mul=1;tag='bad'}
 else if(rnd()<(a.flub||.05)*(1.4-S.p.att.cha/100)&&a.g!=='self'&&a.g!=='money'){f='fame+3 appr-3 stress+8';mul=1;tag='flub'}
 else if(rnd()<.08&&a.g!=='self'){mul*=1.8;tag='hit'}
 if(k==='rest')mul=n?.5:1;
 const ch=a.sc?[['money',-c]]:[];if(a.m){const v=Math.round(a.m(S)*mul*(S.run&&S.run.k==='pres'?3:S.run&&OFFICES[S.run.k].lv>=3?1.5:1));S.p.money+=v;ch.push(['money',v])}
 ch.push(...fx(f,{mul}));check();return{ch,tag}}

// ── Events
const evOk=e=>{const m=ym().m;return(!e.mo||e.mo.includes(m))&&(!e.if||e.if(S))&&!(S.cd[e.id]>S.turn)&&!(e.once&&S.seen[e.id])};
function drawEvent(x){const L=EVENTS.filter(e=>evOk(e)&&!x.includes(e.id));let t=L.reduce((a,e)=>a+e.w,0)*rnd();for(const e of L){t-=e.w;if(t<=0)return e}return null}
function pushEvent(e){S.cd[e.id]=S.turn+(e.cd||8);S.seen[e.id]=1;S.q.push({t:'ev',id:e.id,ch:fx(e.base,{full:1})})}
const chance=(at,dc)=>clamp(55+(S.p.att[at]-dc)*1.7,8,95);
function choose(i){const q=S.q[0];if(!q||q.t!=='ev'||q.res)return;const e=EVENTS.find(x=>x.id===q.id),o=e.o[i];
 let f=o.fx,r=o.r,good=true;if(o.chk&&rnd()*100>=chance(o.chk[0],o.chk[1])){f=o.bad;r=o.br;good=false}
 let ch=fx(f);
 if(o.fn){const z=HOOKS[o.fn](good);if(z){r=z.r||r;ch=ch.concat(z.ch||[])}}
 q.res={r,ch,good};q.pick=i;const n=e.n;say(n[0]+'：'+o.n[0]+'。',n[1]+': '+o.n[1]+'.',e.c);check()}
const HOOKS={
 typhStop(){const hit=rnd()<.62;S.p.stress=clamp(S.p.stress+6);if(hit)ach('typh');return hit?{r:['半夜招牌飛上馬路，沒有人在外面。隔天大家叫你一聲「英明」。','Signs fly down empty streets at midnight. By morning they’re calling you wise.'],ch:fx('appr+5 csaf+3 biz-1')}:{r:['隔天豔陽高照，百貨公司擠滿人。颱風假變成你的綽號。','The next day is glorious and the malls are packed. “Typhoon holiday” becomes your nickname.'],ch:fx('youth+4 biz-5 ceco-2 appr-1')}},
 typhGo(){const safe=rnd()<.42;S.p.stress=clamp(S.p.stress+9);if(safe)ach('typh');return safe?{r:['風雨擦邊而過，工商團體寄來感謝函。學生沒有。','The storm brushes past. Business groups send thanks. Students don’t.'],ch:fx('appr+2 biz+5 youth-3')}:{r:['早上八點，上班族在強風中抱著路樹。照片登上外媒。','8 a.m. and commuters are clinging to trees. The picture goes around the world.'],ch:fx('appr-9 youth-5 labor-4 csaf-3')}},
 quake(){ach('quake')},peace(good){if(good)ach('peace');},
 newprem(){S.q.push({t:'sp',id:'premier'})},
 dissolve(){const b=govSeats(S),s=seatsLeg();S.leg=s.L;const a=govSeats(S);return{r:a>b?[`國會改選，你的陣營從${b}席變成${a}席。賭贏了。`,`Snap election: your side goes from ${b} seats to ${a}. The gamble pays off.`]:[`國會改選，你的陣營從${b}席變成${a}席。隔天早上很安靜。`,`Snap election: your side goes from ${b} seats to ${a}. The next morning is very quiet.`],ch:fx(a>b?'cap+15 appr+4':'cap-10 appr-3')}}};
// Special decisions. each option: {n,go}
const SPECIAL={
 primary:{n:['黨內初選落敗','You lose the primary'],d:q=>['民調差距出爐，黨提名了別人。支持者在群組裡問：接下來呢？','The polls are in and the party picks someone else. Your supporters ask what happens next.'],o:[
  {n:['服從黨意，為提名人站台','Fall in line and campaign for the nominee'],go:()=>({r:['你站在別人的舞台上喊別人的名字。黨記得這件事。','You stand on someone else’s stage, chanting someone else’s name. The party will remember.'],ch:fx('std+12 appr+2 stress+6')})},
  {n:['退黨，以無黨籍參選到底','Quit and run as an independent'],go:q=>{joinParty('ind');const c=q.k==='pres'?0:depOf(q.k,q.c);if(q.k==='list'||q.k==='pres'||S.p.money<c)return{r:['你退了黨，但這次沒辦法登記。','You leave the party, but you can’t register this time.'],ch:[]};S.p.money-=c;startRun(q.k,q.c,q.at);return{r:['你撕掉黨證，發票留著報帳。無黨籍選戰開始。','You tear up the membership card and keep the receipts. An independent campaign begins.'],ch:fx('fame+5 mom+5 stress+8')}}},
  {n:['休息一下，下次再來','Step back and try again later'],go:()=>({r:['你關掉通知，睡了十一個小時。','You mute your phone and sleep for eleven hours.'],ch:fx('stress-15')})}]},
 premier:{n:['任命行政院長','Appoint a premier'],d:()=>['你需要一位每天去立法院挨罵的人。','You need someone to be shouted at in the legislature every day.'],o:Object.keys(PREMIERS).map(k=>({n:PREMIERS[k].n,s:PREMIERS[k].d,go:()=>{S.gov.prem=k;return{r:['新閣揆在台階上拍了大合照，第一排有人閉眼。','The new cabinet poses on the steps. Someone in the front row blinks.'],ch:fx({tech:'appr+1',elder:'std+6 youth-2',coal:'cap+8 std-4',fin:'biz+4'}[k])}}}))},
 recall:{n:['罷免案成立','A recall vote is called'],d:()=>['連署書過關了。你的名字會出現在選票上，選項是同意或不同意把你請走。','The petition qualifies. Your name will be on a ballot asking whether to remove you.'],o:[
  {n:['全力催出支持者','Mobilise your supporters'],go:()=>recall(6,'money-60 stress+18')},
  {n:['為做不好的事道歉','Apologise for what went wrong'],go:()=>recall(S.p.att.int/8-2,'int+1 stress+12')},
  {n:['低調冷處理','Keep quiet and hope for low turnout'],go:()=>recall(R(-6,8),'stress+6')}]},
 scandal:{n:['檢調搜索辦公室','Investigators search your office'],d:()=>['一早六點，門外站著十二個人和六個紙箱。','Six in the morning. Twelve people and six cardboard boxes are at the door.'],o:[
  {n:['全面配合調查','Cooperate fully'],go:()=>court(.55,'int+1 stress+16')},
  {n:['請最好的律師','Hire the best lawyer'],go:()=>court(.38,'money-150 int-2 stress+14')},
  {n:['喊政治迫害','Call it political persecution'],go:()=>court(.8,'std+3 appr-3 int-4 fame+4 stress+15')}]},
 hospital:{n:['你在行程中昏倒','You collapse on the trail'],d:()=>['醒來時手上有點滴，助理在旁邊回訊息說你「只是有點累」。','You wake up on a drip. Your aide is telling reporters you’re “just a little tired”.'],o:[
  {n:['好好住院','Stay in hospital'],go:()=>{S.ap=0;return{r:['你睡了三天，發現世界照常運轉。','You sleep for three days and find the world carries on.'],ch:fx('stress-55 appr+2')}}},
  {n:['拔掉點滴回去工作','Pull out the drip and go back'],go:()=>{S.st.sick=(S.st.sick||0)+1;return{r:['支持者說你拚，醫師說你瘋了。','Supporters call you a fighter. The doctor calls you something else.'],ch:fx('stress-22 mom+4 appr+1')}}}]},
 leave:{n:['交接','Handover'],d:()=>['你把鑰匙交給下一任。儀隊很整齊，你的紙箱很重。','You hand the keys to your successor. The honour guard is immaculate and your boxes are heavy.'],o:[
  {n:['就此告別政壇','Leave politics here'],go:()=>{end('term');return null}},
  {n:['繼續留在政治圈','Stay in politics'],go:()=>({r:['前總統也可以選里長，法律沒有說不行。','A former president may still run for village chief. Nothing in the law forbids it.'],ch:fx('stress-30')})}]}};
function special(i){const q=S.q[0];if(!q||q.t!=='sp'||q.res)return;const z=SPECIAL[q.id].o[i].go(q);if(z)q.res=z;else S.q.shift();check()}
function recall(b,f){const ch=fx(f),yes=clamp(50+(38-S.p.appr)*1.5-b+gauss()*4,15,85),ok=yes<50;
 if(ok){ach('recall');S.st.rec=S.turn;return{r:[`不同意票${(100-yes).toFixed(1)}%，罷免不通過。你站在服務處門口鞠躬。`,`${(100-yes).toFixed(1)}% vote to keep you. You bow outside your office.`],ch:ch.concat(fx('appr+7 fame+4'))}}
 S.office=null;S.gov=null;S.st.losses++;S.st.streak++;return{r:[`同意票${yes.toFixed(1)}%，罷免通過。你開始打包。`,`${yes.toFixed(1)}% vote to remove you. You start packing.`],ch:ch.concat(fx('appr-4 fame+3 std-10'))}}
function court(risk,f){const ch=fx(f),bad=rnd()<risk*S.p.dirt/75;S.st.court=S.turn;
 if(bad&&S.p.dirt>48){S.q.shift();end('jail');return null}
 if(bad){S.p.dirt*=.5;const lost=S.office&&S.p.dirt>14;if(lost&&!isP(S)){S.office=null;S.gov=null}return{r:lost&&!isP(S)?['一審有罪，你辭去公職。判決書比你的政見還長。','Convicted at first instance, you resign. The verdict is longer than your manifesto.']:['緩起訴處分。你在記者會上鞠躬了九十度。','Deferred prosecution. You bow ninety degrees at the press conference.'],ch:ch.concat(fx('appr-12 int-8 std-12 fame+5'))}}
 S.p.dirt*=.6;return{r:['查無不法，予以簽結。紙箱還回來時少了一盆蘭花。','No charges. The boxes come back, minus one orchid.'],ch:ch.concat(fx('appr+1'))}}
function debateGo(i){const q=S.q[0];if(!q||q.t!=='debate'||q.r)return;const D=DEBATE[q.qs[q.i]],at=['cha','pol','int'][i],p=clamp(24+S.p.att[at]*.55+(D.b===at?20:0),10,94),ok=rnd()*100<p;
 q.sc+=ok?1:0;q.r={ok,at,ch:fx(ok?'mom+6 fame+1':'mom-3 stress+3')};if(q.i===2&&q.sc===3)ach('debate')}
function debateNext(){const q=S.q[0];q.r=null;q.i++;if(q.i>2){S.q.shift();const w=q.sc>=2;S.q.unshift({t:'msg',x:w?['辯論會後民調上升','The debate lifts your numbers']:['辯論會表現平平','A forgettable debate'],b:w?[`三回合拿下${q.sc}回合，剪輯影片正在瘋傳。`,`You take ${q.sc} rounds of three, and the clips are everywhere.`]:[`三回合只拿下${q.sc}回合。幕僚說「現場比較好看」。`,`You take ${q.sc} of three. Your staff say it looked better in the room.`],ch:fx(w?'appr+3 std+3 fame+2':'appr-1')})}}

// ── Turn
function endTurn(){
 if(S.q.length||S.over)return;const p=S.p;
 p.money+=S.office?OFFICES[S.office.k].pay:11;p.money-=Math.round(3+p.fame*.2+Math.max(0,p.money-2500)*.05);
 if(p.money<0){p.stress=clamp(p.stress+4);p.money=Math.round(p.money*.95)}
 p.stress=clamp(p.stress-7);p.fame=clamp(p.fame*(S.office?.984:.974));
 for(const k of GK)p.grp[k]*=.978;
 if(!S.gov)p.appr+=(50-p.appr)*.025;p.std=p.party==='own'?100:clamp(p.std-.6);p.dirt=Math.max(0,p.dirt-.25);
 if(S.run)S.run.mom*=.9;
 if(S.own){const o=S.own,g=clamp(o.org*.17+p.fame*p.appr/100*.24-1,.5,34);S.sup.own+=(g-S.sup.own)*.12;o.org=clamp(o.org-.4)}
 if(S.gov)govTurn();
 if(!isP(S)){const n=S.nat;for(const k in NAT)n[k]=clamp(n[k]+(47-n[k])*.035+gauss()*1.1);n.fisc=clamp(n.fisc+(52-n.fisc)*.05+gauss());
  const avg=Object.keys(NAT).reduce((a,k)=>a+n[k],0)/8;S.pres.appr=clamp(S.pres.appr+(avg-1-S.pres.appr)*.07+gauss()*1.6,12,80)}
 S.nat.ten=clamp(S.nat.ten+((isP(S)?56+S.p.stance*.12:50)-S.nat.ten)*.05+gauss()*1.5);
 const base={kmt:33.3,dpp:32.2,tpp:15,npp:3};for(const k of PN){const s=S.sup;s[k]=clamp(s[k]+(base[k]-s[k])*.03+gauss()*.5+(k===S.pres.p?(S.pres.appr-45)*.018:0)+(k===p.party?p.fame*(p.appr-48)*.0004:0),.5,58)}
 const T=Object.values(S.sup).reduce((a,b)=>a+b,0);if(T>96)for(const k in S.sup)S.sup[k]*=96/T;
 S.turn++;p.age+=1/6;S.acts={};S.ap=p.stress>=88?2:3;S.news=pick(NEWS);fx(S.news[2],{full:1});
 if(isBy(S.turn))runElection('by');
 else if(isLocal(S.turn))runElection('local');
 else if(isNat(S.turn))runElection('nat');
 else{
  const got=[];
  if(S.run&&S.run.at===S.turn+1&&['mayor','leg','pres'].includes(S.run.k))S.q.push({t:'debate',i:0,sc:0,qs:shuffle3()});
  if(p.stress>=98){ach('fire');S.q.push({t:'sp',id:'hospital'})}
  if(p.dirt>12&&rnd()<p.dirt/240&&!(S.st.court>S.turn-6))S.q.push({t:'sp',id:'scandal'});
  if(S.office&&['mayor','council','leg'].includes(S.office.k)&&S.turn-S.office.since>=6&&p.appr<31&&rnd()<.3&&!(S.st.rec>S.turn-12))S.q.push({t:'sp',id:'recall'});
  const n=S.turn===1?1:rnd()<.8?(rnd()<.22?2:1):0;
  for(let i=0;i<n&&S.q.length<3;i++){const e=drawEvent(got);if(e){got.push(e.id);pushEvent(e)}}}
 if(S.nat.ten>=99){if(isP(S)){end('strait')}else S.nat.ten=80}
 if((S.st.sick||0)>=3)end('health');if(p.age>=82)end('old');
 check()}
function shuffle3(){const a=DEBATE.map((_,i)=>i),o=[];while(o.length<3)o.push(a.splice(Math.floor(rnd()*a.length),1)[0]);return o}
function check(){const p=S.p;if(p.money>=3000)ach('rich');if(p.fame>=90)ach('star');if(p.appr>=80)ach('love')}
let ACHHOOK=()=>{};const ach=id=>ACHHOOK(id);
function score(){const s=S.st,p=S.p;let l=0;if(s.nat0)l=Object.keys(NAT).reduce((a,k)=>a+S.nat[k]-s.nat0[k],0)/8;
 return Math.max(0,Math.round(s.peak*9+s.wins*4+Math.min(s.bills,12)*2+Math.min(s.proj,12)*1.5+s.presT*10+l*1.5+(p.att.int-45)*.25+(p.appr-45)*.3+(S.own?(S.leg.own||0)*.3:0)))}
const grade=n=>n>=115?'S':n>=85?'A':n>=58?'B':n>=30?'C':'D';
function end(k){if(S.over)return;const n=score()-(k==='jail'?35:k==='strait'?20:0);S.over={k,s:Math.max(0,n),g:grade(n)};S.q=[];if(k==='term'||(k==='retire'&&S.st.presT))ach('retire');if(k==='jail')ach('jail')}

// Bring older saves up to date
function migrate(s){const p=s.p;if(!TOWNS[p.town])p.town=seatOf(p.home);if(typeof s.lp!=='string'||s.lp.length!==TK.length)s.lp=LP24;
 for(const o of[s.office,s.run])if(o&&['village','town'].includes(o.k)&&!TOWNS[o.c]){const c=COUNTIES[o.c]?o.c:p.home;o.c=c===p.home?p.town:TOF[c].find(t=>!TOWNS[t].dist)||seatOf(c)}
 return s}
