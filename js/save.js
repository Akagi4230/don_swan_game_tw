// Saves live in this browser and, when the page is opened signed in on claude.ai, are mirrored to the player's private cloud space.
const Store={mem:{},db:null,busy:{},next:{},
 get(k){try{const v=localStorage.getItem('twe.'+k);if(v!=null)return JSON.parse(v)}catch(e){}return this.mem[k]??null},
 put(k,v){this.mem[k]=v;try{localStorage.setItem('twe.'+k,JSON.stringify(v));return true}catch(e){return false}},
 save(slot,cloud=true){if(!S)return;const rec={t:Date.now(),s:JSON.parse(JSON.stringify(S))};this.put('slot.'+slot,rec);if(cloud)this.push('slot-'+slot,rec)},
 load(slot){const r=this.get('slot.'+slot);return r&&r.s&&valid(r.s)?migrate(r.s):null},
 del(slot){const r={t:Date.now(),s:null};this.put('slot.'+slot,r);this.push('slot-'+slot,r)},
 push(id,rec){if(!this.db)return;this.next[id]={t:rec.t,d:JSON.stringify(rec.s)};this.flush(id)},
 async flush(id){if(this.busy[id]||!this.next[id])return;this.busy[id]=1;const v=this.next[id];delete this.next[id];try{await this.db.doc(id).set(v)}catch(e){console.warn('cloud save',e)}this.busy[id]=0;if(this.next[id])this.flush(id)},
 async connect(done){try{if(!self.claude||!claude.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const uid=await user.id();if(!uid)return;
   const col=db.collection('data/users/'+uid);this.db={doc:id=>col.doc(id)};const snap=await col.get();const seen={};
   for(const d of snap.docs){const v=d.data();if(!v||typeof v.d!=='string')continue;seen[d.id]=v.t;let s=null;try{s=JSON.parse(v.d)}catch(e){continue}
    if(d.id==='ach'){if(Array.isArray(s))s.forEach(a=>ACH[a]&&!Ach.includes(a)&&Ach.push(a));this.put('ach',Ach);continue}
    const m=d.id.match(/^slot-(auto|[123])$/);if(!m)continue;const L=this.get('slot.'+m[1]);if((!L||L.t<v.t)&&(s===null||valid(s)))this.put('slot.'+m[1],{t:+v.t||0,s})}
   if(!snap.metadata||!snap.metadata.fromCache)for(const k of['auto','1','2','3']){const L=this.get('slot.'+k);if(L&&L.t>(seen['slot-'+k]||0))this.push('slot-'+k,L)}
   if(Ach.length)this.push('ach',{t:Date.now(),s:Ach});done()}catch(e){console.warn('cloud',e)}},
 code(){const b=new TextEncoder().encode(JSON.stringify(S));let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s)},
 decode(c){try{const s=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.trim()),x=>x.charCodeAt(0))));return valid(s)?migrate(s):null}catch(e){return null}}};
function valid(s){return!!(s&&s.v===1&&s.p&&s.nat&&s.cty&&Array.isArray(s.q)&&Number.isFinite(s.turn)&&Number.isFinite(s.p.money)&&s.p.att&&s.p.grp&&COUNTIES[s.p.home]&&(!s.own||/^#[0-9a-f]{6}$/i.test(s.own.c)))}
let Ach=Store.get('ach')||[];if(!Array.isArray(Ach))Ach=[];
