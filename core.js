/* Pattern language, stitch counting and the pattern library. */
const TERM={
  sc:{he:'ח"ע',en:'sc'},hdc:{he:'¾ עמוד',en:'hdc'},dc:{he:"עמ'",en:'dc'},
  inc:{he:'הגדלה',en:'inc'},dec:{he:'צמצום',en:'dec'}};
/* A round is written as MR6, all, inc*6, (2,inc)*6, 3,dec,4 ... in stitch type st. */
function parseRound(src,prev){
  if(/^MR/.test(src)){const n=+src.slice(2);return{uses:0,n,ring:n}}
  if(src==='all')return{uses:prev,n:prev,all:true};
  const m=src.match(/^\(?([^()]+?)\)?(?:\*(\d+))?$/),rep=+(m[2]||1),tok=m[1].split(',').map(s=>s.trim());
  let u=0,n=0;for(const t of tok){if(t==='inc'){u+=1;n+=2}else if(t==='dec'){u+=2;n+=1}else{u+=+t;n+=+t}}
  return{uses:u*rep,n:n*rep,tok,rep}}
function rounds(list,o={}){let prev=0;return list.map((x,i)=>{
  const r=typeof x==='string'?{op:x}:{...x};
  if(r.txt){prev=r.n??prev;return{c:0,st:'sc',...o,...r,n:r.n??prev}}
  const p=parseRound(r.op,prev);
  if(p.uses!==prev)throw Error(`round ${i+1} "${r.op}" uses ${p.uses}, has ${prev}`);
  prev=p.n;return{c:0,st:o.st||'sc',...r,n:p.n,p}})}
function sayRound(r,lang='he'){
  if(r.txt)return lang==='en'&&r.en?r.en:r.txt;
  const T=k=>TERM[k][lang],st=T(r.st),p=r.p,he=lang==='he';
  if(p.ring)return he?`${p.ring} ${st} לתוך טבעת קסם`:`${p.ring} ${st} in magic ring`;
  if(p.all)return he?`${st} אחד בכל עין`:`${st} in each st around`;
  const one=t=>t==='inc'||t==='dec'?T(t):`${t} ${st}`;
  if(p.tok.length===1&&/inc|dec/.test(p.tok[0]))return he?`${T(p.tok[0])} בכל ${p.tok[0]==='dec'?'שתי עיניים':'עין'} (${p.rep} פעמים)`:`${T(p.tok[0])} × ${p.rep}`;
  const s=p.tok.map(one).join(', ');return p.rep>1?`(${s}) × ${p.rep}`:s}

const rep=(n,x='all')=>Array.from({length:n},()=>x);
const grow=(N,from=1)=>Array.from({length:N/6},(_,i)=>i===0?'MR6':i===1?'inc*6':`(${i-1},inc)*6`).slice(0,N/6);
const shrink=(N,to=6)=>{const o=[];for(let k=N/6;k*6>to;k--)o.push(k===2?'dec*6':`(${k-2},dec)*6`);return o};
const ball=(N,mid=N/6)=>[...grow(N),...rep(mid),...shrink(N)];
const paint=(list,f)=>list.map((x,i)=>({...(typeof x==='string'?{op:x}:x),c:f(i,list.length)}));

/* 3D copies: p position, r rotation in degrees, s scale. */
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>({p:[x,y,z],r:[rx,ry,rz],s});
const YARNS={כותנה:'חוט כותנה בעובי DK (כ-125 מ\' ל-50 גרם)',אקריל:'חוט אקריל רך בעובי DK (כ-125 מ\' ל-50 גרם)',עבה:'חוט עבה (chunky, כ-60 מ\' ל-50 גרם)'};

/* The doll builder behind the bear, bunny, cat and the studio. */
function doll(o){
  const N=o.size||36,k=N/6,nb=N-12,ears=o.ears||'round',S=N/36;
  const stripe=o.stripes?(i)=>i%4<2?1:0:()=>o.shirt?1:0;
  const headR=N/(2*Math.PI),P=[];
  P.push({id:'head',name:'ראש',rounds:rounds(ball(N)),copies:[at(0,0,0)],note:'מצמידים את העיניים וממלאים היטב לפני הסיבובים האחרונים. אחרי הסגירה כבר אי אפשר להגיע פנימה.'});
  const br=nb/(2*Math.PI),bodyH=br+nb/12+3.4,by=-(headR+bodyH/2-1.5);
  const bodyL=[...grow(nb),...rep(nb/6+1),...shrink(nb,Math.max(12,nb-12)),'all'];
  P.push({id:'body',name:'גוף',rounds:rounds(paint(bodyL,i=>i<nb/6-1&&!o.stripes?0:stripe(i))),up:true,copies:[at(0,by,0)],note:'משאירים פתוח, ממלאים, ומשאירים חוט ארוך לתפירה לראש.'});
  const limb=S>=1?['MR6','(1,inc)*3','all','all','all','all','all','all']:['MR6','(2,inc)*2','all','all','all','all'];
  P.push({id:'arm',name:'יד',rounds:rounds(paint(limb,i=>i>2&&(o.shirt||o.stripes)?1:0)),up:true,copies:[at(-br*1.2,by+.5*S,.8,-14,0,-28),at(br*1.2,by+.5*S,.8,-14,0,28)],note:'ממלאים מעט, רק בכף היד.'});
  const leg=S>=1?['MR6','inc*6','all','all','(2,dec)*3','all','all','all']:['MR6','(1,inc)*3','all','all','all','all'];
  P.push({id:'leg',name:'רגל',rounds:rounds(leg),up:true,copies:[at(-br*.72,by-bodyH*.34,br*.95,-72,-16,0),at(br*.72,by-bodyH*.34,br*.95,-72,16,0)],note:'ממלאים את כף הרגל ותופרים בתנוחת ישיבה.'});
  const e={round:{n:'אוזן',l:['MR6','inc*6','(1,inc)*6','all','all'],c:[at(-headR*.72,headR*.86,0,0,0,38),at(headR*.72,headR*.86,0,0,0,-38)],f:.55},
    long:{n:'אוזן',l:['MR6','(1,inc)*3','(2,inc)*3','(3,inc)*3','all','all','all','all','all','(3,dec)*3','all','all','(2,dec)*3'],c:[at(-headR*.5,headR*.8+5.9,-.2,0,0,11),at(headR*.5,headR*.8+5.9,-.2,0,0,-11)],f:.42},
    cat:{n:'אוזן',l:['MR4','(1,inc)*2','(2,inc)*2','(3,inc)*2','(4,inc)*2','(5,inc)*2'],c:[at(-headR*.62,headR*.8+1.5,0,0,0,24),at(headR*.62,headR*.8+1.5,0,0,0,-24)],f:.5}}[ears];
  if(e)P.push({id:'ear',name:e.n,rounds:rounds(paint(e.l,()=>o.earColor??0)),stuffed:'soft',squash:e.f,copies:e.c,note:'לא ממלאים. משטחים ותופרים בין סיבוב 3 ל-6 של הראש.'});
  if(o.muzzle!==false)P.push({id:'muzzle',name:'חוטם',rounds:rounds(paint(['MR6','inc*6',S>=1?'(1,inc)*6':'all','all'],()=>2)),stuffed:'soft',copies:[{on:['head',k*1.8,0],lift:-.7,s:1}],note:'ממלאים מעט ותופרים במרכז הפנים.'});
  if(o.tail)P.push({id:'tail',name:'זנב',rounds:rounds(paint(['MR6','inc*6','all','dec*6'],()=>2)),copies:[at(0,by-bodyH*.22,-br*1.15)],note:'ממלאים ותופרים מאחור, נמוך.'});
  const er=k*1.38,ea=.5;
  const X=[{t:'eye',part:'head',round:er,ang:ea,s:.66*Math.max(.85,S)},{t:'eye',part:'head',round:er,ang:-ea,s:.66*Math.max(.85,S)}];
  if(o.muzzle!==false)X.push({t:'nose',part:'muzzle',round:.55,ang:Math.PI,s:.62});else X.push({t:'nose',part:'head',round:k*1.62,ang:0,s:.5});
  if(o.cheeks!==false)X.push({t:'cheek',part:'head',round:k*1.78,ang:.82,s:.75},{t:'cheek',part:'head',round:k*1.78,ang:-.82,s:.75});
  const eyeR=Math.round(er);
  return{parts:P,extras:X,finish:[
    `מצמידים עיני בטיחות בראש, בין סיבוב ${eyeR} לסיבוב ${eyeR+1}, במרווח של ${Math.round(N*ea/Math.PI)} עיניים. לילדים קטנים רוקמים עיניים בחוט שחור.`,
    ...(o.muzzle!==false?['תופרים את החוטם במרכז הפנים, מתחת לקו העיניים, ורוקמים אף.']:['רוקמים אף קטן בין העיניים, שני סיבובים מתחתיהן.']),
    ...(e?['תופרים את האוזניים משני צידי הראש. כדאי להצמיד קודם בסיכות ולבדוק שהן סימטריות.']:[]),
    'תופרים את הראש לפתח של הגוף, ומוסיפים מילוי לצוואר לפני הסגירה.',
    'תופרים ידיים מתחת לצוואר ורגליים בחזית הגוף, כך שהבובה יושבת לבד.',
    ...(o.tail?['תופרים את הזנב מאחור. הוא גם עוזר לבובה לא ליפול.']:[])]}}

const LEVEL=['התחלה','קל','בינוני','מאתגר'];
const LIB=[
{id:'ball',name:'הכדור הראשון',cat:'בובות',level:0,hook:3,yarn:'כותנה',pal:['#e8402a','#ffe08a'],names:['אדום','חמאה'],
 about:'כאן לומדים את כל הבסיס של בובות סרוגות: טבעת קסם, הגדלות, סיבובים ישרים וצמצומים.',
 parts:[{id:'b',name:'כדור',rounds:rounds(paint(ball(30,5),i=>i>5&&i<9?1:0)),copies:[at(0,0,0,-14,0,16)],note:'ממלאים אחרי הצמצום השני, וממשיכים להוסיף מילוי עד הסוף.'}],
 finish:['גוזרים חוט באורך 20 ס"מ, משחילים במחט דרך 6 העיניים האחרונות ומהדקים.','מחביאים את קצה החוט בתוך הכדור.']},
{id:'strawberry',name:'תות',cat:'קטנים',level:1,hook:2.5,yarn:'כותנה',pal:['#e2263c','#4d9a3a','#ffe9a3'],names:['אדום','ירוק','צהוב בהיר'],
 about:'מחזיק מפתחות קטן שנסרג בערב אחד. מתחילים מהקצה המחודד.',
 parts:[{id:'b',name:'תות',up:true,rounds:rounds(['MR6','(1,inc)*3','(2,inc)*3','(1,inc)*6','(5,inc)*3','(6,inc)*3','all','all','all','(2,dec)*6','(1,dec)*6','dec*6']),copies:[at(0,0,0,0,0,-10)],note:'ממלאים אחרי סיבוב 10.'},
  {id:'l',name:'עלים',kind:'star',c:1,petals:5,len:4,rounds:rounds([{op:'MR5'},{txt:'(5 ע"ש, ובחזרה לאורכן: עין שטוחה, ח"ע, ¾ עמוד, עמ\'. עין שטוחה בעין הבאה של הטבעת) × 5',en:'(ch 5, back down: sl st, sc, hdc, dc; sl st in next ring st) × 5',n:25}],{c:1}).map(r=>({...r,c:1})),copies:[{on:['b',11.4,0],lift:.1,flip:1}],note:'משאירים חוט ארוך לתפירה.'}],
 extras:Array.from({length:19},(_,i)=>({t:'seed',part:'b',round:3.2+(i%4)*1.75,ang:i*2.4,c:2})),
 finish:['רוקמים גרעינים קטנים בחוט צהוב בהיר, בצורת טיפה.','תופרים את העלים לראש התות.','מוסיפים לולאה של 20 ע"ש לתלייה.']},
{id:'chick',name:'אפרוח',cat:'בובות',level:1,hook:3,yarn:'כותנה',pal:['#ffc72e','#f47a1f','#fff1b8'],names:['צהוב','כתום','צהוב בהיר'],
 about:'כדור אחד, שתי כנפיים ומקור. הבובה הראשונה המושלמת.',
 parts:[{id:'b',name:'גוף',rounds:rounds(ball(36,7)),copies:[at(0,0,0)],note:'מצמידים את העיניים לפני שסוגרים, וממלאים היטב. משטחים מעט את התחתית כדי שיעמוד.'},
  {id:'w',name:'כנף',rounds:rounds(['MR6','inc*6','(3,inc)*3','all','all','(3,dec)*3']),stuffed:'soft',squash:.35,copies:[at(-5.7,-.7,.4,-10,-90,-24),at(5.7,-.7,.4,-10,90,24)],note:'לא ממלאים. מקפלים ותופרים בצד הגוף.'},
  {id:'k',name:'מקור',rounds:rounds(['MR4','(1,inc)*2','(2,inc)*2'],{}).map(r=>({...r,c:1})),stuffed:'soft',copies:[{on:['b',9.2,0],lift:.75,s:.85}],note:'ממלאים בקצת חוט.'},
  {id:'f',name:'רגל',kind:'star',c:1,petals:3,len:3,arc:1.9,rounds:rounds([{txt:'(4 ע"ש, ובחזרה לאורכן 3 ח"ע) × 3, מחוברים בעין אחת',en:'(ch 4, 3 sc back) × 3, joined at one point',n:9}]).map(r=>({...r,c:1})),copies:[at(-2.1,-5.75,2.4,0,-8,0,.8),at(2.1,-5.75,2.4,0,8,0,.8)],note:'תופרים מתחת לגוף.'}],
 extras:[{t:'eye',part:'b',round:8.2,ang:.42,s:.5},{t:'eye',part:'b',round:8.2,ang:-.42,s:.5},{t:'cheek',part:'b',round:9.7,ang:.72,s:.75},{t:'cheek',part:'b',round:9.7,ang:-.72,s:.75}],
 finish:['מצמידים עיניים בין סיבוב 8 לסיבוב 9, במרווח של 5 עיניים.','תופרים את המקור בין העיניים, סיבוב אחד מתחתיהן.','תופרים את הכנפיים בצדדים ואת הרגליים בתחתית.']},
{id:'octopus',name:'תמנון',cat:'בובות',level:1,hook:3,yarn:'כותנה',pal:['#9b6fd6','#ffb3cf'],names:['סגול','ורוד'],
 about:'גוף עגול ושמונה זרועות שמסתלסלות מעצמן. קל מאוד ונראה מרשים.',
 parts:[{id:'b',name:'ראש',rounds:rounds([...grow(42),...rep(8),'(5,dec)*6','(4,dec)*6','(3,dec)*6']),copies:[at(0,0,0)],note:'ממלאים. לא סוגרים: הזרועות נתפרות סביב הפתח.'},
  {id:'t',name:'זרוע',kind:'curl',turns:3.1,rounds:rounds([{txt:'30 ע"ש',en:'ch 30',n:30},{txt:'מהעין השנייה מהמסרגה: 2 ח"ע בכל עין, עד הסוף',en:'from 2nd ch from hook: 2 sc in each ch',n:58}]),
   copies:Array.from({length:8},(_,i)=>{const a=(i+.5)/8*2*Math.PI;return at(Math.sin(a)*4.3,-7.6,Math.cos(a)*4.3,-24*Math.cos(a),0,24*Math.sin(a),1.3)}),note:'הזרוע מסתלסלת כי יש בה כפול עיניים. לא מגהצים.'},
  {id:'c',name:'תחתית',flat:true,rounds:rounds(grow(24)),copies:[at(0,-5.4,0,180,0,0)],note:'עיגול שטוח שסוגר את הפתח.'}],
 extras:[{t:'eye',part:'b',round:12,ang:.4,s:.62},{t:'eye',part:'b',round:12,ang:-.4,s:.62},{t:'smile',part:'b',round:13.7,ang:0,s:.8},{t:'cheek',part:'b',round:13.6,ang:.72,s:.95},{t:'cheek',part:'b',round:13.6,ang:-.72,s:.95}],
 finish:['מצמידים עיניים בין סיבוב 12 לסיבוב 13, במרווח של 5 עיניים, ורוקמים חיוך.','תופרים 8 זרועות במרווחים שווים סביב הפתח.','תופרים את התחתית מעל קצות הזרועות.']},
{id:'mushroom',name:'פטרייה',cat:'קטנים',level:1,hook:3,yarn:'כותנה',pal:['#e33b2e','#fff4e2'],names:['אדום','שמנת'],
 about:'כובע אדום, רגל שמנת ונקודות. קישוט מושלם למדף.',
 parts:[{id:'cap',name:'כובע',rounds:rounds(paint([...grow(42),...rep(4),'(5,dec)*6','(4,dec)*6','(3,dec)*6','(2,dec)*6'],i=>i>10?1:0)),copies:[at(0,0,0)],note:'ממלאים. משאירים פתח של 18 עיניים.'},
  {id:'stem',name:'רגל',up:true,rounds:rounds(paint([...grow(24),...rep(6),'(2,dec)*6','all'],()=>1)),copies:[at(0,-6.4,0)],note:'ממלאים ומשטחים את התחתית.'},
  {id:'dot',name:'נקודה גדולה',flat:true,rounds:rounds(paint(['MR6','inc*6'],()=>1)),copies:[{on:['cap',5.2,.45],lift:.35},{on:['cap',5.6,2.6],lift:.35},{on:['cap',4.8,-1.7],lift:.35}],note:''},
  {id:'dt',name:'נקודה קטנה',flat:true,rounds:rounds(paint(['MR6'],()=>1)),copies:[{on:['cap',7.2,-.45],lift:.35},{on:['cap',1.6,-.6],lift:.35},{on:['cap',7.8,1.45],lift:.35},{on:['cap',7.4,3.6],lift:.35}],note:''}],
 finish:['תופרים את הנקודות על הכובע במקומות אקראיים.','תופרים את הרגל לפתח הכובע.']},
{id:'bee',name:'דבורה',cat:'בובות',level:1,hook:3,yarn:'כותנה',pal:['#ffc21f','#33211f','#ffffff'],names:['צהוב','חום כהה','לבן'],
 about:'מתרגלים החלפת צבע כל שני סיבובים. מתחילים מהפנים.',
 parts:[{id:'b',name:'גוף',rounds:rounds(paint(ball(30,8),i=>i<6?0:Math.floor((i-6)/2)%2?0:1)),copies:[at(0,0,0,72,22,0)],note:'מחליפים צבע בעין האחרונה של הסיבוב הקודם. מצמידים עיניים אחרי סיבוב 8, כל עוד הכדור פתוח.'},
  {id:'w',name:'כנף',rounds:rounds(paint(['MR6','inc*6','(3,inc)*3','all','all','(3,dec)*3'],()=>2)),stuffed:'soft',squash:.3,copies:[at(-2.6,5.4,-1,-10,-20,34,1.05),at(2.6,5.4,-1.2,-10,20,-34,1.05)],note:'לא ממלאים. משטחים.'}],
 extras:[{t:'eye',part:'b',round:4,ang:2.14,s:.6},{t:'eye',part:'b',round:4,ang:-2.14,s:.6},{t:'cheek',part:'b',round:4.6,ang:1.3,s:.7},{t:'cheek',part:'b',round:4.6,ang:-1.3,s:.7},{t:'smile',part:'b',round:1.6,ang:0,s:.75},{t:'feeler',part:'b',round:6,ang:2.7,s:1},{t:'feeler',part:'b',round:6,ang:-2.7,s:1}],
 finish:['מצמידים עיניים בין סיבוב 4 לסיבוב 5, במרווח של 8 עיניים, ורוקמים חיוך.','תופרים את הכנפיים על הגב, על הפס הכהה הראשון.','רוקמים שני מחושים בחוט כהה.']},
{id:'cactus',name:'קקטוס בעציץ',cat:'קטנים',level:2,hook:3,yarn:'כותנה',pal:['#3f9b62','#d9673f','#6b4030','#ff8fb8'],names:['ירוק','טרקוטה','חום','ורוד'],
 about:'צמח שלא צריך להשקות. שלושה חלקים פשוטים שמתחברים יפה.',
 parts:[{id:'pot',name:'עציץ',up:true,stuffed:false,rounds:rounds(paint([...grow(30),...rep(3),'(9,inc)*3','all','all','(10,inc)*3','all'],()=>1)),copies:[at(0,-5.6,0)],note:'אחרי סיבוב 5 סורגים סיבוב אחד בלולאה האחורית בלבד. כך נוצרת פינה חדה.'},
  {id:'soil',name:'אדמה',flat:true,rounds:rounds(paint(grow(30),()=>2)),copies:[at(0,-2.9,0)],note:'תופרים לתוך העציץ אחרי המילוי.'},
  {id:'c',name:'קקטוס',rounds:rounds([...grow(24),...rep(11)]),copies:[at(0,2.6,0)],note:'ממלאים היטב ומשאירים פתוח.'},
  {id:'a',name:'ענף',rounds:rounds(['MR6','inc*6',...rep(4)]),copies:[at(-4.6,2.8,0,0,0,24),at(4.5,4.3,0,0,0,-24)],note:'ממלאים מעט.'},
  {id:'f',name:'פרח',kind:'star',c:3,petals:5,len:2,fat:1.5,rounds:rounds([{op:'MR5'},{txt:'(2 ע"ש, 2 עמודים, 2 ע"ש, עין שטוחה) בכל עין',en:'(ch 2, 2 dc, ch 2, sl st) in each st',n:10}]).map(r=>({...r,c:3})),copies:[at(.6,9.1,.7,14,0,-8)],note:''}],
 finish:['ממלאים את העציץ ותופרים את האדמה בפנים.','תופרים את הקקטוס למרכז האדמה ואת הענפים בצדדים.','תופרים את הפרח בראש. אפשר לרקום קוצים קטנים בחוט לבן.']},
{id:'bunny',name:'ארנבת',cat:'בובות',level:2,hook:3,yarn:'כותנה',pal:['#e6c3a1','#8f7fe0','#fff6ea'],names:['חול','לילך','שמנת'],
 about:'אוזניים ארוכות, חולצת פסים וזנב פומפון.',...doll({size:36,ears:'long',stripes:true,tail:true})},
{id:'bear',name:'דובי',cat:'בובות',level:2,hook:3,yarn:'כותנה',pal:['#a8683f','#2fa39a','#f6ddc0'],names:['חום','טורקיז','בז\''],
 about:'הדובי הקלאסי, עם חולצה שנסרגת כחלק מהגוף.',...doll({size:42,ears:'round',shirt:true})},
{id:'cat',name:'חתולה',cat:'בובות',level:3,hook:3,yarn:'כותנה',pal:['#5d5470','#ffc93c','#f4eefc'],names:['אפור','צהוב','לילך בהיר'],
 about:'אוזניים מחודדות ופרצוף סקרן. הראש גדול, אז סופרים בסבלנות.',...doll({size:48,ears:'cat',shirt:true})},
{id:'coaster',name:'תחתית לכוס',cat:'לבית',level:0,hook:4,yarn:'כותנה',pal:['#ff7a59','#ffd9c9','#e8402a'],names:['אפרסק','ורדרד','אדום'],
 about:'עיגול שטוח בצבעים. הדרך הקלה להבין איך הגדלות עובדות.',
 parts:[{id:'d',name:'עיגול',flat:true,rounds:rounds(paint(grow(60),i=>[0,0,0,1,1,0,0,1,1,2][i])),copies:[at(0,0,0,62,0,0)],note:'אם השוליים מתגלים, חסרות עיניים. אם הם מתקפלים לכוס, הדוק מדי.'}],
 finish:['עין שטוחה בעין הבאה, גוזרים ומעלימים את הקצה.','מגהצים בעדינות דרך מגבת לחה.']},
{id:'granny',name:'ריבוע סבתא',cat:'לבית',level:1,hook:4,yarn:'אקריל',pal:['#ffc93c','#ff7fa8','#e8402a','#fff4e2'],names:['צהוב','ורוד','אדום','שמנת'],
 about:'הריבוע הקלאסי. סורגים כמה שרוצים ומחברים לתיק, לכרית או לשמיכה.',
 parts:[{id:'g',name:'ריבוע',kind:'granny',rounds:[1,2,3,4,5].map(k=>({c:[0,1,2,1,3][k-1],st:'dc',n:12*(k+1)-12,
   txt:k===1?"בטבעת קסם: (3 עמ', 2 ע\"ש) × 4":`בכל פינה: (3 עמ', 2 ע"ש, 3 עמ'). בכל רווח בצלעות: 3 עמ'`,
   en:k===1?'in magic ring: (3 dc, ch 2) × 4':'each corner: (3 dc, ch 2, 3 dc); each side gap: 3 dc'})),copies:[at(0,0,0,68,0,0)],note:'כל סיבוב מתחיל ב-3 ע"ש, שנחשבות לעמוד הראשון.'}],
 finish:['מעלימים את כל קצות החוטים מאחור.','מותחים על משטח בסיכות, מרטיבים ומניחים להתייבש.']},
{id:'basket',name:'סלסילה',cat:'לבית',level:1,hook:6,yarn:'עבה',pal:['#2fa39a','#fff4e2'],names:['טורקיז','שמנת'],
 about:'מקום לשים בו את כל כדורי הצמר. בסיס שטוח ואז רק סיבובים ישרים.',
 parts:[{id:'b',name:'סלסילה',up:true,stuffed:false,rounds:rounds(paint([...grow(48),...rep(11)],i=>i>14?1:0)),copies:[at(0,0,0,16,0,0)],note:'את סיבוב 9 סורגים בלולאה האחורית בלבד, כדי שהדופן תעלה ישר.'}],
 finish:['עין שטוחה, גוזרים ומעלימים.','אפשר לקפל את השוליים החוצה.']},
{id:'beanie',name:'כובע עם פונפון',cat:'ללבוש',level:2,hook:6,yarn:'עבה',pal:['#ff7fa8','#fff4e2','#e8402a'],names:['ורוד','שמנת','אדום'],
 about:'כובע חם שנסרג מלמעלה למטה. מתאים להיקף ראש של כ-54 ס"מ.',
 parts:[{id:'h',name:'כובע',w:1.1,rounds:rounds(paint(['MR10','inc*10','(1,inc)*10','(2,inc)*10','(3,inc)*10','(4,inc)*10',...rep(7),{op:'all',st:'sc'},{op:'all',st:'sc'},{op:'all',st:'sc'}],i=>i>12?1:i===9||i===10?2:0),{st:'dc'}),copies:[at(0,0,0,8,0,0)],note:'כל סיבוב עמודים מתחיל ב-3 ע"ש ונסגר בעין שטוחה. אחרי סיבוב 6 קוטר העיגול צריך להיות כ-16 ס"מ. יצא קטן? עוברים למסרגה גדולה בחצי מידה.'},
  {id:'p',name:'פונפון',kind:'pom',c:1,rounds:rounds([{txt:'כורכים חוט 100 פעם סביב 4 אצבעות, קושרים חזק באמצע, גוזרים ומעגלים',en:'wrap yarn 100× round 4 fingers, tie, cut, trim',n:1}]).map(r=>({...r,c:1})),copies:[at(0,11.4,0)],note:''}],
 finish:['מעלימים קצוות.','קושרים את הפונפון חזק דרך מרכז הכובע.']},
{id:'scarf',name:'צעיף פסים',cat:'ללבוש',level:0,hook:6,yarn:'עבה',pal:['#e8402a','#ffb3cf','#ffe08a'],names:['אדום','ורוד','חמאה'],
 about:'שורות הלוך וחזור, בלי הגדלות ובלי צמצומים. פרויקט רגוע לסרט.',
 parts:[{id:'s',name:'צעיף',kind:'rows',cols:20,rounds:Array.from({length:151},(_,i)=>i===0?{txt:'22 ע"ש',en:'ch 22',n:20,c:0,st:'hdc'}:{c:Math.floor(i/6)%3,st:'hdc',n:20,txt:i===1?'¾ עמוד מהעין השלישית מהמסרגה, ובכל עין עד הסוף':'2 ע"ש, להפוך, ¾ עמוד בכל עין',en:i===1?'hdc in 3rd ch from hook and across':'ch 2, turn, hdc across'}),copies:[at(0,0,0)],note:'20 עיניים בכל שורה. סופרים בסוף כל שורה: קל לפספס את האחרונה.'}],
 finish:['מעלימים קצוות.','מוסיפים גדילים: חוטים באורך 25 ס"מ, מקופלים וקשורים בקצה הצעיף.']}
];
/* A counter step per round of every copy of every part. */
function steps(p){const o=[];p.parts.forEach((a,pi)=>{const c=a.copies?.length||1;for(let k=0;k<c;k++)a.rounds.forEach((r,ri)=>o.push({pi,k,c,ri,r,last:ri===a.rounds.length-1}))});return o}
const YS={sc:3.5,hdc:5,dc:7};
function facts(p){let st=0,thick=p.yarn==='עבה'?1.6:p.hook>=4?1.25:1;const m=p.pal.map(()=>0);
  steps(p).forEach(s=>{const q=s.r.n;st+=q;m[s.r.c]+=q*YS[s.r.st||'sc']*thick*1.15/100});
  const hours=st/420+p.parts.length*.15;return{st,m:m.map(x=>Math.max(2,Math.ceil(x/5)*5)),hours}}
if(typeof module!=='undefined')module.exports={LIB,steps,facts,sayRound,doll,parseRound};
const SIZES={"ball": "גובה 6 ס\"מ", "strawberry": "גובה 6 ס\"מ", "chick": "גובה 8 ס\"מ", "octopus": "גובה 13 ס\"מ", "mushroom": "גובה 10 ס\"מ", "bee": "גובה 8 ס\"מ", "cactus": "גובה 11 ס\"מ", "bunny": "גובה 17 ס\"מ", "bear": "גובה 14 ס\"מ", "cat": "גובה 16 ס\"מ", "coaster": "קוטר 14 ס\"מ", "granny": "14 על 14 ס\"מ", "basket": "קוטר 13 ס\"מ", "beanie": "היקף 50 ס\"מ, נמתח", "scarf": "16 על 150 ס\"מ", "sunset": "תחתית בקוטר 12 ס\"מ", "k-heart": "גובה 6 ס\"מ", "k-donut": "קוטר 6 ס\"מ", "k-sun": "גובה 6 ס\"מ", "k-star": "גובה 6 ס\"מ", "k-avocado": "גובה 6 ס\"מ", "k-cherry": "גובה 6 ס\"מ", "k-egg": "קוטר 5 ס\"מ", "k-frog": "גובה 5 ס\"מ", "k-bear": "גובה 4 ס\"מ", "k-panda": "גובה 4 ס\"מ", "k-bunny": "גובה 7 ס\"מ", "k-fox": "גובה 5 ס\"מ", "k-pig": "גובה 4 ס\"מ", "k-cloud": "גובה 6 ס\"מ", "k-melon": "רוחב 7 ס\"מ", "k-lemon": "רוחב 6 ס\"מ", "k-ice": "גובה 8 ס\"מ", "k-ghost": "גובה 5 ס\"מ", "k-strap": "אורך 15 ס\"מ", "penguin": "גובה 9 ס\"מ", "frog": "גובה 12 ס\"מ", "fox": "גובה 15 ס\"מ", "turtle": "אורך 12 ס\"מ", "whale": "אורך 14 ס\"מ", "jelly": "גובה 10 ס\"מ", "lady": "אורך 9 ס\"מ", "pumpkin": "גובה 13 ס\"מ", "cozy": "לספל רגיל", "pencup": "קוטר 7, גובה 9 ס\"מ", "wreath": "קוטר 18 ס\"מ", "blanket": "25 על 25 ס\"מ", "flags": "כל דגלון 9 ס\"מ", "succ": "גובה 7 ס\"מ", "rose-c": "קוטר 12 ס\"מ", "headband": "היקף 50 ס\"מ, נמתח", "scrunchie": "מידה אחת", "wrist": "היקף 20 ס\"מ", "bucket": "היקף 50 ס\"מ, נמתח", "catbeanie": "היקף 50 ס\"מ, נמתח", "bandana": "רוחב 28 ס\"מ, בלי השרוכים", "bow": "רוחב 12 ס\"מ", "bracelet": "היקף 17 ס\"מ", "tote": "27 על 24 ס\"מ", "phone": "8 על 16 ס\"מ", "granbag": "15 על 13 ס\"מ", "case": "20 על 9 ס\"מ", "bookmark": "אורך 20 ס\"מ", "mini-cactus": "גובה 10 ס\"מ"};
