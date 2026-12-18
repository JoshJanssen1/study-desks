{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pct=(c,n)=>n?Math.round(100*c/n):null;
const fmt=s=>{s=Math.max(0,s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return (h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(x).padStart(2,'0')};

// ---------- state ----------
const ORG=EX.org||'CompTIA',SCL=EX.scale||[100,900],PASSPCT=EX.passPct||Math.ceil((EX.pass-SCL[0])*100/(SCL[1]-SCL[0]));const KEY=EX.id+'-desk-v1',EKEY=EX.id+'-desk-exam';try{localStorage.setItem('desk-last',EX.id)}catch(e){}
const blank=()=>({updated:0,box:{},qs:{},qr:{},act:{},best:0,exams:[],pbq:{},plan:{},examDate:"",perWeek:6,mins:60,studyAt:"19:00"});
let S=blank();
try{const r=JSON.parse(localStorage.getItem(KEY));if(r&&typeof r==='object')S=Object.assign(blank(),r)}catch(e){}
function save(){S.updated=Date.now();if(S.exams.length>60)S.exams=S.exams.slice(-60);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}



function domStats(){const o={};for(const k in D)o[k]={c:0,n:0};Q.forEach((q,i)=>{const s=S.qs[i];if(s){o[q.d].c+=s.c;o[q.d].n+=s.n}});return o}
function readiness(){const o=domStats();let w=0,t=0;for(const k in D)if(o[k].n){w+=D[k].w;t+=D[k].w*o[k].c/o[k].n}return w?Math.round(100*t/w):null}
const missed=()=>Q.map((q,i)=>i).filter(i=>S.qs[i]&&S.qs[i].last===0);
// ---------- spaced review: a missed question comes back after 1, 3, 7 and 14 days; four right in a row retires it ----------
const RV=[0,1,3,7,14];
const tKey=()=>{const t=new Date();return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')+'-'+String(t.getDate()).padStart(2,'0')};
const plusDays=n=>{const t=new Date();const d=new Date(t.getFullYear(),t.getMonth(),t.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function rvInit(){if(!S.qr||typeof S.qr!=='object')S.qr={};missed().forEach(i=>{if(!S.qr[i])S.qr[i]={b:1,due:tKey()}})}
const due=()=>{rvInit();const t=tKey();return Object.keys(S.qr).map(Number).filter(i=>Q[i]&&S.qr[i].due<=t)};
const inReview=()=>Object.keys(S.qr||{}).length;
function rvMark(i,ok){if(!S.qr)S.qr={};const r=S.qr[i];
 if(!ok){S.qr[i]={b:1,due:plusDays(RV[1])};return}
 if(!r)return;if(r.due>tKey())return; // answered early in a drill: keep its schedule
 const b=r.b+1;if(b>=RV.length){delete S.qr[i];return}S.qr[i]={b,due:plusDays(RV[b])}}
const mastered=()=>C.filter(c=>(S.box[c.id]||0)>=4).length;
const dgFor=k=>DG.filter(g=>g.d===k).slice(0,2).map(g=>g.t).join(' and ');

function advice(res){
 const out=[];
 const o=res?Object.fromEntries(Object.keys(D).map(k=>[k,{c:res.dom[k][0],n:res.dom[k][1]}])):domStats();
 const min=res?2:5;
 const tried=Object.keys(D).filter(k=>o[k].n>=min).sort((a,b)=>o[a].c/o[a].n-o[b].c/o[b].n);
 if(!tried.length&&!res)return[S.examDate?"Take a Quick 10 to set a baseline. Your timeline adapts to your weakest domains as you answer.":"Set your exam date below to get a tailored study timeline.","Take a Quick 10 to set a baseline. It takes about 10 minutes.",EX.startAdvice];
 if(tried.length){const w=tried[0],wp=pct(o[w].c,o[w].n);
  if(wp<80)out.push(`<b>${D[w].n}</b> is your weakest area at ${wp}%, and it’s ${D[w].w}% of the exam. Study the ${dgFor(w)||'related'} diagram${dgFor(w).includes(' and ')?'s':''}, then run a ${D[w].n} drill.`);
  else out.push(`Every domain you’ve practiced is at 80% or better. Shift to timed full mocks to build pacing.`);
  if(tried.length>1){const s=tried[1],sp=pct(o[s].c,o[s].n);if(sp<75)out.push(`${D[s].n} is also below 75% (${sp}%). Drill it after your weakest domain.`)}}
 const untried=Object.keys(D).filter(k=>o[k].n<min);
 if(untried.length&&!res)out.push(`You haven’t practiced ${untried.map(k=>D[k].n).join(', ')} much yet. Run a drill so your readiness reflects the whole exam.`);
 if(res&&res.mode==='mock'){const per=res.secs/res.n/60;out.push(per>EX.minPerQ?`You averaged ${per.toFixed(1)} minutes per question, over the ${EX.minPerQ}-minute budget. Answer the quick ones fast, flag the hard ones and come back.`:`Pacing was fine at ${per.toFixed(1)} minutes per question. Keep the last 10 minutes for flagged questions and PBQs.`)}
 if(!res){const lo=P.filter(p=>!S.pbq[p.id]||S.pbq[p.id].best<100).length;if(lo)out.push(EX.noPbq?`${lo} of ${P.length} labs aren’t at 100% yet. They drill the processes and drag-and-drop style items the exam likes.`:`${lo} of ${P.length} PBQ labs aren’t at 100% yet. PBQs eat the most time on the real exam, so make the format automatic.`)}
 const dn=due().length;if(dn)out.push(`${dn} question${dn>1?'s are':' is'} due for spaced review today. Clearing them takes a few minutes and locks in what you missed.`);
 const mm=mastered();if(mm<C.length*.6)out.push(`${mm} of ${C.length} flashcards mastered. Fifteen minutes a day beats one long cram session.`);
 if(!res&&!S.exams.some(e=>e.mode==='mock')&&tried.length&&readiness()>=75)out.push('Your drill scores are high enough for a full timed mock. Sit it in one go to test your pacing.');
 out.push(`Read every question for words like FIRST, BEST and MOST. ${EX.name} often has several true answers and one best one.`);
 return out.slice(0,5);
}

// ---------- home ----------
function home(){
 const r=readiness(),o=domStats();
 $('#gauge').style.setProperty('--p',r||0);$('#ready').textContent=r==null?'—':r+'%';
 $('#readyNote').textContent=r==null?'Answer a few questions to see your readiness.':r>=PASSPCT?'On track: weighted accuracy is at a passing level by our estimate.':(EX.passFail?`Below the ~${PASSPCT}% we treat as passing (${EX.name} is scored pass/fail). Keep drilling your weakest domain.`:`Below the ~${PASSPCT}% that roughly maps to a ${EX.pass}. Keep drilling your weakest domain.`);
 $('#domBars').innerHTML=Object.keys(D).map(k=>{const p=pct(o[k].c,o[k].n);return `<div class="db"><div class="dbh"><span>${D[k].n}</span><span>${p==null?'not started':p+'% of '+o[k].n}  ·  ${D[k].w}% of exam</span></div><div class="track"><i style="width:${p||0}%"></i><b style="left:80%"></b></div></div>`}).join('');
 const ans=Object.values(S.qs).reduce((a,s)=>a+s.n,0);
 $('#stats').innerHTML=[[ans,'answers logged'],[S.exams.length,'tests taken'],[mastered()+'/'+C.length,'cards mastered'],[due().length,'due for review']].map(([a,b])=>`<div><strong>${a}</strong><span class="mute small">${b}</span></div>`).join('');
 $('#advice').innerHTML=advice().map(a=>`<li>${a}</li>`).join('');wkView();planView();
 const h=S.exams.slice(-8).reverse();
 $('#hist').innerHTML=h.length?h.map(e=>{const p=pct(e.c,e.n);return `<div><span>${esc(e.name||modeName(e.mode,e.dom))} <span class="mute">· ${new Date(e.t).toLocaleDateString()}</span><div class="track" style="margin-top:4px"><i style="width:${p}%;background:${p>=80?'var(--blue)':'var(--red)'}"></i></div></span><strong>${p}%</strong></div>`}).join(''):'<p class="mute">No tests yet. Your scores will show here.</p>';
}
const modeName=(m,d)=>({quick:'Quick 10',focus:'Focus 20',mock:'Full mock',missed:'Missed review',review:'Spaced review',ext:'Outside test'}[m]||(D[d]?D[d].n+' drill':'Drill'));

// ---------- tailored timeline ----------
const today0=()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())};
const addD=(d,i)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function daysLeft(){const p=String(S.examDate||'').split('-').map(Number);if(p.length!==3||!p[0])return null;const t=new Date();return Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()))/864e5)}
function weakOrder(){const o=domStats();const a=k=>o[k].n>=3?o[k].c/o[k].n:.6;return Object.keys(D).sort((x,y)=>a(x)-a(y)||D[y].w-D[x].w)}
// Study days: which weekdays are on, given days/week. Rest days fall on Sunday first, then Saturday, Wednesday, Friday.
function isStudyDay(d,k){if(k<=1)return true;const pw=+S.perWeek||7;const off=[0,6,3,5].slice(0,7-pw);return !off.includes(d.getDay())}
// Phases sized to the time available: learn (domain by domain), practice (drills, labs), test (mocks), final review.
function phasesFor(dl){
 if(dl<=3)return[{k:'final',n:'Final review',from:dl,to:0}];
 const fin=Math.min(3,Math.max(1,Math.round(dl*.1)));
 const test=Math.max(1,Math.round(dl*(dl<14?.2:.15)));
 const rest=dl-fin-test,learn=Math.max(1,Math.round(rest*(dl<14?.45:.55))),prac=Math.max(0,rest-learn);
 const ps=[{k:'learn',n:'Learn',d:learn},{k:'practice',n:'Practice',d:prac},{k:'test',n:'Test',d:test},{k:'final',n:'Final review',d:fin}].filter(p=>p.d>0);
 let a=dl;return ps.map(p=>{const r={k:p.k,n:p.n,from:a,to:a-p.d+1};a-=p.d;return r});
}
function phaseOf(k,ps){return ps.find(p=>k<=p.from&&k>=p.to)||ps[ps.length-1]}
function tasks(k,dl,ph,idx,order){
 const m=+S.mins||60,big=m>=90,small=m<=30,w=order[idx%order.length],w2=order[(idx+1)%order.length];
 if(k===0)return[["Skim the cram sheet over breakfast","go","cram"],["Bring a valid photo ID and arrive early"],[EX.noPbq?"Answer in order: the adaptive exam doesn’t let you go back":"Do the multiple choice first, then go back to flagged PBQs"]];
 if(k===1)return[["Read the cram sheet twice","go","cram"],["Redo missed questions","exam","missed"],["Redo any lab under 100%","go","labs"],["Stop by evening; check your ID, route and start time; sleep"]];
 if(ph.k==='learn'){const t=[[`Read the ${D[w].n} diagrams`,"dg","",w],[`Flashcards: ${D[w].n}`,"fcd","",w],[`Drill ${D[w].n}`,"exam","drill",w]];if(idx===0)t.unshift(["Take a Quick 10 to set a baseline","exam","quick"]);if(big)t.push([`Search the glossary for ${D[w].n} terms you missed`,"go","glossary"]);return small?t.slice(0,2):t}
 if(ph.k==='practice'){const lab=P[idx%P.length];const t=[["Focus 20 on your weakest areas","exam","focus"],[`${EX.noPbq?'Lab':'PBQ lab'}: ${lab.t}`,"pbo",lab.id],[`Drill ${D[w].n}`,"exam","drill",w]];if(!small)t.push(["One flashcard session","go","flashcards"]);if(big)t.push([`Drill ${D[w2].n}`,"exam","drill",w2]);return t}
 if(ph.k==='test'){if(idx%2===0||big)return[["Full timed mock in one sitting, phone on silent","exam","mock"],["Read the explanation for every miss on the results page"]].concat(big?[["Redo missed questions","exam","missed"]]:[]);return[["Redo missed questions","exam","missed"],["Focus 20 on what the mock exposed","exam","focus"],["Redo any lab under 100%","go","labs"]]}
 return[["Read the cram sheet","go","cram"],["Focus 20","exam","focus"],["Redo missed questions","exam","missed"]];
}

// ---------- streaks & weekly summary ----------
function act(k){if(!S.act||typeof S.act!=='object')S.act={};const t=tKey(),a=S.act[t]||(S.act[t]={q:0,c:0,f:0,l:0});a[k]=(a[k]||0)+1;
 const cut=plusDays(-70);for(const d in S.act)if(d<cut)delete S.act[d];const st=streak();if(st>(S.best||0))S.best=st}
const actv=k=>{const a=(S.act||{})[k];return !!a&&(a.q+a.f+a.l)>0};
function streak(){const t=today0();let n=0,i=actv(ymd(t))?0:1;
 for(;i<400;i++){const d=addD(t,-i);if(actv(ymd(d)))n++;else if(!isStudyDay(d,99))continue;else break}return n}
function wkSum(from){const o={q:0,c:0,f:0,l:0,days:0};for(let i=from;i<from+7;i++){const a=(S.act||{})[ymd(addD(today0(),-i))];if(a){o.q+=a.q||0;o.c+=a.c||0;o.f+=a.f||0;o.l+=a.l||0;if(a.q+a.f+a.l)o.days++}}return o}
function wkView(){const el=$('#wk');if(!el)return;const st=streak(),w=wkSum(0),pw=wkSum(7),t=today0(),todayOn=actv(ymd(t));
 const acc=pct(w.c,w.q),pacc=pct(pw.c,pw.q);
 const dots=Array.from({length:7},(_,j)=>{const d=addD(t,j-6),k=ymd(d),on=actv(k),rest=!isStudyDay(d,99),tod=j===6;
  return `<div class="dot${on?' on':''}${rest&&!on?' rest':''}${tod?' tod':''}" title="${d.toLocaleDateString(undefined,{weekday:'long'})}"><i></i><span>${d.toLocaleDateString(undefined,{weekday:'narrow'})}</span></div>`}).join('');
 const cmp=(a,b,u)=>b?(a>b?` <span class="up">↑ from ${b}${u||''}</span>`:a<b?` <span class="mute">↓ from ${b}${u||''}</span>`:''):'';
 el.innerHTML=`<div class="wk"><div class="streak"><strong>${st}</strong><span>day streak</span><p class="mute small">${todayOn?'You’ve studied today. Nice work.':st?'Study today to keep it going.':'Answer a question or flip a card to start one.'}${S.best>st?` Best: ${S.best}.`:''}</p></div>
 <div><h3>This week</h3><div class="dots">${dots}</div><p class="mute small" style="margin:6px 0 10px">Rest days from your plan don’t break the streak.</p>
 <ul class="wkl"><li><b>${w.q}</b> questions${w.q?`, <b>${acc}%</b> correct${pacc!=null&&pw.q?cmp(acc,pacc,'%'):''}`:''}${w.q?'':cmp(w.q,pw.q)}</li><li><b>${w.f}</b> flashcards${cmp(w.f,pw.f)}</li><li><b>${w.l}</b> ${EX.noPbq?'':'PBQ '}lab${w.l===1?'':'s'}${cmp(w.l,pw.l)}</li><li>Studied <b>${w.days}</b> of the last 7 days</li></ul></div></div>`}

// ---------- calendar export (.ics) ----------
function icsEsc(t){return String(t).replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\n/g,'\\n')}
function icsFold(l){const o=[];while(l.length>73){o.push(l.slice(0,73));l=' '+l.slice(73)}o.push(l);return o.join('\r\n')}
function icsText(){const dl=daysLeft();if(dl==null||dl<0)return null;const ps=phasesFor(dl),order=weakOrder(),t0=today0();
 const [hh,mm]=String(S.studyAt||'19:00').split(':').map(Number),m=+S.mins||60;const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ash & Anchor Digital//'+EX.name+' Study Desk//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+EX.name+' study plan'];
 const idxIn={};const url=location.origin+'/';
 for(let i=0;i<=Math.min(dl,180);i++){const k=dl-i,d=addD(t0,i),p=phaseOf(k,ps),on=isStudyDay(d,k);const day=ymd(d).replace(/-/g,'');
  if(k===0){L.push('BEGIN:VEVENT','UID:'+EX.id+'-exam-'+day+'@ashandanchordigital.com','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+day,'DTEND;VALUE=DATE:'+ymd(addD(d,1)).replace(/-/g,''),icsFold('SUMMARY:'+EX.name+' exam day'),icsFold('DESCRIPTION:'+icsEsc('Bring a valid photo ID and arrive early. Skim the cram sheet over breakfast.\n'+url+'#cram')),'END:VEVENT');continue}
  if(!on)continue;idxIn[p.k]=(idxIn[p.k]||0)+1;const ts=tasks(k,dl,p,idxIn[p.k]-1,order);
  const st=new Date(d.getFullYear(),d.getMonth(),d.getDate(),hh||0,mm||0),en=new Date(st.getTime()+m*60000);
  const f=x=>x.getFullYear()+String(x.getMonth()+1).padStart(2,'0')+String(x.getDate()).padStart(2,'0')+'T'+String(x.getHours()).padStart(2,'0')+String(x.getMinutes()).padStart(2,'0')+'00';
  L.push('BEGIN:VEVENT','UID:'+EX.id+'-'+day+'@ashandanchordigital.com','DTSTAMP:'+stamp,'DTSTART:'+f(st),'DTEND:'+f(en),icsFold('SUMMARY:'+icsEsc(EX.name+' study: '+p.n)),icsFold('DESCRIPTION:'+icsEsc(ts.map(x=>'- '+x[0]).join('\n')+'\n\nOpen the study desk: '+url)),icsFold('URL:'+url),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+EX.name+' study time','TRIGGER:-PT15M','END:VALARM','END:VEVENT')}
 L.push('END:VCALENDAR');return L.join('\r\n')+'\r\n'}
function icsDownload(){const t=icsText();const msg=$('#icsMsg');if(!t){if(msg)msg.textContent='Set your exam date first.';return}
 const u=URL.createObjectURL(new Blob([t],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download=EX.id+'-study-plan.ics';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);
 if(msg)msg.textContent='Calendar file downloaded. Open it to add your study sessions (with a 15-minute reminder) to your calendar. The plan follows your weakest domains today, so export again after a week or two to refresh it.'}

function planView(){const dl=daysLeft(),cd=$('#countdown'),el=$('#plan'),ph=$('#phases');
 $('#exDate').value=S.examDate||'';{const sa=$('#studyAt');if(sa)sa.value=S.studyAt||'19:00'}$('#perWeek').value=String(S.perWeek||7);$('#mins').value=String(S.mins||60);
 if(dl==null){cd.textContent='';ph.innerHTML='';$('#planSum').textContent='';el.innerHTML='<p class="mute">Set your exam date to get a study timeline built around the days you have, your schedule and your weakest domains.</p>';return}
 cd.textContent=dl>1?dl+' days to your exam':dl===1?'Exam tomorrow':dl===0?'Exam day. You’ve got this.':'';
 if(dl<0){ph.innerHTML='';$('#planSum').textContent='';el.innerHTML='<p class="mute">That date has passed. Set your next exam date to rebuild the timeline.</p>';return}
 const ps=phasesFor(dl),order=weakOrder(),t0=today0();
 // count study days and per-phase index
 let studyDays=0;const idxIn={};const rows=[];
 for(let i=0;i<=dl;i++){const k=dl-i,d=addD(t0,i),p=phaseOf(k,ps),on=isStudyDay(d,k);if(on){studyDays++;idxIn[p.k]=(idxIn[p.k]||0)+1}rows.push({i,k,d,p,on,idx:(idxIn[p.k]||1)-1})}
 const hrs=Math.round(studyDays*(+S.mins||60)/60);
 $('#planSum').textContent=`${studyDays} study day${studyDays===1?'':'s'} · about ${hrs} hour${hrs===1?'':'s'}`;
 const cur=phaseOf(dl,ps);
 ph.innerHTML=`<div class="phase">${ps.map(p=>{const n=p.from-p.to+1;return `<div style="--n:${n}" class="${p===cur?'on':p.from<dl&&p.to>dl?'':p.from>dl?'':p.to>dl?'done':''}"><b>${p.n}</b>${n} day${n>1?'s':''}</div>`}).join('')}</div><p class="mute small">${dl<14?'Short runway: the plan leans on practice questions and mocks over reading.':'Learn domain by domain (weakest first), then practice, then timed mocks, then review.'}</p>`;
 const show=rows.slice(0,Math.min(rows.length,14));let h='';
 for(const r of show){const key=ymd(r.d);
  h+=`<div class="pday${r.i===0?' today':''}"><h4>${r.i===0?'Today · ':''}${r.k===0?'Exam day · ':''}${r.d.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})} <span class="tag">${r.p.n}</span></h4>${r.on?((r.i===0&&due().length&&r.k>0)?[[`Spaced review: ${due().length} question${due().length>1?'s':''} due`,"exam","review"]]:[]).concat(tasks(r.k,dl,r.p,r.idx,order)).map((t,j)=>{const id=key+':'+j;return `<div class="ptask"><label><input type="checkbox" data-act="ptick" data-v="${id}" ${S.plan[id]?'checked':''}><span>${t[0]}</span></label>${t[1]?`<button data-act="${t[1]}" data-v="${t[2]||''}" ${t[3]?`data-d="${t[3]}"`:''}>Go</button>`:''}</div>`}).join(''):'<p class="mute small" style="margin:0">Rest day. A 10-minute flashcard session is optional.</p>'}</div>`}
 if(rows.length>show.length)h+=`<p class="mute small">Showing the next two weeks. Later days fill in as you go and adjust to your scores.</p>`;
 el.innerHTML=h+`<p class="mute small">Study days follow your weakest domains right now, starting with ${D[order[0]].n}, then ${D[order[1]].n}.</p><!--ics--><div class="row" style="margin-top:12px"><button class="pri" data-act="ics">Add plan to my calendar</button></div><p class="mute small" id="icsMsg"></p><!--/ics-->`}

// ---------- flashcards ----------
const FC={q:[],i:0,show:false,got:0};
$('#fcDom').innerHTML='<option value="all">All domains</option>'+Object.keys(D).map(k=>`<option value="${k}">${D[k].n}</option>`).join('');
function fcStart(){const d=$('#fcDom').value;const pool=C.filter(c=>d==='all'||c.d===d);FC.q=shuf(pool).sort((a,b)=>(S.box[a.id]||0)-(S.box[b.id]||0)).slice(0,20);FC.i=0;FC.show=false;FC.got=0;fcView()}
function fcView(){
 if(!FC.q.length)fcStart();
 const cnt=[0,0,0,0,0,0];C.forEach(c=>cnt[S.box[c.id]||0]++);
 $('#fcBoxes').innerHTML=cnt.map((n,b)=>`<div><span>${b?'Box '+b:'New'}</span><div class="track"><i style="width:${Math.round(100*n/C.length)}%;background:${b>=4?'var(--blue)':b?'var(--mute)':'var(--line)'}"></i></div><span>${n}</span></div>`).join('');
 if(FC.i>=FC.q.length){$('#fcMain').innerHTML=`<div class="card"><div class="f">${FC.got} of ${FC.q.length}</div><p>Session done. Cards you missed are back in box 1 and will lead the next session.</p><div class="row" style="justify-content:center"><button class="pri" data-act="fcstart">Another session</button></div></div>`;return}
 const c=FC.q[FC.i],rev=$('#fcDir').value==='1';const front=rev?c.b:c.f,back=rev?c.f:c.b;
 $('#fcMain').innerHTML=`<p class="mute small">Card ${FC.i+1} of ${FC.q.length} · ${D[c.d].n} · box ${S.box[c.id]||0}</p><div class="card${FC.show?' back':''}" data-act="flip" role="button" tabindex="0" aria-label="Flip card">${FC.show?`<div class="mute small">${esc(front)}</div><div class="${rev?'f':'b'}" style="margin-top:12px">${esc(back)}</div>`:`<div class="${rev?'b':'f'}">${esc(front)}</div><p class="mute small">Tap to reveal</p>`}</div>${FC.show?`<div class="fcbtn"><button data-act="fcm" data-v="0">Missed it</button><button class="pri" data-act="fcm" data-v="1">Got it</button></div>`:`<div class="fcbtn"><button class="pri" data-act="flip" style="grid-column:1/-1">Show answer</button></div>`}`;
}
function fcMark(ok){const c=FC.q[FC.i];S.box[c.id]=ok?Math.min(5,(S.box[c.id]||0)+1):1;if(ok)FC.got++;act("f");save();FC.i++;FC.show=false;fcView()}

// ---------- glossary ----------
$('#gd').innerHTML='<option value="all">All domains</option>'+Object.keys(D).map(k=>`<option value="${k}">${D[k].n}</option>`).join('');
function glView(){const q=$('#gq').value.trim().toLowerCase(),d=$('#gd').value;const r=G.filter(g=>(d==='all'||g[2]===d)&&(!q||(g[0]+' '+g[1]).toLowerCase().includes(q))).sort((a,b)=>a[0].localeCompare(b[0]));
 $('#gcount').textContent=r.length+' of '+G.length+' terms';
 $('#glist').innerHTML=r.map(g=>`<div><dt>${esc(g[0])} <span class="tag">${D[g[2]].n}</span>${(S.box[g[0]]||0)>=4?'<span class="tag" style="color:var(--blue)">mastered</span>':''}</dt><dd>${esc(g[1])}</dd></div>`).join('')||'<p class="mute">No matches.</p>'}
$('#gq').addEventListener('input',glView);$('#gd').addEventListener('change',glView);

// ---------- diagrams ----------
function dgView(){if($('#dgList').childElementCount)return;
 $('#dgNav').innerHTML=DG.map(g=>`<button data-act="jump" data-v="dg-${g.id}">${g.t}</button>`).join('');
 $('#dgList').innerHTML=DG.map(g=>`<figure id="dg-${g.id}"><h3>${g.t}</h3><p class="mute small">${D[g.d].n}${g.s?' · '+g.s:''}</p>${g.h()}<ul class="keys">${g.k.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row" style="margin-top:12px"><button class="pri" data-act="exam" data-v="drill" data-d="${g.d}">Drill ${D[g.d].n}</button><button data-act="fcd" data-d="${g.d}">Flashcards for this domain</button></div></figure>`).join('')}

// ---------- resources ----------
function rsView(){$('#links').innerHTML=LCAT.map(c=>`<h3 class="lcat">${c}</h3><div class="links">${L.filter(l=>l[3]===c).map(l=>`<a href="${l[0]}" target="_blank" rel="noopener"><div class="panel"><h3>${l[1]} ↗</h3><p>${l[2]}</p><p class="mute small"><span class="tag">${l[4]}</span> ${new URL(l[0]).hostname}</p></div></a>`).join('')}</div>`).join('')}
$('#logf').addEventListener('submit',e=>{e.preventDefault();const n=$('#logName').value.trim()||'Outside test',p=Math.round(+$('#logPct').value);if(!(p>=0&&p<=100)){$('#logMsg').textContent='Enter a score from 0 to 100.';return}
 S.exams.push({t:Date.now(),mode:'ext',name:n.slice(0,60),n:100,c:p,dom:null,secs:0});save();$('#logName').value='';$('#logPct').value='';$('#logMsg').textContent='Saved: '+n+' at '+p+'%. It now appears in Recent scores.'});

// ---------- exams ----------
let E=null;try{E=JSON.parse(localStorage.getItem(EKEY))}catch(e){}
if(E&&(!E.items||!E.items.every(it=>Q[it.i])))E=null;
const saveE=()=>{try{E?localStorage.setItem(EKEY,JSON.stringify(E)):localStorage.removeItem(EKEY)}catch(e){}};
const MOCKN=Math.min(EX.mockN,Q.length),MOCKMIN=Math.round(EX.mockMin*MOCKN/EX.mockN);
function newExam(mode,dom){let ids=Q.map((q,i)=>i);
 if(mode==='quick')ids=shuf(ids).slice(0,10);else if(mode==='drill')ids=shuf(ids.filter(i=>Q[i].d===dom)).slice(0,15);else if(mode==='missed')ids=shuf(missed()).slice(0,20);else if(mode==='review')ids=shuf(due()).slice(0,20);
 else if(mode==='focus'){const o=domStats(),da=k=>o[k].n?o[k].c/o[k].n:.6;ids=ids.map(i=>{const s=S.qs[i];return[i,(s?(s.last===0?3:0)+2*(1-s.c/s.n):1.5)+2*(1-da(Q[i].d))+Math.random()]}).sort((a,b)=>b[1]-a[1]).slice(0,20).map(x=>x[0])}else ids=shuf(ids).slice(0,MOCKN);
 if(!ids.length)return;
 E={mode,dom:dom||null,items:ids.map(i=>({i,o:shuf(Q[i].c.map((_,k)=>k)),p:null,f:false})),pos:0,start:Date.now(),lim:mode==='mock'?Math.round(EX.mockMin*ids.length/EX.mockN)*60:0,done:false};
 saveE();exDraw();scrollTo(0,0)}
function record(i,ok){const s=S.qs[i]||{n:0,c:0};s.n++;s.c+=ok?1:0;s.last=ok?1:0;S.qs[i]=s;rvMark(i,ok);act("q");if(ok)act("c")}
function finish(){if(!E||E.done)return;const mock=E.mode==='mock';
 if(mock)E.items.forEach(it=>record(it.i,it.p!=null&&it.o[it.p]===Q[it.i].a));
 const its=mock?E.items:E.items.filter(it=>it.p!=null);
 if(!its.length){E=null;saveE();exDraw();return}
 const dom={};for(const k in D)dom[k]=[0,0];let c=0;
 its.forEach(it=>{const ok=it.p!=null&&it.o[it.p]===Q[it.i].a;dom[Q[it.i].d][1]++;if(ok){dom[Q[it.i].d][0]++;c++}});
 const secs=Math.min(Math.round((Date.now()-E.start)/1000),E.lim||1e9);
 E.res={mode:E.mode,n:its.length,c,dom,secs};E.done=true;
 S.exams.push({t:Date.now(),mode:E.mode,dom:E.dom,n:its.length,c,secs,dd:dom});save();saveE();exDraw();scrollTo(0,0)}
function exDraw(){const m=$('#exMain');
 if(!E){const ms=missed().length;
  m.innerHTML=`<h2>Practice exams</h2><p class="mute">Drills give feedback after each answer. The full mock mirrors the real exam: about ${EX.minPerQ} minute${EX.minPerQ===1?'':'s'} per question, with answers revealed only at the end. Bank: ${Q.length} original ${EX.code} questions${Q.some(q=>q.x)?', some with log exhibits':''}.</p>
  <div class="choose"><div class="panel"><h3>Focus 20</h3><p>Weighted toward your weakest domains, past misses and questions you haven’t seen. The best use of limited time.</p><button class="pri" data-act="exam" data-v="focus">Start</button></div>
  <div class="panel"><h3>${EX.noPbq?'Labs':'PBQ labs'}</h3><p>${P.length} ${EX.noPbq?'interactive':'performance-based'} tasks: ordering, matching, classifying. ${Object.keys(S.pbq).length} tried so far.</p><button class="sec" data-act="go" data-v="labs">Open labs</button></div>
  <div class="panel"><h3>Quick 10</h3><p>Ten random questions, instant feedback.</p><button class="pri" data-act="exam" data-v="quick">Start</button></div>
  <div class="panel"><h3>Domain drill</h3><p>Fifteen questions from one domain.</p><select id="drillDom" aria-label="Domain">${Object.keys(D).map(k=>`<option value="${k}">${D[k].n}</option>`).join('')}</select><button class="sec" data-act="drill">Start drill</button></div>
  <div class="panel"><h3>Spaced review</h3><p>${(()=>{const n=due().length,t=inReview();return n?n+" question"+(n>1?"s":"")+" due today. Missed questions come back after 1, 3, 7 and 14 days until you know them.":t?"Nothing due today. "+t+" question"+(t>1?"s":"")+" scheduled for later.":"Questions you miss come back here on a schedule: 1, 3, 7 and 14 days later."})()}</p><button class="pri" data-act="exam" data-v="review" ${due().length?"":"disabled"}>Start review</button></div>
  <div class="panel"><h3>Missed review</h3><p>${ms?ms+' question'+(ms>1?'s':'')+' you got wrong last time.':'Nothing to review yet.'}</p><button data-act="exam" data-v="missed" ${ms?'':'disabled'}>Review</button></div>
  <div class="panel"><h3>Full timed mock</h3><p>${MOCKN} questions in ${MOCKMIN} minutes, with a flag-and-return navigator.</p><button class="pri" data-act="exam" data-v="mock">Start mock</button></div></div>
  <h3>History</h3>${S.exams.length?`<div class="scroll"><table class="htable"><thead><tr><th>Date</th><th>Test</th><th>Score</th><th>Time</th></tr></thead><tbody>${S.exams.slice().reverse().map(e=>`<tr><td>${new Date(e.t).toLocaleDateString()}</td><td>${esc(e.name||modeName(e.mode,e.dom))}</td><td><b>${pct(e.c,e.n)}%</b>${e.mode==='ext'?'':` <span class="mute">(${e.c}/${e.n})</span>`}</td><td>${e.secs?fmt(e.secs):'—'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">No tests yet.</p>'}`;return}
 if(E.done){const r=E.res,p=pct(r.c,r.n),sc=EX.passFail?(p>=PASSPCT?'Pass':'Not yet'):Math.round(SCL[0]+(SCL[1]-SCL[0])*p/100);
  m.innerHTML=`<h2>${modeName(E.mode,E.dom)} results</h2><div class="res"><div class="panel"><div class="big" style="color:${p>=80?'var(--blue)':'var(--red)'}">${p}%</div><p>${r.c} of ${r.n} correct in ${fmt(r.secs)}.</p><p>${EX.passFail?`<b>Estimated result: ${sc}</b> <span class="mute small">(${EX.name} is scored pass/fail with no published cut score; we treat about ${PASSPCT}% as passing)</span>`:`<b>Estimated scaled score: ${sc}</b> <span class="mute small">(a rough linear estimate; ${ORG} doesn’t publish its scaling; ${EX.pass} passes)</span>`}</p><div class="row"><button class="pri" data-act="close">Back to exams</button>${missed().length?'<button data-act="exam" data-v="missed">Review missed</button>':''}</div></div>
  <div><h3>By domain</h3>${Object.keys(D).filter(k=>r.dom[k][1]).map(k=>{const q=pct(r.dom[k][0],r.dom[k][1]);return `<div class="db"><div class="dbh"><span>${D[k].n}</span><span>${q}% (${r.dom[k][0]}/${r.dom[k][1]})</span></div><div class="track"><i style="width:${q}%"></i><b style="left:80%"></b></div></div>`}).join('')}
  <h3 style="margin-top:20px">Advice</h3><ol class="advice">${advice(r).map(a=>`<li>${a}</li>`).join('')}</ol></div></div>
  <h3 style="margin-top:32px">Review</h3>${E.items.filter(it=>E.mode==='mock'||it.p!=null).map((it,n)=>{const q=Q[it.i],ok=it.p!=null&&it.o[it.p]===q.a;return `<div class="rv"><p><b style="color:${ok?'var(--blue)':'var(--red)'}">${ok?'✓ Correct':'✗ '+(it.p==null?'Unanswered':'Incorrect')}</b> <span class="tag">${D[q.d].n}</span></p><p>${n+1}. ${esc(q.q)}</p>${q.x?`<div class="ex">${esc(q.x)}</div>`:''}${!ok&&it.p!=null?`<p class="mute">Your answer: ${esc(q.c[it.o[it.p]])}</p>`:''}<p><b>Answer:</b> ${esc(q.c[q.a])}</p><p class="mute">${esc(q.e)}</p></div>`}).join('')}`;return}
 const it=E.items[E.pos],q=Q[it.i],mock=E.mode==='mock',ans=it.p!=null,showFb=!mock&&ans;
 m.innerHTML=`<div class="qhead"><span><b>${modeName(E.mode,E.dom)}</b> · ${E.pos+1} of ${E.items.length}</span>${mock?'<span id="tmr"></span>':''}<span class="row">${mock?`<button data-act="flag">${it.f?'Unflag':'Flag'}</button>`:''}<button data-act="end">${mock?'Submit':'End'}</button></span></div>
 <p class="small mute" style="margin-top:14px">${D[q.d].n}</p><p class="qtext">${esc(q.q)}</p>${q.x?`<div class="ex">${esc(q.x)}</div>`:''}
 <div class="opts" style="margin-top:14px">${it.o.map((ci,k)=>{let cl='';if(showFb){if(ci===q.a)cl='ok';else if(k===it.p)cl='no'}else if(k===it.p)cl='sel';return `<button class="${cl}" data-act="pick" data-v="${k}" ${showFb?'aria-disabled="true"':''}><b>${'ABCD'[k]}</b><span>${esc(q.c[ci])}</span></button>`}).join('')}</div>
 ${showFb?`<div class="why${it.o[it.p]===q.a?'':' bad'}"><strong>${it.o[it.p]===q.a?'Correct.':'Not quite.'}</strong> ${esc(q.e)}</div>`:''}
 <div class="row" style="margin-top:16px;justify-content:space-between">${mock?`<button data-act="prev" ${E.pos?'':'disabled'}>Previous</button>`:'<span></span>'}${E.pos<E.items.length-1?`<button class="pri" data-act="next" ${!mock&&!ans?'disabled':''}>Next</button>`:`<button class="sec" data-act="end" ${!mock&&!ans?'disabled':''}>Finish</button>`}</div>
 ${mock?`<div class="qnav">${E.items.map((x,k)=>`<button class="${x.p!=null?'a ':''}${x.f?'fl ':''}${k===E.pos?'cur':''}" data-act="goto" data-v="${k}" aria-label="Question ${k+1}">${k+1}</button>`).join('')}</div><p class="mute small">Shaded = answered, red border = flagged.</p>`:''}`;
 tick()}
function pick(k){const it=E.items[E.pos];if(E.mode!=='mock'){if(it.p!=null)return;it.p=k;record(it.i,it.o[k]===Q[it.i].a);save()}else it.p=k;saveE();exDraw()}
function tick(){if(!E||E.done||!E.lim)return;const left=E.lim-Math.floor((Date.now()-E.start)/1000);const el=$('#tmr');if(el){el.textContent=fmt(left)+' left';el.style.color=left<600?'var(--red)':''}if(left<=0)finish()}
setInterval(tick,1000);
let confirmEnd=0;

// ---------- PBQ labs ----------
let PB=null;
const pbKind=p=>({order:'Put in order',match:'Match each item',fw:'Build the firewall rules',place:'Place the controls',logs:'Find the bad lines',cmd:'Type the answers'}[p.type]);
const cNorm=t=>String(t||'').toLowerCase().replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/\s+/g,' ').trim();
const cOk=(v,ok)=>{const n=cNorm(v);return !!n&&ok.some(a=>{const x=cNorm(a);return n===x||n.replace(/\s/g,'')===x.replace(/\s/g,'')||(x.length>3&&n.includes(x))})};
function pbOpen(id){const p=P.find(x=>x.id===id);if(!p)return;PB={id,ans:[],sel:{},done:false,score:0,pool:p.type==='order'?shuf(p.items.map((_,i)=>i)):[],ro:p.type==='match'?shuf(p.rows.map((_,i)=>i)):[]};pbView();scrollTo(0,0)}
function pbSlots(p){if(p.type==='fw')return p.rules.flatMap((r,i)=>r.a.map((v,j)=>[i+'-'+j,v]));if(p.type==='place'){const o=[];p.zones.forEach((z,i)=>z.s.forEach((x,j)=>o.push([i+'-'+j,x.a])));return o}return[]}
function pbFull(p){if(p.type==='cmd')return p.steps.every((x,i)=>cNorm(PB.sel[i]));if(p.type==='order')return PB.ans.length===p.items.length;if(p.type==='match')return p.rows.every((r,k)=>PB.sel[k]!=null);if(p.type==='logs')return Object.values(PB.sel).some(Boolean);return pbSlots(p).every(([k])=>PB.sel[k]!=null)}
const pSel=(k,opts,ans,lab)=>{const s=PB.sel[k],cl=PB.done?(s===ans?'ok':'no'):'';return `<select class="psel ${cl}" data-k="${k}" ${PB.done?'disabled':''} aria-label="${esc(lab)}"><option value="">Choose…</option>${opts.map((o,j)=>`<option value="${j}" ${s===j?'selected':''}>${esc(o)}</option>`).join('')}</select>${PB.done&&s!==ans?`<span class="small fix">Answer: ${esc(opts[ans])}</span>`:''}`};
function pbView(){const m=$('#pbMain');
 if(!PB){const grp=[['Hands-on: type the command',P.filter(p=>p.type==='cmd')],['Interactive labs',P.filter(p=>['fw','place','logs'].includes(p.type))],['Ordering and matching',P.filter(p=>['order','match'].includes(p.type))]];
  m.innerHTML=`<h2>${EX.noPbq?'Labs':'Performance-based labs'}</h2><p class="mute">${EX.noPbq?`The ${EX.name} exam has no hands-on labs, but it does use drag-and-drop and hotspot items. These ordering, matching and placement drills build the same recall for processes, models and controls. Partial credit counts.`:'The real exam usually opens with a few PBQs: configuring firewall rules, placing controls on a diagram, reading logs, ordering steps. They take the most time, so practice the formats until they’re automatic. Partial credit counts.'}</p>${grp.filter(([t,ls])=>ls.length).map(([t,ls])=>`<h3 style="margin-top:24px">${t}</h3><div class="choose" style="margin-top:12px">${ls.map(p=>{const r=S.pbq[p.id];return `<div class="panel"><span class="tag">${D[p.d].n}</span><h3>${p.t}</h3><p class="mute small">${pbKind(p)} · ${r?'best '+r.best+'%, last '+r.last+'%':'not tried'}</p><button class="${r&&r.best===100?'':'pri'}" data-act="pbo" data-v="${p.id}">${r?'Try again':'Start'}</button></div>`}).join('')}</div>`).join('')}`;return}
 const p=P.find(x=>x.id===PB.id);let body='';
 if(p.type==='order'){const pool=PB.pool.filter(i=>!PB.ans.includes(i));
  body=`<p class="mute small">Tap items in the correct order. Tap a placed item to send it back.</p><ol class="olist">${PB.ans.map((i,k)=>{const cl=PB.done?(i===k?'ok':'no'):'';return `<li><button class="${cl}" data-act="pbu" data-v="${k}" ${PB.done?'aria-disabled="true"':''}>${esc(p.items[i])}${PB.done&&i!==k?`<span class="small"> (belongs at ${i+1})</span>`:''}</button></li>`}).join('')}</ol>${pool.length?`<div class="pool">${pool.map(i=>`<button data-act="pbt" data-v="${i}">${esc(p.items[i])}</button>`).join('')}</div>`:''}`}
 else if(p.type==='match')body=`<div class="mrows">${PB.ro.map(k=>{const r=p.rows[k],s=PB.sel[k],cl=PB.done?(s===r[1]?'ok':'no'):'';return `<div class="mrow ${cl}"><div class="${p.mono?'ex':''}">${esc(r[0])}</div><select class="msel" data-k="${k}" ${PB.done?'disabled':''} aria-label="Answer for item ${k+1}"><option value="">Choose…</option>${p.opts.map((o,j)=>`<option value="${j}" ${s===j?'selected':''}>${esc(o)}</option>`).join('')}</select>${PB.done&&s!==r[1]?`<p class="small" style="margin:0"><b>Answer:</b> ${esc(p.opts[r[1]])}</p>`:''}</div>`}).join('')}</div>`;
 else if(p.type==='fw')body=`<p class="mute small">Set every field. Rules are processed from the top down; the first match wins.</p><div class="fw">${p.rules.map((r,i)=>`<div class="fwrow"><b>${esc(r.l)}</b><div class="fwcells">${p.cols.map((c,j)=>`<label><span>${esc(c.n)}</span>${pSel(i+'-'+j,c.o,r.a[j],r.l+' '+c.n)}</label>`).join('')}</div></div>`).join('')}</div>`;
 else if(p.type==='place')body=`<p class="mute small">Choose a device or control for each lettered spot.</p><div class="dia">${p.zones.map((z,i)=>`<div class="zone"><div class="zh">${esc(z.n)}</div>${z.s.length?z.s.map((x,j)=>`<div class="slot"><p>${esc(x.l)}</p>${pSel(i+'-'+j,p.opts,x.a,x.l)}</div>`).join(''):'<p class="mute small" style="padding:10px;margin:0">Untrusted</p>'}</div>`).join('<div class="zar" aria-hidden="true">→</div>')}</div>`;
 else if(p.type==='cmd')body=`${p.tasks?`<div class="panel" style="margin-top:4px"><b>Your tasks</b><ul class="keys" style="margin-top:6px">${p.tasks.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>`:''}<div class="cmds">${p.steps.map((x,i)=>{const v=PB.sel[i]||'',ok=PB.done&&cOk(v,x.ok);return `<div class="cstep ${PB.done?(ok?'ok':'no'):''}"><p><b>Step ${i+1}.</b> ${esc(x.q)}</p><div class="cin"><span aria-hidden="true">$</span><input class="cinp" data-k="${i}" value="${esc(v)}" ${PB.done?'disabled':''} autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Answer for step ${i+1}"></div>${PB.done?`<p class="small">${ok?'✓ Correct.':'✗ Expected: <code>'+esc(x.ok[0])+'</code>'} ${esc(x.e||'')}</p>`:(x.hint?(PB.h&&PB.h[i]?`<p class="small mute">Hint: ${esc(x.hint)}</p>`:`<button class="hintb" data-act="pbh" data-v="${i}">Show hint</button>`):'')}</div>`}).join('')}</div>`;
 else if(p.type==='logs')body=`<p class="mute small">Tap each suspicious line to flag it. Tap again to unflag.</p><div class="lg">${p.lines.map((l,i)=>{const s=!!PB.sel[i],cl=PB.done?(s===l[1]?'ok':'no'):(s?'pick':'');return `<button class="${cl}" data-act="pbl" data-v="${i}" aria-pressed="${s}" ${PB.done?'aria-disabled="true"':''}><code>${esc(l[0])}</code>${PB.done?`<span class="small">${l[1]?'⚑ '+(p.flag||'Malicious'):(p.flag?'Fine':'Benign')}${s!==l[1]?(l[1]?' (you missed this)':' (not an indicator)'):''}: ${esc(l[2])}</span>`:''}</button>`}).join('')}</div>`;
 m.innerHTML=`<div class="qhead"><span><b>${p.t}</b> <span class="tag">${D[p.d].n}</span></span><button data-act="pbx">All labs</button></div><p class="qtext">${esc(p.p)}</p>${body}${PB.done?`<div class="why${PB.score===100?'':' bad'}"><strong>${PB.score}%.</strong> ${esc(p.e)}</div><div class="row" style="margin-top:14px"><button class="pri" data-act="pbo" data-v="${p.id}">Try again</button><button data-act="pbx">All labs</button></div>`:`<div class="row" style="margin-top:16px"><button class="pri" id="pbChk" data-act="pbc" ${pbFull(p)?'':'disabled'}>Check answer</button>${p.type==='order'&&PB.ans.length?'<button data-act="pbr">Clear</button>':''}</div>`}`}
function pbCheck(){const p=P.find(x=>x.id===PB.id);let n,ok;
 if(p.type==='order'){n=p.items.length;ok=PB.ans.filter((i,k)=>i===k).length}
 else if(p.type==='match'){n=p.rows.length;ok=p.rows.filter((r,k)=>PB.sel[k]===r[1]).length}
 else if(p.type==='logs'){n=p.lines.length;ok=p.lines.filter((l,i)=>!!PB.sel[i]===l[1]).length}
 else if(p.type==='cmd'){n=p.steps.length;ok=p.steps.filter((x,i)=>cOk(PB.sel[i],x.ok)).length}
 else{const sl=pbSlots(p);n=sl.length;ok=sl.filter(([k,v])=>PB.sel[k]===v).length}
 PB.score=Math.round(100*ok/n);PB.done=true;act("l");const r=S.pbq[p.id]||{best:0};S.pbq[p.id]={last:PB.score,best:Math.max(r.best||0,PB.score)};save();pbView()}
document.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('psel')&&PB){PB.sel[t.dataset.k]=t.value===''?null:+t.value;const b=$('#pbChk');if(b)b.disabled=!pbFull(P.find(x=>x.id===PB.id))}});
document.addEventListener('input',e=>{const t=e.target;if(t.classList.contains('cinp')&&PB&&!PB.done){PB.sel[+t.dataset.k]=t.value;const c=$('#pbChk');if(c)c.disabled=!pbFull(P.find(x=>x.id===PB.id))}});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key==='Enter'&&t.classList&&t.classList.contains('cinp')){e.preventDefault();const n=document.querySelector(`.cinp[data-k="${+t.dataset.k+1}"]`);if(n)n.focus();else{const c=$('#pbChk');if(c&&!c.disabled)c.click()}}});
document.addEventListener('click',e=>{const h=e.target.closest('[data-act=pbh]');if(h&&PB){PB.h=PB.h||{};PB.h[+h.dataset.v]=1;const keep={};document.querySelectorAll('.cinp').forEach(x=>keep[x.dataset.k]=x.value);pbView();document.querySelectorAll('.cinp').forEach(x=>{if(keep[x.dataset.k]!=null)x.value=keep[x.dataset.k]})}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=pbl]');if(!b||!PB||PB.done)return;const i=+b.dataset.v;PB.sel[i]=!PB.sel[i];b.classList.toggle('pick',PB.sel[i]);b.setAttribute('aria-pressed',String(PB.sel[i]));const c=$('#pbChk');if(c)c.disabled=!pbFull(P.find(x=>x.id===PB.id))});
document.addEventListener('change',e=>{const t=e.target;
 if(t.classList.contains('msel')&&PB){PB.sel[+t.dataset.k]=t.value===''?null:+t.value;const b=$('#pbChk');if(b)b.disabled=!pbFull(P.find(x=>x.id===PB.id))}
 else if(t.id==='exDate'){S.examDate=t.value||'';save();home()}
 else if(t.id==='perWeek'){S.perWeek=+t.value;save();planView()}
 else if(t.id==='mins'){S.mins=+t.value;save();planView()}
 else if(t.id==='studyAt'){S.studyAt=t.value||'19:00';save()}
 else if(t.dataset.act==='ptick'){if(t.checked)S.plan[t.dataset.v]=1;else delete S.plan[t.dataset.v];save()}});


// ---------- backup & restore ----------
const BKAPP=EX.id+'-desk';
const bkJSON=()=>JSON.stringify({app:BKAPP,v:1,saved:Date.now(),state:S});
const toCode=t=>btoa(unescape(encodeURIComponent(t)));
const fromCode=c=>decodeURIComponent(escape(atob(c.replace(/\s+/g,''))));
function bkMsg(h){$('#bkOut').innerHTML=h}
function bkParse(txt){let o;try{o=JSON.parse(txt)}catch(e){try{o=JSON.parse(fromCode(txt))}catch(e2){return null}}
 if(!o||o.app!==BKAPP||!o.state||typeof o.state!=='object')return null;return o}
let bkPending=null,bkAt=0;
function bkRestore(o,btn){const st=o.state,n=Object.values(st.qs||{}).reduce((a,s)=>a+(s.n||0),0);
 if(btn&&(!bkPending||bkPending!==o||Date.now()-bkAt>6000)){bkPending=o;bkAt=Date.now();
  bkMsg(`<p>Backup from <b>${esc(new Date(o.saved||Date.now()).toLocaleString())}</b>: ${n} answers, ${(st.exams||[]).length} tests. This replaces the progress in this browser.</p><div class="row" style="margin-top:10px"><button class="sec" data-act="bkconfirm">Replace my progress</button><button data-act="bkcancel">Cancel</button></div>`);return}
 S=Object.assign(blank(),JSON.parse(JSON.stringify(st)));save();bkPending=null;home();bkMsg('<p><b>Progress restored.</b> Your scores, flashcards and study plan are back.</p>')}
async function bkCopy(){const code=toCode(bkJSON());
 bkMsg(`<textarea id="bkCode" readonly aria-label="Backup code">${esc(code)}</textarea><p class="small mute" id="bkCopied">Copying…</p>`);
 const t=$('#bkCode');try{await navigator.clipboard.writeText(code);$('#bkCopied').textContent='Copied. Paste it somewhere safe, or into “Paste a backup code” on your other device.'}catch(e){t.focus();t.select();$('#bkCopied').textContent='Select all of the code above and copy it.'}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
 if(a==='bkdl'){const blob=new Blob([bkJSON()],{type:'application/json'}),u=URL.createObjectURL(blob),l=document.createElement('a');const d=new Date();
  l.href=u;l.download=`${EX.id}-progress-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);
  bkMsg('<p>Backup downloaded. To restore it, open this site on any device and choose <b>Restore from file</b>.</p>')}
 else if(a==='bkcode')bkCopy();
 else if(a==='bkfile')$('#bkFile').click();
 else if(a==='bkpaste')bkMsg('<textarea id="bkIn" placeholder="Paste your backup code here" aria-label="Backup code to restore"></textarea><div class="row" style="margin-top:10px"><button class="pri" data-act="bkload">Restore</button></div>');
 else if(a==='bkload'){const o=bkParse(($('#bkIn')||{}).value||'');if(!o){bkMsg('<p style="color:var(--red)">That code didn’t work. Make sure you copied the whole thing.</p>');return}bkRestore(o,true)}
 else if(a==='bkconfirm'&&bkPending)bkRestore(bkPending,false);
 else if(a==='bkcancel'){bkPending=null;bkMsg('')}
});
$('#bkFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const o=bkParse(await f.text());if(!o){bkMsg('<p style="color:var(--red)">That file isn’t a '+EX.name+' study desk backup.</p>');return}bkRestore(o,true)});

// ---------- events & routing ----------
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled||b.getAttribute('aria-disabled')==='true')return;const a=b.dataset.act,v=b.dataset.v;
 if(a==='ptick')return;
 if(a==='pbo'){if(location.hash!=='#labs')location.hash='#labs';pbOpen(v);return}
 if(a==='pbt'){PB.ans.push(+v);pbView();return}
 if(a==='pbu'){PB.ans.splice(+v,1);pbView();return}
 if(a==='pbr'){PB.ans=[];pbView();return}
 if(a==='pbc'){pbCheck();return}
 if(a==='pbx'){PB=null;pbView();scrollTo(0,0);return}
 if(a==='exam'){if(E&&!E.done){location.hash='#exams';exDraw();return}newExam(v,b.dataset.d);if(location.hash!=='#exams')location.hash='#exams'}
 else if(a==='drill')newExam('drill',$('#drillDom').value);
 else if(a==='go')location.hash='#'+v;
 else if(a==='ics')icsDownload();
 else if(a==='dg'){const g=DG.find(x=>x.d===b.dataset.d);location.hash='#diagrams';setTimeout(()=>{const t=g&&document.getElementById('dg-'+g.id);if(t)t.scrollIntoView()},60)}
 else if(a==='fcstart')fcStart();
 else if(a==='fcd'){$('#fcDom').value=b.dataset.d;FC.q=[];location.hash='#flashcards';fcStart()}
 else if(a==='flip'){FC.show=!FC.show;fcView()}
 else if(a==='fcm')fcMark(v==='1');
 else if(a==='jump'){const t=document.getElementById(v);if(t)t.scrollIntoView({behavior:'smooth'})}
 else if(a==='pick')pick(+v);
 else if(a==='next'){E.pos++;saveE();exDraw();scrollTo(0,0)}
 else if(a==='prev'){E.pos--;saveE();exDraw();scrollTo(0,0)}
 else if(a==='goto'){E.pos=+v;saveE();exDraw()}
 else if(a==='flag'){E.items[E.pos].f=!E.items[E.pos].f;saveE();exDraw()}
 else if(a==='end'){const un=E.items.filter(x=>x.p==null).length;if(E.mode==='mock'&&un&&Date.now()-confirmEnd>4000){confirmEnd=Date.now();b.textContent=un+' unanswered: tap again to submit';return}finish()}
 else if(a==='close'){E=null;saveE();exDraw();home()}
});
$('#fcDom').addEventListener('change',fcStart);$('#fcDir').addEventListener('change',fcView);
document.addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.ctrlKey)return;const v=location.hash.slice(1);
 if(v==='flashcards'&&FC.i<FC.q.length){if(e.key===' '||e.key==='Enter'){e.preventDefault();FC.show=!FC.show;fcView()}else if(FC.show&&(e.key==='1'||e.key==='2'))fcMark(e.key==='2')}
 else if(v==='exams'&&E&&!E.done){if(/^[1-4]$/.test(e.key))pick(+e.key-1);else if(e.key==='ArrowRight'&&E.pos<E.items.length-1&&(E.mode==='mock'||E.items[E.pos].p!=null)){E.pos++;saveE();exDraw()}else if(e.key==='ArrowLeft'&&E.mode==='mock'&&E.pos>0){E.pos--;saveE();exDraw()}}});
const R={home,flashcards:fcView,exams:exDraw,diagrams:dgView,glossary:glView,resources:rsView,labs:pbView,cram:()=>{}};
function route(){const h=location.hash.slice(1),v=R[h]?h:'home';document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!=='v-'+v);document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+v?'page':'false'));R[v]()}
addEventListener('hashchange',()=>{route();scrollTo(0,0)});route();
}
