/* Turns a pattern's real stitch counts into a 3D crocheted model, one V per stitch. */
const Y3=(()=>{
const T=THREE,PI=Math.PI,H={sc:1,hdc:1.45,dc:1.95};let R=null,ok=true;
const V=(x,y,z)=>new T.Vector3(x,y,z);
function merge(gs){const g=new T.BufferGeometry();let n=0;const p=[],m=[],u=[],ix=[];
  for(const a of gs){p.push(...a.attributes.position.array);m.push(...a.attributes.normal.array);u.push(...a.attributes.uv.array);
    for(const i of a.index.array)ix.push(i+n);n+=a.attributes.position.count}
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(m,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g}
function lobe(sx,sy,sz,rz,x,y,z=0){const g=new T.SphereGeometry(1,10,8),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const y0=p.getY(i),k=.8+.2*y0;p.setX(i,p.getX(i)*k)}
  g.scale(sx,sy,sz);g.rotateZ(rz);g.rotateX(-.16);g.translate(x,y,z);g.computeVertexNormals();return g}
const vGeo=merge([lobe(.315,.78,.36,.42,-.25,0),lobe(.315,.78,.36,-.42,.25,0)]);
const dGeo=merge([lobe(.24,.62,.27,.12,-.17,-.08),lobe(.24,.62,.27,-.12,.17,-.08),lobe(.29,.3,.34,.7,-.25,.42,.04),lobe(.29,.3,.34,-.7,.25,.42,.04)]);
const pGeo=merge([lobe(.2,.42,.27,.5,-.26,-.22),lobe(.2,.42,.27,-.5,.26,-.22),lobe(.22,.4,.3,-.32,-.36,.22),lobe(.22,.4,.3,.32,.36,.22),lobe(.34,.21,.3,0,0,.52),lobe(.3,.5,.22,0,0,.06)]);
const sGeo=merge([lobe(.2,.55,.27,-.42,-.27,-.12),lobe(.2,.55,.27,.42,.27,-.12),lobe(.24,.5,.27,0,0,-.2),lobe(.19,.34,.26,0,0,.42)]);
const oGeo=new T.SphereGeometry(1,14,10);
let tex;function twist(){if(tex)return tex;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,64,64);x.lineWidth=5;for(let i=-64;i<128;i+=16){x.strokeStyle='rgba(0,0,0,.30)';x.beginPath();x.moveTo(i,0);x.lineTo(i+40,64);x.stroke();
  x.lineWidth=1.4;x.strokeStyle='rgba(0,0,0,.14)';for(const d of[6,10]){x.beginPath();x.moveTo(i+d,0);x.lineTo(i+d+40,64);x.stroke()}x.lineWidth=5}
  tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,2);return tex}
const yarnMat=()=>new T.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,map:twist(),bumpMap:twist(),bumpScale:.03});
const plain=(c,ro=.9)=>new T.MeshStandardMaterial({color:c,roughness:ro,side:T.DoubleSide});

function profile(a){const n=a.rounds.length,hs=a.rounds.map(r=>H[r.st||'sc']*(a.stuffed===undefined?1.06:1));
  let r=[0],y=[0];const w=a.w||1;
  if(a.flat){let s=0;for(const h of hs){s+=h*.98;r.push(s);y.push(a.curve?Math.sqrt(Math.max(0,a.curve**2-s*s))-a.curve:0)}return{r,y,h:0}}
  /* ring doughnut: starts at the hole, over the top, round the outside and back */
  if(a.torus){const c=a.rounds.map(q=>q.n/(2*PI)),R0=(Math.max(...c)+Math.min(...c))/2,m=Math.max(a.torus===true?0:a.torus,n/(2*PI));r=[];y=[];for(let i=0;i<=n;i++){const f=PI-i/n*2*PI;r.push(R0+m*Math.cos(f));y.push(m*Math.sin(f))}return{r,y,h:0}}
  if(a.tube)r=[a.rounds[0].n*w/(2*PI)];
  for(const q of a.rounds)r.push(q.n*w/(2*PI));
  const closed=a.rounds[n-1].n<=8&&n>4;
  const passes=a.stuffed===false?0:a.stuffed==='soft'?1:3;
  for(let k=0;k<passes;k++){const o=r.slice();for(let i=1;i<=n;i++){const nx=i<n?o[i+1]:closed?0:o[n];r[i]=(o[i-1]+2*o[i]+nx)/4}}
  const c=a.rounds.map(x=>x.n);let g=1;while(g<n&&c[g]===c[0]*(g+1))g++;const mx=c[g-1];
  if(a.stuffed===undefined&&!a.tube&&g>2&&c[1]-c[0]===c[0]&&c[g-1]===c[0]*g){let e=g;while(e<n&&c[e]===mx)e++;const st=e-g,R=mx*w/(2*PI),qa=g+Math.min(st/2,g/2),qb=(n-e)+Math.min(st/2,g/2);
    for(let i=1;i<=n;i++){const a1=Math.min(1,i/qa),b1=closed?Math.min(1,(n+.6-i)/(qb+.6)):1;const s1=R*Math.sin(PI/2*Math.min(a1,b1));r[i]=(!closed&&i>e)?r[i]:r[i]*.12+s1*.88}}
  for(let i=1;i<=n;i++){const d=r[i]-r[i-1],h=hs[i-1];y.push(y[i-1]-Math.sqrt(Math.max(h*h-d*d,h*h*.03)))}
  return{r,y,h:-y[n],closed}}

function ringMesh(pf,n,mat,cols){const S=40,p=[],ix=[];const inset=.1;
  for(let i=0;i<=n;i++)for(let j=0;j<=S;j++){const t=j/S*2*PI,r=Math.max(0,pf.r[i]-inset);p.push(Math.sin(t)*r,pf.y[i]-(i===0?inset:0),Math.cos(t)*r)}
  for(let i=0;i<n;i++)for(let j=0;j<S;j++){const a=i*(S+1)+j,b=a+S+1;ix.push(a,b,a+1,b,b+1,a+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  if(cols){const c=[];for(let i=0;i<=n;i++)for(let j=0;j<=S;j++){const q=cols[Math.min(n-1,i)];c.push(q.r,q.g,q.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));mat.vertexColors=true}
  const m=new T.Mesh(g,mat);m.receiveShadow=true;m.userData.per=S*6;return m}

const tmp=new T.Matrix4(),q=new T.Quaternion();
function basis(x,y,z,p,sx,sy,sz){tmp.makeBasis(x.clone().multiplyScalar(sx),y.clone().multiplyScalar(sy),z.clone().multiplyScalar(sz));tmp.setPosition(p);return tmp}
function shade(hex,i){const c=new T.Color(hex).convertSRGBToLinear();const k=1+(((i*7919)%17)/17-.5)*.12;c.multiplyScalar(k);return c}

/* Every shape lists its stitches in working order: {round, matrix, colour}. */
function layout(a){const L=[],kind=a.kind||'turn';
  if(kind==='turn'){const pf=profile(a);a._pf=pf;
    a.rounds.forEach((r,i)=>{const r0=pf.r[i],r1=pf.r[i+1],y0=pf.y[i],y1=pf.y[i+1],rm=Math.max(.42,(r0+r1)/2),ym=(y0+y1)/2;
      const m=V(0,y1-y0,r1-r0),len=m.length();m.normalize();const w=2*PI*rm/r.n;
      for(let j=0;j<r.n;j++){const t=(j+(i%2)*.5)/r.n*2*PI,s=Math.sin(t),c=Math.cos(t);
        const up=V(m.z*s,m.y,m.z*c),nr=V(-m.y*s,m.z,-m.y*c),tg=V().crossVectors(up,nr);
        const rb=a.ribs?1-.13*(.5+.5*Math.cos(a.ribs*t)):1;L.push({i,m:basis(tg,up,nr,V(rm*s*rb,ym,rm*c*rb),w*.98,len*1.02,Math.min(1,.55+w*.45)).clone(),c:r.c})}});
    return{L,geo:a.rounds.some(r=>r.st==='dc')?dGeo:vGeo}}
  if(kind==='granny'){a.rounds.forEach((r,i)=>{const k=i+1,W=3.5,h=1.78,d=(k-.5)*h+.35;
      for(let s=0;s<4;s++){const an=s*PI/2,ca=Math.cos(an),sa=Math.sin(an);
        for(let g=0;g<=k;g++){const x0=(g-k/2)*W*(k===1?.82:1);
          for(let t=-1;t<=1;t++){const cn=(g===0?-1:g===k?1:0),lean=t*.15+cn*.3;const x=x0+t*.98+cn*.1,z=d+Math.abs(t)*-.06+(cn?.12:0);
            const dir=V(Math.sin(lean),0,Math.cos(lean)),rot=v=>V(v.x*ca+v.z*sa,v.y,-v.x*sa+v.z*ca);
            const up=rot(dir),nr=V(0,1,0),tg=V().crossVectors(up,nr);
            L.push({i,m:basis(tg,up,nr,rot(V(x,0,z)),1.16,1.95,1).clone(),c:r.c})}}}});return{L,geo:dGeo}}
  if(kind==='rows'){const N=a.rounds.length,C=a.cols,h=1.02,pts=[];let an=0,x=0,z=0;const T0=2.15*2*PI;
    while(an<T0){const rr=2.3+an*.235;pts.push([Math.sin(an)*rr,Math.cos(an)*rr,an]);an+=h/rr}
    const l=pts[pts.length-1],l0=pts[pts.length-2],dx=l[0]-l0[0],dz=l[1]-l0[1],dl=Math.hypot(dx,dz);for(let k=1;k<11;k++)pts.push([l[0]+dx/dl*h*k,l[1]+dz/dl*h*k+Math.sin(k*.55)*.5]);
    const M=pts.length,Y=V(0,1,0);for(let k=0;k<M+1;k++){const e=k>=M,q0=pts[Math.min(k,M-1)],qa=pts[Math.max(0,Math.min(k,M-1)-1)],qb=pts[Math.min(M-1,k+1)];
      const up=V(qb[0]-qa[0],0,qb[1]-qa[1]).normalize(),nr=V().crossVectors(Y,up),p=V(q0[0],0,q0[1]);if(e)p.addScaledVector(up,1.7);
      for(let j=0;j<C;j++){const f=e||k%2?1:-1,q=p.clone();q.y=(j-C/2+.5)*.56;if(e&&j%2)q.addScaledVector(up,.25);
        L.push({i:Math.min(N-1,Math.floor(k/M*N)),m:basis(Y.clone().multiplyScalar(f),up,nr.clone().multiplyScalar(f),q,e?.5:.6,e?2.1:h*1.06,.85).clone(),c:e?0:Math.floor(k/5)%3})}}
    return{L,geo:vGeo}}
  const flatDisc=(rs,y0=0)=>{let s0=0;rs.forEach((q,i)=>{const h=H[q.st||'sc']*.98,rm=s0+h/2,w=2*PI*Math.max(.42,rm)/q.n;for(let j=0;j<q.n;j++){const t=(j+(i%2)*.5)/q.n*2*PI,up=V(Math.sin(t),0,Math.cos(t)),nr=V(0,1,0);
      L.push({i,m:basis(V().crossVectors(up,nr),up,nr,V(up.x*rm,y0,up.z*rm),w*.98,h*1.04,Math.min(1,.55+w*.45)).clone(),c:q.c})}s0+=h});return s0};
  /* a small disc whose last round is petals */
  if(kind==='flower'){const N=a.rounds.length,r0=flatDisc(a.rounds.slice(0,-1),a.dome??.22)-.12,P=a.petals,len=a.len||2,q=a.rounds[N-1];
    const L2=[],ln=len*.98+.75,full=2*PI*(r0+ln*.42)/P*(a.point?1.12:1.04);
    for(let k=0;k<P;k++){const an=(a.a0||0)+k/P*2*PI,s=Math.sin(an),c=Math.cos(an),li=a.lift||0,up=V(s,li*.9,c).normalize(),tg=V().crossVectors(up,V(0,1,0)).normalize(),rr=r0+ln*.5-.1;
      L2.push({i:N-1,m:basis(tg,up,V().crossVectors(tg,up),V(s*rr,li*ln*.45+(k%2)*.07,c*rr),full,ln*1.06,1.15).clone(),c:q.c})}
    return{L,geo:vGeo,L2,geo2:a.point?sGeo:pGeo}}
  /* flat rows; the width of every row is its own stitch count */
  if(kind==='panel'){const N=a.rounds.length;let y=0;const hs=a.rounds.map(q=>H[q.st||'sc']*.98),T0=hs.reduce((p,x)=>p+x,0),W=Math.max(...a.rounds.map(q=>q.n));
    a.rounds.forEach((q,i)=>{const h=hs[i];for(let j=0;j<q.n;j++){const x=(j-(q.n-1)/2),f=a.pinch?.3+.7*Math.min(1,Math.abs(x)/(W/2)*1.5):1,yy=(y+h/2-T0/2)*(a.down?-1:1)*f;
        const z=(a.pinch?Math.sin(Math.min(1,Math.abs(x)/(W/2))*PI)*1.5:0)+(a.wave||0)*Math.sin(x*.34+yy*.22);const fl=(i%2?-1:1);
        L.push({i,m:basis(V(fl,0,0),V(0,a.down?-1:1,0),V(0,0,fl*(a.down?-1:1)),V(x*.98,yy,z),1,h*1.05*f,.95).clone(),c:q.c})}y+=h});
    return{L,geo:a.rounds.some(q=>q.st==='dc')?dGeo:vGeo}}
  /* a round slice folded in half: two faces */
  if(kind==='half'){a._pf0=1;for(const z of[1,-1]){let s0=0;a.rounds.forEach((q,i)=>{const h=.98,rm=s0+h/2,n=Math.max(2,Math.round(q.n/2)),w=PI*rm/n;for(let j=0;j<n;j++){const t=(j+.5)/n*PI,up=V(Math.cos(t),-Math.sin(t),0),nr=V(0,0,z);
        L.push({i,m:basis(V().crossVectors(up,nr),up,nr,V(up.x*rm,up.y*rm,z*(.42-.16*(i/a.rounds.length)**2)),w*.98,h*1.06,1).clone(),c:q.c})}s0+=h})}
    L.sort((p,q)=>p.i-q.i);return{L,geo:vGeo}}
  /* a band that follows an arch, or a closed loop */
  if(kind==='strap'){const N=a.rounds.length,C=a.cols||3,sp=a.span||8,ri=a.rise??5,f=u=>a.loop?V(Math.sin(u*2*PI)*sp/2*(a.drop?.45+.55*(1-Math.cos(u*2*PI))/2:1),Math.cos(u*2*PI)*ri/2,0):V((u-.5)*sp,(a.sag?1:1)*ri*(1-(2*u-1)**2*(a.sag?1:1))*(1)+(a.square?0:0),0);
    let len=0,pr=f(0);const pts=[pr];for(let i=1;i<=400;i++){const p=f(i/400);len+=p.distanceTo(pr);pr=p;pts.push(p)}const M=Math.max(2,Math.round(len/.98));let acc=0,k=0;
    for(let i=1;i<=400&&k<M;i++){const d=pts[i].distanceTo(pts[i-1]);while(k<M&&acc+d>=(k+.5)*len/M){const p=pts[i],up=pts[i].clone().sub(pts[i-1]).normalize(),wd=V(0,0,1),nr=V().crossVectors(wd,up),fl=k%2?1:-1;
        for(let j=0;j<C;j++)L.push({i:Math.min(N-1,Math.floor(k/M*N)),m:basis(wd.clone().multiplyScalar(fl),up,nr.clone().multiplyScalar(fl),V(p.x,p.y,(j-(C-1)/2)*.92),.95,len/M*1.05,.9).clone(),c:a.rounds[Math.min(N-1,Math.floor(k/M*N))].c});k++}acc+=d}
    return{L,geo:vGeo}}
  /* a stuffed heart: a ball pushed into shape. The bumps are its upper halves, the body the rest */
  if(kind==='heartL'||kind==='heartB'){const top=kind==='heartL',R=5.3,N=a.rounds.length,M=17,cut=6;
    const wp=(u,t)=>{const y=Math.cos(u),q=Math.sin(u),x=q*Math.sin(t),z=q*Math.cos(t);return V(x*1.04,y*.9+.78*Math.pow(Math.abs(x)+.004,.85)-.27,z*(.56+.06*y)).multiplyScalar(R)};
    for(let k=top?0:cut;k<(top?cut:M);k++){const u=(k+.5)/M*PI;let len=0;const Z=360,ps=[],cu=[0];for(let j=0;j<=Z;j++){ps.push(wp(u,j/Z*2*PI));if(j)cu.push(len+=ps[j].distanceTo(ps[j-1]))}
      const n=Math.max(6,Math.round(len/1)),i=Math.min(N-1,top?Math.floor(k/cut*N):Math.floor((k-cut)/(M-cut)*N));let g=0;
      for(let j=0;j<n;j++){const w=(j+.5*(k%2)+.01)/n*len;while(g<Z-1&&cu[g+1]<w)g++;const t=(g+.5)/Z*2*PI,p=ps[g];if(top&&p.x<-.05)continue;const d=wp(u+.05,t).sub(wp(u-.05,t)),h=Math.max(.8,d.length()*PI/M/.1),up=d.normalize(),tg=ps[g+1].clone().sub(ps[g]).normalize();
        const nr=V().crossVectors(tg,up).normalize();if(nr.dot(V(p.x*.3,p.y*.5,p.z))<0){nr.multiplyScalar(-1);tg.multiplyScalar(-1)}const t2=V().crossVectors(up,nr).normalize();
        L.push({i,m:basis(t2,up,nr,p,len/n*1.08,h*1.1,1).clone(),c:a.rounds[i].c})}}
    let solid=null;if(!top){solid=new T.SphereGeometry(1,40,28);const q=solid.attributes.position;for(let i=0;i<q.count;i++){const y=Math.max(-1,Math.min(1,q.getY(i))),u=Math.acos(y),t=Math.atan2(q.getX(i),q.getZ(i)),p=wp(u,t).multiplyScalar(.965);q.setXYZ(i,p.x,p.y,p.z)}solid.computeVertexNormals()}
    return{L,geo:vGeo,solid}}
  /* wavy edge */
  if(kind==='ruffle'){const N=a.rounds.length,K=a.waves||9;a.rounds.forEach((q,i)=>{const rr=(a.R||3)+(a.fall?.3*i:.92*(i+.5)),am=(a.amp||.9)*(i+.7)/N,pt=t=>{const v=Math.sin(K*t)*am,s=Math.sin(t),c=Math.cos(t);return a.fall?V(s*(rr+v),-(i+.5)*.95,c*(rr+v)):a.plane?V(s*(rr+v),0,c*(rr+v)):V(s*rr,v,c*rr)};
      let len=0;const Z=720,ps=[];for(let j=0;j<=Z;j++)ps.push(pt(j/Z*2*PI));const cu=[0];for(let j=1;j<=Z;j++)cu.push(len+=ps[j].distanceTo(ps[j-1]));const n=Math.round(len/.92);let k=0;
      for(let j=0;j<n;j++){const g=(j+.5*(i%2))/n*len;while(k<Z-1&&cu[k+1]<g)k++;const t=(k+.5)/Z*2*PI,p=ps[k],tg=ps[k+1].clone().sub(ps[k]).normalize(),out=a.fall?V(0,-1,0):V(Math.sin(t),a.plane?0:Math.sin(K*t)*.3,Math.cos(t)).normalize();
        const up=out.addScaledVector(tg,-out.dot(tg)).normalize(),nr=V().crossVectors(tg,up).normalize();const fl=(a.fall?nr.dot(V(p.x,0,p.z)):nr.y)<0?-1:1;
        L.push({i,m:basis(tg.clone().multiplyScalar(fl),up,nr.multiplyScalar(fl),p,len/n*1.02,1.06,.9).clone(),c:q.c})}});return{L,geo:a.plane?vGeo:dGeo}}
  if(kind==='curl'){const t=a.turns||3,N=46;for(let row=0;row<2;row++)for(let j=0;j<N;j++){const u=j/N,an=u*t*2*PI,rad=(row?1.15:.62)*(1-.35*u);
        const y=-u*6.4,p=V(Math.sin(an)*rad,y,Math.cos(an)*rad),out=V(Math.sin(an),row?.35:-.1,Math.cos(an)).normalize(),tg=V(Math.cos(an),-.28,-Math.sin(an)).normalize();
        const nr=V().crossVectors(tg,out).normalize();L.push({i:row,m:basis(tg,out,nr,p,.72*(1-.25*u),.95,1.15).clone(),c:0})}
    return{L,geo:vGeo}}
  if(kind==='star'){const N=a.petals,len=a.len,fat=a.fat||1,arc=a.arc||2*PI;
    for(let k=0;k<N;k++){const an=a.arc?(k-(N-1)/2)*arc/N:k/N*2*PI,s=Math.sin(an),c=Math.cos(an);
      for(let j=0;j<=len;j++){const u=j/len,wd=(.55+Math.sin(PI*Math.min(1,u*.85+.12))*.75)*fat*(a.arc?.62:1),rr=.45+j*.8;
        const up=V(s,(a.lift||0)*.9-.35*u,c).normalize(),nr=V(0,1,0),tg=V().crossVectors(up,nr).normalize();
        L.push({i:a.rounds.length-1,m:basis(tg,up,V().crossVectors(tg,up),V(s*rr,.25-.045*j*j+(a.lift||0)*j,c*rr),wd,1.05,.9).clone(),c:a.c??0})}}
    return{L,geo:vGeo}}
  if(kind==='pom'){for(let j=0;j<520;j++){const y=1-2*(j+.5)/520,r=Math.sqrt(1-y*y),t=j*2.39996,d=V(Math.cos(t)*r,y,Math.sin(t)*r),up=d.clone(),x=V().crossVectors(up,V(.3,.9,.2)).normalize(),z=V().crossVectors(x,up);
      const k=2.35+((j*37)%11)/11*.5;L.push({i:0,m:basis(x,up,z,d.multiplyScalar(k),.34,.95,.5).clone(),c:a.c??0})}return{L,geo:vGeo}}
}
function surf(a,round,ang,lift=0){if(a.up)ang=PI-ang;const pf=a._pf,i=Math.min(pf.r.length-2,Math.floor(round)),f=round-i,r=pf.r[i]+(pf.r[i+1]-pf.r[i])*f,y=pf.y[i]+(pf.y[i+1]-pf.y[i])*f;
  const m=V(0,pf.y[i+1]-pf.y[i],pf.r[i+1]-pf.r[i]).normalize(),s=Math.sin(ang),c=Math.cos(ang),n=V(-m.y*s,m.z,-m.y*c).normalize();
  return{p:V(r*s,y,r*c).addScaledVector(n,lift),n}}

/* things that are not crocheted: key ring, mug, pencils, stalk, button */
function thing(e,pal){const g=new T.Group(),lin=c=>new T.Color(c).convertSRGBToLinear(),put=(geo,mat)=>{const m=new T.Mesh(geo,mat);m.castShadow=m.receiveShadow=true;g.add(m);return m},col=typeof e.c==='number'?pal[e.c]:e.c;
  if(e.t==='ring'){const y=plain(lin(col||'#fff4e2')),k=new T.MeshStandardMaterial({color:lin('#e2b548'),roughness:.28,metalness:.35});
    const a=put(new T.TorusGeometry(.75,.2,10,24),y);a.scale.y=1.35;a.position.y=.75;const b=put(new T.TorusGeometry(1.9,.2,12,40),k);b.rotation.y=1.15;b.position.y=3.45}
  if(e.t==='seed'){const m=put(oGeo,plain(lin(col)));m.scale.set(...(e.d||[.17,.36,.14]))}
  if(e.t==='smile'){const m=put(new T.TorusGeometry(1,.15,8,20,PI*.8),plain(lin('#3a0f24'),.6));m.rotation.z=PI*1.1;m.position.y=.55}
  if(e.t==='eye'){const m=put(oGeo,new T.MeshStandardMaterial({color:0x120a10,roughness:.12}));m.scale.set(1,1.06,.6);const w=put(oGeo,new T.MeshBasicMaterial({color:0xffffff}));w.scale.set(.24,.24,.1);w.position.set(-.32,.36,.56)}
  if(e.t==='cheek'){const m=put(oGeo,plain(lin('#ff7f9f')));m.scale.set(1,.72,.16)}
  if(e.t==='stem'){const cv=new T.CatmullRomCurve3(e.pts.map(p=>V(...p)));put(new T.TubeGeometry(cv,24,e.w||.24,8),plain(lin(col)))}
  if(e.t==='mug'){const m=new T.MeshStandardMaterial({color:lin('#fdfaf6'),roughness:.25,side:T.DoubleSide});put(new T.CylinderGeometry(6.05,5.9,13.5,48,1,true),m);const f=put(new T.CylinderGeometry(5.95,5.95,.3,48),new T.MeshStandardMaterial({color:lin('#5b3420'),roughness:.3}));f.position.y=5.6;const t=put(new T.TorusGeometry(6.05,.22,8,48),m);t.rotation.x=PI/2;t.position.y=6.75;const h=put(new T.TorusGeometry(3.1,.62,12,28,PI*1.05),m);h.rotation.z=-PI*.52;h.position.set(5.7,.6,0)}
  if(e.t==='pencils')['#e8402a','#ffc72e','#2f7fd0','#3f9b62','#9b6fd6'].forEach((c,i)=>{const a=i/5*2*PI+.4,q=new T.Group(),b=new T.Mesh(new T.CylinderGeometry(.55,.55,15,6),plain(lin(c),.5)),t=new T.Mesh(new T.ConeGeometry(.55,1.6,6),plain(lin('#f1d3a2'))),k=new T.Mesh(new T.ConeGeometry(.2,.55,6),plain(lin(c)));t.position.y=8.3;k.position.y=8.85;[b,t,k].forEach(m=>{m.castShadow=true;q.add(m)});q.position.set(Math.sin(a)*2.3,(i%3)*.9,Math.cos(a)*2.3);q.rotation.set(Math.cos(a)*.16,0,-Math.sin(a)*.16);g.add(q)});
  if(e.t==='button'){const m=put(new T.CylinderGeometry(1,1,.35,28),plain(lin(col||'#fff4e2'),.4));m.rotation.x=PI/2;for(const[x,y]of[[-.3,.3],[.3,.3],[-.3,-.3],[.3,-.3]]){const h=put(new T.CylinderGeometry(.12,.12,.4,10),plain(lin('#7a4a2c')));h.rotation.x=PI/2;h.position.set(x,y,.02)}}
  return g}
function build(pat,pal=pat.pal){const G=new T.Group(),units=[],by={};
  const ym=yarnMat();
  pat.parts.forEach((a0,pi)=>{const a={...a0};const{L,geo,L2,geo2,solid}=layout(a);by[a.id]=a;a._u=[];
    (a.copies||[at(0,0,0)]).forEach((c,k)=>{
      const o=new T.Group(),inn=new T.Group();o.add(inn);
      const im=new T.InstancedMesh(geo,ym,L.length);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;
      L.forEach((s,i)=>{im.setMatrixAt(i,s.m);im.setColorAt(i,shade(pal[c.col??s.c]||pal[0],i))});inn.add(im);let im2=null;if(L2){im2=new T.InstancedMesh(geo2,ym,L2.length);im2.castShadow=im2.receiveShadow=true;im2.frustumCulled=false;L2.forEach((s,i)=>{im2.setMatrixAt(i,s.m);im2.setColorAt(i,shade(pal[c.col??s.c]||pal[0],i))});inn.add(im2)}
      let core=null,ghost=null;const n=a.rounds.length;
      if(a._pf){const cols=a.rounds.map(r=>new T.Color(pal[c.col??r.c]||pal[0]).convertSRGBToLinear().multiplyScalar(.6));
        core=ringMesh(a._pf,n,plain(0xffffff),cols);if(a.ribs)core.scale.set(.86,1,.86);inn.add(core);
        ghost=ringMesh(a._pf,n,new T.MeshBasicMaterial({color:new T.Color(pal[a.rounds[Math.floor(n/2)].c]),transparent:true,opacity:.2,depthWrite:false}));ghost.visible=false;inn.add(ghost)}
      const h=a._pf?a._pf.h:0;inn.position.y=h/2;
      if(a.up){inn.rotation.x=PI;inn.position.y=-h/2}
      const mid=new T.Group();
      if(c.on){const host=by[c.on[0]],u=host._u[0];const s=surf(host,c.on[1],c.on[2],c.lift||0);
        /* the round-one pole of the part faces outward */
        o.position.copy(s.p);o.quaternion.setFromUnitVectors(V(0,c.flip&&host.up?1:1,0),s.n);
        if(!c.flip)o.position.addScaledVector(s.n,h/2);
        o.scale.setScalar(c.s||1);u.inn.add(o)}
      else{o.position.set(...c.p);if(c.n)o.quaternion.setFromUnitVectors(V(0,1,0),V(...c.n).normalize());else o.rotation.set(...c.r.map(d=>d*PI/180),'ZYX');o.scale.setScalar(c.s||1);G.add(o)}
      if(a.squash)inn.scale.z=a.squash;if(a.wide)inn.scale.x=a.wide;if(a.tall){inn.scale.y=a.tall;inn.position.y*=a.tall}
      let sol=null;if(solid){sol=new T.Mesh(solid,plain(new T.Color(pal[c.col??a.rounds[0].c]).convertSRGBToLinear().multiplyScalar(.6)));inn.add(sol)}const cum=[];for(const s of L)cum[s.i]=(cum[s.i]||0)+1;let t=0;for(let i=0;i<n;i++)cum[i]=t+=(cum[i]||0);
      const U={pi,k,o,inn,im,im2,core,ghost,n,cum,extras:[]};
      U.set=(d,gh)=>{const f=Math.floor(d),part=d-f;im.count=(f?cum[Math.min(n,f)-1]:0)+(f<n?Math.floor(((cum[f]||0)-(f?cum[f-1]:0))*part):0);
        if(core)core.geometry.setDrawRange(0,Math.min(n,f)*core.userData.per);if(ghost)ghost.visible=gh&&d<n;
        im.visible=im.count>0;if(sol)sol.visible=d>=n;if(im2){im2.count=Math.floor(L2.length*Math.max(0,Math.min(1,d-(n-1))));im2.visible=im2.count>0}U.extras.forEach(x=>x.visible=d>=n)};
      a._u.push(U);units.push(U)})});
  const free=[];(pat.extras||[]).forEach(e=>{if(e.p||e.pts){const g=thing(e,pal);g.position.set(...(e.p||[0,0,0]));if(e.r)g.rotation.set(...e.r.map(d=>d*PI/180),'ZYX');g.scale.multiplyScalar(e.s||1);G.add(g);free.push(g);(e.part?by[e.part]._u[e.k||0]:units[units.length-1]).extras.push(g);return}
    const a=by[e.part],U=a._u[e.k||0],{p,n}=surf(a,e.round,e.ang,.16);const s=e.s||1,g=new T.Group();
    g.position.copy(p);const up=V(0,a.up?-1:1,0);if(e.radial)up.set(Math.sin(e.ang),0,Math.cos(e.ang));else if(Math.abs(n.dot(up))>.93)up.set(0,0,a.id==='muzzle'||a.front?-1:1);
    const z=n,x=V().crossVectors(up,z).normalize(),y=V().crossVectors(z,x);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
    const add=(geo,mat,sx,sy,sz,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
    if(e.t==='eye'){if(e.white)add(oGeo,plain(0xffffff,.5),s*1.5,s*1.55,s*.5,0,0,.05);add(oGeo,new T.MeshStandardMaterial({color:0x120a10,roughness:.12}),s,s*1.06,s*.6,0,0,.12);add(oGeo,new T.MeshBasicMaterial({color:0xffffff}),s*.24,s*.24,s*.1,-s*.32,s*.36,s*.56+.1)}
    if(e.t==='nose')add(oGeo,plain(new T.Color('#4a1f2b').convertSRGBToLinear(),.6),s,s*.68,s*.5,0,0,.1);
    if(e.t==='cheek')add(oGeo,plain(new T.Color('#ff7f9f').convertSRGBToLinear()),s,s*.72,.14,0,0,.12);
    if(e.t==='seed')add(oGeo,plain(new T.Color(e.hex||pal[e.c]).convertSRGBToLinear()),.17*s,.36*s,.14*s,0,0,.2);
    if(e.t==='smile'){const m=add(new T.TorusGeometry(1,.13,8,20,PI*.8),plain(new T.Color('#3a0f24').convertSRGBToLinear(),.6),s,s,s,0,s*.55,.2);m.rotation.z=PI*1.1}
    if(e.t==='feeler'){const cv=new T.CatmullRomCurve3([V(0,0,0),V(0,.3,1.3),V(0,.2,2.3)]);add(new T.TubeGeometry(cv,12,.13,8),plain(0x1c100f),1,1,1);add(oGeo,plain(0x1c100f),.32,.32,.32,0,.2,2.4)}
    U.inn.add(g);U.extras.push(g)});
  units.forEach(u=>u.set(u.n,false));
  if(pat.tilt)G.rotation.set(...pat.tilt.map(d=>d*PI/180));
  const wrap=new T.Group();wrap.add(G);const box=new T.Box3();G.updateMatrixWorld(true);
  units.forEach(u=>{const b=new T.Box3(),v=V(),m=new T.Matrix4();for(const q of[u.im,u.im2])if(q)for(let i=0;i<q.count;i+=q===u.im?3:1){q.getMatrixAt(i,m);v.setFromMatrixPosition(m);const e=V().setFromMatrixColumn(m,1).multiplyScalar(.55);b.expandByPoint(v.clone().add(e).applyMatrix4(q.matrixWorld));b.expandByPoint(v.sub(e).applyMatrix4(q.matrixWorld))}box.union(b)});const dm=box.getSize(V());free.forEach(g=>box.union(new T.Box3().setFromObject(g)));
  const ce=box.getCenter(V()),sz=box.getSize(V());G.position.sub(ce);
  const rad=(.5*Math.max(sz.y*1.12,Math.hypot(sz.x,sz.z)*.98)+1.1)/(pat.zoom||1);
  return{group:wrap,units,rad,dims:[dm.x+.6,dm.y+.6,dm.z+.6],floor:-sz.y/2-.5,pat}}
function dispose(m){m&&m.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.geometry&&o.geometry!==oGeo&&o.geometry!==vGeo&&o.geometry!==dGeo&&o.geometry!==pGeo&&o.geometry!==sGeo)o.geometry.dispose()})}

/* One shared view that moves between screens. */
function view(){if(R)return R;const cv=document.createElement('canvas');cv.className='y3';let gl;
  try{gl=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true})}catch(e){ok=false;return null}
  gl.outputEncoding=T.sRGBEncoding;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.toneMapping=T.NoToneMapping;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,400);
  sc.add(new T.HemisphereLight(0xfff6f2,0xc98a9c,.72));const key=new T.DirectionalLight(0xfff4e6,.92);key.position.set(-14,24,22);key.castShadow=true;
  key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0012;key.shadow.normalBias=.06;key.shadow.radius=4;sc.add(key,key.target);
  const rim=new T.DirectionalLight(0xffd9e6,.32);rim.position.set(20,8,-16);sc.add(rim);
  const fc=document.createElement('canvas');fc.width=fc.height=128;const fx=fc.getContext('2d'),gr=fx.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(58,15,36,.42)');gr.addColorStop(.55,'rgba(58,15,36,.16)');gr.addColorStop(1,'rgba(58,15,36,0)');fx.fillStyle=gr;fx.fillRect(0,0,128,128);
  const fl=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(fc),transparent:true,depthWrite:false}));fl.rotation.x=-PI/2;sc.add(fl);
  R={cv,gl,sc,cam,model:null,ry:-.35,rx:.16,vy:0,auto:true,host:null,run:false,dirty:true};
  let drag=null;cv.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;R.vy=(e.clientX-drag[0])*.009;R.ry+=R.vy;R.rx=Math.max(-.5,Math.min(1.1,R.rx+(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];R.dirty=true});
  const end=()=>{drag=null};cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
  R.size=()=>{const w=R.host?.clientWidth||300,h=R.host?.clientHeight||300;gl.setPixelRatio(Math.min(2,devicePixelRatio||1));gl.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();R.dirty=true};
  R.draw=()=>{const m=R.model;if(!m)return;const f=Math.tan(13*PI/180),d=m.rad/f/Math.min(1,cam.aspect)*1.07;cam.position.set(0,Math.sin(R.rx)*d,Math.cos(R.rx)*d);cam.lookAt(0,0,0);
    m.group.rotation.y=R.ry;fl.position.y=m.floor;fl.scale.setScalar(m.rad*1.85);fl.visible=R.rx>-.02;
    const k=m.rad*1.5,s=key.shadow.camera;if(s.right!==k){s.left=s.bottom=-k;s.right=s.top=k;s.near=1;s.far=120;s.updateProjectionMatrix()}gl.render(sc,cam)};
  let last=0;const still=matchMedia('(prefers-reduced-motion:reduce)');
  const loop=t=>{if(!R.run)return;requestAnimationFrame(loop);const dt=Math.min(50,t-last);last=t;if(!cv.isConnected){R.run=false;return}
    if(R.anim&&R.anim(dt)===false)R.anim=null;else if(R.anim)R.dirty=true;
    if(!drag){if(Math.abs(R.vy)>.0004){R.ry+=R.vy;R.vy*=.94;R.dirty=true}else if(R.auto&&!still.matches){R.ry+=dt*.00026;R.dirty=true}}
    if(R.dirty){R.dirty=false;R.draw()}};
  R.start=()=>{if(!R.run){R.run=true;last=performance.now();requestAnimationFrame(loop)}};
  new ResizeObserver(()=>{if(R.host)R.size()}).observe(cv);
  return R}
function mount(host,pat,pal,o={}){const v=view();if(!v)return null;
  if(v.model){v.sc.remove(v.model.group);dispose(v.model)}
  v.host=host;host.prepend(v.cv);v.model=build(pat,pal);v.sc.add(v.model.group);v.auto=o.auto!==false;v.anim=null;if(o.ry!==undefined)v.ry=o.ry;v.rx=o.rx??pat.rx??.16;v.size();if(!o.still)v.start();v.dirty=true;return v.model}
/* idx = steps finished, frac = share of the current round */
function progress(m,st,idx,frac=0){let i=0;m.units.forEach(u=>{const s0=i;i+=u.n;const d=Math.max(0,Math.min(u.n,idx-s0));u.set(d<u.n&&idx>=s0&&idx<s0+u.n?d+frac:d,idx>=s0&&idx<s0+u.n||idx<s0&&u.pi===0);
    if(u.ghost&&idx<s0)u.ghost.visible=true});R&&(R.dirty=true)}
return{mount,progress,build,view,get ok(){return ok},get R(){return R}}})();
