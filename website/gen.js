/* Turns quiz answers into a planner. Everything coming in is cleaned first. */
(()=>{
const EN='E',MA='M',S='s';
const SUBJECTS={eng:['English',[22,28,34,39,45],EN],eal:['EAL',[20,26,32,39,45],EN],enl:['English Language',[27,33,38,42,47],EN],lit:['Literature',[26,31,36,41,46],EN],
gm:['General Maths',[23,28,33,38,44],MA],mm:['Maths Methods',[28,35,41,45,49],MA],sp:['Specialist Maths',[36,42,47,51,54],MA],
bio:['Biology',[25,30,36,41,46]],che:['Chemistry',[28,34,39,43,47]],ph:['Physics',[26,32,37,42,47]],psy:['Psychology',[23,28,33,39,45]],env:['Environmental Science',[23,28,33,38,44]],
acc:['Accounting',[25,31,36,41,46]],bm:['Business Management',[22,27,32,38,44]],eco:['Economics',[26,31,37,42,46]],leg:['Legal Studies',[23,28,34,40,45]],pol:['Politics',[27,32,37,42,46]],
hhd:['Health and Human Development',[21,26,31,37,43]],pe:['Physical Education',[22,27,33,38,44]],geo:['Geography',[23,28,34,39,45]],anc:['Ancient History',[21,27,33,39,45]],aus:['Australian History',[21,27,34,40,46]],rev:['History: Revolutions',[23,29,34,40,45]],phi:['Philosophy',[24,30,35,41,46]],soc:['Sociology',[20,25,31,37,44]],rel:['Religion and Society',[23,28,34,39,45]],
da:['Data Analytics',[21,26,31,37,44],'',S],sd:['Software Development',[23,28,34,39,45],'',S],alg:['Algorithmics',[32,38,42,46,49]],sy:['Systems Engineering',[21,26,32,38,44],'',S],pd:['Product Design and Technologies',[18,23,29,36,43],'',S],vcd:['Visual Communication Design',[21,26,32,37,44],'',S],ame:['Art Making and Exhibiting',[19,25,31,37,44],'',S],acp:['Art Creative Practice',[21,26,32,38,44],'',S],med:['Media',[20,26,31,37,44],'',S],food:['Food Studies',[18,23,29,35,42]],
dra:['Drama',[23,28,34,39,44]],the:['Theatre Studies',[24,29,34,39,45]],dan:['Dance',[24,28,32,37,43]],mco:['Music Composition',[26,31,35,40,45]],mcp:['Music Contemporary Performance',[23,28,33,38,44]],min:['Music Inquiry',[22,27,33,39,45]],mrp:['Music Repertoire Performance',[27,33,37,42,46]],
fr:['French',[36,41,45,48,51]],ja:['Japanese Second Language',[33,38,43,47,50]],cfl:['Chinese First Language',[25,32,38,43,47]],csl:['Chinese Second Language',[35,40,45,48,51]],csa:['Chinese Second Language Advanced',[32,38,42,46,49]],ind:['Indonesian Second Language',[32,37,42,46,48]],it:['Italian',[32,37,41,44,48]],de:['German',[34,39,43,46,49]],es:['Spanish',[29,35,41,45,48]],
agr:['Agricultural and Horticultural Studies',[20,24,29,35,41]],out:['Outdoor and Environmental Studies',[20,24,30,35,42]],ext:['Extended Investigation',[27,32,38,42,46]]};
const THEMES={brown:['Beige and brown','#ebe1d2','#f7f1e7','#33241a','#6a5344','#cfbda4','#dccbb2','#8a6748','#4a3426','#a4562f'],sage:['Sage green','#e3e9de','#f4f7f1','#20301f','#4f6350','#b9c7b3','#cbd8c4','#55745a','#2d4632','#a8562c'],rose:['Soft pink','#f6e4e6','#fdf5f5','#3a1f27','#7a4f5a','#e2bfc6','#efced4','#a3566a','#6b2c40','#b23a55'],sky:['Sky blue','#dfeaf3','#f4f9fd','#14283a','#47627a','#b0c9dd','#c5dbec','#3f7199','#1c4364','#c2502e'],lilac:['Lilac','#eae4f4','#f8f5fc','#291f3d','#5f5478','#c9bce0','#d9cfec','#7359a3','#432f6b','#b0457c'],butter:['Butter yellow','#f8efcf','#fefaea','#33290d','#6b5a28','#dfcd92','#efdfa6','#836718','#4d3c0c','#b34a24'],mono:['Black and white','#ececec','#ffffff','#161616','#555555','#c4c4c4','#d8d8d8','#636363','#1d1d1d','#b3261e'],night:['Navy','#dde2ee','#f5f7fb','#141c33','#4c587a','#b1bcd6','#c6d0e6','#4c62a0','#1b2850','#bf4c2c']};
const FONTS={clean:['Clean','Figtree'],round:['Rounded','Nunito'],classic:['Classic','Lora'],tech:['Techy','Space Grotesk']};
const BLOCKS={scroll:['Scrolling on my phone','Picking up the phone “for a minute”.','If I sit down to study, then the phone goes in another room first.'],tired:['Being too tired','Getting home with no energy left.','If I am worn out, then I do a 20-minute version and sleep on time.'],start:['Struggling to start','Putting it off because it feels too big.','If I am stuck starting, then I do one easy question with a timer on.'],busy:['Too much on','Other commitments eat the study time.','If a night is full, then I move that study to the next free block, not to midnight.'],forget:['Losing track of what’s due','A SAC sneaks up.','If a date is announced, then I put it in Dates that same day.']};
const HEALTH={sleep:['Sleep better',s=>`Sleep ${s} hours and wake at the same time`,'Everything else gets easier with sleep.'],energy:['Have more energy','Steady sleep, food and movement','Energy is what makes the study hours count.'],strong:['Get stronger','Train every week and get stronger','Strength builds from showing up, week after week.'],event:['Finish an event or race','Get ready for an event you’re excited about','Having something to train for makes it fun.'],calm:['Feel calmer','Build calm into the week','A calmer week makes a clearer head.']};
const SOCIAL={week:['See friends every week','One real catch-up every week'],family:['More family time','Two family dinners a week, phones away'],both:['Friends and family both','One friends catch-up and one family night a week'],new:['Meet new people','Say yes to one new thing with people each fortnight']};
const HOB={baking:'Baking or cooking',music:'Music',art:'Art',reading:'Reading',gaming:'Gaming',coding:'Coding or robotics',photo:'Photography or video',garden:'Gardening',craft:'Craft or sewing',lang:'Learning a language'};
const SPORT={run:'Run',swim:'Swim',cycle:'Ride',gym:'Gym',team:'Team sport practice',martial:'Martial arts',dance:'Dance',yoga:'Yoga or Pilates',walk:'Walk',tri:'Swim, ride or run'};
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const txt=(v,n)=>String(v??'').replace(/[<>&"`\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,' ').replace(/'/g,'’').replace(/\s+/g,' ').trim().slice(0,n);
const num=(v,a,b,d)=>{v=parseFloat(v);return Number.isFinite(v)?Math.min(b,Math.max(a,v)):d};
const tm=(v,d)=>{const m=/^(\d\d):(\d\d)$/.exec(v||'');return m&&+m[1]<24&&+m[2]<60?+m[1]*60+ +m[2]:d};
const day=(v)=>/^2027-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(v||'')&&new Date(v+'T12:00:00Z').toISOString().slice(0,10)==v?v:'';
const pick=(o,v,d)=>own(o,v)?v:d,many=(o,v,n)=>[...new Set(Array.isArray(v)?v:[])].filter(x=>typeof x=='string'&&own(o,x)).slice(0,n);
const clean=a=>{a=a&&typeof a=='object'?a:{};const seen={},sta=Math.min(660,Math.max(420,tm(a.start,525))),tra=num(a.travel,0,120,30);return{
 name:txt(a.name,30)||'My',atar:num(a.atar,50,99.95,80),dream:txt(a.dream,90),
 subs:(Array.isArray(a.subs)?a.subs:[]).filter(s=>s&&own(SUBJECTS,s.k)&&!seen[s.k]&&(seen[s.k]=1)).slice(0,7).map(s=>({k:s.k,done:!!s.done,score:num(s.score,0,50,30),now:num(s.now,0,100,60),goal:num(s.goal,40,100,75)})),
 wd:num(a.wd,0.5,4,2),we:num(a.we,1,12,6),ho:num(a.ho,0,6,2),
 start:sta,finish:Math.min(1080,Math.max(sta+240,tm(a.finish,915))),travel:tra,wake:Math.max(300,Math.min(540,sta-tra-30,tm(a.wake,390))),sleep:num(a.sleep,8,10,8.5),
 com:(Array.isArray(a.com)?a.com:[]).slice(0,14).map(c=>({n:txt(c?.n,40),d:num(c?.d,0,6,0)|0,s:tm(c?.s,-1),e:tm(c?.e,-1),t:pick({study:1,move:1,robot:1,fun:1,work:1},c?.t,'robot'),tr:num(c?.tr,0,120,0),hol:!!c?.hol})).filter(c=>c.n&&c.s>=0&&c.e>c.s),
 sport:many(SPORT,a.sport,5),sess:num(a.sess,0,5,2)|0,when:a.when=='am'?'am':'pm',health:pick(HEALTH,a.health,'energy'),event:txt(a.event,60),
 hob:many(HOB,a.hob,5),quest:txt(a.quest,60),social:pick(SOCIAL,a.social,'both'),block:pick(BLOCKS,a.block,'start'),
 dates:(Array.isArray(a.dates)?a.dates:[]).slice(0,20).map(x=>({d:day(x?.d),t:txt(x?.t,60),k:x?.k=='c'?'c':'x'})).filter(x=>x.d&&x.t),
 theme:pick(THEMES,a.theme,'brown'),font:pick(FONTS,a.font,'clean'),on:/^202[67]-\d\d-\d\d$/.test(a.on||'')?a.on:'2026-12-31'}};
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const DN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const MODE={summer:'Summer holidays',term:'Term time',break:'Term break',push:'Term 3 and 4 push',papers:'Practice papers and exams',after:'After exams'};
const AT=[[50,92.45],[60,105.82],[70,119.65],[75,126.96],[80,134.92],[85,143.72],[90,154.46],[95,168.75],[96,172.66],[97,177.27],[98,183.06],[99,191.08]];
const scale=(k,r)=>{const a=SUBJECTS[k][1],x=Math.min(45,Math.max(25,r)),i=Math.min(3,Math.floor((x-25)/5));return a[i]+(a[i+1]-a[i])*(x-25-i*5)/5};
const agg=s=>{const v=Object.keys(s).map(k=>({k,g:SUBJECTS[k][2],x:scale(k,s[k])})).sort((a,b)=>b.x-a.x),e=v.find(x=>x.g==EN);if(!e)return null;const p=[e],r=[];for(const x of v){if(x==e)continue;if(p.length<4&&!(x.g&&p.filter(y=>y.g==x.g).length>=2))p.push(x);else r.push(x)}return p.reduce((a,x)=>a+x.x,0)+r.slice(0,2).reduce((a,x)=>a+x.x*.1,0)};
const need=g=>{if(g>=99)return 191.08;let i=AT.findIndex((a,j)=>j+1<AT.length&&g<AT[j+1][0]);i=Math.max(0,i);return AT[i][1]+(AT[i+1][1]-AT[i][1])*(g-AT[i][0])/(AT[i+1][0]-AT[i][0])};
const nearest=n=>{let r='';if(n<AT[0][1])return'below 50';if(n>=191.08)return'99+';const i=AT.findIndex((a,j)=>n<AT[j+1][1]);return'about '+(AT[i][0]+(AT[i+1][0]-AT[i][0])*(n-AT[i][1])/(AT[i+1][1]-AT[i][1])).toFixed(1)};

function make(raw){
 const A=clean(raw),live=A.subs.filter(s=>!s.done),warn=[],T0={},nm=k=>SUBJECTS[k][0];
 const hobs=A.hob.map(h=>HOB[h]),sports=A.sport.map(s=>SPORT[s]);
 for(const mode in MODE){
  const T=T0[mode]=[],cr=Object.fromEntries(live.map(s=>[s.k,0]));let hi=0,ti=0,idn=0,carry=0;const late=[],short={};
  const next=()=>{if(!live.length)return'Study';for(const s of live)cr[s.k]+=Math.max(6,s.goal-s.now)+4;const t=Object.values(cr).reduce((a,b)=>a+b,0),k=live.map(s=>s.k).sort((a,b)=>cr[b]-cr[a])[0],w=live.reduce((a,s)=>a+Math.max(6,s.goal-s.now)+4,0);cr[k]-=w;return k};
  const school=mode=='term'||mode=='push',coms=d=>A.com.filter(c=>c.d==d&&(school||c.hol));
  const load=d=>coms(d).reduce((a,c)=>a+c.e-c.s,0)+(d>4?-60:0),hasMove=d=>coms(d).some(c=>c.t=='move');
  const td=[];if(sports.length)for(const d of[0,1,2,3,4,5,6].filter(d=>!hasMove(d)).sort((a,b)=>load(a)-load(b)||[5,1,3,0,6,2,4].indexOf(a)-[5,1,3,0,6,2,4].indexOf(b)))if(td.length<Math.min(A.sess,6))td.push(d);
  for(let d=0;d<7;d++){
   const wk=d<5,sc=wk&&school,L=[],cs=coms(d);
   const gaps=(a,b)=>{const r=[];let p=a;for(const x of L.slice().sort((x,y)=>x.s-y.s)){if(x.e<=p)continue;if(x.s>=b)break;if(x.s>p)r.push([p,Math.min(b,x.s)]);p=Math.max(p,x.e)}if(p<b)r.push([p,b]);return r};
   const put=(s,e,c,l)=>{s=Math.round(s);e=Math.round(e);if(e-s<5)return false;const g=gaps(s,e);if(g.length!=1||g[0][0]!=s||g[0][1]!=e)return false;L.push({s,e,c,l});return true};
   const fit=(n,a,b,min,c,l)=>{for(const m of[n,min]){const g=gaps(a,b).find(g=>g[1]-g[0]>=m);if(g){const e=Math.min(g[1],g[0]+n);return put(g[0],e,c,l)&&L[L.length-1]}}return null};
   const wake=mode=='after'?Math.max(A.wake,420):A.wake;let bed=A.wake+1440-A.sleep*60;const lastEnd=Math.max(0,...cs.map(c=>c.e+c.tr));
   if(lastEnd+30>bed){bed=Math.min(1410,lastEnd+30);late.push(DN[d])}
   bed=Math.min(1425,bed);
   put(wake,wake+20,'rest','Wake, water, daylight');put(bed,Math.min(1439,bed+15),'rest','Lights out');
   let home=wake+20;
   if(sc){put(A.start,A.finish,'school','School');if(A.travel)put(A.start-A.travel,A.start,'travel','Travel to school')}
   for(const c of cs){if(!put(c.s,c.e,c.t,c.n)){if(mode=='term')warn.push(`${c.n} on ${DN[d]} clashes with something else, so check that day.`);continue}if(c.tr){for(let q=c.tr;q>=5;q-=5)if(put(c.s-q,c.s,'travel','Travel to '+c.n))break;put(c.e,c.e+c.tr,'travel','Travel home')}}
   if(sc){home=A.finish;if(A.travel){if(put(A.finish,A.finish+A.travel,'travel','Travel home'))home+=A.travel}const lv=A.start-A.travel;if(!put(lv-35,lv-5,'food','Breakfast and get ready'))fit(30,wake+20,lv,10,'food','Quick breakfast');fit(20,home,home+90,10,'food','Snack and a break');home+=20}
   else{fit(40,Math.max(wake+20,450),690,20,'food','Breakfast');fit(45,735,855,25,'food','Lunch')}
   put(bed-30,bed,'rest','Phone parked, bag packed, read');
   if(!fit(45,1110,1215,45,'food','Dinner')&&!fit(45,1035,1260,30,'food','Dinner'))fit(25,960,bed-30,15,'food','Quick dinner');
   if(d==6)fit(15,1170,bed-30,10,'rest','Weekly review');
   const top=bed-30;
   if(td.includes(d)){const l=sports[ti++%sports.length],n=wk?45:60;let ok=0;if(A.when=='am')ok=fit(n,wake+20,sc?A.start-A.travel-35:600,30,'move',l);if(!ok)fit(n,sc?home:900,1200,30,'move',l)}
   // people time is placed before study so it does not get squeezed out
   if(d==5)fit(150,sc?home:870,1290,60,'people','Friends');
   if(d==6&&mode!='papers')fit(90,870,1290,45,'people','Family time');
   if(!school&&mode!='papers'&&(d==1||d==3))fit(150,840,1080,60,'people','Friends');
   if(mode=='after'&&d==4)fit(150,840,1080,60,'people','Friends');
   const done=cs.filter(c=>c.t=='study').reduce((a,c)=>a+c.e-c.s,0);
   let want=mode=='after'?0:mode=='papers'?(wk?300:d==5?240:120):sc?(A.wd+(mode=='push'?.25:0))*60:wk?A.ho*60:mode=='term'||mode=='push'?A.we*(d==5?.55:.45)*60:A.ho*(d==5?60:0);
   if(d==6)want+=carry;const goal=want=Math.round(want/5)*5;want-=done;let n=0;
   const max=sc?90:mode=='papers'?150:90;
   const label=m=>{n++;if(mode=='papers'){if(n%2)return'Timed paper: '+nm2(next());return'Mark it and fix errors'}const a=next();if(m<=55||live.length<2)return tag(a,d);let b=next();if(b==a)b=live.map(s=>s.k).filter(k=>k!=a).sort((x,y)=>cr[y]-cr[x])[0];return tag(a,d)+', then '+nm2(b)};
   const nm2=k=>own(SUBJECTS,k)?nm(k):'Study',tag=(k,d)=>nm2(k)+(d>4&&own(SUBJECTS,k)&&SUBJECTS[k][3]==S?' SAT project':'');
   const from=sc?home:Math.max(wake+20,510);
   for(let guard=0;want>=20&&guard<12;guard++){const g=gaps(from,top).filter(g=>g[1]-g[0]>=30)[0];if(!g)break;let m=Math.min(max,want,g[1]-g[0]);if(want-m>0&&want-m<20)m=Math.min(want,g[1]-g[0]);if(m<20)break;if(!put(g[0],g[0]+m,'study',label(m)))break;want-=m;if(want>0)put(g[0]+m,Math.min(g[1],g[0]+m+15),'gap','')}
   if(want>=20&&sc){const g=gaps(wake+20,A.start-A.travel-35).find(g=>g[1]-g[0]>=30);if(g){const m=Math.min(60,want,g[1]-g[0]);put(g[0],g[0]+m,'study',label(m));want-=m}}
   if(d==5)carry=Math.max(0,want);else if(want>=20){const f=x=>(Math.round(x/6)/10).toString(),k=d==6?'x':f(goal-want)+' of '+f(goal);(short[k]=short[k]||[]).push(d==6?f(want):DN[d])}
   if(hobs.length&&!cs.some(c=>c.t=='fun')&&(mode=='after'||!school||[0,2,4,6].includes(d)))fit(mode=='after'?90:45,home,top,30,'fun',hobs[hi++%hobs.length]);
   for(const b of L.filter(b=>b.c!='gap').sort((a,b)=>a.s-b.s))T.push({id:mode.slice(0,2)+d+'-'+idn++,d,s:hm(b.s),e:hm(b.e),c:b.c,l:b.l});
  }
  const list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a[a.length-1]:a[0];
  if(mode=='term'){if(late.length)warn.push(`${list(late)} finish${late.length>1?'':'es'} late, so bedtime moves back. Take the next morning gently.`);for(const k in short)warn.push(k=='x'?`Your weekend is about ${short[k][0]} hours short of the study you asked for.`:`${list(short[k])} only fit${short[k].length>1?'':'s'} ${k} hours of study.`)}
 }
 const GO={},GT={};for(const s of live){GO[s.k]=s.goal;GT[s.k]=s.goal+'%+'}
 const S0={};let x=22;do{x+=.5;for(const s of A.subs)S0[s.k]=s.done?Math.min(45,Math.max(25,s.score)):Math.round(Math.min(45,Math.max(25,x+(s.goal-75)/4)))}while(x<50&&(agg(S0)??0)<need(A.atar));
 const gap=live.slice().sort((a,b)=>(b.goal-b.now)-(a.goal-a.now)),f=gap[0],B=BLOCKS[A.block],H=HEALTH[A.health],sat=live.filter(s=>SUBJECTS[s.k][3]==S);
 const all=live.map(s=>nm(s.k)+' '+s.goal+'%').join(', '),mid=f?Math.round((f.now+f.goal)/2):0,ht=typeof H[1]=='function'?H[1](A.sleep):H[1],sq=A.quest||(hobs[0]?'Make time for '+hobs[0].toLowerCase():'Try something new just for fun');
 const st=(q,a)=>a.filter(x=>x[0]>=A.on).map((x,i)=>({by:x[0],t:x[1],id:'s'+i,ok:0}));
 const why=A.dream?'It moves you towards this: '+A.dream+'.':'It gives you more choices after Year 12.';
 const Q0=[
 {id:'a1',q:0,k:'ms',t:f&&f.goal>f.now?`Lift ${nm(f.k)} from ${f.now}% to ${mid}%`:'Start the year strong in every subject',why:(f?nm(f.k)+' has the biggest gap to close. ':'')+why,m:`${f?`${mid}% or more on your last ${nm(f.k)} task this term. `:''}Every mistake logged and redone.`,r:B[1],p:B[2],st:st(0,[['2027-01-15',f?`Mark every ${nm(f.k)} topic green, yellow or red`:'List every topic for this year'],['2027-01-24','Set up an error log: question, mistake, correct method'],['2027-02-07','Put every Term 1 SAC date into Dates'],['2027-02-28',f?`Do one timed ${nm(f.k)} test`:'Do one timed test'],['2027-03-25','Redo every logged mistake from Term 1']])},
 {id:'a2',q:0,k:'ml',t:ht,why:H[2],m:`${A.sleep} hours of sleep on 6 nights a week.${A.sess?` ${A.sess} training session${A.sess>1?'s':''} in most weeks.`:''}`,r:'Late nights catch up with you.',p:'If work is not finished by wind-down, then write the next step down and stop.',st:st(0,[['2027-01-20','Choose where your phone sleeps, outside your room'],['2027-02-14','Pick easy breakfasts and snacks for busy days'],['2027-03-20','Check how your energy has been and change one thing']])},
 {id:'a3',q:0,k:'s',t:sq,why:'It’s yours, not a school task.',m:'Something done most weeks, even if it’s small.',r:'It gets dropped when school gets busy.',p:'If the week is full, then do 15 minutes of it.',st:st(0,[['2027-01-31','Decide what a fun win looks like by March'],['2027-03-14','Show someone what you’ve done']])},
 {id:'a4',q:0,k:'k',t:SOCIAL[A.social][1],why:'People keep you going through a big year.',m:'It happens most weeks, even in SAC weeks.',r:'It’s easy to cancel when you’re busy.',p:'If it’s a SAC week, then make it shorter, not cancelled.',st:st(0,[['2027-01-22','Lock in one holiday day out'],['2027-03-27','Plan something for the Term 1 break']])},
 {id:'b1',q:1,k:'ms',t:f&&f.goal>f.now?`Get ${nm(f.k)} to ${f.goal}% and hold the rest`:'Hold your marks through the busy middle',why:'Steady SAC marks count for more than one big push.',m:'At or above target: '+(all||'every subject')+'.',r:'One bad SAC knocks your confidence.',p:'If a SAC is below target, then see the teacher within two days and redo it within a week.',st:st(1,[['2027-04-18','Put every Term 2 SAC date into Dates'],['2027-05-30','Halfway check: update the ATAR tab with real marks'],['2027-06-13','Look through one past GAT'],...(sat.length?[['2027-06-20',nm(sat[0].k)+' SAT up to date']]:[]),['2027-06-25','Finish your Unit 3 notes']])},
 {id:'b2',q:1,k:'ml',t:A.event?'Get ready for '+A.event:'Keep moving through SAC season',why:H[2],m:'You kept going, even with smaller sessions.',r:'It drops off when SACs pile up.',p:'If it’s a SAC week, then keep the short sessions and skip the long one.',st:st(1,[['2027-04-25','Set one health aim for this term'],['2027-06-20','Notice what is working and keep it']])},
 {id:'b3',q:1,k:'s',t:sq+', next step',why:'',m:'You tried one new thing with it.',r:'',p:'',st:st(1,[['2027-05-09','Choose the next small step']])},
 {id:'b4',q:1,k:'k',t:SOCIAL[A.social][1],why:'',m:'One thing in the diary each week.',r:'',p:'',st:st(1,[['2027-06-27','Celebrate the end of Term 2']])},
 {id:'c1',q:2,k:'ms',t:'Finish the content and start full papers',why:'Finishing by 17 September leaves over five weeks of practice before exams.',m:'Three timed papers in each subject by 30 September.',r:'Marking papers feels boring, so it gets skipped.',p:'If you do a paper, then mark it the same day and log the errors.',st:st(2,[['2027-07-18','Plan the order of your remaining topics'],['2027-08-08','First full timed paper'],['2027-08-31','Sort out your VTAC application and any scholarships'],['2027-09-17','All content finished'],['2027-09-30','Three timed papers done in each subject']])},
 {id:'c2',q:2,k:'ml',t:'Protect sleep and energy',why:'This is the heaviest study quarter.',m:`${A.sleep} hours of sleep on 6 nights a week.`,r:'Trading sleep for late study.',p:'If it’s wind-down time, then stop, even mid-question.',st:[]},
 {id:'c3',q:2,k:'s',t:'Keep one fun thing going',why:'',m:'A little each week, no targets.',r:'',p:'',st:[]},
 {id:'c4',q:2,k:'k',t:'One proper day off with people each month',why:'',m:'Three days off across the quarter.',r:'',p:'',st:st(2,[['2027-07-10','Day out in the winter break'],['2027-08-15','Day off with friends'],['2027-09-25','Day out in the spring break']])},
 {id:'d1',q:3,k:'ms',t:'Sit every exam rested and practised',why,m:'Two more timed papers per subject before each exam.',r:'Panic, then cramming late.',p:'If you panic, then do one easy question, then one medium one.',st:st(3,[['2027-10-03','Put your exact exam times into Dates'],['2027-10-25','Read through every error log']])},
 {id:'d2',q:3,k:'ml',t:'Eat, sleep and move through exams',why:'',m:'A full night before every exam.',r:'',p:'',st:[]},
 {id:'d3',q:3,k:'s',t:'Do the fun things you put off',why:'',m:'Pick three after your last exam.',r:'',p:'',st:st(3,[['2027-11-21','Choose your first one']])},
 {id:'d4',q:3,k:'k',t:'Celebrate with your people',why:'You’ve earned it, whatever the number is.',m:'A plan for the first week after exams.',r:'',p:'',st:st(3,[['2027-11-21','Celebrate finishing'],['2027-12-09','Results day: have someone with you']])}];
 const bedt=hm((A.wake+1440-A.sleep*60)%1440),park=hm((A.wake+1410-A.sleep*60)%1440),ampm=t=>{let[h,m]=t.split(':');h=+h;return(h%12||12)+(m=='00'?'':':'+m)+(h<12?'am':'pm')};
 const H0=[['Lights out by '+ampm(bedt),`That gives ${A.sleep} hours before you wake.`],['Phone parked by '+ampm(park),'When I brush my teeth, I put it on charge outside my room.'],['First study block done','When I finish my snack, I sit down and start a timer.'],[f?'25 minutes of '+nm(f.k):'Hardest subject first','Small version: one question.'],['Moved as planned, or rested as planned','A planned rest day counts.'],['Three proper meals','Plus something after training.'],['15 minutes just for fun',hobs.slice(0,3).join(', ')||'Anything you like.'],['One real chat','A friend or family, in person or a proper message.']].map((x,i)=>({id:'h'+(i+1),t:x[0],h:x[1]}));
 const X=[['2027-01-28','Term 1 starts','Government school date. Check your school.'],['2027-03-25','Term 1 ends',''],['2027-04-12','Term 2 starts',''],['2027-06-17','GAT',''],['2027-06-25','Term 2 ends',''],['2027-07-12','Term 3 starts',''],['2027-09-17','Term 3 ends',''],['2027-10-04','Term 4 starts','Performance and language oral exams run through October.'],['2027-10-26','Written exams begin (to 17 November)','Check VCAA for your exact subject times.','2027-11-17'],['2027-12-09','VCE results day','']].map(x=>({d:x[0],t:x[1],n:x[2],k:'s',e:x[3]||'',u:''}));
 if(A.sport.some(s=>s=='run'||s=='tri'))X.push({d:'2027-07-18',t:'Run Melbourne',n:'Optional. Check the event page for distances and ages.',k:'o',e:'',u:'https://runmelbourne.com.au/'});
 for(const x of A.dates)X.push({d:x.d,t:x.t,n:'',k:x.k,e:'',u:''});
 return{A,Q0,T0,H0,X0:X.map((x,i)=>({...x,id:'x'+i})),S0,HP0:{},HT:[],GO,GT,MODE,SUB:Object.fromEntries(A.subs.map(s=>[s.k,SUBJECTS[s.k]])),warn:[...new Set(warn)].slice(0,8),need:need(A.atar)};
}
const paint=(t,f)=>{const T=THEMES[pick(THEMES,t,'brown')],r=document.documentElement.style;['bg','card','ink','soft','line','sand','mid','deep','hot'].forEach((n,i)=>r.setProperty('--'+n,T[i+1]));r.setProperty('--font',"'"+FONTS[pick(FONTS,f,'clean')][1]+"'")};
window.PlannerGen={make,clean,paint,agg,need,nearest,scale,SUBJECTS,THEMES,FONTS,BLOCKS,HEALTH,SOCIAL,HOB,SPORT,DN};
})();
