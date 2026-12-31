(()=>{
const $=i=>document.getElementById(i),say=(t,form)=>{$('gm').textContent=t;$('gf').hidden=!form},G=window.PlannerGen,LK='planner2027-link';
const ex=h=>(h.match(/\.([\w-]{40,}(?:~\d+)?)$/)||[])[1];
let code=ex(location.hash);const coach=()=>/~/.test(code||'');try{if(code){if(!coach())localStorage.setItem(LK,code)}else code=localStorage.getItem(LK)}catch{}
const rpc=(f,a)=>window.PlannerNet(f,{code,...a});
const rows={},rev={},busy={},subs={};let top=0,stale=0,started=0;
const emit=c=>(subs[c]||[]).forEach(f=>f({docs:Object.keys(rows).filter(k=>k.startsWith(c+'/')&&rows[k].v!=='null').map(k=>({id:k.slice(c.length+1),data:()=>rows[k]})),metadata:{fromCache:false}}));
const take=l=>{const hit=new Set;for(const r of l){top=Math.max(top,r.rev);if(busy[r.k]){stale=1;continue}if(rev[r.k]>=r.rev)continue;rev[r.k]=r.rev;rows[r.k]={v:r.v,t:r.t};hit.add(r.k.split('/')[0])}hit.forEach(emit)};
const pull=async full=>take(await rpc('vp_pull',{since:full?0:top})),quiet=f=>pull(f).catch(()=>{}),wait=n=>new Promise(r=>setTimeout(r,n));
const save=async(k,rec)=>{busy[k]=(busy[k]||0)+1;rows[k]=rec;let err;
 try{for(const n of[0,1000,4000]){await wait(n);try{const v=await rpc('vp_push',{key:k,val:rec.v,at:rec.t});rev[k]=Math.max(rev[k]||0,v);return}catch(e){err=e}}throw err}
 finally{busy[k]--;if(!busy[k]&&stale){stale=0;quiet(1)}}};
const db={collection:c=>({onSnapshot(f){(subs[c]=subs[c]||[]).push(f);queueMicrotask(()=>emit(c))},doc:i=>({set:r=>save(c+'/'+i,r),delete:()=>save(c+'/'+i,{v:'null',t:Date.now()})})})};
const keep=()=>{if(!ex(location.hash))history.replaceState(null,'','#'+(location.hash.slice(1).split('.')[0]||'today')+'.'+code)};
const open=async()=>{if(started||!code)return;started=1;say('Opening your planner…');let seed;
 try{seed=G.make(JSON.parse(await rpc('vp_seed',{})));await pull(1)}
 catch(e){started=0;if(e?.bad){try{if(!coach())localStorage.removeItem(LK)}catch{}return say('That link does not work any more. Paste the full link you saved, or ask your coach for a new one.',1)}return say('Could not reach the planner. Check your internet, then refresh.')}
 window.PLANNER_SEED=seed;window.PLANNER_COACH=coach();window.PLANNER_ID=coach()?'c'+code.split('~')[1]:code.slice(0,10);
 G.paint(seed.A.theme,seed.A.font);const t=seed.A.name=='My'?'My 2027':seed.A.name+'’s 2027';$('ttl').textContent=t;document.title=t;
 keep();addEventListener('hashchange',keep);window.claude={use:async n=>n=='db'?db:n=='user'?{canEdit:async()=>true}:null};
 if(coach()){$('rm').hidden=true;$('cl').hidden=true;$('fn').textContent='You opened this from your coach page.'}
 $('gate').hidden=true;window.startPlanner();
 setInterval(()=>{if(!document.hidden)quiet()},10000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)quiet(1)});addEventListener('online',()=>quiet(1))};
$('lg').onsubmit=e=>{e.preventDefault();code=ex($('ln').value.trim());if(!code)return say('That does not look like the full link. Copy all of it.',1);try{if(!coach())localStorage.setItem(LK,code)}catch{}open()};
$('cl').onclick=async()=>{try{await navigator.clipboard.writeText(location.href.split('#')[0]+'#today.'+code);$('cl').textContent='Link copied'}catch{$('cl').textContent='Copy it from the address bar'}setTimeout(()=>$('cl').textContent='Copy my link',3000)};
let sure=0;$('rm').onclick=async()=>{if(!sure){sure=1;$('rm').textContent='Delete everything for good? Tap again';setTimeout(()=>{sure=0;$('rm').textContent='Delete my planner'},6000);return}
 try{await rpc('vp_delete',{});try{localStorage.removeItem(LK);localStorage.removeItem('planner2027-'+window.PLANNER_ID)}catch{}location.href='index.html'}catch{$('rm').textContent='Could not delete. Try again'}};
code?open():say('Open the full link you saved, or paste it here.',1);
})();
