/* Animated lessons. Every stitch is simulated: loops on the hook, yarn over, pull through. */
const SIM=(()=>{
const W=640,Hh=430,AN=-38*Math.PI/180,CA=Math.cos(AN),SA=Math.sin(AN);
const A='var(--y1)',B='var(--y2)',D='var(--y1d)',BD='var(--y2d)';
const dk=c=>c===B?BD:D;
const yarn=(d,c=A,w=12,o=1)=>o<=.01?'':`<g fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${o.toFixed(2)}"><path d="${d}" stroke="${dk(c)}" stroke-width="${w+5}"/><path d="${d}" stroke="${c}" stroke-width="${w}"/><path d="${d}" stroke="#fff" stroke-opacity=".32" stroke-width="${w*.55}" stroke-dasharray="2.5 7"/></g>`;
const HT={sl:12,sc:40,hdc:62,dc:92,tr:122,ch:0},Y0=338,DX=62;
const vee=(x,y,c,hot)=>(hot?`<ellipse cx="${x}" cy="${y-4}" rx="35" ry="22" fill="var(--hot)"/>`:'')+yarn(`M${x-23} ${y-7} Q${x-14} ${y+7} ${x} ${y+9}`,c,11)+yarn(`M${x+23} ${y-7} Q${x+14} ${y+7} ${x} ${y+9}`,c,11);
function post(p){const{x,type,g=1,tilt=0,legs}=p,c=p.c||A;if(g<=.02)return'';const h=HT[type]*g,tx=x+tilt,ty=Y0-14-h;let s='';
  if(legs)s+=yarn(`M${x-DX/2} ${Y0} Q${x-12} ${Y0-14} ${tx-7} ${ty+8}`,c,10)+yarn(`M${x+DX/2} ${Y0} Q${x+12} ${Y0-14} ${tx+7} ${ty+8}`,c,10);
  else s+=yarn(`M${x-5} ${Y0} C${x-13} ${Y0-h*.5} ${tx-3} ${ty+h*.4} ${tx-8} ${ty+6}`,c,10)+yarn(`M${x+5} ${Y0} C${x+13} ${Y0-h*.5} ${tx+3} ${ty+h*.4} ${tx+8} ${ty+6}`,c,10);
  const bars={dc:1,tr:2}[type]||0;for(let i=0;i<bars;i++){const by=Y0-14-h*(.42+i*.26);s+=yarn(`M${x+tilt*.5-13} ${by+8} L${x+tilt*.5+13} ${by-7}`,c,7,g)}
  if(type!=='ch')s+=vee(tx,ty-2,p.top||c);return s}
const G=(hx,hy,lx,ly)=>[hx+lx*CA-ly*SA,hy+lx*SA+ly*CA];
const hook=(hx,hy)=>`<g transform="translate(${hx} ${hy}) rotate(-38)"><path d="M2 2 C2 -9 14 -12 24 -9 L40 -8 L420 -8 L420 8 L34 8 C28 8 26 3 21 1 C16 -1 15 6 21 9 C12 13 2 11 2 2Z" fill="var(--metal)" stroke="var(--metald)" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 -4 L416 -4" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-linecap="round"/><rect x="190" y="-13" width="240" height="26" rx="13" fill="var(--grip)"/><rect x="200" y="-9" width="220" height="6" rx="3" fill="#fff" opacity=".3"/></g>`;
const lerp=(a,b,t)=>a+(b-a)*t;

/* steps: {t:caption, op} -> list of states */
function build(def){const type=def.type,base=type!=='ch';let id=1;const X=300;
  const rest=()=>({hx:262,hy:type==='tr'?150:type==='dc'?172:type==='ch'?196:206});
  const side=type==='ch'?[]:[1,2,3].map(i=>({k:'d'+i,x:X+i*DX,type,g:1}));
  let S={...rest(),loops:[{k:'L',c:A,to:base?'last':'chain'}],yo:0,yc:A,posts:side,chain:def.chain??0,hot:0,ti:0};
  const out=[S];
  for(const s of def.steps){S={...S,loops:S.loops.slice(),posts:S.posts.map(p=>({...p}))};
    for(const op of s.op.split(' ')){const [f,v]=op.split(':');
      if(f==='hot')S.hot=+v;
      if(f==='wrap'){for(let i=0;i<+(v||1);i++)S.loops.push({k:'w'+id++,c:A,to:null})}
      if(f==='in'){Object.assign(S,{hx:X-22-(def.dec?DX*(+(v||0))-DX*.35:0),hy:Y0+10,hot:1})}
      if(f==='yo'){S.yo=1;S.yc=v==='B'?B:A}
      if(f==='up'){Object.assign(S,rest());S.loops.push({k:'u'+id++,c:S.yc,to:'t'});S.yo=0}
      if(f==='thru'){const n=v==='all'?S.loops.length:+v;S.loops=S.loops.slice(0,S.loops.length-n);S.loops.push({k:'n'+id++,c:S.yc,to:S.loops.length?'t':'top'});S.yo=0;S.last=S.yc;if(type==='ch')S.chain++}
      if(f==='post')S.posts.push({k:'p'+id++,x:X-(def.dec?DX/2:0),type,g:1,tilt:+(v||0),legs:def.dec?1:0,top:S.yc}),S.hot=0;
      if(f==='none'){}
    }out.push(S)}
  return out}
function draw(a,b,t,def){const type=def.type,X=300,e=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,hx=lerp(a.hx,b.hx,e),hy=lerp(a.hy,b.hy,e);let bk='',fr='',s='';
  const pos=(S,k)=>{const i=S.loops.findIndex(l=>l.k===k);return i<0?null:54+(S.loops.length-1-i)*25};
  const all=[...a.loops,...b.loops.filter(l=>!a.loops.some(m=>m.k===l.k))];
  if(type==='ch'){const n=lerp(a.chain,b.chain,e);const x0=292,y0=300;for(let i=Math.ceil(n)-1;i>=0;i--){const q=n-1-i;if(q<-.99)continue;const x=x0+16+q*50,o=Math.min(1,q+1);if(x>610)continue;s+=yarn(`M${x-24} ${y0} C${x-10} ${y0-19} ${x+22} ${y0-15} ${x+27} ${y0} C${x+22} ${y0+15} ${x-10} ${y0+19} ${x-24} ${y0}Z`,A,9,o)}
    }
  else{for(let i=-5;i<=5;i++){const x=X+i*DX,hot=(b.hot&&t>.15||a.hot&&t<.85)&&(i===0||def.dec&&i===-1);s+=yarn(`M${x-7} ${Hh+10} C${x-12} ${Y0+60} ${x-4} ${Y0+36} ${x-9} ${Y0+12}`,A,10)+yarn(`M${x+7} ${Hh+10} C${x+12} ${Y0+60} ${x+4} ${Y0+36} ${x+9} ${Y0+12}`,A,10)+vee(x,Y0,A,hot)}
    const ps=[...a.posts,...b.posts.filter(p=>!a.posts.some(q=>q.k===p.k))];for(const p of ps){const ia=a.posts.some(q=>q.k===p.k),ib=b.posts.some(q=>q.k===p.k);s+=post({...p,g:lerp(ia?1:0,ib?1:0,e)})}}
  const inA=a.hy>Y0,inB=b.hy>Y0;
  const tp=[X-(def.dec?DX/2:0),Y0-2],last=()=>{if(type==='ch')return[304,300];const p=b.posts.filter(p=>p.k[0]==='p').pop()||b.posts[0];return[p.x+(p.tilt||0),Y0-20-HT[p.type]]};
  for(const l of all){const xa=pos(a,l.k),xb=pos(b,l.k);let x,o,ry=24;
    if(xa!==null&&xb!==null){x=lerp(xa,xb,e);o=1}
    else if(xb!==null){x=lerp(20,xb,e);o=Math.min(1,e*1.8);ry=lerp(12,24,e)}
    else{x=lerp(xa,8,e);o=1-e*e}
    const[tx,ty]=G(hx,hy,x+3,-ry),[ux,uy]=G(hx,hy,x-3,ry),[c1,c2]=G(hx,hy,x-12,0),[c3,c4]=G(hx,hy,x+15,0);
    bk+=yarn(`M${tx} ${ty} Q${c3+4} ${c4} ${ux} ${uy}`,l.c,10,o);
    fr+=yarn(`M${tx} ${ty} Q${c1-5} ${c2} ${ux} ${uy}`,l.c,10,o);
    const to=l.to==='t'?tp:l.to?last():null;if(to&&o>.3)bk=yarn(`M${ux} ${uy} Q${(ux+to[0])/2-6} ${(uy+to[1])/2+4} ${to[0]} ${to[1]}`,l.c,10,o)+bk}
  /* working yarn from the ball on the left */
  const yo=lerp(a.yo,b.yo,e),yc=b.yo?b.yc:a.yo?a.yc:(b.last||A),[nx,ny]=G(hx,hy,24,0);
  const top=G(hx,hy,30,-20),bot=G(hx,hy,20,18);
  if(yo>.02){bk+=yarn(`M-10 ${lerp(120,150,e)} C120 ${ny-70} ${top[0]-90} ${top[1]-34} ${top[0]} ${top[1]} Q${nx+22} ${ny+4} ${bot[0]} ${bot[1]}`,yc,10,Math.min(1,yo*1.6));
    fr+=yarn(`M${top[0]} ${top[1]} Q${nx-16} ${ny-6} ${bot[0]} ${bot[1]}`,yc,10,Math.min(1,yo*1.6))}
  if(yo<.98){const p=G(hx,hy,40,24);bk=yarn(`M-10 130 C90 110 ${p[0]-120} ${p[1]+30} ${p[0]} ${p[1]}`,yc,10,(1-yo)*.95)+bk}
  /* front lip of the stitch covers the hook tip */
  const inn=Math.max(inA?1-e:0,inB?e:0);let lip='';if(inn>.45&&type!=='ch'){lip=yarn(`M${X-23} ${Y0-7} Q${X-14} ${Y0+7} ${X} ${Y0+9}`,A,11)+yarn(`M${X+23} ${Y0-7} Q${X+14} ${Y0+7} ${X} ${Y0+9}`,A,11);
    if(def.dec)lip+=yarn(`M${X-DX-23} ${Y0-7} Q${X-DX-14} ${Y0+7} ${X-DX} ${Y0+9}`,A,11)}
  return s+bk+hook(hx,hy)+fr+lip}

/* Magic ring: R radius, k stitches worked, hook position */
function ring(a,b,t){const e=t*t*(3-2*t),R=lerp(a.R,b.R,e),k=lerp(a.k,b.k,e),cx=300,cy=235;let s='';
  const tail=lerp(a.tail,b.tail,e);
  s+=yarn(`M${cx+R*.7} ${cy+R*.72} C${cx+R*.7+30} ${cy+R+20} ${cx+110+tail} ${cy+120+tail*.4} ${cx+130+tail} ${cy+150+tail*.5}`,A,11);
  s+=yarn(`M${cx} ${cy-R} A${R} ${R} 0 1 0 ${cx+.1} ${cy-R}`,A,11);
  for(let i=0;i<Math.ceil(k);i++){const g=Math.min(1,k-i),an=-Math.PI/2-i/6*2*Math.PI,c=Math.cos(an),n=Math.sin(an),r0=R-6,r1=R+44*g;const px=-n,py=c;
    const w0=Math.min(7,R*.28),P=(r,w)=>`${cx+c*r+px*w} ${cy+n*r+py*w}`;s+=yarn(`M${P(r0,w0)} L${P(r1,8)}`,A,9,g)+yarn(`M${P(r0,-w0)} L${P(r1,-8)}`,A,9,g)+yarn(`M${P(r1+12,20)} Q${P(r1+3,9)} ${P(r1,0)} Q${P(r1+3,-9)} ${P(r1+12,-20)}`,B,9,g)}
  const h=lerp(a.h,b.h,e);if(h>.02){const an=-Math.PI/2-Math.min(5.4,k)/6*2*Math.PI,q=lerp(a.q,b.q,e),r=lerp(R+(k>.5?62:40),R*.12,q),x=cx+Math.cos(an)*r,y=cy+Math.sin(an)*r;
    const[lx,ly]=G(x,y,40,-22),[mx,my]=G(x,y,34,22),[ex,ey]=G(x,y,56,0),[fx,fy]=G(x,y,20,0);
    const lp=lerp(a.lp??1,b.lp??1,e),rx=cx+Math.cos(an+.12)*(R+(k>.5?40:0)),ry=cy+Math.sin(an+.12)*(R+(k>.5?40:0)),[wx,wy]=G(x,y,26,10);
    s+=`<g opacity="${h}">`+yarn(`M-10 60 C110 40 ${wx-110} ${wy-10} ${wx} ${wy}`,A,10)+yarn(`M${mx} ${my} L${rx} ${ry}`,A,10,lp)+yarn(`M${lx} ${ly} Q${ex} ${ey} ${mx} ${my}`,A,10,lp)+hook(x,y)+yarn(`M${lx} ${ly} Q${fx} ${fy} ${mx} ${my}`,A,10,lp)+'</g>'}
  return s}
/* Slip knot: three drawn frames that cross-fade */
const knot=[
 yarn('M20 150 C150 120 260 120 330 190 C400 260 340 340 270 320 C200 300 210 200 330 170 C430 145 520 190 620 170'),
 yarn('M20 150 C150 120 260 120 330 190 C400 260 340 340 270 320 C200 300 210 200 330 170 C430 145 520 190 620 170')+`<path d="M400 90 Q330 110 300 225" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 13"/><path d="M286 208 L298 232 L317 213" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
 yarn('M20 170 C150 150 230 160 285 205 M330 205 C430 150 520 190 620 170')+yarn('M298 214 C250 290 240 372 305 376 C370 372 362 290 318 214')+yarn('M280 190 C290 228 326 228 338 190 M276 212 C300 184 322 184 342 212'),
 yarn('M20 250 C130 240 190 262 246 276 M300 292 C400 330 480 330 620 300')+yarn('M250 262 Q272 300 306 280 M252 288 Q276 256 304 300')+yarn('M268 262 C262 236 276 214 290 194')+hook(262,226)+yarn('M290 268 C318 246 318 216 290 194')];
return{build,draw,ring,knot,yarn,hook,vee,W,H:Hh,A,B}})();

const KIT=(()=>{const y=SIM.yarn;let ballY='';for(let i=0;i<6;i++)ballY+=y(`M${88+i*9} ${150+i*13} C${130+i*8} ${118+i*18} ${185+i*3} ${112+i*24} ${222-i*5} ${152+i*17}`,SIM.A,11);
 const T=(x,yy,s)=>`<text x="${x}" y="${yy}" text-anchor="middle" font-size="22" font-weight="600" fill="currentColor">${s}</text>`;
 return `<circle cx="155" cy="190" r="86" fill="var(--y1d)"/><circle cx="153" cy="187" r="82" fill="var(--y1)"/>${ballY}${y('M215 245 C260 290 330 250 380 285',SIM.A,9)}${T(155,316,'חוט כותנה DK')}
 <g transform="translate(280 60) scale(.72)">${SIM.hook(0,120)}</g>${T(420,150,'מסרגה 3 מ"מ')}
 <g fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"><path d="M360 218 C325 218 325 270 362 268 L410 262 M360 218 L404 238"/></g>${T(392,312,'סמן עיניים')}
 <path d="M500 205 L596 270" stroke="var(--metald)" stroke-width="9" stroke-linecap="round"/><path d="M506 209 L524 221" stroke="var(--field)" stroke-width="4" stroke-linecap="round"/>${T(548,312,'מחט צמר')}
 <g fill="var(--butter)"><circle cx="270" cy="376" r="22"/><circle cx="300" cy="364" r="26"/><circle cx="334" cy="376" r="23"/><circle cx="302" cy="388" r="22"/></g>${T(415,386,'מילוי אקרילן')}`})();

const LESSONS=[
{id:'kit',name:'מה צריך כדי להתחיל',min:3,kind:'still',svg:KIT,intro:'ערכה קטנה מספיקה לכל הדגמים באפליקציה.',goal:'להכין את הערכה בקופסה או בנרתיק.',
 steps:[{t:'חוט כותנה חלק בצבע בהיר. קל לראות בו את העיניים, והוא לא מתפצל.'},{t:'מסרגה 3 מ"מ עם ידית נוחה. סורגת הדוק? קחי 3.5.'},{t:'סמן עיניים, או סיכת ביטחון. הוא מסמן איפה מתחיל כל סיבוב.'},{t:'מחט צמר עם קצה עגול לתפירה, מספריים ומילוי אקרילן.'}]},
{id:'knot',name:'לולאת התחלה',min:4,kind:'knot',intro:'הלולאה הראשונה שיושבת על המסרגה. ממנה מתחיל הכול.',goal:'5 לולאות ברצף, עד שזה יוצא בלי לחשוב.',
 steps:[{t:'מניחים את החוט על השולחן ויוצרים עיגול. הקצה הקצר מימין.'},{t:'תופסים את החוט מאחורי העיגול ומושכים אותו דרכו.'},{t:'נוצרה לולאה. מושכים בשני הקצוות כדי להדק את הקשר.'},{t:'מכניסים את המסרגה ומכווצים. הלולאה צריכה לזוז בחופשיות על המסרגה.'}]},
{id:'ch',name:'עין שרשרת',ab:'ע"ש',en:'ch',min:5,kind:'sim',type:'ch',chain:2,intro:'העין הפשוטה ביותר, והבסיס לכל שורה.',goal:'שרשרת של 20 עיניים באותו גודל.',
 steps:[{t:'לולאה אחת על המסרגה. החוט העובד מגיע משמאל.',op:'none'},{t:'חוט על המסרגה: מעבירים את החוט מאחור, מעל המסרגה.',op:'yo'},{t:'מושכים את החוט דרך הלולאה. עין שרשרת אחת מוכנה.',op:'thru:1'},{t:'שוב: חוט על המסרגה.',op:'yo'},{t:'ומושכים דרך הלולאה.',op:'thru:1'},{t:'ממשיכים באותו קצב. הלולאה שעל המסרגה אף פעם לא נספרת.',op:'yo'},{t:'עוד עין. שומרים על לולאות רפויות, כדי שיהיה קל להיכנס אליהן אחר כך.',op:'thru:1'}]},
{id:'sc',name:'חצי עמוד',ab:'ח"ע',en:'sc',min:8,kind:'sim',type:'sc',intro:'העין החשובה ביותר. כל הבובות באפליקציה סרוגות בה.',goal:'ריבוע של 10 עיניים על 10 שורות.',
 steps:[{t:'מכניסים את המסרגה לעין הבאה, מתחת לשתי הלולאות של ה-V.',op:'in'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים את החוט דרך העין. עכשיו יש שתי לולאות על המסרגה.',op:'up'},{t:'שוב חוט על המסרגה.',op:'yo'},{t:'מושכים דרך שתי הלולאות. חצי עמוד מוכן.',op:'thru:2 post'}]},
{id:'sl',name:'עין שטוחה',ab:'ע"ש שטוחה',en:'sl st',min:4,kind:'sim',type:'sl',intro:'עין נמוכה מאוד. סוגרים איתה סיבוב או זזים בלי להוסיף גובה.',goal:'לסגור שרשרת של 6 עיניים לטבעת.',
 steps:[{t:'מכניסים את המסרגה לעין הבאה.',op:'in'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים במשיכה אחת דרך העין וגם דרך הלולאה שעל המסרגה.',op:'up'},{t:'נשארה לולאה אחת. זהו.',op:'thru:2 post'}]},
{id:'hdc',name:'שלושת רבעי עמוד',ab:'¾ עמוד',en:'hdc',min:6,kind:'sim',type:'hdc',intro:'גובה ביניים, רך ואוורירי. מצוין לצעיפים.',goal:'5 שורות של 12 עיניים.',
 steps:[{t:'חוט על המסרגה, עוד לפני שנכנסים לעין.',op:'wrap:1'},{t:'מכניסים את המסרגה לעין הבאה.',op:'in'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים דרך העין. שלוש לולאות על המסרגה.',op:'up'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים דרך שלוש הלולאות ביחד.',op:'thru:3 post'}]},
{id:'dc',name:'עמוד',ab:"עמ'",en:'dc',min:8,kind:'sim',type:'dc',intro:'עין גבוהה שמתקדמת מהר. איתה סורגים ריבוע סבתא וכובעים.',goal:'5 שורות של 12 עמודים.',
 steps:[{t:'חוט על המסרגה, לפני שנכנסים לעין.',op:'wrap:1'},{t:'מכניסים את המסרגה לעין הבאה.',op:'in'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים דרך העין. שלוש לולאות על המסרגה.',op:'up'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים דרך שתי הלולאות הראשונות בלבד. נשארו שתיים.',op:'thru:2'},{t:'שוב חוט על המסרגה.',op:'yo'},{t:'מושכים דרך שתי הלולאות האחרונות. עמוד מוכן.',op:'thru:2 post'}]},
{id:'tr',name:'עמוד כפול',ab:"עמ' כפול",en:'tr',min:7,kind:'sim',type:'tr',intro:'העין הגבוהה מכולן. נהדרת לתחרה ולצעיפי קיץ.',goal:'3 שורות של 10 עמודים כפולים.',
 steps:[{t:'חוט על המסרגה פעמיים.',op:'wrap:2'},{t:'מכניסים את המסרגה לעין הבאה.',op:'in'},{t:'חוט על המסרגה ומושכים דרך העין. ארבע לולאות.',op:'up'},{t:'חוט, ומושכים דרך שתי לולאות. נשארו שלוש.',op:'thru:2'},{t:'שוב חוט, ודרך שתי לולאות. נשארו שתיים.',op:'thru:2'},{t:'בפעם האחרונה: חוט, ודרך שתי הלולאות.',op:'thru:2 post'}]},
{id:'ring',name:'טבעת קסם',ab:'ט"ק',en:'magic ring',min:10,kind:'ring',intro:'ההתחלה של כל בובה: עיגול שנסגר לגמרי, בלי חור באמצע.',goal:'3 טבעות קסם עם 6 ח"ע בכל אחת.',
 st:[{R:78,k:0,h:0,q:0,tail:0,lp:0},{R:78,k:0,h:1,q:1,tail:0,lp:0},{R:78,k:0,h:1,q:0,tail:0},{R:78,k:1,h:1,q:0,tail:0},{R:78,k:6,h:1,q:0,tail:0},{R:13,k:6,h:0,q:0,tail:90}],
 steps:[{t:'מלפפים את החוט סביב האצבעות לעיגול. הקצה הקצר נשאר חופשי.'},{t:'מכניסים את המסרגה למרכז העיגול ותופסות את החוט העובד.'},{t:'מושכים לולאה החוצה וסורגות עין שרשרת אחת שמחזיקה הכול.'},{t:'סורגים חצי עמוד ראשון לתוך העיגול, סביב שני החוטים.'},{t:'ממשיכים עד שיש 6 חצאי עמודים. סופרים את ה-V למעלה.'},{t:'מושכים את הקצה הקצר, והעיגול נסגר. זה כל הקסם.'}]},
{id:'inc',name:'הגדלה',ab:'הגדלה',en:'inc',min:5,kind:'sim',type:'sc',intro:'שני חצאי עמודים באותה עין. כך העיגול גדל.',goal:'עיגול של 4 סיבובים: 6, 12, 18, 24.',
 steps:[{t:'סורגים חצי עמוד רגיל בעין הבאה.',op:'in'},{t:'חוט, ומושכים דרך העין.',op:'up'},{t:'חוט, ומושכים דרך שתי הלולאות. זה הראשון.',op:'thru:2 post:15'},{t:'חוזרים לאותה עין בדיוק.',op:'in'},{t:'חוט, ומושכים דרך העין.',op:'up'},{t:'חוט, ודרך שתי הלולאות. שתי עיניים יושבות בעין אחת.',op:'thru:2 post:-19'}]},
{id:'dec',name:'צמצום נסתר',ab:'צמצום',en:'inv dec',min:6,kind:'sim',type:'sc',dec:1,intro:'שתי עיניים הופכות לאחת, בלי חור ובלי בליטה.',goal:'לסגור כדור קטן מ-24 עיניים ל-6.',
 steps:[{t:'מכניסים את המסרגה רק ללולאה הקדמית של העין הבאה.',op:'in:0'},{t:'בלי חוט: מכניסים מיד גם ללולאה הקדמית של העין שאחריה.',op:'in:1'},{t:'חוט, ומושכים דרך שתי הלולאות הקדמיות. שתיים על המסרגה.',op:'up'},{t:'חוט על המסרגה.',op:'yo'},{t:'מושכים דרך שתיהן. מכאן והלאה זו עין אחת.',op:'thru:2 post'}]},
{id:'color',name:'החלפת צבע',ab:'',en:'color change',min:5,kind:'sim',type:'sc',intro:'הצבע החדש נכנס בחצי השני של העין האחרונה. כך המעבר חד ונקי.',goal:'כדור עם שני פסים.',
 steps:[{t:'בעין האחרונה של הצבע הישן: מכניסים את המסרגה.',op:'in'},{t:'חוט בצבע הישן, ומושכים דרך העין.',op:'up'},{t:'עכשיו תופסים את הצבע החדש.',op:'yo:B'},{t:'מושכים אותו דרך שתי הלולאות. הלולאה על המסרגה כבר בצבע החדש.',op:'thru:2 post'}]},
{id:'read',name:'לקרוא הוראות של בובה',min:7,kind:'3d',pat:'ball',intro:'כל שורה בהוראות היא סיבוב אחד. המספר בסוגריים הוא כמה עיניים צריך לספור בסוף.',goal:'לקרוא בקול את הסיבובים של הכדור הראשון.',
 steps:[{t:'"6 ח"ע לתוך טבעת קסם (6)". מתחילים בשש עיניים.',i:1},{t:'"הגדלה בכל עין (12)". כל עין הופכת לשתיים.',i:2},{t:'"(1 ח"ע, הגדלה) × 6 (18)". מה שבסוגריים חוזר שש פעמים.',i:3},{t:'בכל סיבוב נוספות 6 עיניים, והעיגול גדל.',i:5},{t:'"ח"ע אחד בכל עין". בלי הגדלות הדופן מתחילה לרדת.',i:10},{t:'"(3 ח"ע, צמצום) × 6 (24)". הכדור נסגר בחזרה.',i:12},{t:'אותם מספרים, בסדר הפוך. ככה בנויה כמעט כל בובה.',i:14}]},
{id:'finish',name:'למלא, לסגור ולתפור',min:8,kind:'3d',pat:'chick',intro:'השלב שהופך חלקים סרוגים לבובה עם אופי.',goal:'לסיים את הבובה הראשונה.',
 steps:[{t:'ממלאים כשנשארו בערך 18 עיניים. הרבה מילוי בחתיכות קטנות, עד שהכדור קפיצי.',i:15},{t:'עיניים מצמידים לפני שסוגרים, כשעוד אפשר להגיע פנימה.',i:16},{t:'אחרי הסיבוב האחרון משחילים את החוט דרך 6 העיניים ומהדקים.',i:18},{t:'מצמידים את החלקים בסיכות ומסתכלים מכל הצדדים.',i:30},{t:'תופרים בתפרים קטנים, עין מול עין, ומחביאים את הקצוות בפנים.',i:35}]}
];
const FIXES=[
['העיגול מתקפל לקערה','חסרות עיניים, או שהסריגה הדוקה. סופרים את הסיבוב האחרון. אם המספר נכון, עוברים למסרגה גדולה בחצי מידה.'],
['השוליים גליים','יש יותר מדי עיניים. פורמים סיבוב אחד ובודקים שההגדלות במקום הנכון.'],
['רואים את המילוי בין העיניים','המסרגה גדולה מדי לחוט. יורדים חצי מידה, או סורגים הדוק יותר.'],
['מספר העיניים לא יוצא','כמעט תמיד פוספסה העין האחרונה או נסרגו שתיים בעין אחת. שמים סמן בעין הראשונה של כל סיבוב.'],
['הצעיף הולך ונהיה צר','העין האחרונה בשורה מתחבאת. סופרים בסוף כל שורה, ומסמנים את העין הראשונה והאחרונה.'],
['קשה להכניס את המסרגה','הלולאות הדוקות. סורגים על החלק העבה של המסרגה ולא על הצוואר הדק שלה.'],
['הפסים נראים עקומים','בסיבוב לולייני הפס תמיד קופץ מעט. מעבירים את הקפיצה לגב הבובה.'],
['החור במרכז לא נסגר','הטבעת נפתחה. מושכים חזק את הקצה הקצר, ותופרים אותו סיבוב שלם מאחור.']];
const GLOSS=[['ע"ש','עין שרשרת','ch','ch'],['ע"ש שטוחה','עין שטוחה','sl st','ss'],['ח"ע','חצי עמוד','sc','dc'],['¾ עמוד','שלושת רבעי עמוד','hdc','htr'],["עמ'",'עמוד','dc','tr'],["עמ' כפול",'עמוד כפול','tr','dtr'],['הגדלה','שתי עיניים באותה עין','inc','inc'],['צמצום','שתי עיניים לאחת','dec / sc2tog','dc2tog'],['ט"ק','טבעת קסם','MR','MR'],['סיבוב','סיבוב','rnd','rnd'],['שורה','שורה','row','row'],['לולאה אחורית','רק החלק האחורי של ה-V','BLO','BLO'],['לולאה קדמית','רק החלק הקדמי של ה-V','FLO','FLO'],['עין','עין / עיניים','st / sts','st / sts'],['לדלג','לדלג על עין','sk','miss']];
const HOOKS=[[2.25,'B-1'],[2.75,'C-2'],[3.25,'D-3'],[3.5,'E-4'],[3.75,'F-5'],[4,'G-6'],[4.5,'7'],[5,'H-8'],[5.5,'I-9'],[6,'J-10'],[6.5,'K-10½'],[8,'L-11'],[9,'M/N-13'],[10,'N/P-15']];
