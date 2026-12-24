/* More patterns, and the makers behind the studio. */
const nat=(x,y,z,nx,ny,nz,s=1)=>({p:[x,y,z],n:[nx,ny,nz],s});
const ringAt=(x,y,z=0,c)=>({t:'ring',p:[x,y,z],c});
const HANG='לתלייה: משחילים חוט בראש, סורגים 12 ע"ש, סוגרים בעין שטוחה ומחברים לטבעת מפתחות.';
const FACE=(z,y=0,g=1)=>[{t:'eye',p:[-1.15*g,y,z],s:.42*g},{t:'eye',p:[1.15*g,y,z],s:.42*g},{t:'smile',p:[0,y-.55*g,z],s:.42*g},{t:'cheek',p:[-1.95*g,y-.62*g,z-.1],s:.46*g},{t:'cheek',p:[1.95*g,y-.62*g,z-.1],s:.46*g}];
const front=(x,y,z,s=1,rz=0)=>at(x,y,z,90,0,rz,s);
const C=(list,c,o)=>rounds(paint(list,typeof c==='function'?c:()=>c),o);

/* flowers: a round centre, then petals worked into it */
const petalTxt={8:{txt:'(2 ע"ש, 2 עמ\' באותה עין, 2 ע"ש, עין שטוחה) בכל עין',en:'(ch 2, 2 dc, ch 2, sl st) in each st',n:16},
 5:{txt:'(2 ע"ש, 3 עמ\' באותה עין, 2 ע"ש, עין שטוחה) בכל עין',en:'(ch 2, 3 dc, ch 2, sl st) in each st',n:15}};
const flower=(id,name,copies,cc,cp,o={})=>({id,name,kind:'flower',petals:o.petals||8,len:o.len||2,lift:o.lift??.12,dome:.3,a0:o.a0||0,copies,note:o.note||'',
  rounds:[...rounds([{op:'MR'+(o.petals||8)}]).map(r=>({...r,c:cc})),{...petalTxt[o.petals||8],c:cp,st:'dc'}]});
const leaf=(id,copies,c,o={})=>({id,name:'עלה',kind:'star',petals:1,len:o.len||3,fat:o.fat||1.35,lift:o.lift||0,c,copies,note:'',
  rounds:[{txt:'6 ע"ש, ובחזרה: עין שטוחה, ח"ע, ¾ עמוד, ח"ע, עין שטוחה',en:'ch 6, back: sl st, sc, hdc, sc, sl st',n:5,c,st:'sc'}]});
const fl8=(R,y,k=8,tilt=.35,s=1,o=0)=>Array.from({length:k},(_,i)=>{const a=(i+o)/k*2*Math.PI;return nat(Math.sin(a)*R,y,Math.cos(a)*R,Math.sin(a)*tilt,1,Math.cos(a)*tilt,s)});
const lf8=(R,y,k=8,o=.5,s=1)=>Array.from({length:k},(_,i)=>{const a=(i+o)/k*360;return at(Math.sin(a*Math.PI/180)*R,y,Math.cos(a*Math.PI/180)*R,0,a,0,s)});

/* small animal heads for key rings */
function head(o){const N=+o.size||24,k=N/6,R=N/(2*Math.PI),P=[],X=[],a=o.face,c1=1;
  P.push({id:'h',name:'ראש',rounds:C(ball(N),a==='panda'?2:0),copies:[at(0,0,0)],note:'מצמידים עיניים וממלאים לפני הסיבובים האחרונים.'});
  const ear=(l,cs,f,c=0)=>P.push({id:'e',name:'אוזן',rounds:C(l,c),stuffed:'soft',squash:f,copies:cs,note:'לא ממלאים. משטחים ותופרים.'});
  let er=k*1.4,ea=.52,muz=false,top=R+.1;
  if(a==='bear'||a==='panda'){ear(['MR6','(1,inc)*3','all'],[at(-R*.74,R*.84,0,0,0,40),at(R*.74,R*.84,0,0,0,-40)],.6,a==='panda'?1:0);muz=true}
  if(a==='cat'||a==='fox'){ear(['MR4','(1,inc)*2','(2,inc)*2','(3,inc)*2'],[at(-R*.6,R*.95,0,0,0,24),at(R*.6,R*.95,0,0,0,-24)],.55);muz=a==='fox'}
  if(a==='bunny')ear(['MR6','(2,inc)*2','all','all','all','all','(2,dec)*2'],[at(-R*.45,R*1.55,0,0,0,10),at(R*.45,R*1.55,0,0,0,-10)],.45);
  if(a==='frog'){P.push({id:'q',name:'בסיס עין',rounds:C(['MR6','(1,inc)*3','all','all'],0),copies:[at(-R*.58,R*.86,R*.25),at(R*.58,R*.86,R*.25)],note:'ממלאים מעט ותופרים בראש.'});
    for(const j of[0,1])X.push({t:'eye',part:'q',k:j,round:2.4,ang:j?.1:-.1,s:.62});X.push({t:'smile',part:'h',round:k*1.62,ang:0,s:.85})}
  if(a==='chick'){P.push({id:'k',name:'מקור',rounds:C(['MR4','(1,inc)*2'],1),stuffed:'soft',copies:[{on:['h',k*1.65,0],lift:.5,s:.8}],note:''})}
  if(a==='pig'){ear(['MR4','(1,inc)*2','(2,inc)*2'],[at(-R*.62,R*.9,.4,20,0,34),at(R*.62,R*.9,.4,20,0,-34)],.5);P.push({id:'m',name:'חוטם',front:1,rounds:C(['MR6','(1,inc)*3','all'],1),stuffed:'soft',copies:[{on:['h',k*1.72,0],lift:-.2}],note:''});X.push({t:'nose',part:'m',round:.7,ang:Math.PI/2,s:.24},{t:'nose',part:'m',round:.7,ang:-Math.PI/2,s:.24})}
  if(muz){P.push({id:'muzzle',name:'חוטם',rounds:C(['MR6','(1,inc)*3','all'],a==='panda'?2:1),stuffed:'soft',copies:[{on:['h',k*1.78,0],lift:-.45}],note:'ממלאים מעט ותופרים במרכז.'});X.push({t:'nose',part:'muzzle',round:.5,ang:Math.PI,s:.42})}
  else if(['cat','bunny'].includes(a))X.push({t:'nose',part:'h',round:k*1.7,ang:0,s:.34});
  if(a!=='frog')X.push({t:'eye',part:'h',round:er,ang:ea,s:.46},{t:'eye',part:'h',round:er,ang:-ea,s:.46});
  if(o.cheeks!==false)X.push({t:'cheek',part:'h',round:k*1.82,ang:.86,s:.55},{t:'cheek',part:'h',round:k*1.82,ang:-.86,s:.55});
  if(o.ring!==false)X.push(ringAt(0,top));
  return{parts:P,extras:X,finish:[`מצמידים עיניים בין סיבוב ${Math.floor(er)} לסיבוב ${Math.floor(er)+1}, או רוקמים אותן בחוט שחור.`,'תופרים את שאר החלקים לראש. כדאי להצמיד קודם בסיכות.',...(o.ring!==false?[HANG]:[])]}}

function heart(o={}){const f=o.face!==false,c=o.stripes?i=>i%4>1?1:0:()=>0;return{parts:[
  {id:'l',name:'גבעה',kind:'heartL',rounds:C(['MR6','inc*6','(1,inc)*6','all','all'],0),copies:[at(0,0,0,0,180,0),at(0,0,0)],note:'מכינים שתיים. את הראשונה גוזרים, ואת השנייה משאירים על המסרגה.'},
  {id:'b',name:'גוף הלב',kind:'heartB',rounds:[...rounds([{txt:'מחברים: 18 ח"ע סביב הגבעה הראשונה, 18 ח"ע סביב השנייה',en:'join: 18 sc round first bump, 18 sc round second',n:36},'(4,dec)*6','all','(3,dec)*6','(2,dec)*6','all','(1,dec)*6','dec*6']).map((r,i)=>({...r,c:c(i+1)}))],copies:[at(0,0,0)],note:'ממלאים לפני הסיבוב האחרון.'}],
  extras:[...(f?FACE(3.4,-.1,1.05):[]),...(o.ring!==false?[ringAt(0,3.1)]:[])],
  finish:['סוגרים את החור הקטן שבין שתי הגבעות בתפר אחד.','משחילים את החוט דרך העיניים האחרונות ומהדקים.',...(f?['רוקמים עיניים וחיוך, או מצמידים עיני בטיחות קטנות לפני הסגירה.']:[]),...(o.ring!==false?[HANG]:[])]}}
const SPR=['#ffffff','#ffc72e','#79c7d9','#e8402a','#9b6fd6'];
function donut(o={}){const f=o.face;return{tilt:[f?90:62,0,0],parts:[{id:'d',name:'דונאט',torus:true,rounds:[{txt:'18 ע"ש, לסגור לטבעת, ו-18 ח"ע',en:'ch 18, join, 18 sc',n:18,c:1,st:'sc'},...rounds([{txt:'-',n:18},'(2,inc)*6','(3,inc)*6','(4,inc)*6','all','(4,dec)*6','(3,dec)*6','(2,dec)*6']).slice(1).map((r,i)=>({...r,c:i<4?1:0}))],copies:[at(0,0,0)],note:'מתחילים מהחור. מקפלים, תופרים את הקצה הפנימי וממלאים תוך כדי.'}],
  extras:[...Array.from({length:22},(_,i)=>({t:'seed',part:'d',round:1.3+(i%3)*.95,ang:i*2.4,c:0,p0:1})).map((e,i)=>({...e,c:undefined,hex:SPR[i%5]})),...(o.ring!==false?[f?{...ringAt(0,0,-6.6),r:[-90,0,0]}:{...ringAt(0,0,-6.6),r:[-90,0,0]}]:[])],
  finish:['רוקמים סוכריות בחוטים צבעוניים, לפני שסוגרים.','תופרים את הקצה הפנימי לקצה החיצוני.',...(o.ring!==false?[HANG]:[])]}}
function starCharm(o={}){const mk=(id,name,cs)=>({id,name,kind:'flower',petals:5,len:3,point:1,a0:Math.PI,dome:.2,rounds:[...C(['MR5','inc*5','(1,inc)*5'],0),{txt:'(4 ע"ש, ובחזרה: עין שטוחה, ח"ע, ¾ עמוד. לדלג על 2 עיניים, עין שטוחה) × 5',en:'(ch 4, back: sl st, sc, hdc; skip 2, sl st) × 5',n:15,c:0,st:'sc'}],copies:cs,note:'מכינים שתי צלעות זהות.'});
  return{parts:[mk('s','כוכב',[front(0,0,.42),at(0,0,-.42,90,180,0)])],extras:[...(o.face!==false?FACE(1.05,.1,.95):[]),...(o.ring!==false?[ringAt(0,5.6)]:[])],
  finish:['מניחים את שני הכוכבים גב אל גב וסורגים אותם יחד בח"ע מסביב.','ממלאים מעט לפני שסוגרים את הקרן האחרונה.',...(o.face!==false?['רוקמים פרצוף.']:[]),...(o.ring!==false?[HANG]:[])]}}
function sunCharm(o={}){return{parts:[flower('f','פרח',[front(0,0,.45,1.5),at(0,0,-.45,90,180,0,1.5)],1,0,{note:'מכינים שניים, אחד לכל צד.'})],extras:[...(o.face?FACE(1.15,.15,.55):[]),...(o.ring!==false?[ringAt(0,4)]:[])],finish:['תופרים את שני הפרחים גב אל גב.',...(o.ring!==false?[HANG]:[])]}}
function cloud(o={}){const m=(id,n,cs,nm)=>({id,name:nm,rounds:C(ball(n),0),squash:.75,copies:cs,note:'ממלאים מעט.'});return{parts:[m('a',30,[at(0,.5,0)],'כדור גדול'),m('b',18,[at(-5,-1.2,0),at(5,-1.2,0)],'כדור קטן'),{...m('c',24,[at(-2.6,-1.5,.2),at(2.6,-1.5,.2)],'כדור בינוני')}],
  extras:[...(o.face!==false?FACE(3.7,-.7,1.05):[]),...(o.ring!==false?[ringAt(0,4.7)]:[])],finish:['מצמידים את הכדורים זה לזה בסיכות, קטן, בינוני, גדול, בינוני, קטן, ותופרים.','רוקמים פרצוף בחזית.',...(o.ring!==false?[HANG]:[])]}}

/* studio builders */
const TOP=n=>Array.from({length:n},(_,i)=>i===0?'MR10':i===1?'inc*10':`(${i-1},inc)*10`);
function hat(o){const n=+o.size,bucket=o.shape==='bucket',st='dc',str=o.stripes,pc=i=>str==='many'?(Math.floor(i/2)%2):str==='one'?(i>=n+2&&i<n+4?1:0):0,body=n+(bucket?3:7);
  const L=[...TOP(n),...rep(bucket?4:7),...(bucket?[`(${n-1},inc)*10`,`(${n},inc)*10`,'all']:[1,2,3].map(()=>({op:'all',st:'sc'})))];
  const P=[{id:'h',name:'כובע',w:1.1,rounds:rounds(paint(L,i=>!bucket&&i>=body?1:bucket&&i===L.length-1?1:pc(i)),{st}),copies:[at(0,0,0,bucket?14:8,0,0)],note:`אחרי סיבוב ${n} קוטר העיגול צריך להיות כ-${Math.round(n*2.7)} ס"מ.`}];
  if(o.top==='pom')P.push({id:'p',name:'פונפון',kind:'pom',c:2,rounds:[{txt:'כורכים חוט 100 פעם סביב 4 אצבעות, קושרים חזק באמצע, גוזרים ומעגלים',en:'wrap yarn 100× round 4 fingers, tie, cut, trim',n:1,c:2,st:'sc'}],copies:[at(0,n*1.72+(bucket?1:1.2),0)],note:''});
  if(o.top==='flower')P.push(flower('f','פרח',[{on:['h',n+(bucket?1.4:4),.45],lift:.5,s:1.35}],2,1,{petals:5}));
  if(o.top==='ears')P.push({id:'e',name:'אוזן',rounds:C(['MR6','inc*6','(1,inc)*6','(2,inc)*6','all','all'],0),stuffed:'soft',squash:.5,copies:[at(-n*1.5,n*1.42,0,0,0,44),at(n*1.5,n*1.42,0,0,0,-44)],note:'לא ממלאים. תופרים בסיבוב 4 של הכובע.'});
  return{parts:P,finish:['כל סיבוב עמודים מתחיל ב-3 ע"ש ונסגר בעין שטוחה.','מעלימים קצוות.',...(o.top==='none'?[]:['תופרים את הקישוט חזק, מהצד הפנימי.'])]}}
const ovalTxt=m=>({txt:`${m} ע"ש. מהעין השנייה מהמסרגה: ${m-2} ח"ע, 3 ח"ע בעין האחרונה, ובצד השני ${m-3} ח"ע, 2 ח"ע בעין האחרונה`,en:`ch ${m}; from 2nd ch: ${m-2} sc, 3 sc in last, back along other side ${m-3} sc, 2 sc in last`,n:2*m});
function bag(o){const m=+o.size,h=+o.high,R=m/Math.PI,W=R*1.36,P=[{id:'b',name:'גוף התיק',up:true,tube:true,stuffed:false,wide:1.36,squash:.3,rounds:rounds(paint([ovalTxt(m),...rep(h)],i=>o.stripes==='many'?Math.floor(i/3)%2:o.stripes==='one'?(i>h-5?1:0):0)),copies:[at(0,0,0)],note:'סורגים בסיבובים, בלי הגדלות. מסמנים את תחילת הסיבוב.'}];
  const y=(h+1)/2,st=(n,c)=>[{txt:`${n} ע"ש, ו-3 שורות של ח"ע`,en:`ch ${n}, 3 rows of sc`,n,c,st:'sc'}];
  if(o.strap==='two')P.push({id:'s',name:'ידית',kind:'strap',span:W*1.05,rise:h*.42,cols:2,rounds:st(30,1),copies:[at(0,y,R*.26),at(0,y,-R*.26)],note:'תופרים בחוזקה, 4 עיניים מהצד.'});
  else P.push({id:'s',name:'רצועה',kind:'strap',span:W*1.86,rise:h*1.05,cols:2,rounds:st(120,1),copies:[at(0,y-.4,0)],note:'מודדים על הכתף לפני שתופרים.'});
  if(o.deco==='flower')P.push(flower('f','פרח',[front(0,0,R*.3+.45,1.5)],2,1));
  if(o.deco==='heart'){const z=R*.3+.35,q=heart({ring:false,face:false}).parts;q.forEach(a=>P.push({...a,id:'h'+a.id,name:a.id==='l'?'גבעה של הלב':'לב',squash:.35,rounds:a.rounds.map(r=>({...r,c:2})),copies:a.copies.map(c=>({...c,p:[c.p[0]*.72,c.p[1]*.72,z],s:.72})),note:a.id==='l'?a.note:'לא ממלאים.'}))}
  return{parts:P,finish:['עין שטוחה, גוזרים ומעלימים.','תופרים את הרצועה משני הצדדים, בתפר כפול.','אפשר לתפור בד פנימי, כדי שדברים קטנים לא ייפלו.']}}
function basket(o){const n=+o.size,h=+o.high,N=n*6,R=N/(2*Math.PI),pc=i=>i<n?0:o.stripes==='many'?Math.floor((i-n)/2)%2:o.stripes==='one'?(i>=n+h-2?1:0):0;
  const P=[{id:'b',name:'סלסילה',up:true,stuffed:false,rounds:rounds(paint([...grow(N),...rep(h)],pc)),copies:[at(0,0,0)],note:`את סיבוב ${n+1} סורגים בלולאה האחורית בלבד, כדי שהדופן תעלה ישר.`}];
  if(o.deco==='handles')P.push({id:'s',name:'ידית',kind:'strap',span:4.6,rise:3.4,cols:2,rounds:[{txt:'12 ע"ש, ו-2 שורות של ח"ע',en:'ch 12, 2 rows of sc',n:12,c:1,st:'sc'}],copies:[at(-R,h/2-.4,0,0,90,0),at(R,h/2-.4,0,0,90,0)],note:''});
  if(o.deco==='flowers')P.push(flower('f','פרח',[-.75,0,.75].map(a=>({on:['b',n+h*.5,a],lift:.45})),2,1,{petals:8}));
  if(o.deco==='face')return{parts:P,extras:[{t:'eye',part:'b',round:n+h*.6,ang:.3,s:.6},{t:'eye',part:'b',round:n+h*.6,ang:-.3,s:.6},{t:'smile',part:'b',round:n+h*.45,ang:0,s:.7},{t:'cheek',part:'b',round:n+h*.42,ang:.58,s:.8},{t:'cheek',part:'b',round:n+h*.42,ang:-.58,s:.8}],finish:['רוקמים פרצוף בחזית.','עין שטוחה, גוזרים ומעלימים.']};
  return{parts:P,finish:['עין שטוחה, גוזרים ומעלימים.',...(o.deco==='none'?[]:['תופרים את הקישוטים בצדדים.'])]}}
function coaster(o){const n=+o.size,R=n*.98,P=[],sun=o.edge==='flowers',L=grow(n*6);
  P.push({id:'d',name:'עיגול',flat:true,rounds:rounds(paint(L,i=>o.style==='rings'?Math.floor(i/2)%2:o.style==='edge'?(i>=n-2?1:0):0)),copies:[at(0,0,0)],note:'אם השוליים מתגלים, חסרות עיניים. אם הם מתקפלים, הדוק מדי.'});
  const k=Math.round((R+1)*2*Math.PI/6.2);
  if(sun)P.push(flower('f','פרח',fl8(R+.7,.55,k),2,1));
  if(o.edge==='ruffle')P.push({id:'r',name:'שוליים גליים',kind:'ruffle',R,waves:n*2,amp:.8,rounds:[{txt:"3 עמ' בכל עין",en:'3 dc in each st',n:n*18,c:1,st:'dc'},{txt:'ח"ע בכל עין',en:'sc in each st',n:n*18,c:1,st:'sc'}],copies:[at(0,0,0)],note:''});
  if(o.edge==='shells')P.push({id:'r',name:'שוליים מעוגלים',kind:'star',petals:n*2,len:1,fat:1.05,c:1,rounds:[{txt:"(לדלג על עין, 5 עמ' בעין הבאה, לדלג על עין, עין שטוחה) עד הסוף",en:'(skip 1, 5 dc in next, skip 1, sl st) around',n:n*9,c:1,st:'dc'}],copies:Array.from({length:n*2},(_,i)=>at(Math.sin(i/n*Math.PI)*(R-.3),0,Math.cos(i/n*Math.PI)*(R-.3),0,i/n*180,0)).slice(0,1),note:''});
  return{rx:.72,parts:P,finish:['מעלימים את כל הקצוות מאחור.',...(sun?['תופרים את הפרחים סביב השוליים במרווחים שווים.']:[]),'מגהצים בעדינות דרך מגבת לחה.']}}

const YN=[['0','בלי'],['1','עם']];
const MAKERS={
 doll:{n:'בובה',cols:['גוף','חולצה','חוטם וזנב'],pal:['#e6c3a1','#ff7fa8','#fff6ea'],hook:3,yarn:'כותנה',def:{size:36,ears:'round',top:'stripes',muzzle:'1',tail:'1',cheeks:'1'},ph:'פיסטוק',
  opts:[['size','גודל',[[24,'קטנטנה'],[30,'קטנה'],[36,'רגילה'],[42,'גדולה'],[48,'ענקית']]],['ears','אוזניים',[['round','עגולות'],['long','ארוכות'],['cat','מחודדות'],['none','בלי']]],['top','גוף',[['stripes','חולצת פסים'],['shirt','חולצה חלקה'],['plain','בלי חולצה']]],['muzzle','חוטם',YN],['tail','זנב',YN],['cheeks','לחיים',YN]],
  build:o=>doll({size:+o.size,ears:o.ears,stripes:o.top==='stripes',shirt:o.top==='shirt',muzzle:o.muzzle==='1',tail:o.tail==='1',cheeks:o.cheeks==='1'})},
 charm:{n:'מחזיק מפתחות',cols:['צבע ראשי','צבע שני','לבן או בהיר'],pal:['#ff7fa8','#ffe08a','#ffffff'],hook:2.5,yarn:'כותנה',def:{face:'heart',smile:'1',ring:'1'},ph:'לב של מזל',
  opts:[['face','צורה',[['heart','לב'],['star','כוכב'],['flower','פרח'],['cloud','ענן'],['donut','דונאט'],['bear','דובי'],['cat','חתול'],['bunny','ארנב'],['frog','צפרדע'],['chick','אפרוח'],['pig','חזרזיר'],['fox','שועל'],['panda','פנדה']]],['smile','פרצוף ולחיים',YN],['ring','טבעת מפתחות',YN]],
  build:o=>{const q={face:o.smile==='1',ring:o.ring==='1'};return({heart,star:starCharm,flower:sunCharm,cloud,donut})[o.face]?.(q)||head({face:o.face,size:24,cheeks:o.smile==='1',ring:q.ring})}},
 hat:{n:'כובע',cols:['כובע','פסים ושוליים','קישוט'],pal:['#8f7fe0','#ffe08a','#ff7fa8'],hook:6,yarn:'עבה',def:{size:6,shape:'beanie',stripes:'one',top:'pom'},ph:'כובע לחורף',
  opts:[['size','מידה',[[4,'תינוק'],[5,'ילדים'],[6,'נוער ומבוגרים'],[7,'גדול']]],['shape','סוג',[['beanie','גרב'],['bucket','באקט']]],['stripes','פסים',[['none','בלי'],['one','פס אחד'],['many','הרבה']]],['top','קישוט',[['pom','פונפון'],['flower','פרח'],['ears','אוזניים'],['none','בלי']]]],build:hat},
 bag:{n:'תיק',cols:['תיק','פסים ורצועה','קישוט'],pal:['#2fa39a','#ffe08a','#e8402a'],hook:4,yarn:'כותנה',def:{size:28,high:24,stripes:'one',strap:'two',deco:'flower'},ph:'תיק לים',
  opts:[['size','רוחב',[[13,'לטלפון'],[20,'קטן'],[28,'בינוני'],[36,'גדול']]],['high','גובה',[[16,'נמוך'],[24,'רגיל'],[32,'גבוה']]],['stripes','פסים',[['none','בלי'],['one','פס עליון'],['many','הרבה']]],['strap','רצועה',[['two','שתי ידיות'],['long','רצועה לכתף']]],['deco','קישוט',[['flower','פרח'],['heart','לב'],['none','בלי']]]],build:bag},
 basket:{n:'סלסילה',cols:['סלסילה','פסים וידיות','קישוט'],pal:['#fff4e2','#ff7a59','#ffc72e'],hook:6,yarn:'עבה',def:{size:7,high:8,stripes:'one',deco:'face'},ph:'בית לצמר',
  opts:[['size','קוטר',[[5,'קטן'],[7,'בינוני'],[9,'גדול']]],['high','גובה',[[5,'נמוך'],[8,'בינוני'],[12,'גבוה']]],['stripes','פסים',[['none','בלי'],['one','שוליים'],['many','הרבה']]],['deco','קישוט',[['face','פרצוף'],['handles','ידיות'],['flowers','פרחים'],['none','בלי']]]],build:basket},
 coaster:{n:'תחתית',cols:['עיגול','טבעות ושוליים','מרכז הפרח'],pal:['#79c7d9','#ffffff','#ffc72e'],hook:3.5,yarn:'כותנה',def:{size:7,style:'rings',edge:'flowers'},ph:'תחתית לתה',
  opts:[['size','גודל',[[6,'לכוס'],[7,'לספל'],[9,'לקומקום']]],['style','עיגול',[['rings','טבעות'],['edge','שוליים'],['plain','חלק']]],['edge','סביב',[['flowers','פרחים'],['ruffle','גלים'],['none','בלי']]]],build:coaster}};

/* ---- library additions ---- */
const K='מחזיקי מפתחות',B='בובות',HM='לבית',W='ללבוש',BG='תיקים ואביזרים',SM='קטנים';
const CATS=[K,B,HM,W,BG,SM];
{const s=lib0('strawberry');s.cat=K;s.extras=[...s.extras,ringAt(1,6.1)]}
function lib0(id){return LIB.find(p=>p.id===id)}
{const d=donut;}
const NEW=[
{id:'sunset',name:'סט חמניות לשולחן',cat:HM,level:2,hook:3,yarn:'כותנה',pal:['#ffffff','#3f6b3a','#ffbf26','#7a4526','#e9dcc3'],names:['לבן','ירוק','צהוב חמנייה','חום','בז\''],rx:.52,ry:.12,zoom:1.3,
 about:'תחתית לכוס עם חמניות מסביב, ועציץ קטן שתואם לה. עושים פרח אחד, מבינים, וממשיכים.',
 parts:[{id:'d',name:'תחתית',flat:true,rounds:C(grow(48),i=>i>5?1:0),copies:[at(3.5,0,3.5)],note:'שישה סיבובים בלבן ושניים בירוק. אם השוליים מתגלים, חסרות עיניים.'},
  flower('f','חמנייה',[...fl8(8.5,.5).map(c=>({...c,p:[c.p[0]+3.5,c.p[1],c.p[2]+3.5]})),nat(-6.5,11.2,-8.5,0,1,.25),nat(-4,10.3,-6.5,.75,.8,.75),nat(-9,10.3,-6.5,-.75,.8,.75),nat(-6.5,9.2,-5,0,.45,1),nat(-3.2,9.8,-9.9,1,.8,-.3),nat(-9.8,9.8,-9.9,-1,.8,-.3)],3,2,{note:'שמונה לתחתית ושש לעציץ. אפשר גם פחות.'}),
  leaf('l',[...lf8(6.4,.25).map(c=>({...c,p:[c.p[0]+3.5,c.p[1],c.p[2]+3.5]})),at(-5,7.6,-4.6,0,40,0),at(-2.6,7.8,-7.5,0,100,0),at(-10.4,7.8,-7.5,0,-100,0)],1),
  {id:'p',name:'עציץ',up:true,stuffed:false,rounds:C([...grow(24),...rep(7)],4),copies:[at(-6.5,3.8,-8.5)],note:'את סיבוב 5 סורגים בלולאה האחורית בלבד. ממלאים.'},
  {id:'g',name:'כיפה ירוקה',rounds:C([...grow(24),'all'],1),copies:[at(-6.5,8.4,-8.5)],note:'תופרים לתוך העציץ. עליה יושבות החמניות.'}],
 finish:['תופרים שמונה חמניות סביב התחתית, ועלה בין כל שתיים.','תופרים שש חמניות על הכיפה הירוקה, קרוב זו לזו.','מניחים עלים בשולי העציץ ותופרים.','מעלימים את כל הקצוות מאחור.']},
{id:'k-heart',name:'לב עם פרצוף',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#e8402a','#ffb3cf'],names:['אדום','ורוד'],about:'שתי גבעות קטנות שהופכות ללב. מתנה מושלמת לחברה.',...heart()},
{id:'k-donut',name:'דונאט',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#d9a25f','#ff8fb8'],names:['בצק','ציפוי ורוד'],about:'טבעת שמתמלאת תוך כדי סריגה, עם סוכריות רקומות.',...donut()},
{id:'k-sun',name:'חמנייה',cat:K,level:0,hook:2.5,yarn:'כותנה',pal:['#ffbf26','#7a4526'],names:['צהוב','חום'],about:'שני פרחים גב אל גב. עשרים דקות וזה גמור.',...sunCharm()},
{id:'k-star',name:'כוכב',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#ffc72e'],names:['צהוב'],about:'חמש קרניים ופרצוף מחייך.',...starCharm()},
{id:'k-avocado',name:'אבוקדו',cat:K,level:2,hook:2.5,yarn:'כותנה',pal:['#3f7d3a','#d9e58f','#8a5a34'],names:['ירוק','ירוק בהיר','חום'],about:'חצי אבוקדו עם גלעין עגול.',
 parts:[{id:'b',name:'קליפה',squash:.55,rounds:C(['MR6','(1,inc)*3','(2,inc)*3','all','(3,inc)*3','(4,inc)*3','(5,inc)*3','(6,inc)*3','(7,inc)*3','all','all','all','(1,dec)*9','(1,dec)*6','dec*6'],0),stuffed:'soft',copies:[at(0,0,0)],note:'ממלאים מעט, שיישאר שטוח.'},
  {id:'i',name:'פנים',flat:true,wide:.92,rounds:C(grow(24),1),copies:[at(0,-1.7,2.15,86,0,0)],note:'תופרים על החזית.'},{id:'t',name:'פנים עליון',flat:true,rounds:C(grow(12),1),copies:[at(0,2.1,1.62,80,0,0,1.05)],note:'תופרים מעל העיגול הגדול.'},
  {id:'p',name:'גלעין',rounds:C(['MR6','inc*6','all','all'],2),copies:[at(0,-2,2.7,90,0,0)],note:'ממלאים ותופרים במרכז.'}],
 extras:[{t:'eye',p:[-.75,-1.8,4.25],s:.3},{t:'eye',p:[.75,-1.8,4.25],s:.3},{t:'smile',p:[0,-2.3,4.3],s:.3},ringAt(0,7.2)],finish:['תופרים את החלק הבהיר לחזית ואת הגלעין במרכז.','רוקמים פרצוף על הגלעין.',HANG]},
{id:'k-cherry',name:'דובדבנים',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#d81f3a','#3f8f45'],names:['אדום','ירוק'],about:'שני כדורים קטנים וגבעול אחד.',
 parts:[{id:'c',name:'דובדבן',rounds:C(ball(18,3),0),copies:[at(-3.4,-3.4,0),at(3.2,-4.2,.6)],note:'ממלאים היטב.'},leaf('l',[at(.4,5,.1,0,90,-14,1.15)],1,{len:4})],
 extras:[{t:'stem',c:1,pts:[[-3.4,-.6,0],[-2.4,2.6,0],[0,5.2,0]]},{t:'stem',c:1,pts:[[3.2,-1.4,.6],[2.4,2,.3],[0,5.2,0]]},ringAt(0,5.1)],finish:['לגבעול: 25 ע"ש. מחברים כל קצה לדובדבן ומקפלים באמצע.','תופרים את העלה במקום הקיפול.',HANG]},
{id:'k-egg',name:'ביצת עין',cat:K,level:0,hook:2.5,yarn:'כותנה',pal:['#ffffff','#ffc02e'],names:['לבן','צהוב'],about:'עיגול לבן, חלמון שמנמן וחיוך של בוקר.',tilt:[74,0,0],
 parts:[{id:'w',name:'חלבון',flat:true,rounds:C(grow(24),0),copies:[at(0,0,0)],note:''},{id:'r',name:'שוליים',kind:'ruffle',plane:1,R:3.75,waves:5,amp:.75,rounds:[{txt:"(3 ח\"ע, 2 ¾ עמוד בעין הבאה, 2 עמ' בעין הבאה, ח\"ע) × 4",en:'(3 sc, 2 hdc in next, 2 dc in next, sc) × 4',n:32,c:0,st:'sc'},{txt:'ח"ע בכל עין',en:'sc in each st',n:32,c:0,st:'sc'}],copies:[at(0,0,0)],note:''},
  {id:'y',name:'חלמון',rounds:C(['MR6','inc*6','(1,inc)*6','all'],1),copies:[at(.5,1,.3)],note:'ממלאים ותופרים.'}],
 extras:[{t:'eye',p:[-.45,2.35,1.6],r:[-60,0,0],s:.34},{t:'eye',p:[1.45,2.35,1.6],r:[-60,0,0],s:.34},{t:'smile',p:[.5,2.15,2.1],r:[-60,0,0],s:.34},{...ringAt(0,0,-5.6),r:[-90,0,0]}],finish:['תופרים את החלמון קצת לא במרכז, כמו בביצה אמיתית.','רוקמים פרצוף.',HANG]},
{id:'k-frog',name:'צפרדע',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#5fb24a','#ffffff'],names:['ירוק','לבן'],about:'ראש עגול ושתי עיניים גדולות למעלה.',...head({face:'frog'})},
{id:'k-bear',name:'ראש דובי',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#b27a4b','#f6ddc0'],names:['חום','בז\''],about:'גרסת כיס של הדובי.',...head({face:'bear'})},
{id:'k-panda',name:'פנדה',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#ffffff','#2b2326','#ffffff'],names:['לבן','שחור','לבן'],about:'שני צבעים, והיא מוכנה.',...head({face:'panda'})},
{id:'k-bunny',name:'ראש ארנבת',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#f3b7cb','#ffffff'],names:['ורוד','לבן'],about:'אוזניים שמקפצות עם המפתחות.',...head({face:'bunny'})},
{id:'k-fox',name:'שועל',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#ea6a24','#fff4e2'],names:['כתום','שמנת'],about:'אוזניים מחודדות וחוטם בהיר.',...head({face:'fox'})},
{id:'k-pig',name:'חזרזיר',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#ff9db8','#ff7fa8'],names:['ורוד','ורוד עז'],about:'חוטם גדול ושני נחיריים.',...head({face:'pig'})},
{id:'k-cloud',name:'ענן',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#eaf4fb'],names:['לבן תכלכל'],about:'חמישה כדורים שהופכים לענן אחד רך.',...cloud()},
{id:'k-melon',name:'אבטיח',cat:K,level:0,hook:2.5,yarn:'כותנה',pal:['#f0445a','#ffffff','#3f9b4f'],names:['אדום','לבן','ירוק'],about:'עיגול שטוח שמקפלים לשניים.',
 parts:[{id:'m',name:'פלח',kind:'half',rounds:C(grow(42),i=>i<5?0:i===5?1:2),copies:[at(0,3.2,0)],note:'מקפלים לחצי, ממלאים מעט ותופרים בקצה.'}],
 extras:[...[[-2.6,1.7],[0,1.4],[2.6,1.7],[-1.3,-.3],[1.4,-.3],[0,-1.4]].map(([x,y])=>({t:'seed',p:[x,y,.95],c:'#2b1a16',s:1.25})),ringAt(0,3.2)],finish:['רוקמים גרעינים לפני שמקפלים.','מקפלים לשניים וסורגים את הקשת בח"ע.',HANG]},
{id:'k-lemon',name:'פלח לימון',cat:K,level:0,hook:2.5,yarn:'כותנה',pal:['#ffe14d','#ffffff','#ffc21f'],names:['צהוב בהיר','לבן','צהוב'],about:'אותו רעיון כמו האבטיח, עם פלחים רקומים.',
 parts:[{id:'m',name:'פלח',kind:'half',rounds:C(grow(36),i=>i<4?0:i===4?1:2),copies:[at(0,2.8,0)],note:'מקפלים לחצי, ממלאים מעט ותופרים בקצה.'}],
 extras:[...[30,60,90,120,150].map(d=>{const a=d*Math.PI/180;return{t:'seed',p:[Math.cos(a)*2.1,2.8-Math.sin(a)*2.1,.92],r:[0,0,90-d],c:'#ffffff',d:[.16,1.7,.14]}}),ringAt(0,2.8)],finish:['רוקמים חמישה קווים לבנים מהמרכז החוצה.','מקפלים לשניים וסורגים את הקשת בח"ע.',HANG]},
{id:'k-ice',name:'גלידה',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#e0a868','#ff9db8','#d81f3a'],names:['גביע','תות','אדום'],about:'גביע, כדור ודובדבן. בחום של אוגוסט היא לא נמסה.',
 parts:[{id:'c',name:'גביע',up:true,stuffed:'soft',rounds:C(['MR6','all','(1,inc)*3','all','(2,inc)*3','all','(3,inc)*3','all','(4,inc)*3','all'],0),copies:[at(0,-4.6,0)],note:'ממלאים.'},{id:'s',name:'כדור גלידה',rounds:C([...grow(24),'all','all','all'],1),copies:[at(0,2.2,0)],note:'ממלאים ותופרים לגביע.'},{id:'r',name:'נזילה',kind:'ruffle',fall:1,R:3.55,waves:6,amp:.5,rounds:[{txt:"(עמ', 2 עמ' כפולים, עמ', ח\"ע) × 6",en:'(dc, 2 tr, dc, sc) × 6',n:30,c:1,st:'dc'}],copies:[at(0,.4,0)],note:'סורגים ישר על השוליים של הכדור.'},{id:'h',name:'דובדבן',rounds:C(['MR6','(1,inc)*3','all','(1,dec)*3'],2),copies:[at(0,5.7,0)],note:''}],
 extras:[ringAt(0,6.9)],finish:['תופרים את הכדור לגביע ואת הדובדבן למעלה.',HANG]},
{id:'k-ghost',name:'רוח קטנה',cat:K,level:1,hook:2.5,yarn:'כותנה',pal:['#fdfbff'],names:['לבן'],about:'רוח חביבה עם שוליים גליים.',
 parts:[{id:'b',name:'גוף',rounds:C([...grow(24),...rep(7)],0),copies:[at(0,0,0)],note:'ממלאים.'},{id:'r',name:'שוליים גליים',kind:'ruffle',fall:1,R:3.5,waves:6,amp:.75,rounds:[{txt:"(ח\"ע, ¾ עמוד, 2 עמ', ¾ עמוד, ח\"ע) × 6",en:'(sc, hdc, 2 dc, hdc, sc) × 6',n:36,c:0,st:'dc'},{txt:'ח"ע בכל עין',en:'sc in each st',n:36,c:0,st:'sc'}],copies:[at(0,-3.9,0)],note:''}],
 extras:[{t:'eye',part:'b',round:5.6,ang:.38,s:.5},{t:'eye',part:'b',round:5.6,ang:-.38,s:.5},{t:'smile',part:'b',round:7.1,ang:0,s:.5},{t:'cheek',part:'b',round:7,ang:.72,s:.6},{t:'cheek',part:'b',round:7,ang:-.72,s:.6},ringAt(0,4.2)],finish:['מצמידים עיניים בין סיבוב 5 לסיבוב 6, במרווח של 3 עיניים.','סוגרים את התחתית בעיגול שטוח של 24 עיניים.',HANG]},
{id:'k-strap',name:'רצועת יד לטלפון',cat:K,level:0,hook:3,yarn:'כותנה',pal:['#ff7a59','#ffe08a','#2fa39a'],names:['אפרסק','חמאה','טורקיז'],about:'רצועה צבעונית שנסרגת בשורות קצרות. טובה למפתחות ולטלפון.',ry:.5,
 parts:[{id:'s',name:'רצועה',kind:'strap',loop:1,drop:1,span:10,rise:16,cols:5,rounds:Array.from({length:56},(_,i)=>({txt:i?'ע"ש אחת, להפוך, 5 ח"ע':'6 ע"ש, ומהעין השנייה 5 ח"ע',en:i?'ch 1, turn, 5 sc':'ch 6, 5 sc from 2nd ch',n:5,c:Math.floor(i/3)%3,st:'sc',showN:1})).map(r=>r),unit:'row',copies:[at(0,0,0)],note:''}],
 extras:[{t:'ring',p:[0,7.8,0]}],finish:['מקפלים לשניים ותופרים את הקצוות יחד.','מעבירים דרך טבעת מפתחות.']},

{id:'penguin',name:'פינגווין',cat:B,level:2,hook:3,yarn:'כותנה',pal:['#35407f','#ffffff','#f47a1f'],names:['כחול כהה','לבן','כתום'],about:'בטן לבנה, מקור כתום וכנפיים קטנות.',
 parts:[{id:'b',name:'גוף',rounds:C(ball(36,9),0),copies:[at(0,0,0)],note:'מצמידים עיניים לפני שסוגרים, וממלאים היטב.'},{id:'t',name:'בטן',flat:true,curve:5.6,rounds:C(grow(24),1),copies:[{on:['b',11.4,0],lift:.8}],note:'תופרים על החזית.'},
  {id:'k',name:'מקור',rounds:C(['MR4','(1,inc)*2','(2,inc)*2'],2),stuffed:'soft',copies:[{on:['b',8.1,0],lift:.8,s:.72}],note:''},{id:'w',name:'כנף',rounds:C(['MR6','(1,inc)*3','(2,inc)*3','all','all','all','(2,dec)*3'],0),stuffed:'soft',squash:.35,copies:[at(-6,-.4,0,0,-90,-20),at(6,-.4,0,0,90,20)],note:'לא ממלאים.'},
  {id:'f',name:'רגל',kind:'star',petals:3,len:3,arc:1.9,c:2,rounds:[{txt:'(4 ע"ש, ובחזרה לאורכן 3 ח"ע) × 3, מחוברים בעין אחת',en:'(ch 4, 3 sc back) × 3, joined',n:9,c:2,st:'sc'}],copies:[at(-2.2,-6.7,2.6,0,-8,0,.85),at(2.2,-6.7,2.6,0,8,0,.85)],note:''}],
 extras:[{t:'eye',part:'b',round:6.7,ang:.44,s:.52},{t:'eye',part:'b',round:6.7,ang:-.44,s:.52},{t:'cheek',part:'b',round:8.2,ang:.8,s:.7},{t:'cheek',part:'b',round:8.2,ang:-.8,s:.7}],finish:['מצמידים עיניים בין סיבוב 6 לסיבוב 7, במרווח של 5 עיניים.','תופרים את הבטן, ואת המקור מעליה.','תופרים כנפיים ורגליים.']},
{id:'frog',name:'צפרדע יושבת',cat:B,level:2,hook:3,yarn:'כותנה',pal:['#5fb24a','#ffe08a','#d9f0b8'],names:['ירוק','חמאה','ירוק בהיר'],about:'עיניים בולטות, חיוך רחב וחולצת פסים.',
 ...(()=>{const d=doll({size:36,ears:'none',muzzle:false,stripes:true});const R=36/(2*Math.PI);d.extras=d.extras.filter(e=>e.t==='cheek');d.parts.push({id:'q',name:'בסיס עין',rounds:C(['MR6','inc*6','all','all'],0),copies:[at(-R*.56,R*.9,R*.25),at(R*.56,R*.9,R*.25)],note:'ממלאים מעט ותופרים בראש.'});
  for(const j of[0,1])d.extras.push({t:'eye',part:'q',k:j,round:2.5,ang:j?.1:-.1,s:.8});d.extras.push({t:'smile',part:'head',round:9.8,ang:0,s:1.25});d.finish=['מצמידים עין לכל אחד משני בסיסי העיניים, ותופרים אותם בראש.','רוקמים חיוך רחב.',...d.finish.slice(2)];return d})()},
{id:'fox',name:'שועלה',cat:B,level:3,hook:3,yarn:'כותנה',pal:['#ea6a24','#35407f','#fff4e2'],names:['כתום','כחול כהה','שמנת'],about:'אוזניים מחודדות, חוטם בהיר וחולצת מלחים.',...doll({size:42,ears:'cat',stripes:true,tail:true})},
{id:'turtle',name:'צב',cat:B,level:2,hook:3,yarn:'כותנה',pal:['#8fcf7a','#3f8f63','#ffe08a'],names:['ירוק בהיר','ירוק','חמאה'],about:'שריון עגול עם כתמים. החלקים קטנים ומהירים.',rx:.3,
 parts:[{id:'s',name:'שריון',rounds:C([...grow(42),...rep(3)],1),copies:[at(0,1.2,0)],note:'ממלאים.'},{id:'u',name:'בטן',flat:true,rounds:C(grow(42),2),copies:[at(0,-2.2,0,180,0,0)],note:'תופרים לשוליים של השריון.'},{id:'h',name:'ראש',rounds:C(ball(24,4),0),copies:[at(0,1.3,8.8)],note:'מצמידים עיניים וממלאים.'},
  {id:'g',name:'רגל',rounds:C(['MR6','inc*6','all','all','all'],0),up:true,copies:[at(-5,-2.7,4.6,-22,0,-24),at(5,-2.7,4.6,-22,0,24),at(-5,-2.7,-4.6,22,0,-24),at(5,-2.7,-4.6,22,0,24)],note:'ממלאים מעט.'},
  {id:'d',name:'כתם',flat:true,rounds:C(['MR6','inc*6'],2),copies:[{on:['s',.02,0],lift:.3},...[0,1,2,3,4].map(i=>({on:['s',5.1,i*1.2566],lift:.32}))],note:''}],
 extras:[{t:'eye',part:'h',round:5.2,ang:.55,s:.5},{t:'eye',part:'h',round:5.2,ang:-.55,s:.5},{t:'smile',part:'h',round:6.8,ang:0,s:.5},{t:'cheek',part:'h',round:6.6,ang:.95,s:.55},{t:'cheek',part:'h',round:6.6,ang:-.95,s:.55}],finish:['תופרים את הכתמים לשריון לפני שממלאים.','סוגרים את השריון עם הבטן.','תופרים ראש וארבע רגליים בתפר שבין השריון לבטן.']},
{id:'whale',name:'לווייתן',cat:B,level:2,hook:3,yarn:'כותנה',pal:['#5aa9d6','#ffffff'],names:['כחול ים','לבן'],about:'גוף עגול, בטן לבנה וזנב שמציץ מהמים.',ry:-.75,
 parts:[{id:'b',name:'גוף',tall:.86,rounds:C(ball(48,6),i=>i>12?1:0),copies:[at(0,0,0)],note:'מחליפים ללבן בסיבוב 14. מצמידים עיניים לפני שסוגרים.'},{id:'t',name:'זנב',rounds:C(['MR6','(1,inc)*3','(2,inc)*3','(3,inc)*3','(4,inc)*3','(5,inc)*3','(6,inc)*3'],0),stuffed:'soft',copies:[at(0,1.4,-9.3,-122,0,0)],note:'ממלאים מעט ותופרים מאחור.'},
  {id:'u',name:'סנפיר זנב',rounds:C(['MR6','(1,inc)*3','(2,inc)*3','all','all','(2,dec)*3'],0),stuffed:'soft',squash:.4,copies:[at(-2.3,5.4,-11.6,-30,0,52),at(2.3,5.4,-11.6,-30,0,-52)],note:'לא ממלאים.'},{id:'f',name:'סנפיר צד',rounds:C(['MR6','(1,inc)*3','(2,inc)*3','all','(2,dec)*3'],0),stuffed:'soft',squash:.35,copies:[at(-8,-2.2,1.6,0,-60,-50),at(8,-2.2,1.6,0,60,50)],note:'לא ממלאים.'}],
 extras:[{t:'eye',part:'b',round:11.6,ang:.72,s:.55},{t:'eye',part:'b',round:11.6,ang:-.72,s:.55},{t:'smile',part:'b',round:13.2,ang:0,s:1},{t:'cheek',part:'b',round:12.9,ang:1,s:.8},{t:'cheek',part:'b',round:12.9,ang:-1,s:.8},{t:'stem',c:'#bfe6f7',w:.3,pts:[[0,6.6,0],[-.3,8.6,0],[-1.9,9.6,0],[-2.6,8.7,0]]},{t:'stem',c:'#bfe6f7',w:.3,pts:[[0,6.6,0],[.3,8.6,0],[1.9,9.6,0],[2.6,8.7,0]]}],finish:['מצמידים עיניים בין סיבוב 11 לסיבוב 12, במרווח של 11 עיניים, ורוקמים חיוך.','תופרים את הזנב מאחור ועליו שני סנפירים.','לסילון המים: שתי שרשרות של 10 ע"ש בראש.']},
{id:'jelly',name:'מדוזה',cat:B,level:1,hook:3,yarn:'כותנה',pal:['#ff9db8','#fff0f5','#c9a6f0'],names:['ורוד','ורוד חיוור','לילך'],about:'פעמון רך, שוליים גליים וזרועות מסתלסלות.',
 parts:[{id:'b',name:'פעמון',rounds:C([...grow(42),...rep(4)],0),copies:[at(0,3,0)],note:'ממלאים.'},{id:'r',name:'שוליים גליים',kind:'ruffle',R:6,waves:10,amp:.8,rounds:[{txt:"3 עמ' בכל עין",en:'3 dc in each st',n:126,c:1,st:'dc'}],copies:[at(0,-.9,0)],note:'בלולאה הקדמית של הסיבוב האחרון.'},{id:'u',name:'תחתית',flat:true,rounds:C(grow(42),1),copies:[at(0,-1.1,0,180,0,0)],note:'תופרים אחרי המילוי.'},
  {id:'t',name:'זרוע',kind:'curl',turns:3.6,rounds:[{txt:'36 ע"ש',en:'ch 36',n:36,c:2,st:'sc'},{txt:'מהעין השנייה מהמסרגה: 2 ח"ע בכל עין, עד הסוף',en:'from 2nd ch: 2 sc in each ch',n:70,c:2,st:'sc'}],copies:[[0,0],[2.8,0],[-2.8,0],[1.4,2.4],[-1.4,2.4],[1.4,-2.4],[-1.4,-2.4]].map(([x,z],i)=>({...at(x,-1.4,z,0,i*50,0,i?1.12:1.35),col:i%2?2:0})),note:'הזרוע מסתלסלת מעצמה. לא מגהצים.'}],
 extras:[{t:'eye',part:'b',round:8.6,ang:.4,s:.55},{t:'eye',part:'b',round:8.6,ang:-.4,s:.55},{t:'smile',part:'b',round:10,ang:0,s:.6},{t:'cheek',part:'b',round:9.9,ang:.7,s:.8},{t:'cheek',part:'b',round:9.9,ang:-.7,s:.8}],finish:['מצמידים עיניים ורוקמים חיוך.','תופרים שבע זרועות לתחתית, וסוגרים את הפעמון.','אפשר לתלות אותה ליד החלון.']},
{id:'lady',name:'פרת משה',cat:B,level:1,hook:3,yarn:'כותנה',pal:['#e2263c','#2b2326','#ffffff'],names:['אדום','שחור','לבן'],about:'חצי כדור אדום עם נקודות. מביאה מזל.',rx:.3,ry:-.45,
 parts:[{id:'s',name:'גב',rounds:C([...grow(36),...rep(3)],0),copies:[at(0,1,0)],note:'ממלאים.'},{id:'u',name:'בטן',flat:true,rounds:C(grow(36),1),copies:[at(0,-2.1,0,180,0,0)],note:''},{id:'h',name:'ראש',rounds:C(ball(24,3),1),copies:[at(0,.5,6)],note:'מצמידים עיניים וממלאים.'},{id:'d',name:'נקודה',flat:true,rounds:C(['MR6'],1),copies:[[3.4,1],[3.4,2.4],[3.4,-1],[3.4,-2.4],[5.6,1.7],[5.6,-1.7],[1.4,3.1]].map(([r,a])=>({on:['s',r,a],lift:.34,s:1.15})),note:''}],
 extras:[{t:'eye',part:'h',round:4.9,ang:.5,s:.62},{t:'eye',part:'h',round:4.9,ang:-.5,s:.62},{t:'cheek',part:'h',round:6.2,ang:.75,s:.6},{t:'cheek',part:'h',round:6.2,ang:-.75,s:.6},{t:'feeler',part:'h',round:2.2,ang:.8,s:.8},{t:'feeler',part:'h',round:2.2,ang:-.8,s:.8}].map(e=>e.t==='eye'?{...e,white:1}:e),finish:['תופרים את הנקודות לגב.','סוגרים את הגב עם הבטן ותופרים את הראש.','רוקמים קו שחור לאורך הגב.']},

{id:'pumpkin',name:'דלעת',cat:HM,level:1,hook:4,yarn:'אקריל',pal:['#ef7d1a','#4d7f35'],names:['כתום','ירוק'],about:'כדור רגיל שהופך לדלעת בעזרת חוט אחד.',
 parts:[{id:'b',name:'דלעת',tall:.78,ribs:8,rounds:C(ball(54,8),0),copies:[at(0,0,0)],note:'ממלאים לא חזק מדי, שיהיה מקום לחריצים.'},{id:'s',name:'גבעול',rounds:C(['MR6','(1,inc)*3','all','all','(2,inc)*3'],1),copies:[at(0,8,0,0,0,8)],note:'ממלאים מעט.'},leaf('l',[at(.8,6.9,.4,0,70,0,1.5)],1,{len:4})],
 extras:[{t:'stem',c:1,w:.2,pts:[[-.8,7,.6],[-2.4,7.8,1.6],[-3.4,7,2.2],[-4.4,7.8,2.4],[-5,6.9,2.6]]}],finish:['מעבירים מחט וחוט דרך המרכז, מלמטה למעלה וסביב, 8 פעמים, ומהדקים. כך נוצרים החריצים.','תופרים גבעול ועלה.','לקנוקנת: 15 ע"ש, ו-2 ח"ע בכל עין.']},
{id:'cozy',name:'סוודר לספל',cat:HM,level:0,hook:4,yarn:'אקריל',pal:['#ff7fa8','#fff4e2'],names:['ורוד','שמנת'],about:'השוקו נשאר חם, והידיים לא נכוות.',ry:-.45,rx:.24,
 parts:[{id:'c',name:'סוודר',tube:true,stuffed:false,rounds:[{txt:'42 ע"ש, לסגור לטבעת. ¾ עמוד בכל עין',en:'ch 42, join; hdc in each ch',n:42,c:1,st:'hdc'},...Array.from({length:5},(_,i)=>({txt:'¾ עמוד בכל עין',en:'hdc in each st',n:42,c:i===4?1:i===2?1:0,st:'hdc',showN:1}))],copies:[at(0,-.4,0)],note:'בצד של הידית משאירים פתח: 6 ע"ש, מדלגים על 6 עיניים, וממשיכים.'}],
 extras:[{t:'mug',p:[0,0,0]},{t:'button',c:1,p:[-2.4,-.4,6.55],r:[0,-20,0]}],finish:['מעלימים קצוות.','תופרים כפתור לקישוט.']},
{id:'pencup',name:'כוס לעפרונות',cat:HM,level:1,hook:4,yarn:'כותנה',pal:['#79c7d9','#ffffff','#ffc72e'],names:['תכלת','לבן','צהוב'],about:'סדר על השולחן, עם פרח אחד בחזית.',rx:.24,
 parts:[{id:'b',name:'כוס',up:true,stuffed:false,rounds:C([...grow(30),...rep(13)],i=>i>4&&(i%6===2||i%6===3)?1:0),copies:[at(0,0,0)],note:'את סיבוב 6 סורגים בלולאה האחורית בלבד. סורגים הדוק, או מלבישים על פחית.'},flower('f','פרח',[{on:['b',11,0],lift:.45,s:1.05}],2,1)],
 extras:[{t:'pencils',p:[0,4.2,0]}],finish:['תופרים את הפרח בחזית.','כדי שהכוס תעמוד ישר, מכניסים לתוכה פחית נקייה.']},
{id:'wreath',name:'זר לדלת',cat:HM,level:2,hook:4,yarn:'אקריל',pal:['#6fae5c','#ff7fa8','#ffe08a','#ffffff','#e8402a'],names:['ירוק','ורוד','חמאה','לבן','אדום'],about:'טבעת עבה ועליה פרחים בכל הצבעים שנשארו.',tilt:[90,0,0],
 parts:[{id:'r',name:'טבעת',torus:true,rounds:[{txt:'60 ע"ש, לסגור לטבעת, ו-60 ח"ע',en:'ch 60, join, 60 sc',n:60,c:0,st:'sc'},...rounds([{txt:'-',n:60},'(9,inc)*6','(10,inc)*6','(11,inc)*6','all','all','(11,dec)*6','(10,dec)*6','(9,dec)*6']).slice(1)],copies:[at(0,0,0)],note:'מקפלים, תופרים וממלאים תוך כדי. אפשר להלביש על טבעת קלקר.'},
  flower('f','פרח גדול',[[.2,1],[.95,4],[-.55,3],[1.6,1]].map(([a,c],i)=>({...nat(Math.sin(a)*11,1.75,Math.cos(a)*11,Math.sin(a)*.15,1,Math.cos(a)*.15,i%2?1.05:1.35)})),2,1),flower('g','פרח קטן',[-1.2,.58,-.15,1.3].map(a=>nat(Math.sin(a)*(11+(a>.5?-.9:.9)),1.7,Math.cos(a)*(11+(a>.5?-.9:.9)),0,1,0,.85)),2,3,{petals:5}),
  leaf('l',[at(-10.4,1.4,1.5,0,170,0,1.2),at(-9,1.4,7.4,0,-60,0,1.2),at(10.6,1.4,-3.2,0,190,0,1.2),at(9.4,1.4,6,0,60,0,1.2),at(3,1.4,12.6,0,20,0,1.1)],0)],
 finish:['מסדרים את הפרחים על הטבעת לפני התפירה, ומצלמים.','תופרים פרחים ועלים.','לתלייה: 20 ע"ש מאחור.']},
{id:'blanket',name:'שמיכה לבובות',cat:HM,level:2,hook:4,yarn:'אקריל',pal:['#ff7fa8','#ffe08a','#79c7d9','#ffffff'],names:['ורוד','חמאה','תכלת','לבן'],about:'תשעה ריבועי סבתא קטנים. רוצים שמיכה אמיתית? פשוט ממשיכים.',rx:.95,ry:-.3,
 parts:[{id:'g',name:'ריבוע',kind:'granny',rounds:[1,2,3].map(k=>({c:[1,0,3][k-1],st:'dc',n:12*k,txt:k===1?"בטבעת קסם: (3 עמ', 2 ע\"ש) × 4":`בכל פינה: (3 עמ', 2 ע"ש, 3 עמ'). בכל רווח בצלעות: 3 עמ'`,en:k===1?'in magic ring: (3 dc, ch 2) × 4':'each corner: (3 dc, ch 2, 3 dc); each side gap: 3 dc'})),copies:[-1,0,1].flatMap(x=>[-1,0,1].map(z=>at(x*11.9,0,z*11.9))),note:'מחליפים צבע בכל סיבוב. אפשר לערבב.'}],
 finish:['מניחים את הריבועים על הרצפה ומסדרים צבעים.','מחברים בח"ע, שורה שורה.','מוסיפים מסגרת של סיבוב עמודים אחד מסביב.']},
{id:'flags',name:'שרשרת דגלונים',cat:HM,level:0,hook:4,yarn:'כותנה',pal:['#e8402a','#ffc72e','#2fa39a','#ffffff'],names:['אדום','צהוב','טורקיז','לבן'],about:'משולשים קטנים לחדר או ליום הולדת.',
 parts:[{id:'t',name:'דגלון',kind:'panel',down:true,unit:'row',rounds:[{txt:'14 ע"ש, ומהעין השנייה 13 ח"ע',en:'ch 14, 13 sc from 2nd ch',n:13,c:0,st:'sc'},...rounds([{txt:'-',n:13},'all','dec,9,dec','all','dec,7,dec','all','dec,5,dec','all','dec,3,dec','all','dec,1,dec','all']).slice(1).map(r=>({...r,c:0})),{txt:'3 העיניים יחד לעין אחת',en:'sc3tog',n:1,c:0,st:'sc'}],copies:[-2,-1,0,1,2].map((k,i)=>({...at(k*14.2,-6.4+k*k*1.15,0,0,0,k*4.4),col:i%3})),note:'כל דגלון בצבע אחר.'},
  {id:'s',name:'חבל',kind:'strap',span:76,rise:-6.6,cols:1,rounds:[{txt:'ע"ש לאורך הרצוי, ובחזרה ח"ע שתופסים את ראש הדגלונים',en:'chain to length; sc back, catching the flag tops',n:80,c:3,st:'sc'}],copies:[at(0,6.6,0)],note:''}],
 finish:['משאירים 30 ע"ש בכל צד לקשירה.','מגהצים כל דגלון דרך מגבת לחה.']},
{id:'succ',name:'סוקולנט בעציץ',cat:HM,level:1,hook:3,yarn:'כותנה',pal:['#6fb58a','#a8d9a0','#e7dccb','#6b4030'],names:['ירוק','ירוק בהיר','אבן','חום'],about:'שלוש שכבות של עלים בעציץ בהיר. יפה על אדן החלון.',rx:.42,
 parts:[{id:'p',name:'עציץ',up:true,stuffed:false,rounds:C([...grow(30),...rep(3),'(4,inc)*6','all','all'],2),copies:[at(0,-4,0)],note:'את סיבוב 6 סורגים בלולאה האחורית בלבד. ממלאים.'},{id:'s',name:'אדמה',flat:true,rounds:C(grow(30),3),copies:[at(0,-1.5,0)],note:''},
  ...[[8,5,1.25,-.8,.32,0,0],[7,4,1.15,-.1,.62,0,.3],[5,3,1,.6,1.05,1,.1]].map(([n,l,f,y,li,c,o],i)=>({id:'l'+i,name:`שכבת עלים ${i+1}`,kind:'star',petals:n,len:l,fat:f,lift:li,c,rounds:[{op:'MR'+n,p:{ring:n},n,c,st:'sc'},{txt:`(${l+2} ע"ש, ובחזרה: עין שטוחה, ח"ע, ¾ עמוד, עמ'. עין שטוחה בעין הבאה של הטבעת) × ${n}`,en:`(ch ${l+2}, back down: sl st, sc, hdc, dc; sl st in next ring st) × ${n}`,n:n*(l+1),c,st:'sc'}],copies:[at(0,y,0,0,o*57,0)],note:''}))],
 finish:['תופרים את השכבות זו על זו, הגדולה למטה.','תופרים לאדמה, ואת האדמה לעציץ.']},
{id:'rose-c',name:'תחתית עם גלים',cat:HM,level:1,hook:3.5,yarn:'כותנה',pal:['#ffb3cf','#ffffff','#ffc72e'],names:['ורוד','לבן','צהוב'],about:'עיגול עם שוליים שמתנפנפים כמו חצאית.',...coaster({size:7,style:'edge',edge:'ruffle'})},

{id:'headband',name:'סרט ראש פרחוני',cat:W,level:0,hook:4,yarn:'כותנה',pal:['#ffe08a','#ffffff','#ff7a59'],names:['חמאה','לבן','אפרסק'],about:'רצועה רחבה ושלושה פרחים. מוכן בערב אחד.',rx:.3,
 parts:[{id:'b',name:'סרט',tube:true,stuffed:false,rounds:[{txt:'72 ע"ש, לסגור לטבעת בלי לסובב. ח"ע בכל עין',en:'ch 72, join; sc in each ch',n:72,c:0,st:'sc'},...rounds([{txt:'-',n:72},...rep(6)]).slice(1)],copies:[at(0,0,0)],note:'מודדים על הראש. הסרט צריך להיות קטן ב-4 ס"מ מההיקף.'},flower('f','פרח',[{on:['b',3.5,0],lift:.5,s:1.25},{on:['b',3.5,.48],lift:.5},{on:['b',3.5,-.48],lift:.5}],2,1)],finish:['תופרים את הפרחים בחזית.','מעלימים קצוות.']},
{id:'scrunchie',name:'גומייה לשיער',cat:W,level:0,hook:4,yarn:'כותנה',pal:['#c9a6f0'],names:['לילך'],about:'סורגים ישר על גומייה רגילה. מתנה של רבע שעה.',rx:.75,
 parts:[{id:'s',name:'גומייה',kind:'ruffle',R:4,waves:13,amp:1.35,rounds:[{txt:'60 ח"ע סביב הגומייה',en:'60 sc round the hair tie',n:60,c:0,st:'sc'},{txt:"3 עמ' בכל עין",en:'3 dc in each st',n:180,c:0,st:'dc'},{txt:'ח"ע בכל עין',en:'sc in each st',n:180,c:0,st:'sc'}],copies:[at(0,0,0),at(0,.5,0,0,14,0,.96)].slice(0,1),note:''}],finish:['עין שטוחה, גוזרים ומעלימים.']},
{id:'wrist',name:'מחממי ידיים',cat:W,level:1,hook:4,yarn:'אקריל',pal:['#2f7fd0','#ffffff','#e8402a'],names:['כחול','לבן','אדום'],about:'בלי אצבעות, כדי שאפשר יהיה לסרוג גם בחורף.',
 parts:[{id:'w',name:'מחמם',tube:true,stuffed:false,rounds:[{txt:'32 ע"ש, לסגור לטבעת. ח"ע בכל עין',en:'ch 32, join; sc in each ch',n:32,c:1,st:'sc'},...rounds([{txt:'-',n:32},...rep(19)]).slice(1).map((r,i)=>({...r,c:i===18?1:i>5&&i<9?2:i>10&&i<13?1:0}))],copies:[at(-6,0,0,0,0,4),at(6,0,1,0,0,-4)],note:'בסיבוב 15 פותחים פתח לאגודל: 6 ע"ש, מדלגים על 6 עיניים, וממשיכים.'}],finish:['סורגים סיבוב ח"ע סביב פתח האגודל.','מעלימים קצוות.']},
{id:'bucket',name:'כובע באקט',cat:W,level:2,hook:6,yarn:'עבה',pal:['#ffe08a','#ff7a59','#ffffff'],names:['חמאה','אפרסק','לבן'],about:'כובע קיץ עם שוליים, ופרח בצד.',rx:.3,...hat({size:6,shape:'bucket',stripes:'one',top:'flower'})},
{id:'catbeanie',name:'כובע עם אוזניים',cat:W,level:2,hook:6,yarn:'עבה',pal:['#8d8796','#ff9db8','#ffffff'],names:['אפור','ורוד','לבן'],about:'כובע חם עם שתי אוזניים עגולות.',...hat({size:6,shape:'beanie',stripes:'none',top:'ears'})},
{id:'bandana',name:'בנדנה משולשת',cat:W,level:1,hook:4,yarn:'כותנה',pal:['#9b6fd6','#ffb3cf','#ffffff'],names:['סגול','ורוד','לבן'],about:'מתחילים משלוש עיניים והמשולש גדל לבד.',
 parts:[{id:'t',name:'משולש',kind:'panel',unit:'row',wave:.7,rounds:[{txt:'2 ע"ש, ו-3 ח"ע בעין השנייה מהמסרגה',en:'ch 2, 3 sc in 2nd ch',n:3,c:2,st:'sc'},...rounds([{txt:'-',n:3},...Array.from({length:19},(_,i)=>`inc,${3+2*i-2},inc`)]).slice(1).map((r,i)=>({...r,c:i>16?2:Math.floor(i/4)%2}))],copies:[at(0,0,0)],note:'בתחילת כל שורה ע"ש אחת, ומסובבים.'},{id:'s',name:'שרוך',kind:'strap',span:9,rise:-4,cols:1,rounds:[{txt:'40 ע"ש, ובחזרה עיניים שטוחות',en:'ch 40, sl st back',n:39,c:2,st:'sc'}],copies:[at(-24.6,9.4,0),at(24.6,9.4,0)],note:''}],finish:['סורגים ח"ע מסביב.','מחברים שרוך בכל פינה עליונה.']},
{id:'bow',zoom:.86,name:'פפיון לשיער',cat:W,level:0,hook:3,yarn:'כותנה',pal:['#e8402a','#ffffff'],names:['אדום','לבן'],about:'מלבן קטן שקושרים באמצע. מדביקים לסיכה.',
 parts:[{id:'p',name:'מלבן',kind:'panel',pinch:1,unit:'row',rounds:[{txt:'25 ע"ש, ומהעין השנייה 24 ח"ע',en:'ch 25, 24 sc from 2nd ch',n:24,c:0,st:'sc'},...rounds([{txt:'-',n:24},...rep(11)]).slice(1).map((r,i)=>({...r,c:i===10?1:0})),].map((r,i)=>({...r,c:i===0||i===11?1:0})),copies:[at(0,0,0)],note:'בתחילת כל שורה ע"ש אחת, ומסובבים.'},{id:'w',name:'רצועה',tube:true,stuffed:false,rounds:[{txt:'5 ע"ש, ו-12 שורות של 4 ח"ע',en:'ch 5, 12 rows of 4 sc',n:14,c:0,st:'sc'},{txt:'תופרים לטבעת סביב המרכז',en:'sew into a ring round the middle',n:14,c:0,st:'sc',hide:1},{txt:'ומהדקים היטב',en:'and pull tight',n:14,c:0,st:'sc',hide:1}],copies:[at(0,0,.2,0,0,90,1.05)],note:''}],finish:['כורכים את הרצועה סביב מרכז המלבן ותופרים מאחור.','תופרים או מדביקים לסיכת שיער.']},
{id:'bracelet',name:'צמיד פרחים',cat:W,level:0,hook:2.5,yarn:'כותנה',pal:['#5fb24a','#ffffff','#ffc72e'],names:['ירוק','לבן','צהוב'],about:'רצועה דקה עם חרציות קטנות מסביב.',rx:.55,
 parts:[{id:'b',name:'רצועה',tube:true,stuffed:false,rounds:[{txt:'36 ע"ש, לסגור לטבעת. ח"ע בכל עין',en:'ch 36, join; sc in each ch',n:36,c:0,st:'sc'},...rounds([{txt:'-',n:36},'all']).slice(1)],copies:[at(0,0,0)],note:'מודדים על היד לפני שסוגרים.'},flower('f','חרצית',Array.from({length:6},(_,i)=>({on:['b',1.2,i/6*2*Math.PI],lift:.4,s:.85})),2,1)],finish:['תופרים שש חרציות במרווחים שווים.']},

{id:'tote',name:'תיק צד גדול',cat:BG,level:2,hook:4,yarn:'כותנה',pal:['#fff4e2','#e8402a','#ffc72e'],names:['שמנת','אדום','צהוב'],about:'תיק לספרים ולצמר. נסרג בסיבובים, בלי תפרים בצדדים.',...bag({size:38,high:34,stripes:'one',strap:'two',deco:'flower'})},
{id:'phone',name:'נרתיק לטלפון',cat:BG,level:1,hook:3.5,yarn:'כותנה',pal:['#8f7fe0','#ffe08a','#ff7fa8'],names:['לילך','חמאה','ורוד'],about:'נרתיק עם רצועה ארוכה לכתף. הידיים נשארות חופשיות.',...bag({size:13,high:26,stripes:'many',strap:'long',deco:'none'})},
{id:'granbag',name:'תיק פסים קטן',cat:BG,level:1,hook:4,yarn:'כותנה',pal:['#2fa39a','#ffffff','#ff7a59'],names:['טורקיז','לבן','אפרסק'],about:'תיק קטן לשבת, עם לב בחזית.',...bag({size:22,high:18,stripes:'many',strap:'two',deco:'heart'})},
{id:'case',name:'קלמר',cat:BG,level:1,hook:3.5,yarn:'כותנה',pal:['#ffc72e','#e8402a','#ffffff'],names:['צהוב','אדום','לבן'],about:'קלמר למסרגות או לעפרונות, עם כפתור גדול.',
 parts:[{id:'b',name:'קלמר',up:true,tube:true,stuffed:false,wide:1.42,squash:.32,rounds:rounds(paint([ovalTxt(32),...rep(13)],i=>i>10?1:0)),copies:[at(0,0,0)],note:'סורגים בסיבובים, בלי הגדלות.'}],extras:[{t:'button',c:2,p:[0,4.2,3.4],s:1.4}],finish:['תופרים כפתור במרכז.','בצד השני סורגים לולאה של 10 ע"ש לכפתור.']},
{id:'bookmark',name:'סימנייה',cat:SM,level:0,hook:2.5,yarn:'כותנה',pal:['#79c7d9','#ffffff','#ffc72e'],names:['תכלת','לבן','צהוב'],about:'רצועה דקה עם פרח שמציץ מהספר.',
 parts:[{id:'p',name:'רצועה',kind:'panel',unit:'row',rounds:Array.from({length:36},(_,i)=>({txt:i?'ע"ש אחת, להפוך, 7 ח"ע':'8 ע"ש, ומהעין השנייה 7 ח"ע',en:i?'ch 1, turn, 7 sc':'ch 8, 7 sc from 2nd ch',n:7,c:Math.floor(i/3)%2,st:'sc'})),copies:[at(0,0,0)],note:''},flower('f','פרח',[front(0,19.3,.3,1.3)],2,1)],finish:['תופרים את הפרח בקצה העליון.','מגהצים דרך מגבת לחה, שיהיה שטוח.']},
{id:'mini-cactus',name:'קקטוס עגול',cat:SM,level:1,hook:3,yarn:'כותנה',pal:['#4f9e5f','#ff8fb8','#ffffff','#ffc72e'],names:['ירוק','ורוד','לבן','צהוב'],about:'כדור ירוק, קוצים רקומים ופרח ורוד. לא דוקר.',
 parts:[{id:'c',name:'קקטוס',ribs:9,rounds:C([...grow(36),...rep(5),'(4,dec)*6'],0),copies:[at(0,4.4,0)],note:'ממלאים היטב.'},{id:'p',name:'עציץ',up:true,stuffed:false,rounds:C([...grow(30),...rep(4),'(4,inc)*6','all'],2),copies:[at(0,-2.8,0)],note:'את סיבוב 6 סורגים בלולאה האחורית בלבד.'},flower('f','פרח',[nat(.9,9.5,.9,.2,1,.35,.95)],3,1,{petals:8,lift:.3})],
 extras:Array.from({length:22},(_,i)=>({t:'seed',part:'c',round:2.6+(i%4)*1.9,ang:i*2.4,c:2,s:.8})),finish:['רוקמים קוצים לבנים קצרים.','תופרים את הקקטוס לעציץ ואת הפרח בראש.']}
];
LIB.push(...NEW);
for(const p of LIB)if(!p.ry&&p.cat===K)p.ry=-.28;
const CHPAL={heart:['#e8402a','#ffb3cf','#ffffff'],star:['#ffc72e','#ffffff','#ffffff'],flower:['#ffbf26','#7a4526','#ffffff'],cloud:['#eaf4fb','#ffffff','#ffffff'],donut:['#d9a25f','#ff8fb8','#ffffff'],bear:['#b27a4b','#f6ddc0','#ffffff'],cat:['#5d5470','#f4eefc','#ffffff'],bunny:['#f3b7cb','#ffffff','#ffffff'],frog:['#5fb24a','#ffffff','#ffffff'],chick:['#ffc72e','#f47a1f','#ffffff'],pig:['#ff9db8','#ff7fa8','#ffffff'],fox:['#ea6a24','#fff4e2','#ffffff'],panda:['#ffffff','#2b2326','#ffffff']};
