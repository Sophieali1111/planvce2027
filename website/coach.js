(()=>{
const root=document.getElementById('c'),G=window.PlannerGen,el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a=='style'?e.style.cssText=p[a]:e[a]=p[a];e.append(...k.filter(x=>x!=null));return e};
let code=(location.hash.match(/^#([\w-]{40,})$/)||[])[1];
const J=(v,d)=>{try{return JSON.parse(v)??d}catch{return d}},iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=t=>{const d=Math.floor((Date.now()-new Date(t))/864e5);return d<1?'today':d==1?'yesterday':d+' days ago'};
let list=[],find='';
const stat=(n,l)=>el('div',{},el('b',{textContent:n}),el('span',{className:'sm soft',textContent:l}));
const card=s=>{const S=G.make(J(s.seed,{})),D=s.docs||{},H=J(D['cfg/habits'],S.H0),hn=Array.isArray(H)&&H.length||8,days=[...Array(7)].map((_,i)=>{const d=new Date;d.setDate(d.getDate()-i);return J(D['days/'+iso(d)],{})||{}});
 const t=days.reduce((a,o)=>a+Object.values(o.h||{}).filter(Boolean).length,0),sl=days.map(o=>+o.sleep).filter(x=>x>0),av=sl.length?(sl.reduce((a,b)=>a+b)/sl.length).toFixed(1)+' h':'–';
 const sac=J(D['cfg/sacs'],[]),L=Array.isArray(sac)?sac:[],low=[],box=el('div',{});
 for(const k in S.GO){const r=L.filter(x=>x?.s==k&&Number.isFinite(+x.m));if(!r.length)continue;const m=r.reduce((a,x)=>a+ +x.m,0)/r.length,bad=m<S.GO[k];if(bad)low.push(k);box.append(el('div',{className:'row sp sm'},el('span',{textContent:S.SUB[k][0]}),el('b',{textContent:m.toFixed(0)+'% of '+S.GO[k]+'%',style:bad?'color:var(--hot)':''})))}
 const wk=Object.keys(D).filter(k=>k.startsWith('weeks/')).sort().pop(),W=wk?J(D[wk],{})||{}:null,Q=J(D['cfg/quests'],S.Q0),red=W?Object.keys(W.g||{}).filter(i=>W.g[i]=='r').map(i=>(Array.isArray(Q)?Q:[]).find(q=>q?.id==i)?.t).filter(Boolean):[];
 const flag=(Date.now()-new Date(s.seen))/864e5>=7?'Quiet for a week':sl.length>=3&&parseFloat(av)<7?'Low sleep':red.length?'Stuck on a quest':low.length?'Below a SAC target':'';
 const msg=el('p',{className:'sm',role:'status'}),ln=el('button',{className:'t',textContent:'New link'}),rm=el('button',{className:'t',textContent:'Delete'});let a=0,b=0;
 ln.onclick=async()=>{if(!a){a=1;ln.textContent='Old link stops working. Tap again';setTimeout(()=>{a=0;ln.textContent='New link'},6000);return}try{const c=await window.PlannerNet('vp_relink',{code:code+'~'+s.id}),u=location.href.replace(/coach(\.html)?(#.*)?$/,'planner.html#today.'+c);try{await navigator.clipboard.writeText(u);msg.textContent='New link copied. Send it to the student.'}catch{msg.textContent=u;msg.className='lk'}}catch{msg.textContent='That did not work. Try again.'}};
 rm.onclick=async()=>{if(!b){b=1;rm.textContent='Delete for good? Tap again';setTimeout(()=>{b=0;rm.textContent='Delete'},6000);return}try{await window.PlannerNet('vp_delete',{code:code+'~'+s.id});list=list.filter(x=>x!=s);draw()}catch{msg.textContent='That did not work. Try again.'}};
 return el('section',{className:'card'},el('div',{className:'row sp'},el('h2',{textContent:s.name}),flag?el('span',{className:'tag go',textContent:flag}):null),
  el('p',{className:'sm soft',textContent:`Goal ATAR ${S.A.atar}. Last opened ${ago(s.seen)}.`}),
  el('div',{className:'kv'},stat(Math.round(t/(hn*7)*100)+'%','ticks, 7 days'),stat(av,'average sleep'),stat(L.length,'SACs added')),box,
  W?el('p',{className:'sm'},el('b',{textContent:'Last review: '}),red.length?'red on '+red.join(', '):Object.values(W.g||{}).filter(Boolean).length?'nothing red':'started',W.next?'. Next: '+String(W.next).slice(0,200):''):el('p',{className:'sm soft',textContent:'No weekly review in the last two weeks.'}),
  el('div',{className:'row'},el('a',{href:'planner.html#today.'+code+'~'+s.id,target:'_blank',rel:'noopener',textContent:'Open and edit planner'}),ln,rm),msg)};
const draw=()=>{const f=el('input',{type:'search',placeholder:'Find a student',value:find,ariaLabel:'Find a student',style:'max-width:280px'}),grid=el('div',{className:'cs'}),fill=()=>grid.replaceChildren(...list.filter(s=>s.name.toLowerCase().includes(find.toLowerCase())).map(card));
 f.oninput=()=>{find=f.value;fill()};const c=el('button',{textContent:'Copy quiz address'});c.onclick=async()=>{const u=location.href.replace(/coach(\.html)?(#.*)?$/,'');try{await navigator.clipboard.writeText(u);c.textContent='Copied'}catch{c.textContent=u}};
 const r=el('button',{textContent:'Refresh'});r.onclick=load;fill();
 root.replaceChildren(el('h1',{textContent:'Your students'}),el('p',{className:'soft',style:'margin:8px 0 16px',textContent:list.length?`${list.length} student${list.length>1?'s':''}, most recent first.`:'No one has taken the quiz yet. Send students your quiz address to start.'}),el('div',{className:'row'},f,c,r),grid)};
const load=async()=>{if(!code)return root.replaceChildren(el('h1',{textContent:'Coach page'}),el('p',{textContent:'Open this page with your private coach link from the setup page.'}));
 try{list=await window.PlannerNet('vp_list',{coach:code});draw()}catch(e){root.replaceChildren(el('h1',{textContent:'Coach page'}),el('p',{textContent:e.bad?'That coach link does not work. Make it again on the setup page.':'Could not load your students. Check your internet and refresh.'}))}};
load();
})();
