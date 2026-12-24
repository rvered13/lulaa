{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const KEY='lulaa1',today=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
let S={name:'',lang:'he',tick:true,read:false,lessons:{},projects:[],days:{},designs:[],photos:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
let warned=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){if(!warned){warned=true;toast('הזיכרון במכשיר מלא. כדאי למחוק תמונות ישנות מהגלריה.')}return false}}
const I=(d,x='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${x}>${d}</svg>`;
const IC={home:I('<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),learn:I('<path d="M20 4 9 15c-2 2-5 1-5-1 0-1.600 2-2.400 3-1"/><path d="M4 20c4-1 7 1 10-1s2-5 6-5"/>'),pat:I('<circle cx="12" cy="12" r="8"/><path d="M6 7c4 1 8 5 9 12M10 4.500c4 2 7 5 9.500 10M4.200 13c3 .5 5 3 6 6.500"/>'),studio:I('<path d="M14 5l5 5L9 20H4v-5z"/><path d="M12 7l5 5"/>'),mine:I('<path d="M4 10h16l-2 9a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1z"/><path d="M8 10c0-8 8-8 8 0M10 13v4M14 13v4"/>'),
 back:I('<path d="M9 5l7 7-7 7"/>'),x:I('<path d="M6 6l12 12M18 6 6 18"/>'),undo:I('<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 0 12" transform="translate(0 -3)"/>'),list:I('<path d="M9 6h11M9 12h11M9 18h11M4.500 6h.01M4.500 12h.01M4.500 18h.01"/>'),say:I('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>'),ok:I('<path d="M5 12.500 10 17 19 7"/>'),play:I('<path d="M8 5v14l11-7z" fill="currentColor"/>'),pause:I('<path d="M8 5v14M16 5v14" stroke-width="4"/>'),prev:I('<path d="M9 5l7 7-7 7"/>'),nxt:I('<path d="M15 5l-7 7 7 7"/>'),plus:I('<path d="M12 5v14M5 12h14"/>'),count:I('<rect x="4" y="5" width="16" height="14" rx="4"/><path d="M12 9v6M9 12h6"/>'),paste:I('<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9 5a3 3 0 0 1 6 0M9.500 11h5M9.500 15h5"/>'),ruler:I('<path d="M3 15 15 3l6 6L9 21z"/><path d="M7 11l2 2M10 8l3 3M13 5l2 2"/>'),hook:I('<path d="M20 4 8 16c-1.500 1.500-4 .5-4-1.300 0-1.500 1.700-2.200 2.700-1"/>'),book:I('<path d="M12 6c-3-2-6-2-8-1v13c2-1 5-1 8 1 3-2 6-2 8-1V5c-2-1-5-1-8 1zM12 6v13"/>'),help:I('<circle cx="12" cy="12" r="8.500"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .8-1 1.700M12 16.500h.01"/>'),move:I('<path d="M7 8h11l-3-3M17 16H6l3 3"/>'),gear:I('<circle cx="12" cy="8" r="4"/><path d="M4 20c1-5 15-5 16 0"/>'),cam:I('<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.500" r="3.500"/><path d="M8 7l1.500-3h5L16 7"/>'),trash:I('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>')};
const NAV=[['home','בית','home'],['learn','שיעורים','learn'],['patterns','דגמים','pat'],['studio','סטודיו','studio'],['mine','שלי','mine']];
$('#nav').innerHTML='<b>לולאה</b>'+NAV.map(([h,n,i])=>`<a href="#${h}">${IC[i]}<span>${n}</span></a>`).join('');
const COL=['#e8402a','#e2263c','#ff7a59','#f47a1f','#ffc72e','#ffe08a','#4d9a3a','#3f9b62','#2fa39a','#79c7d9','#2f7fd0','#35407f','#8f7fe0','#9b6fd6','#ff7fa8','#ffb3cf','#a8683f','#e6c3a1','#fff4e2','#ffffff','#8d8796','#33211f'];
const YR={כותנה:'חוט כותנה DK (125 מ\' ל-50 גרם)',אקריל:'חוט אקריל DK (125 מ\' ל-50 גרם)',עבה:'חוט עבה (60 מ\' ל-50 גרם)'};
let tt;function toast(m,act,fn){const t=$('#toast');t.innerHTML=`<span>${esc(m)}</span>${act?`<button>${esc(act)}</button>`:''}`;if(act)t.lastChild.onclick=()=>{t.classList.remove('on');fn()};t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),act?6000:2600)}
function sheet(title,html,on){dlg.innerHTML=`<header><h2>${esc(title)}</h2><button class="ic" id="dx" aria-label="סגירה">${IC.x}</button></header><div class="gap">${html}</div>`;$('#dx').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0;on&&on(dlg)}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
let ac;function tick(f=520){if(!S.tick)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.setValueAtTime(f,ac.currentTime);o.frequency.exponentialRampToValueAtTime(f*1.5,ac.currentTime+.05);g.gain.setValueAtTime(.09,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.12);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.13)}catch(e){}}
const spoken=s=>s.replace(/ח"ע/g,'חצי עמוד').replace(/ע"ש/g,'עין שרשרת').replace(/עמ'/g,'עמוד').replace(/¾/g,'שלושת רבעי').replace(/×/g,'כפול');
function speak(s,lang='he'){if(!('speechSynthesis'in window))return toast('אין הקראה בדפדפן הזה');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(lang==='he'?spoken(s):s);u.lang=lang==='he'?'he-IL':'en-US';u.rate=.92;speechSynthesis.speak(u)}
let wl;async function awake(on){try{if(on)wl=await navigator.wakeLock.request('screen');else{await wl?.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&location.hash.startsWith('#work'))awake(true)});

/* projects */
const lib=id=>LIB.find(p=>p.id===id);
function patOf(p){const s=p.src;
  if(s.t==='lib')return{...lib(s.id),pal:p.pal};
  if(s.t==='make'){const M=MAKERS[s.m];return{id:'make',name:p.name,pal:p.pal,names:M.cols,hook:M.hook,yarn:M.yarn,level:2,...M.build(s.o)}}
  if(s.t==='doll')return{id:'doll',name:p.name,pal:p.pal,names:['גוף','בגד','פנים וזנב'],hook:3,yarn:'כותנה',level:2,...doll(s.o)};
  if(s.t==='grid'){const g=s.g;return{id:'grid',name:p.name,pal:g.pal,hook:3.5,yarn:'כותנה',grid:g,parts:[{name:'ציור',unit:'row',rounds:gridRows(g)}],finish:['סורגים סיבוב ח"ע מסביב לכל הציור, 3 ח"ע בכל פינה.','מעלימים את כל קצות החוטים.']}}
  return{id:'rows',name:p.name,pal:p.pal,hook:s.hook||4,yarn:'כותנה',rows:true,parts:s.parts,finish:s.finish||['מעלימים קצוות. סיימת!']}}
const cache={};const stepsOf=p=>cache[p.id]||(cache[p.id]=steps(patOf(p)));
const total=p=>stepsOf(p).length,pct=p=>Math.round(100*p.idx/Math.max(1,total(p)));
const thumb=p=>p.th||(p.src.t==='lib'?`thumbs-${p.src.id}.webp`:'thumbs-ball.webp');
const gth=g=>{const c=document.createElement('canvas'),b=document.createElement('div');b.style.cssText='width:220px;position:absolute;visibility:hidden';b.append(c);document.body.append(b);drawGrid(c,g);const t=tn(c);b.remove();return t};
function start(src,name,pal,th){if(src.t==='rows')th=gth({w:10,h:10,cells:Array.from({length:100},(_,i)=>i%30<20?0:1),pal:[pal[0],'#fff4e2']});const p={id:'p'+Date.now().toString(36),src,name,pal,idx:0,s:0,ms:0,note:'',at:Date.now(),th};S.projects.unshift(p);save();location.hash='work-'+p.id}
const act=()=>S.projects.filter(p=>!p.done).sort((a,b)=>b.at-a.at);
const cm=h=>({2.5:.48,3:.55,3.5:.62,4:.7,6:.85})[h]||.6;
const kinds=r=>r.p||r.showN||r.st==='dc'&&r.n>1&&!/כורכים/.test(r.txt||'');
const cnt=r=>r.hide?'':(r.p||r.showN||r.txt&&r.n>5)?`(${r.n})`:'';
const unit=(pt)=>pt.kind==='rows'||pt.unit==='row'?'שורה':'סיבוב';
const mins=ms=>{const m=Math.round(ms/6e4);return m<60?`${m} דק'`:`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} שעות`};
const hrs=h=>h<1?'פחות משעה':h<1.7?'שעה וחצי בערך':`בערך ${Math.round(h)} שעות`;

/* stitched pixel grid */
function drawGrid(cv,g,o={}){const{w,h,cells,pal}=g,box=cv.parentElement.clientWidth||320,maxH=o.maxH||1e4,dpr=Math.min(2,devicePixelRatio||1);
  let c=Math.min(box/w,maxH/h);const W=c*w,H=c*h;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cv.style.width=o.fit?W+'px':'';const x=cv.getContext('2d');x.scale(cv.width/w,cv.height/h);
  for(let r=0;r<h;r++)for(let k=0;k<w;k++){const col=pal[cells[r*w+k]]||pal[0],done=o.done===undefined||h-1-r<o.done;
    x.globalAlpha=done?1:.26;x.fillStyle=col;x.fillRect(k,r,1.02,1.02);if(c*dpr>9){x.fillStyle='rgba(58,15,36,.20)';x.fillRect(k,r,1.02,1.02);x.fillStyle=col;
      for(const d of[-1,1]){x.save();x.translate(k+.5+d*.23,r+.5);x.rotate(d*-.42);x.beginPath();x.ellipse(0,0,.235,.56,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.20)';x.beginPath();x.ellipse(-.06,-.08,.07,.34,0,0,7);x.fill();x.fillStyle=col;x.restore()}}}
  x.globalAlpha=1;if(o.row!==undefined&&o.row<h){x.strokeStyle='#3a0f24';x.lineWidth=.16;x.strokeRect(.08,h-1-o.row+.02,w-.16,.96)}
  if(o.lines&&c>7){x.strokeStyle='rgba(58,15,36,.28)';x.lineWidth=.05;x.beginPath();for(let i=10;i<w;i+=10){x.moveTo(i,0);x.lineTo(i,h)}for(let i=10;i<h;i+=10){x.moveTo(0,i);x.lineTo(w,i)}x.stroke()}}
/* row 1 is the bottom row, worked right to left */
function gridRows(g){const o=[];for(let i=0;i<g.h;i++){const r=g.h-1-i;let a=g.cells.slice(r*g.w,r*g.w+g.w);if(i%2===0)a=a.slice().reverse();const run=[];a.forEach(c=>{const l=run[run.length-1];l&&l[0]===c?l[1]++:run.push([c,1])});
    o.push({txt:run.map(([c,n])=>`${n} ${g.names[c]}`).join(', '),en:run.map(([c,n])=>`${n} × ${g.names[c]}`).join(', '),n:g.w,c:a[0],st:'sc',showN:1,dir:i%2?'משמאל לימין':'מימין לשמאל'})}return o}
function tn(src,max=220){const c=document.createElement('canvas');const k=max/Math.max(src.width,src.height);c.width=src.width*k;c.height=src.height*k;c.getContext('2d').drawImage(src,0,0,c.width,c.height);return c.toDataURL('image/png')}
const stage=(host,pat,pal,o)=>{const m=Y3.mount(host,pat,pal,o);if(!m){host.insertAdjacentHTML('afterbegin',`<img class="fb" src="thumbs-${lib(pat.id)?pat.id:'bear'}.webp" alt="">`)}return m};

/* screens */
const scr={};
scr.home=()=>{const p=act()[0],day=!S.sun?lib('sunset'):LIB[(Math.floor(Date.now()/864e5)*5+8)%LIB.length],ln=LESSONS.find(l=>!S.lessons[l.id]);
  const h=p?`<h1>${S.name?`היי ${esc(S.name)}, `:''}ממשיכים?</h1><p>${esc(p.name)}: ${p.idx} מתוך ${total(p)} סיבובים מוכנים.</p><div class="bar"><i style="width:${pct(p)}%"></i></div><a class="btn" href="#work-${p.id}">להמשיך לסרוג</a>`
   :`<h1>${S.name?`היי ${esc(S.name)}, `:''}מה סורגים היום?</h1><p>${esc(day.name)}: ${esc(day.about)}</p><a class="btn" href="#pattern-${day.id}">לדגם של היום</a>`;
  const pick=['ball','granny','octopus','tote','bee','succ','catbeanie','turtle','bow','whale','wreath','wrist'].map(lib).filter(x=>x!==day),keys=LIB.filter(x=>x.cat===CATS[0]&&x!==day);
  app.innerHTML=`<section class="hero"><div class="wrap"><div class="stage" id="st"></div><div class="txt">${h}</div></div></section>
  ${act().length>1?`<section class="sec"><div class="wrap"><header><h2>על המסרגה</h2><a href="#mine">הכול</a></header><div class="strip">${act().slice(1,8).map(pcard).join('')}</div></div></section>`:''}
  ${ln?`<section class="sec"><div class="wrap"><a class="next" href="#lesson-${ln.id}"><div><h2>${LESSONS.indexOf(ln)?'השיעור הבא':'מתחילים מההתחלה'}</h2><p>${esc(ln.name)}, ${ln.min} דקות</p><span class="btn">לשיעור</span></div>${still(ln).replace('60 40 480 390','0 0 640 430').replace('slice','meet')}</a></div></section>`:''}
  <section class="sec"><div class="wrap"><header><h2>מחזיקי מפתחות</h2><a href="#patterns-keys">כל ה-${LIB.filter(x=>x.cat===CATS[0]).length}</a></header><div class="strip">${keys.slice(0,10).map(card).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><header><h2>עוד דגמים</h2><a href="#patterns">כל הדגמים</a></header><div class="strip">${pick.map(card).join('')}</div></div></section>
  <section class="sec"><div class="wrap"><header><h2>להמציא לבד</h2></header><div class="tiles"><a class="tile" href="#studio"><h3>מעצבים לבד</h3><p>בובה, מחזיק מפתחות, תיק, כובע, סלסילה או תחתית.</p><img src="thumbs-bunny.webp" alt=""></a><a class="tile" href="#studio-draw"><h3>ציור בעיניים</h3><p>מציירים, או הופכים תמונה לתרשים סריגה.</p><canvas id="mini"></canvas></a></div></div></section>`;
  const pt=p?patOf(p):day;if(pt.grid||pt.rows){const e=$('#st');e.innerHTML='<div class="gv" style="inset:10px 18px"><canvas></canvas></div>';const g=pt.grid||swatch(p);drawGrid($('canvas',e),g,{maxH:e.clientHeight-30,fit:1,done:pt.grid?p.idx:undefined})}
  else{const m=stage($('#st'),pt,pt.pal);if(m&&p)Y3.progress(m,0,p.idx)}
  const g=TPL.find(t=>t.id==='heart');const mc=$('#mini');drawGrid(mc,g);mc.style.width='150px'};
const card=p=>`<a class="card" href="#pattern-${p.id}"><figure><img src="thumbs-${p.id}.webp" alt="" loading="lazy"></figure><h3>${esc(p.name)}</h3><span>${LEVEL[p.level]}, ${hrs(facts(p).hours)}</span></a>`;
const pcard=p=>`<a class="card" href="#work-${p.id}"><figure><img src="${esc(thumb(p))}" alt=""></figure><h3>${esc(p.name)}</h3>${p.done?'<span>גמור</span>':`<div class="bar" role="img" aria-label="${pct(p)}%"><i style="width:${pct(p)}%"></i></div>`}</a>`;
function still(l){const v=s=>`<svg class="p" viewBox="60 40 480 390" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  if(l.kind==='sim'){const a=SIM.build(l),k=a.length-1;return v(SIM.draw(a[k-1],a[k-1],1,l))}if(l.kind==='ring')return v(SIM.ring(l.st[4],l.st[4],1));if(l.kind==='knot')return v(SIM.knot[2]);if(l.kind==='still')return v(l.svg);return`<img src="thumbs-${l.pat}.webp" alt="">`}

scr.learn=()=>{const d=LESSONS.filter(l=>S.lessons[l.id]).length;
  app.innerHTML=`<section class="top"><div class="wrap"><h1>שיעורים</h1><p>כל עין מודגמת בתנועה, צעד אחר צעד. אפשר לעצור, לחזור ולהאט.</p><div class="bar" style="max-width:360px;margin-top:14px"><i style="width:${100*d/LESSONS.length}%"></i></div><p>${d} מתוך ${LESSONS.length} שיעורים</p></div></section>
  <section class="sec"><div class="wrap"><ol class="les">${LESSONS.map(l=>`<li><a href="#lesson-${l.id}">${still(l)}<div><h3>${esc(l.name)}</h3><span class="soft">${l.en?`<bdi>${l.en}</bdi>, `:''}${l.min} דקות</span></div><span class="ok ${S.lessons[l.id]?'y':''}">${IC.ok}</span></a></li>`).join('')}</ol></div></section>`};

scr.lesson=id=>{const l=LESSONS.find(x=>x.id===id)||LESSONS[0],n=l.steps.length;let i=0,play=l.kind!=='still',slow=1,raf=0,t0=0,md=null,hold=0;
  app.innerHTML=`<div class="split"><div class="pic wt" id="pic"><a class="ic back" href="#learn" aria-label="חזרה">${IC.back}</a>${l.kind==='3d'?'':`<svg class="anim" id="an" viewBox="0 0 640 430" role="img" aria-label="הדגמה: ${esc(l.name)}"></svg>`}</div>
  <div class="info"><div><h1>${esc(l.name)}</h1><p style="margin-top:8px">${esc(l.intro)}</p></div>
  <div class="dots" id="ld">${l.steps.map(()=>'<i></i>').join('')}</div><p class="say" id="ls" aria-live="polite"></p>
  <div class="pl"><button class="ic" id="lp" aria-label="הצעד הקודם">${IC.prev}</button><div class="row" style="justify-content:center">${l.kind==='still'?'':`<button class="ic" id="lx" style="background:var(--accent);color:var(--on)"></button><button class="btn line" id="lw" aria-pressed="false">לאט</button>`}<button class="ic" id="lr" style="background:var(--panel)" aria-label="הקראה">${IC.say}</button></div><button class="ic" id="ln" aria-label="הצעד הבא">${IC.nxt}</button></div>
  <p class="tip"><b>תרגול:</b> ${esc(l.goal)}</p><button class="btn wide" id="lk"></button></div></div>`;
  const an=$('#an'),st=l.kind==='sim'?SIM.build(l):null;
  if(l.kind==='3d'){const p=lib(l.pat);md=stage($('#pic'),p,p.pal,{rx:.3})}
  if(l.kind==='still')an.innerHTML=l.svg;
  const paint=t=>{if(st)an.innerHTML=SIM.draw(st[i],st[i+1],t,l);else if(l.kind==='ring')an.innerHTML=SIM.ring(l.st[Math.max(0,i-1)],l.st[i],t);else if(l.kind==='knot')an.innerHTML=(t<1&&i?`<g opacity="${1-t}">${SIM.knot[i-1]}</g>`:'')+`<g opacity="${i?t:1}">${SIM.knot[i]}</g>`;else if(md){const a=i?l.steps[i-1].i:0,v=a+(l.steps[i].i-a)*t;Y3.progress(md,0,Math.floor(v),v%1)}};
  const xb=()=>{const b=$('#lx');if(b){b.innerHTML=play?IC.pause:IC.play;b.setAttribute('aria-label',play?'עצירה':'ניגון')}};
  const show=()=>{$('#ls').textContent=l.steps[i].t;$$('#ld i').forEach((e,k)=>e.className=k<i?'d':k===i?'n':'');t0=performance.now();cancelAnimationFrame(raf);const dur=(l.kind==='3d'?1700:1000)*slow;hold=(1500+l.steps[i].t.length*38)*slow;
    const f=t=>{if(!$('#ls'))return;const u=Math.min(1,(t-t0)/dur);if(l.kind!=='still')if(u<1||!f.d){paint(u);f.d=u===1}if(u<1||play){if(play&&t-t0>dur+hold){if(i<n-1){i++;return show()}i=0;return show()}raf=requestAnimationFrame(f)}};raf=requestAnimationFrame(f)};
  const go=d=>{i=Math.max(0,Math.min(n-1,i+d));play=false;xb();show()};
  $('#lp').onclick=()=>go(-1);$('#ln').onclick=()=>go(1);if($('#lx'))$('#lx').onclick=()=>{play=!play;xb();show()};
  if($('#lw'))$('#lw').onclick=e=>{slow=slow===1?2.4:1;e.currentTarget.setAttribute('aria-pressed',slow!==1);e.currentTarget.style.cssText=slow!==1?'background:var(--ink);color:var(--bg)':'';show()};
  $('#lr').onclick=()=>speak(l.steps[i].t);
  const nx=LESSONS[LESSONS.indexOf(l)+1];const kb=()=>$('#lk').textContent=S.lessons[l.id]?(nx?'לשיעור הבא: '+nx.name:'לכל הדגמים'):'תרגלתי, סיימתי';kb();
  $('#lk').onclick=()=>{if(!S.lessons[l.id]){S.lessons[l.id]=1;save();tick(660);confetti(18);kb()}else location.hash=nx?'lesson-'+nx.id:'patterns'};xb();show()};

let pf={q:'',c:'הכול'};
scr.patterns=k=>{if(k==='keys')pf={q:'',c:CATS[0]};const cats=['הכול',...CATS,...LEVEL];
  app.innerHTML=`<section class="top"><div class="wrap"><h1>דגמים</h1><p>כל דגם מוצג בתלת ממד, עין אחר עין, לפי ההוראות שלו.</p><input id="pq" type="search" placeholder="חיפוש: דובי, תיק, פרח..." aria-label="חיפוש דגם" style="margin-top:14px;border-color:transparent;max-width:460px"></div></section>
  <div class="wrap"><div class="chips" id="pc">${cats.map(c=>`<button aria-pressed="${c===pf.c}">${c}</button>`).join('')}</div><p class="soft" id="pn" style="padding-top:8px"></p><div class="grid" id="pg" style="padding-top:10px"></div></div>`;
  const f=()=>{const q=pf.q.trim();const r=LIB.filter(p=>(pf.c==='הכול'||p.cat===pf.c||LEVEL[p.level]===pf.c)&&(!q||(p.name+' '+p.about+' '+p.cat+' '+LEVEL[p.level]).includes(q)));
    $('#pn').textContent=r.length===1?'דגם אחד':`${r.length} דגמים`;$('#pg').innerHTML=r.map(card).join('')||`<div class="empty" style="grid-column:1/-1"><img src="thumbs-ball.webp" alt=""><p>אין דגם כזה. אולי להמציא אותו <a href="#studio">בסטודיו</a>?</p></div>`};
  $('#pq').value=pf.q;$('#pq').oninput=e=>{pf.q=e.target.value;f()};$('#pc').onclick=e=>{const b=e.target.closest('button');if(!b)return;pf.c=b.textContent;$$('#pc button').forEach(x=>x.setAttribute('aria-pressed',x===b));f()};f()};

function partsHTML(p,cur=-1){let k=0;return p.parts.map(a=>{const u=unit(a),n=a.rounds.length,c=a.copies?.length||1,rows=[];
    for(let i=0;i<n;){let j=i;const r=a.rounds[i],same=x=>x&&x.c===r.c&&(r.p?.all&&x.p?.all||r.txt&&x.txt===r.txt)&&x.n===r.n&&x.st===r.st;while(same(a.rounds[j+1])&&!p.grid)j++;
      rows.push(`<li data-i="${k+i}"><b>${i===j?i+1:`<bdi>${i+1}-${j+1}</bdi>`}</b><span>${dot(p,r)}${bd(sayRound(r,S.lang))}</span><em>${cnt(r)}</em></li>`);i=j+1}k+=n*c;
    return`<div class="part"><h3>${esc(a.name)}${c>1?` (להכין ${c})`:''}</h3><ol>${rows.join('')}</ol>${a.note?`<p class="tip" style="margin-top:8px">${esc(a.note)}</p>`:''}</div>`}).join('')}
const bd=t=>S.lang==='en'?`<bdi dir="ltr">${esc(t)}</bdi>`:esc(t);
const dot=(p,r)=>p.pal&&p.pal.length>1&&!p.grid?`<i style="display:inline-block;width:12px;height:12px;border-radius:6px;margin-inline-end:7px;box-shadow:inset 0 0 0 1px #0003;background:${esc(p.pal[r.c]||p.pal[0])}"></i>`:'';
function colorSheet(cur,cb){sheet('בוחרים צבע',`<div class="pick">${COL.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="${c}" aria-pressed="${c===cur}"></button>`).join('')}<label title="צבע אחר"><input type="color" id="cx" value="${esc(cur)}" aria-label="צבע אחר"></label></div>`,d=>{$$('[data-c]',d).forEach(b=>b.onclick=()=>{cb(b.dataset.c);d.close()});$('#cx').onchange=e=>{cb(e.target.value);d.close()}})}

scr.pattern=id=>{const p=lib(id);if(!p)return location.hash='patterns';if(id==='sunset'){S.sun=1;save()}const pal=p.pal.slice(),f=facts(p);
  app.innerHTML=`<div class="split"><div class="pic" id="pic"><a class="ic back" href="#patterns" aria-label="חזרה">${IC.back}</a></div><div class="info">
   <div><h1>${esc(p.name)}</h1><p style="margin-top:8px">${esc(p.about)}</p></div>
   <dl><div><dt>רמה</dt><dd>${LEVEL[p.level]}</dd></div><div><dt>זמן</dt><dd>${hrs(f.hours)}</dd></div><div><dt>גודל משוער</dt><dd>${esc(SIZES[id])}</dd></div><div><dt>מסרגה</dt><dd>${p.hook} מ"מ</dd></div></dl>
   <button class="btn wide stick" id="go">להתחיל לסרוג</button>
   <div><h2>צבעים וחוט</h2><p class="soft">${YR[p.yarn]}</p><div id="sw" style="margin-top:6px"></div></div>
   <div><div class="where"><h2>הוראות</h2><button class="soft" id="lg" style="min-height:44px"></button></div><div id="pp"></div></div>
   <div><h2>חיבור וגימור</h2><ol class="steps" style="margin-top:10px">${p.finish.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div></div></div>`;
  const sw=()=>{$('#sw').innerHTML=pal.map((c,i)=>`<div class="sw"><i style="background:${esc(c)}"></i><div>${pal[i]===p.pal[i]?esc(p.names[i]):'הצבע שלך'}<div class="soft">בערך ${f.m[i]} מטר</div></div><button data-i="${i}">להחליף</button></div>`).join('');$$('#sw button').forEach(b=>b.onclick=()=>colorSheet(pal[+b.dataset.i],c=>{pal[+b.dataset.i]=c;sw();const ry=Y3.R?.ry;stage($('#pic'),p,pal,{ry})}))};
  const ins=()=>{$('#pp').innerHTML=partsHTML({...p,pal});$('#lg').textContent=S.lang==='he'?'להציג באנגלית':'להציג בעברית'};
  $('#lg').onclick=()=>{S.lang=S.lang==='he'?'en':'he';save();ins()};sw();ins();stage($('#pic'),p,pal);
  $('#go').onclick=()=>{let th;const v=Y3.R;if(v&&v.model&&pal.some((c,i)=>c!==p.pal[i])){v.ry=p.ry??-.35;v.draw();th=tn(v.cv)}start({t:'lib',id},p.name,pal,th)}};

/* a growing swatch for imported and free projects */
function swatch(p){const st=stepsOf(p),w=18,h=Math.min(28,Math.max(10,st.length)),d=Math.round(h*p.idx/st.length),cells=[];for(let r=0;r<h;r++)for(let k=0;k<w;k++)cells.push(h-1-r<d?1:0);return{w,h,cells,pal:['#ffd3e2',p.pal[0]]}}

const lastTap={};
scr.work=id=>{const p=S.projects.find(x=>x.id===id);if(!p)return location.hash='mine';const pt=patOf(p),st=stepsOf(p),N=st.length;let md=null;p.at=Date.now();save();awake(true);
  if(p.idx>=N)return finish(p,pt);
  app.innerHTML=`<div class="work"><div class="pic" id="pic"><a class="ic back" href="#home" aria-label="חזרה">${IC.back}</a><div class="tools"><button class="ic" id="wr" aria-label="הקראת כל סיבוב" aria-pressed="${!!S.read}">${IC.say}</button><button class="ic" id="wl" aria-label="כל ההוראות">${IC.list}</button></div>${pt.grid||pt.rows?'<div class="gv" id="gv"><canvas></canvas></div>':''}</div>
  <div class="pan"><div class="where"><h2 id="w1"></h2><span class="soft" id="w2"></span></div><p class="say" id="w3" aria-live="polite"></p><div class="dots" id="wd"></div>
  <div class="seg" id="ws"><button data-m="r">סיבוב שלם</button><button data-m="s">עין אחר עין</button></div>
  <div class="keys"><button class="ic" id="wu" aria-label="צעד אחורה">${IC.undo}</button><button class="big" id="wb"><i></i><span></span></button><button class="ic" id="wn" aria-label="הערות לפרויקט">${IC.studio}</button></div></div></div>`;
  if(!pt.grid&&!pt.rows)md=stage($('#pic'),pt,pt.pal,{rx:Math.max(.2,pt.rx||0)});
  const pic=()=>{const s=st[p.idx];if(md)Y3.progress(md,0,p.idx,s?p.s/s.r.n:0);else{const g=$('#gv');if(!g)return;const c=$('canvas',g),gr=pt.grid||swatch(p);drawGrid(c,gr,{maxH:g.clientHeight,fit:1,...(pt.grid?{done:p.idx,row:p.idx,lines:1}:{})})}};
  const say=()=>{const s=st[p.idx];if(s)speak(`${unit(pt.parts[s.pi])} ${s.ri+1}. ${sayRound(s.r,S.lang)}`,S.lang)};
  const ui=()=>{const s=st[p.idx],a=pt.parts[s.pi],u=unit(a),n=a.rounds.length;
    $('#w1').textContent=a.name+(s.c>1?` ${s.k+1} מתוך ${s.c}`:'');$('#w2').textContent=`${u} ${s.ri+1} מתוך ${n}`;
    $('#w3').innerHTML=bd(sayRound(s.r,S.lang))+(s.r.dir?`<small class="soft" style="font:500 15px Rubik">${s.r.dir}</small>`:'')+(s.last&&a.note?`<small style="font:400 15px/1.4 Rubik;margin-top:6px" class="soft">${esc(a.note)}</small>`:'');
    $('#w3').style.fontSize=sayRound(s.r,S.lang).length>70?'20px':'';
    $('#wd').innerHTML=n<=40?a.rounds.map((_,i)=>`<i class="${i<s.ri?'d':i===s.ri?'n':''}"></i>`).join(''):`<i class="d" style="flex:${s.ri+.01}"></i><i style="flex:${n-s.ri}"></i>`;
    const can=s.r.n>1&&!s.r.hide,m=p.m==='s'&&can;$$('#ws button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.m==='s')===!!m));$('#ws').style.visibility=can?'':'hidden';$('#ws').firstChild.textContent=u+(u==='שורה'?' שלמה':' שלם');
    const b=$('#wb');b.children[0].style.width=m?100*p.s/s.r.n+'%':'0';b.children[1].innerHTML=m?`<bdi dir="ltr">${p.s} / ${s.r.n}</bdi><small>נגיעה לכל עין</small>`:`סיימתי ${u}<small>${can&&cnt(s.r)?`בסוף סופרים ${s.r.n} עיניים`:`${N-p.idx-1} ${N-p.idx-1===1?'צעד נשאר':'נשארו'}`}</small>`;$('#wu').disabled=!p.idx&&!p.s;pic()};
  const time=()=>{const t=Date.now(),l=lastTap[p.id];if(l&&t-l<6e5)p.ms+=t-l;lastTap[p.id]=t};
  const add=n=>{const d=today();S.days[d]=Math.max(0,(S.days[d]||0)+n)};
  const next=()=>{const s=st[p.idx],n=s.r.hide?0:s.r.n,from=p.s/s.r.n,i0=p.idx;add(n-p.s);p.idx++;p.s=0;time();save();tick(p.idx%5?520:660);
    if(md&&!matchMedia('(prefers-reduced-motion:reduce)').matches){let t=0;const D=Math.min(1100,300+s.r.n*14)*(1-from*.7);uiSafe();Y3.progress(md,0,i0,from);Y3.R.anim=dt=>{t+=dt;const u=Math.min(1,t/D);if(p.idx!==i0+1)return false;if(u<1)Y3.progress(md,0,i0,from+(1-from)*u);else{Y3.progress(md,0,p.idx,p.idx<N?p.s/st[p.idx].r.n:0);if(p.idx>=N)setTimeout(()=>finish(p,pt,true),500);return false}};if(p.idx<N&&S.read)say();return}
    if(p.idx>=N)return finish(p,pt,true);ui();if(S.read)say()};
  const ui0=ui;const uiSafe=()=>{if(p.idx<N)ui0()};
  $('#wb').onclick=()=>{if(p.idx>=N)return;const s=st[p.idx];if(p.m==='s'&&s.r.n>1&&!s.r.hide){p.s++;if(p.s>=s.r.n){p.s=s.r.n;return next()}add(1);time();save();tick(440);uiSafe()}else next()};
  $('#wu').onclick=()=>{if(p.s){p.s--;add(-1)}else if(p.idx){p.idx--;const r=st[p.idx].r;add(r.hide?0:-r.n);p.s=0}save();uiSafe()};
  $('#ws').onclick=e=>{const b=e.target.closest('button');if(b){p.m=b.dataset.m;save();uiSafe()}};
  $('#wr').onclick=e=>{S.read=!S.read;save();e.currentTarget.setAttribute('aria-pressed',S.read);if(S.read)say();else window.speechSynthesis?.cancel()};
  $('#wn').onclick=()=>sheet('הערות לפרויקט',`<textarea id="wt" rows="6" placeholder="איזה חוט, איזו מסרגה, מה שיניתי...">${esc(p.note)}</textarea><p class="soft">זמן סריגה עד עכשיו: ${mins(p.ms)}</p><button class="btn line" id="wk">${IC.trash} למחוק את הפרויקט</button>`,()=>{$('#wt').oninput=e=>{p.note=e.target.value;save()};let sure=0;$('#wk').onclick=e=>{if(!sure++){e.currentTarget.textContent='למחוק? לחיצה נוספת תמחק לתמיד';return}S.projects=S.projects.filter(x=>x!==p);save();dlg.close();location.hash='mine'}});
  $('#wl').onclick=()=>sheet(p.name,`<p class="soft">נגיעה בסיבוב מעבירה אליו.</p>${partsHTML(pt)}<div class="part"><h3>חיבור וגימור</h3><ol class="steps">${pt.finish.map(x=>`<li style="display:list-item;border:0">${esc(x)}</li>`).join('')}</ol></div>`,d=>{$$('li[data-i]',d).forEach(l=>{l.style.cursor='pointer';l.onclick=()=>{const o=p.idx;p.idx=+l.dataset.i;p.s=0;save();d.close();uiSafe();toast('עברנו לסיבוב אחר','לחזור',()=>{p.idx=o;save();uiSafe()})}})});
  const ro=new ResizeObserver(()=>{if(!$('#gv'))return ro.disconnect();pic()});if($('#gv'))ro.observe($('#gv'));ui();
  document.onkeydown=e=>{if(!location.hash.startsWith('#work')||dlg.open)return;if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();$('#wb')?.click()}}};

function finish(p,pt,fresh){if(!location.hash.includes(p.id))return;document.body.classList.add('focus');p.fin=p.fin||{};
  const ui=()=>{const all=pt.finish.every((_,i)=>p.fin[i]);
  app.innerHTML=`<div class="split"><div class="pic" id="pic"><a class="ic back" href="#mine" aria-label="חזרה">${IC.back}</a>${pt.grid||pt.rows?'<div class="gv" id="gv"><canvas></canvas></div>':''}</div><div class="info"><div><h1>${p.done?'סיימת! איזה יופי.':'כל החלקים מוכנים'}</h1><p style="margin-top:8px">${p.done?`${esc(p.name)} נסרג ב-${mins(p.ms)}.`:'נשאר לחבר ולגמור. מסמנים כל שלב.'}</p></div>
  <div class="gap">${pt.finish.map((x,i)=>`<label style="display:grid;grid-template-columns:30px 1fr;gap:12px;min-height:44px;align-items:start"><input type="checkbox" id="f${i}" ${p.fin[i]?'checked':''} style="width:26px;height:26px;accent-color:var(--accent)"><span>${esc(x)}</span></label>`).join('')}</div>
  <button class="btn wide" id="fd" ${all&&!p.done?'':'hidden'}>הפרויקט גמור</button>
  <label class="btn line file">${IC.cam} להוסיף תמונה לגלריה<input type="file" id="fp" accept="image/*"></label><button class="btn line" id="fu">לחזור לסיבוב האחרון</button></div></div>`;
  if($('#gv'))drawGrid($('#gv canvas'),pt.grid||swatch(p),{maxH:$('#gv').clientHeight,fit:1});else stage($('#pic'),pt,pt.pal);
  pt.finish.forEach((_,i)=>$('#f'+i).onchange=e=>{p.fin[i]=e.target.checked;save();$('#fd').hidden=!(pt.finish.every((_,k)=>p.fin[k])&&!p.done)});
  $('#fd').onclick=()=>{p.done=Date.now();save();confetti(60);tick(780);ui()};$('#fu').onclick=()=>{p.idx=Math.max(0,p.idx-1);p.done=0;save();route()};
  $('#fp').onchange=e=>photo(e.target.files[0],p.name)};ui();if(fresh){confetti(30);tick(780)}}
async function img(file){const u=URL.createObjectURL(file);try{const i=new Image();i.src=u;await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),2000)}}
async function photo(f,name){if(!f)return;try{const i=await img(f),k=640/Math.max(i.width,i.height),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);S.photos.unshift({u:c.toDataURL('image/jpeg',.72),n:name,d:today()});if(save())toast('התמונה בגלריה');else S.photos.shift()}catch(e){toast('לא הצלחתי לפתוח את התמונה')}}
function confetti(n){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='conf';d.innerHTML=Array.from({length:n},(_,i)=>`<i style="left:${(i*37)%100}%;background:${COL[(i*5)%16]};animation-delay:${(i*53%90)/100}s;rotate:${i*41}deg"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),4200)}

/* studio */
const art=(id,name,pal,names,rows)=>({id,name,w:rows[0].length,h:rows.length,pal,names,cells:rows.join('').split('').map(Number)});
const TPL=[
 art('heart','לב',['#ffe08a','#e8402a','#ff9db8'],['חמאה','אדום','ורוד'],['0000000000000','0000000000000','0011100011100','0112110111110','0122111111110','0121111111110','0111111111110','0011111111100','0001111111000','0000111110000','0000011100000','0000001000000','0000000000000']),
 art('flower','פרח',['#79c7d9','#ffffff','#ffc72e','#4d9a3a'],['תכלת','לבן','צהוב','ירוק'],['0000011100000','0011011101100','0111111111110','0111122211110','0011122211100','0111122211110','0111111111110','0011011101100','0000011100000','0000003000000','0033003003300','0003303033000','0000333330000']),
 art('ghost','רוח חביבה',['#35407f','#fff4e2','#33211f','#ff7fa8'],['כחול','שמנת','חום כהה','ורוד'],['0000000000000','0000111110000','0001111111000','0011111111100','0011211121100','0011211121100','0011111111100','0013111113100','0011122211100','0011111111100','0011111111100','0010110110100','0000000000000']),
 art('cherry','דובדבנים',['#fff4e2','#e2263c','#4d9a3a','#ff9db8'],['שמנת','אדום','ירוק','ורוד'],['0000000000000','0000000222200','0000002222000','0000022200000','0000200200000','0002000020000','0011100011100','0113110113110','0131110131110','0111110111110','0011100011100','0000000000000','0000000000000']),
 art('sunf','חמנייה',['#cfeaf5','#ffbf26','#7a4526','#4d9a3a'],['תכלת בהיר','צהוב','חום','ירוק'],['0000010100000','0001011101000','0000111111000','0011122211100','0001222221000','0011222221100','0001122211000','0011111111100','0000110110000','0000003000000','0033003003300','0003333333000','0000003000000']),
 art('btf','פרפר',['#fff4e2','#9b6fd6','#ffc72e','#33211f'],['שמנת','סגול','צהוב','חום כהה'],['0000000000000','0000300030000','0110030300110','1111003001111','1122103012211','1122113112211','1111113111111','0011113111100','0111103011110','0112103012110','0111003001110','0010003000100','0000000000000']),
 art('cat','חתול',['#ffb3cf','#5d5470','#ffffff','#33211f'],['ורוד','אפור','לבן','חום כהה'],['0000000000000','0110000000110','0111000001110','0111111111110','0111111111110','0113311133110','0113311133110','0111112111110','0111122211110','0111121211110','0011111111100','0001111111000','0000000000000']),
 art('rain','קשת',['#cfeaf5','#e8402a','#ffc72e','#4d9a3a','#2f7fd0','#ffffff'],['תכלת בהיר','אדום','צהוב','ירוק','כחול','לבן'],['0000000000000','0000111110000','0011111111100','0111222221110','0112222222110','1122333332211','1123333333211','1123344433211','1123440443211','1123400043211','5555500055555','5555500055555','0000000000000']),
 art('star','כוכב',['#35407f','#ffc72e','#ffffff'],['כחול כהה','צהוב','לבן'],['0000001000000','0000001000000','0000011100000','0000011100000','1111111111111','0111111111110','0011111111100','0001111111000','0001111111000','0011110111100','0011100011100','0110000000110','0000000000000']),
 art('mush','פטרייה',['#d9f0b8','#e8402a','#ffffff','#e6c3a1'],['ירוק בהיר','אדום','לבן','חול'],['0000000000000','0000111110000','0001122111000','0011122111100','0111111112210','0121111112210','1121111111111','1111111111111','0033333333300','0000333330000','0000333330000','0000333330000','0000000000000'])];
let mk='doll';const MS={};const mst=k=>MS[k]||(MS[k]={o:{...MAKERS[k].def},pal:MAKERS[k].pal.slice(),name:''});
scr.studio=tab=>{const dr=tab==='draw';app.innerHTML=`<section class="top"><div class="wrap"><h1>סטודיו</h1><div class="seg" style="margin-top:14px;max-width:420px;background:color-mix(in srgb,var(--bg) 55%,transparent)"><button aria-pressed="${!dr}" id="t1">מעצבים</button><button aria-pressed="${dr}" id="t2">ציור בעיניים</button></div></div></section><div class="wrap" style="padding-top:18px" id="sb"></div>`;
  $('#t1').onclick=()=>location.hash='studio';$('#t2').onclick=()=>location.hash='studio-draw';dr?drawTab():makeTab()};
function makeTab(){const M=MAKERS[mk],D=mst(mk);let vis=D.o;
  $('#sb').innerHTML=`<div class="chips" id="mk" style="padding-top:0;margin-bottom:14px">${Object.entries(MAKERS).map(([k,m])=>`<button data-m="${k}" aria-pressed="${k===mk}">${m.n}</button>`).join('')}</div><div class="studio"><div class="dollv" id="dv"></div><div class="ctl"><p class="soft" id="di" style="min-height:3em"></p>
  ${M.opts.map(([k,n,l])=>`<div><h3 style="margin-bottom:8px">${n}</h3><div class="tg" data-k="${k}">${l.map(([v,t])=>`<button data-v="${v}" aria-pressed="${String(vis[k])===String(v)}">${t}</button>`).join('')}</div></div>`).join('')}
  <div id="dc"></div><label class="f">שם<input id="dn" maxlength="24" placeholder="למשל: ${M.ph}" value="${esc(D.name)}"></label>
  <div class="row"><button class="btn" id="dg">להתחיל לסרוג</button><button class="btn line" id="dr">הפתעה</button></div></div></div>`;
  const re=()=>{const p={id:'make',pal:D.pal,hook:M.hook,yarn:M.yarn,...M.build(D.o)},m=stage($('#dv'),p,D.pal,{ry:Y3.R?.model?Y3.R.ry:-.3}),f=facts(p);$('#di').textContent=`${f.st.toLocaleString('he')} עיניים, ${hrs(f.hours)}, מסרגה ${M.hook} מ"מ${m?`, גובה בערך ${Math.max(1,Math.round((mk==='coaster'?m.dims[0]:m.dims[1])*cm(M.hook)))} ס"מ`:''}.`.replace(mk==='coaster'?'גובה':'\u0000','קוטר')};
  const pc=()=>{$('#dc').innerHTML=M.cols.map((n,i)=>`<div class="sw"><i style="background:${esc(D.pal[i])}"></i>${n}<button data-i="${i}">להחליף</button></div>`).join('');$$('#dc button').forEach(b=>b.onclick=()=>colorSheet(D.pal[+b.dataset.i],c=>{D.pal=D.pal.slice();D.pal[+b.dataset.i]=c;D.own=1;pc();re()}))};
  $('#mk').onclick=e=>{const b=e.target.closest('button');if(b){mk=b.dataset.m;makeTab()}};const on=$('#mk [aria-pressed=true]');if(on)$('#mk').scrollLeft=on.offsetLeft-$('#mk').clientWidth/2+on.clientWidth/2;
  $$('#sb [data-k]').forEach(g=>g.onclick=e=>{const b=e.target.closest('button');if(!b)return;D.o[g.dataset.k]=b.dataset.v;if(g.dataset.k==='face'&&!D.own){D.pal=CHPAL[b.dataset.v].slice();pc()}$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));re()});
  $('#dn').oninput=e=>D.name=e.target.value;
  $('#dr').onclick=()=>{const r=a=>a[Math.floor(Math.random()*a.length)];M.opts.forEach(([k,,l])=>D.o[k]=String(r(l)[0]));if(M.def.ring)D.o.ring='1';D.pal=mk==='charm'?CHPAL[D.o.face].slice():[r(COL.slice(0,20)),r(COL.slice(0,20)),r(['#fff6ea','#ffffff','#ffe08a','#ffb3cf','#ffc72e'])];if(D.pal[0]===D.pal[1])D.pal[1]='#fff4e2';tick();makeTab()};
  $('#dg').onclick=()=>{const v=Y3.R;let th;if(v?.model){v.ry=-.35;v.draw();th=tn(v.cv)}start({t:'make',m:mk,o:{...D.o}},D.name.trim()||`${M.n} שלי`,D.pal.slice(),th)};pc();re()}

const hexName=h=>{const v=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),a=v(h),N={'#e8402a':'אדום','#e2263c':'אדום דובדבן','#ff7a59':'אפרסק','#f47a1f':'כתום','#ffc72e':'צהוב','#ffe08a':'חמאה','#4d9a3a':'ירוק','#3f9b62':'ירוק עלה','#2fa39a':'טורקיז','#79c7d9':'תכלת','#2f7fd0':'כחול','#35407f':'כחול כהה','#8f7fe0':'לילך','#9b6fd6':'סגול','#ff7fa8':'ורוד עז','#ffb3cf':'ורוד','#a8683f':'חום','#e6c3a1':'חול','#fff4e2':'שמנת','#ffffff':'לבן','#8d8796':'אפור','#33211f':'חום כהה'};
  let b='',m=1e9;for(const k in N){const q=v(k),d=(q[0]-a[0])**2+(q[1]-a[1])**2+(q[2]-a[2])**2;if(d<m){m=d;b=N[k]}}return b};
const uniq=pal=>{const s={};return pal.map(hexName).map(n=>{s[n]=(s[n]||0)+1;return s[n]>1?`${n} ${s[n]}`:n})};
let G=null,hist=[];
function drawTab(){if(!G)G=S.draft||JSON.parse(JSON.stringify(TPL[0]));let col=1,tool='pen',mir=false,down=false;const keep=()=>{S.draft=G;save()};
  $('#sb').innerHTML=`<div class="studio"><div class="paint"><canvas id="gc" aria-label="לוח ציור"></canvas><div class="pal" id="gp"></div><div class="tg" id="gt"><button data-t="pen">עיפרון</button><button data-t="fill">מילוי</button><button data-t="mir">מראה</button><button data-t="undo">ביטול</button><button data-t="clr">ניקוי</button></div></div>
  <div class="ctl"><div><h3 style="margin-bottom:8px">מתמונה לסריגה</h3><label class="btn line file wide">${IC.cam} לבחור תמונה<input type="file" id="gf" accept="image/*"></label><p class="soft" style="margin-top:6px">התמונה נשארת במכשיר. הכי יפה עם פנים, חיה או חפץ על רקע פשוט.</p></div>
  <div><h3 style="margin-bottom:8px">גודל</h3><div class="tg" id="gs">${[13,20,30,40].map(n=>`<button data-n="${n}" aria-pressed="${G.w===n}"><bdi>${n} × ${n}</bdi></button>`).join('')}</div></div>
  <div><h3 style="margin-bottom:8px">להתחיל מציור מוכן</h3><div class="tg">${TPL.map((t,i)=>`<button data-tp="${i}">${t.name}</button>`).join('')}</div></div>
  <label class="f">שם<input id="gn" maxlength="24" placeholder="למשל: כרית דובדבנים"></label><p class="soft" id="gi"></p><button class="btn" id="gg">להתחיל לסרוג את הציור</button></div></div>`;
  const cv=$('#gc'),re=()=>drawGrid(cv,G,{lines:1}),info=()=>{const c=new Set(G.cells).size;$('#gi').textContent=`${G.h} שורות של ${G.w} ח"ע, ${c} צבעים, בערך ${Math.round(G.w*.58)} × ${Math.round(G.h*.6)} ס"מ במסרגה 3.5.`};
  const pp=()=>{$('#gp').innerHTML=G.pal.map((c,i)=>`<button style="background:${esc(c)}" data-i="${i}" aria-label="${esc(G.names[i])}" aria-pressed="${i===col}"></button>`).join('')+`<button data-e="1" class="ic" style="background:var(--panel)" aria-label="להחליף את הצבע הנבחר">${IC.studio}</button>`+(G.pal.length<8?`<button data-a="1" class="ic" style="background:var(--panel)" aria-label="להוסיף צבע">${IC.plus}</button>`:'');
    $$('#gp button').forEach(b=>b.onclick=()=>{if(b.dataset.e)return colorSheet(G.pal[col],c=>{G.pal[col]=c;G.names=uniq(G.pal);keep();pp();re()});if(b.dataset.a)return colorSheet('#2fa39a',c=>{G.pal.push(c);G.names=uniq(G.pal);col=G.pal.length-1;keep();pp()});col=+b.dataset.i;pp()})};
  const tb=()=>$$('#gt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===tool||b.dataset.t==='mir'&&mir));
  const snap=()=>{hist.push({w:G.w,h:G.h,cells:G.cells.slice(),pal:G.pal.slice(),names:G.names.slice()});if(hist.length>60)hist.shift()};
  const put=e=>{const b=cv.getBoundingClientRect(),x=Math.floor((e.clientX-b.left)/b.width*G.w),y=Math.floor((e.clientY-b.top)/b.height*G.h);if(x<0||y<0||x>=G.w||y>=G.h)return;const i=y*G.w+x;
    if(tool==='fill'){const o=G.cells[i];if(o===col)return;const q=[i];while(q.length){const k=q.pop();if(G.cells[k]!==o)continue;G.cells[k]=col;const kx=k%G.w;if(kx)q.push(k-1);if(kx<G.w-1)q.push(k+1);if(k>=G.w)q.push(k-G.w);if(k<G.w*(G.h-1))q.push(k+G.w)}}
    else{G.cells[i]=col;if(mir)G.cells[y*G.w+G.w-1-x]=col}re()};
  cv.onpointerdown=e=>{down=true;cv.setPointerCapture(e.pointerId);snap();put(e)};cv.onpointermove=e=>{if(down&&tool==='pen')put(e)};cv.onpointerup=cv.onpointercancel=()=>{down=false;keep();info()};
  $('#gt').onclick=e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;if(t==='mir')mir=!mir;else if(t==='undo'){const h=hist.pop();if(h){Object.assign(G,h);keep();col=Math.min(col,G.pal.length-1);pp();re();info()}else toast('אין מה לבטל')}else if(t==='clr'){snap();G.cells.fill(0);keep();re()}else tool=t;tb()};
  $('#gs').onclick=e=>{const n=+e.target.closest('button')?.dataset.n;if(!n)return;snap();const c=Array(n*n).fill(0),ox=Math.floor((n-G.w)/2),oy=Math.floor((n-G.h)/2);for(let y=0;y<G.h;y++)for(let x=0;x<G.w;x++){const X=x+ox,Y=y+oy;if(X>=0&&Y>=0&&X<n&&Y<n)c[Y*n+X]=G.cells[y*G.w+x]}G.w=G.h=n;G.cells=c;$$('#gs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n));keep();re();info()};
  $$('[data-tp]').forEach(b=>b.onclick=()=>{snap();G=JSON.parse(JSON.stringify(TPL[+b.dataset.tp]));col=1;keep();$$('#gs button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.n===G.w));pp();re();info()});
  $('#gf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const i=await img(f);snap();if(G.w<30)G.w=G.h=30;const n=G.w;let c=document.createElement('canvas');const s=Math.min(i.width,i.height);let q=n*8;c.width=c.height=q;c.getContext('2d').drawImage(i,(i.width-s)/2,(i.height-s)/2,s,s,0,0,q,q);
      const px=c.getContext('2d').getImageData(0,0,q,q).data,P=[];for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=[0,0,0];for(let b=0;b<64;b++){const k=((y*8+(b>>3))*q+x*8+(b&7))*4;a[0]+=px[k];a[1]+=px[k+1];a[2]+=px[k+2]}P.push(a.map(v=>v/64))}
      const D2=(a,b)=>(a[0]-b[0])**2*.6+(a[1]-b[1])**2+(a[2]-b[2])**2*.5;let C=[P[0]];while(C.length<6){let far=0,m=-1;P.forEach((p,k)=>{const d=Math.min(...C.map(c=>D2(p,c)));if(d>m){m=d;far=k}});C.push(P[far])}let as=[];
      for(let it=0;it<14;it++){as=P.map(p=>{let b=0,m=1e9;C.forEach((c,k)=>{const d=D2(p,c);if(d<m){m=d;b=k}});return b});C=C.map((c,k)=>{const g=P.filter((_,j)=>as[j]===k);return g.length?[0,1,2].map(z=>g.reduce((s,p)=>s+p[z],0)/g.length):c})}
      G.pal=C.map(c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''));G.names=uniq(G.pal);G.cells=as;col=0;keep();$$('#gs button').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.n===n));pp();re();info();toast('התמונה הפכה לתרשים. אפשר לתקן בעיפרון.')}catch(err){toast('לא הצלחתי לפתוח את התמונה')}};
  $('#gg').onclick=()=>{const g=JSON.parse(JSON.stringify(G));g.names=uniq(g.pal);const th=gth(g);start({t:'grid',g},$('#gn').value.trim()||G.name||'הציור שלי',g.pal,th)};
  pp();tb();re();info();const ro=new ResizeObserver(()=>{if(!cv.isConnected)return ro.disconnect();re()});ro.observe(cv.parentElement)}

/* mine and tools */
scr.mine=()=>{const d=[];for(let i=6;i>=0;i--){const x=new Date();x.setDate(x.getDate()-i);d.push([['א','ב','ג','ד','ה','ו','ש'][x.getDay()],S.days[today(x)]||0])}const mx=Math.max(1,...d.map(x=>x[1])),wk=d.reduce((s,x)=>s+x[1],0),done=S.projects.filter(p=>p.done);
  const installed=matchMedia('(display-mode:standalone)').matches||navigator.standalone,ios=/iPhone|iPad|Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  app.innerHTML=`<section class="top"><div class="wrap"><h1>${S.name?`הסריגה של ${esc(S.name)}`:'הסריגה שלי'}</h1><div class="stats"><div><b>${wk.toLocaleString('he')}</b>עיניים השבוע</div><div><b>${act().length}</b>על המסרגה</div><div><b>${done.length}</b>גמורים</div></div>${wk?`<div class="week" role="img" aria-label="עיניים בכל יום">${d.map(([n,v])=>`<div><i style="height:${Math.round(68*v/mx)}px${v?'':';background:var(--bg);opacity:.5'}"></i>${n}</div>`).join('')}</div>`:''}</div></section>
  ${!installed&&ios&&top===self?`<section class="sec"><div class="wrap"><p class="tip">כדי לפתוח כמו אפליקציה: כפתור השיתוף בספארי, ואז "הוספה למסך הבית".</p></div></section>`:''}
  <section class="sec"><div class="wrap"><header><h2>הפרויקטים</h2></header>${S.projects.length?`<div class="grid">${[...act(),...done].map(pcard).join('')}</div>`:`<div class="empty"><img src="thumbs-ball.webp" alt=""><div class="gap"><p>עוד אין פרויקטים. הכדור הראשון הוא מקום מצוין להתחיל.</p><div><a class="btn" href="#pattern-ball">לכדור הראשון</a></div></div></div>`}</div></section>
  ${S.photos.length?`<section class="sec"><div class="wrap"><header><h2>הגלריה</h2></header><div class="photos">${S.photos.map((p,i)=>`<button data-ph="${i}" aria-label="${esc(p.n)}"><img src="${esc(p.u)}" alt="${esc(p.n)}"></button>`).join('')}</div></div></section>`:''}
  <section class="sec"><div class="wrap"><header><h2>כלים</h2></header><div class="menu">${TOOLS.map((t,i)=>`<button data-t="${i}">${IC[t[0]]}<span>${t[1]}<small>${t[2]}</small></span></button>`).join('')}</div></div></section>`;
  $$('[data-t]').forEach(b=>b.onclick=()=>TOOLS[+b.dataset.t][3]());$$('[data-ph]').forEach(b=>b.onclick=()=>{const p=S.photos[+b.dataset.ph];sheet(p.n,`<img src="${esc(p.u)}" alt="" style="width:100%;border-radius:20px"><button class="btn line" id="px">${IC.trash} למחוק תמונה</button>`,()=>$('#px').onclick=()=>{S.photos.splice(+b.dataset.ph,1);save();dlg.close();route()})})};
const TR=[[/\bmagic (ring|circle|loop)\b|\bMR\b|\bMC\b(?=\W|$)/gi,'טבעת קסם'],[/\binvisible dec(rease)?\b|\binv\.? ?dec\b|\bsc2tog\b|\bdec(rease)?s?\b/gi,'צמצום'],[/\binc(rease)?s?\b/gi,'הגדלה'],[/\bsl\.? ?st(s|itch(es)?)?\b|\bslip stitch(es)?\b/gi,'עין שטוחה'],[/\b(hdc|half double crochet)\b/gi,'¾ עמוד'],[/\b(sc|single crochet)\b/gi,'ח"ע'],[/\b(dc|double crochet)\b/gi,"עמ'"],[/\b(tr|treble( crochet)?)\b/gi,"עמ' כפול"],[/\bch(ain)?s?\b/gi,'ע"ש'],[/\bBLO\b|\bback loops? only\b/gi,'בלולאה האחורית בלבד'],[/\bFLO\b|\bfront loops? only\b/gi,'בלולאה הקדמית בלבד'],[/\bin(to)? each st(itch)?( around| across)?\b/gi,'בכל עין'],[/\bin(to)? next st(itch)?\b/gi,'בעין הבאה'],[/\bin(to)? (the )?same st(itch)?\b/gi,'באותה עין'],[/\bin(to)? next (\d+) st(itche)?s\b/gi,'ב-$2 העיניים הבאות'],[/\brep(eat)?( from \*)? (\d+) times\b|\bx ?(\d+) times\b/gi,(m,a,b,n,k)=>`× ${n||k}`],[/\b(\d+) times\b/gi,'× $1'],[/[x×] ?(\d+)\b/gi,'× $1'],[/\baround\b/gi,'עד סוף הסיבוב'],[/\bacross\b/gi,'עד סוף השורה'],[/\bturn\b/gi,'להפוך'],[/\bjoin\b/gi,'לחבר'],[/\bfasten off\b/gi,'לגזור ולהדק'],[/\bskip\b|\bsk\b/gi,'לדלג'],[/\bst(itch(es)?|s)?\b/gi,'עיניים'],[/\bin(to)?\b/gi,'לתוך'],[/\band\b/gi,'ו'],[/\bwith\b/gi,'עם'],[/\bchange to\b/gi,'להחליף ל']];
const trans=s=>TR.reduce((a,[r,t])=>a.replace(r,t),s).replace(/\s+/g,' ').trim();
function parsePattern(txt,he){const parts=[];let cur=null;const rx=/^\s*(?:[-*•]\s*)?(rnds?|rounds?|rows?|r|סיבובים|סיבוב|שורות|שורה|ש|ס)\s*\.?\s*(\d+)(?:\s*(?:-|–|to|עד)\s*(?:r|rnd|row)?\s*(\d+))?\s*[:.)\-–]?\s*(.*)$/i;
  for(const l0 of txt.split(/\n+/)){const l=l0.trim();if(!l)continue;const m=l.match(rx);
    if(m){if(!cur){cur={name:'חלק ראשון',rounds:[]};parts.push(cur)}if(/row|שור|^ש$/i.test(m[1]))cur.unit='row';const a=+m[2],b=Math.min(a+200,+(m[3]||a)),c=(m[4].match(/[([](\d+)[^\d)\]]*[)\]]\s*\.?$/)||m[4].match(/=\s*(\d+)\s*\S*$/)||[])[1],body=m[4].replace(/\s*[([]\d+[^)\]]*[)\]]\s*\.?$/,'').trim()||'כמו הקודם';
      for(let i=a;i<=Math.max(a,b);i++)cur.rounds.push({txt:he?trans(body):body,en:body,n:c?+c:1,showN:!!c,hide:!c,c:0,st:'sc'})}
    else if(l.length<34&&!/[.:]$/.test(l.replace(/:$/,''))){cur={name:l.replace(/:$/,''),rounds:[]};parts.push(cur)}
    else if(cur){cur.note=((cur.note||'')+' '+l).trim().slice(0,300)}}
  return parts.filter(p=>p.rounds.length)}
const TOOLS=[
['count','מונה חופשי','לכל דבר שסורגים בלי הוראות',()=>sheet('מונה חופשי',`<label class="gap">מה סורגים?<input id="cn" maxlength="30" placeholder="למשל: שמיכה לספה"></label><label class="gap">כמה שורות או סיבובים?<input id="cr" type="number" inputmode="numeric" min="1" max="999" value="40"></label><label class="gap">כמה עיניים בכל שורה? (לא חובה)<input id="cs" type="number" inputmode="numeric" min="0" max="999"></label><button class="btn wide" id="cg">להתחיל לספור</button>`,()=>$('#cg').onclick=()=>{const n=Math.max(1,Math.min(999,+$('#cr').value||40)),s=Math.min(999,+$('#cs').value||0);dlg.close();start({t:'rows',parts:[{name:'עבודה',unit:'row',rounds:Array.from({length:n},()=>({txt:s?`${s} עיניים`:'ממשיכים באותה דוגמה',n:s||1,showN:!!s,hide:!s,c:0,st:'sc'}))}]},$('#cn').value.trim()||'מונה',[COL[Math.floor(Math.random()*14)]])})],
['paste','ייבוא הוראות','מדביקים דגם מהאינטרנט, גם באנגלית',()=>sheet('ייבוא הוראות',`<p class="soft">מעתיקים את ההוראות מאתר או מ-PDF ומדביקים כאן. כל שורה שמתחילה ב-Rnd, Row, סיבוב או שורה הופכת לצעד במונה.</p><input id="in" maxlength="30" placeholder="שם הדגם" aria-label="שם הדגם"><textarea id="it" rows="8" dir="auto" aria-label="ההוראות" placeholder="Rnd 1: 6 sc in magic ring (6)&#10;Rnd 2: inc in each st around (12)&#10;Rnd 3: (sc, inc) x 6 (18)">${esc(S.imp||'')}</textarea><label class="row" style="flex-wrap:nowrap"><input type="checkbox" id="ih" checked style="width:26px;height:26px;accent-color:var(--accent)">לתרגם קיצורים אמריקאיים לעברית</label><div id="ip" class="list"></div><button class="btn wide" id="ig" disabled>להתחיל לסרוג</button>`,()=>{let r=[];const f=()=>{S.imp=$('#it').value;r=parsePattern(S.imp,$('#ih').checked);const n=r.reduce((s,p)=>s+p.rounds.length,0);$('#ig').disabled=!n;$('#ip').innerHTML=n?`<p><b>${n} צעדים, ${r.length} ${r.length===1?'חלק':'חלקים'}</b></p>`+r.slice(0,3).map(p=>`<div class="part"><h3 dir="auto">${esc(p.name)}</h3><ol>${p.rounds.slice(0,5).map((x,i)=>`<li><b>${i+1}</b><span dir="auto">${esc(x.txt)}</span><em>${x.showN?`(${x.n})`:''}</em></li>`).join('')}</ol></div>`).join(''):S.imp.trim()?'<p class="soft">לא מצאתי שורות ממוספרות. כל סיבוב צריך להתחיל ב-Rnd 1, Row 1 או סיבוב 1.</p>':''};$('#it').oninput=()=>{f();save()};$('#ih').onchange=f;f();$('#ig').onclick=()=>{const nm=$('#in').value.trim()||'דגם מיובא';S.imp='';dlg.close();start({t:'rows',parts:r},nm,[COL[Math.floor(Math.random()*14)]])}})],
['ruler','מחשבון מידה','כמה עיניים צריך כדי להגיע לגודל הנכון',()=>sheet('מחשבון מידה',`<p class="soft">סורגים ריבוע ניסיון וסופרים כמה עיניים וכמה שורות יש ב-10 ס"מ.</p><dl><label>עיניים ב-10 ס"מ<input id="g1" type="number" inputmode="decimal" value="16"></label><label>שורות ב-10 ס"מ<input id="g2" type="number" inputmode="decimal" value="18"></label><label>רוחב רצוי בס"מ<input id="g3" type="number" inputmode="decimal" value="30"></label><label>אורך רצוי בס"מ<input id="g4" type="number" inputmode="decimal" value="30"></label></dl><p class="say" id="go2"></p>`,()=>{const f=()=>{const v=i=>+$('#g'+i).value||0,a=Math.round(v(1)*v(3)/10),b=Math.round(v(2)*v(4)/10);$('#go2').textContent=`${a} עיניים, ${b} שורות`};[1,2,3,4].forEach(i=>$('#g'+i).oninput=f);f()})],
['hook','מידות מסרגה','מילימטרים מול מספרים אמריקאיים',()=>sheet('מידות מסרגה',`<table><tr><th>מ"מ</th><th>ארה"ב</th><th>מתאים ל</th></tr>${HOOKS.map(([a,b])=>`<tr><td>${a}</td><td><bdi>${b}</bdi></td><td>${a<3?'חוט דק, קישוטים קטנים':a<4?'כותנה DK, בובות':a<5.5?'חוט בינוני, ריבועי סבתא':a<8?'חוט עבה, כובעים וצעיפים':'חוט עבה מאוד, סלים'}</td></tr>`).join('')}</table>`)],
['book','מילון קיצורים','עברית, אמריקאי ובריטי',()=>sheet('מילון קיצורים',`<p class="tip">אותו קיצור, עין אחרת: dc בדגם בריטי הוא חצי עמוד, ובדגם אמריקאי הוא עמוד. תמיד בודקים מאיפה הדגם.</p><table><tr><th>עברית</th><th>ארה"ב</th><th>בריטניה</th></tr>${GLOSS.map(g=>`<tr><td><b>${esc(g[0])}</b>${g[1]!==g[0]?`<br><span class="soft">${esc(g[1])}</span>`:''}</td><td><bdi>${g[2]}</bdi></td><td><bdi>${g[3]}</bdi></td></tr>`).join('')}</table>`)],
['help','משהו השתבש?','התקלות הנפוצות ואיך יוצאים מהן',()=>sheet('משהו השתבש?',FIXES.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join(''))],
['move','גיבוי והעברה','מהאייפון לאייפד ובחזרה',()=>sheet('גיבוי והעברה',`<p>הפרויקטים נשמרים במכשיר הזה בלבד. כדי להעביר אותם, מעתיקים את הקוד כאן ומדביקים אותו במכשיר השני. תמונות לא עוברים.</p><button class="btn" id="bc">להעתיק את הקוד שלי</button><textarea id="bt" rows="4" dir="ltr" placeholder="להדביק כאן קוד ממכשיר אחר" aria-label="קוד גיבוי"></textarea><button class="btn line" id="br">לשחזר מהקוד</button>`,()=>{$('#bc').onclick=async()=>{const{photos,...o}=S;o.projects=o.projects.map(({th,...p})=>p.src.t==='lib'?p:{...p,th});const c=btoa(unescape(encodeURIComponent(JSON.stringify(o))));try{await navigator.clipboard.writeText(c);toast('הקוד הועתק')}catch(e){const t=$('#bt');t.value=c;t.select();toast('הקוד מסומן, אפשר להעתיק')}};
  $('#br').onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('#bt').value.trim()))));if(!Array.isArray(o.projects))throw 0;const ids=new Map(S.projects.map(p=>[p.id,p]));o.projects.forEach(p=>{const e=ids.get(p.id);if(!e||p.at>e.at)ids.set(p.id,p)});for(const k in o.days||{})S.days[k]=Math.max(S.days[k]||0,o.days[k]);Object.assign(S.lessons,o.lessons);S.projects=[...ids.values()].filter(p=>p&&/^p\w+$/.test(p.id)&&p.src);for(const k in cache)delete cache[k];save();dlg.close();route();toast('הפרויקטים כאן')}catch(e){toast('הקוד לא שלם. כדאי להעתיק אותו שוב.')}}})],
['gear','הגדרות','שם, שפת ההוראות וצלילים',()=>sheet('הגדרות',`<label class="gap">איך לקרוא לך?<input id="sn" maxlength="20" value="${esc(S.name)}"></label><label class="gap">שפת ההוראות<select id="sl"><option value="he">עברית</option><option value="en">קיצורים אמריקאיים</option></select></label><label class="row" style="min-height:44px"><input type="checkbox" id="sk" ${S.tick?'checked':''} style="width:26px;height:26px;accent-color:var(--accent)">צליל קטן בכל נגיעה</label><button class="btn wide" id="so">שמירה</button>`,()=>{$('#sl').value=S.lang;$('#so').onclick=()=>{S.name=$('#sn').value.trim();S.lang=$('#sl').value;S.tick=$('#sk').checked;save();dlg.close();route()}})]];

function route(){const h=decodeURIComponent(location.hash.slice(1))||'home',i=h.indexOf('-'),k=i<0?h:h.slice(0,i),a=i<0?'':h.slice(i+1),f=scr[k]?k:'home';
  if(dlg.open)dlg.close();if(f!=='work'){awake(false);window.speechSynthesis?.cancel()}
  document.body.classList.toggle('focus',['work','lesson','pattern'].includes(f));
  const t={lesson:'learn',pattern:'patterns',work:'mine'}[f]||f;$$('#nav a').forEach(x=>x.getAttribute('href')==='#'+t?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));
  scr[f](a);scrollTo(0,0)}
addEventListener('hashchange',route);route();
if(!S.asked&&!location.hash)sheet('איזה כיף שבאת',`<p>כאן לומדים עיניים, בוחרים דגם וסופרים סיבובים בלי להתבלבל. הכול נשמר רק במכשיר הזה.</p><label class="gap">איך קוראים לך?<input id="fn" maxlength="20" autocomplete="off"></label><button class="btn wide" id="fo">יאללה, לסרוג</button>`,()=>{const k=()=>{S.asked=1;S.name=$('#fn').value.trim();save()};$('#fo').onclick=()=>{k();dlg.close();route()};$('#fn').onkeydown=e=>{if(e.key==='Enter')$('#fo').click()};dlg.addEventListener('close',()=>{if(!S.asked){S.asked=1;save()}},{once:true})});
if('serviceWorker'in navigator&&top===self&&document.querySelector('link[rel=manifest]')){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)toast('יש דגמים חדשים!','לרענן',()=>location.reload())});navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
