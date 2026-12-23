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
const oGeo=new T.SphereGeometry(1,14,10);
let tex;function twist(){if(tex)return tex;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  x.fillStyle='#fff';x.fillRect(0,0,64,64);x.lineWidth=5;for(let i=-64;i<128;i+=16){x.strokeStyle='rgba(0,0,0,.30)';x.beginPath();x.moveTo(i,0);x.lineTo(i+40,64);x.stroke();
  x.lineWidth=1.4;x.strokeStyle='rgba(0,0,0,.14)';for(const d of[6,10]){x.beginPath();x.moveTo(i+d,0);x.lineTo(i+d+40,64);x.stroke()}x.lineWidth=5}
  tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(2,2);return tex}
const yarnMat=()=>new T.MeshStandardMaterial({color:0xffffff,roughness:.95,metalness:0,map:twist(),bumpMap:twist(),bumpScale:.03});
const plain=(c,ro=.9)=>new T.MeshStandardMaterial({color:c,roughness:ro,side:T.DoubleSide});

function profile(a){const n=a.rounds.length,hs=a.rounds.map(r=>H[r.st||'sc']*(a.stuffed===undefined?1.06:1));
  let r=[0],y=[0];const w=a.w||1;
  if(a.flat){let s=0;for(const h of hs){s+=h*.98;r.push(s);y.push(0)}return{r,y,h:0}}
  for(const q of a.rounds)r.push(q.n*w/(2*PI));
  const closed=a.rounds[n-1].n<=8&&n>4;
  const passes=a.stuffed===false?0:a.stuffed==='soft'?1:3;
  for(let k=0;k<passes;k++){const o=r.slice();for(let i=1;i<=n;i++){const nx=i<n?o[i+1]:closed?0:o[n];r[i]=(o[i-1]+2*o[i]+nx)/4}}
  const c=a.rounds.map(x=>x.n),mx=Math.max(...c),g=c.indexOf(mx)+1;
  if(a.stuffed===undefined&&g>2&&c[1]-c[0]===c[0]&&c[g-1]===c[0]*g){let e=c.lastIndexOf(mx)+1;const st=e-g,R=mx*w/(2*PI),qa=g+Math.min(st/2,g/2),qb=(n-e)+Math.min(st/2,g/2);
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
        L.push({i,m:basis(tg,up,nr,V(rm*s,ym,rm*c),w*.98,len*1.02,Math.min(1,.55+w*.45)).clone(),c:r.c})}});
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
  if(kind==='curl'){const t=a.turns||3,N=46;for(let row=0;row<2;row++)for(let j=0;j<N;j++){const u=j/N,an=u*t*2*PI,rad=(row?1.15:.62)*(1-.35*u);
        const y=-u*6.4,p=V(Math.sin(an)*rad,y,Math.cos(an)*rad),out=V(Math.sin(an),row?.35:-.1,Math.cos(an)).normalize(),tg=V(Math.cos(an),-.28,-Math.sin(an)).normalize();
        const nr=V().crossVectors(tg,out).normalize();L.push({i:row,m:basis(tg,out,nr,p,.72*(1-.25*u),.95,1.15).clone(),c:0})}
    return{L,geo:vGeo}}
  if(kind==='star'){const N=a.petals,len=a.len,fat=a.fat||1,arc=a.arc||2*PI;
    for(let k=0;k<N;k++){const an=a.arc?(k-(N-1)/2)*arc/N:k/N*2*PI,s=Math.sin(an),c=Math.cos(an);
      for(let j=0;j<=len;j++){const u=j/len,wd=(.55+Math.sin(PI*Math.min(1,u*.85+.12))*.75)*fat*(a.arc?.62:1),rr=.45+j*.8;
        const up=V(s,-.35*u,c).normalize(),nr=V(0,1,0),tg=V().crossVectors(up,nr).normalize();
        L.push({i:a.rounds.length-1,m:basis(tg,up,V().crossVectors(tg,up),V(s*rr,.25-.045*j*j,c*rr),wd,1.05,.9).clone(),c:a.c??0})}}
    return{L,geo:vGeo}}
  if(kind==='pom'){for(let j=0;j<520;j++){const y=1-2*(j+.5)/520,r=Math.sqrt(1-y*y),t=j*2.39996,d=V(Math.cos(t)*r,y,Math.sin(t)*r),up=d.clone(),x=V().crossVectors(up,V(.3,.9,.2)).normalize(),z=V().crossVectors(x,up);
      const k=2.35+((j*37)%11)/11*.5;L.push({i:0,m:basis(x,up,z,d.multiplyScalar(k),.34,.95,.5).clone(),c:a.c??0})}return{L,geo:vGeo}}
}
function surf(a,round,ang,lift=0){const pf=a._pf,i=Math.min(pf.r.length-2,Math.floor(round)),f=round-i,r=pf.r[i]+(pf.r[i+1]-pf.r[i])*f,y=pf.y[i]+(pf.y[i+1]-pf.y[i])*f;
  const m=V(0,pf.y[i+1]-pf.y[i],pf.r[i+1]-pf.r[i]).normalize(),s=Math.sin(ang),c=Math.cos(ang),n=V(-m.y*s,m.z,-m.y*c).normalize();
  return{p:V(r*s,y,r*c).addScaledVector(n,lift),n}}

function build(pat,pal=pat.pal){const G=new T.Group(),units=[],by={};
  const ym=yarnMat();
  pat.parts.forEach((a0,pi)=>{const a={...a0};const{L,geo}=layout(a);by[a.id]=a;a._u=[];
    (a.copies||[at(0,0,0)]).forEach((c,k)=>{
      const o=new T.Group(),inn=new T.Group();o.add(inn);
      const im=new T.InstancedMesh(geo,ym,L.length);im.castShadow=im.receiveShadow=true;im.frustumCulled=false;
      L.forEach((s,i)=>{im.setMatrixAt(i,s.m);im.setColorAt(i,shade(pal[s.c]||pal[0],i))});inn.add(im);
      let core=null,ghost=null;const n=a.rounds.length;
      if(a._pf){const cols=a.rounds.map(r=>new T.Color(pal[r.c]||pal[0]).convertSRGBToLinear().multiplyScalar(.6));
        core=ringMesh(a._pf,n,plain(0xffffff),cols);inn.add(core);
        ghost=ringMesh(a._pf,n,new T.MeshBasicMaterial({color:new T.Color(pal[a.rounds[Math.floor(n/2)].c]),transparent:true,opacity:.2,depthWrite:false}));ghost.visible=false;inn.add(ghost)}
      const h=a._pf?a._pf.h:0;inn.position.y=h/2;
      if(a.up){inn.rotation.x=PI;inn.position.y=-h/2}
      const mid=new T.Group();
      if(c.on){const host=by[c.on[0]],u=host._u[0];const s=surf(host,c.on[1],c.on[2],c.lift||0);
        /* the round-one pole of the part faces outward */
        o.position.copy(s.p);o.quaternion.setFromUnitVectors(V(0,c.flip&&host.up?1:1,0),s.n);
        if(!c.flip)o.position.addScaledVector(s.n,h/2);
        o.scale.setScalar(c.s||1);u.inn.add(o)}
      else{o.position.set(...c.p);o.rotation.set(...c.r.map(d=>d*PI/180),'ZYX');o.scale.setScalar(c.s||1);G.add(o)}
      if(a.squash)inn.scale.z=a.squash;
      const cum=[];for(const s of L)cum[s.i]=(cum[s.i]||0)+1;let t=0;for(let i=0;i<n;i++)cum[i]=t+=(cum[i]||0);
      const U={pi,k,o,inn,im,core,ghost,n,cum,extras:[]};
      U.set=(d,gh)=>{const f=Math.floor(d),part=d-f;im.count=(f?cum[Math.min(n,f)-1]:0)+(f<n?Math.floor(((cum[f]||0)-(f?cum[f-1]:0))*part):0);
        if(core)core.geometry.setDrawRange(0,Math.min(n,f)*core.userData.per);if(ghost)ghost.visible=gh&&d<n;
        im.visible=im.count>0;U.extras.forEach(x=>x.visible=d>=n)};
      a._u.push(U);units.push(U)})});
  (pat.extras||[]).forEach(e=>{const a=by[e.part],U=a._u[0],{p,n}=surf(a,e.round,e.ang,.16);const s=e.s||1,g=new T.Group();
    g.position.copy(p);const up=V(0,a.up?-1:1,0);if(Math.abs(n.dot(up))>.93)up.set(0,0,a.id==='muzzle'?-1:1);
    const z=n,x=V().crossVectors(up,z).normalize(),y=V().crossVectors(z,x);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
    const add=(geo,mat,sx,sy,sz,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
    if(e.t==='eye'){add(oGeo,new T.MeshStandardMaterial({color:0x120a10,roughness:.12}),s,s*1.06,s*.6,0,0,.12);add(oGeo,new T.MeshBasicMaterial({color:0xffffff}),s*.24,s*.24,s*.1,-s*.32,s*.36,s*.56+.1)}
    if(e.t==='nose')add(oGeo,plain(new T.Color('#4a1f2b').convertSRGBToLinear(),.6),s,s*.68,s*.5,0,0,.1);
    if(e.t==='cheek')add(oGeo,plain(new T.Color('#ff7f9f').convertSRGBToLinear()),s,s*.72,.14,0,0,.12);
    if(e.t==='seed')add(oGeo,plain(new T.Color(pal[e.c]).convertSRGBToLinear()),.17,.36,.14,0,0,.2);
    if(e.t==='smile'){const m=add(new T.TorusGeometry(1,.13,8,20,PI*.8),plain(new T.Color('#3a0f24').convertSRGBToLinear(),.6),s,s,s,0,s*.55,.2);m.rotation.z=PI*1.1}
    if(e.t==='feeler'){const cv=new T.CatmullRomCurve3([V(0,0,0),V(0,.3,1.3),V(0,.2,2.3)]);add(new T.TubeGeometry(cv,12,.13,8),plain(0x1c100f),1,1,1);add(oGeo,plain(0x1c100f),.32,.32,.32,0,.2,2.4)}
    U.inn.add(g);U.extras.push(g)});
  units.forEach(u=>u.set(u.n,false));
  const wrap=new T.Group();wrap.add(G);const box=new T.Box3();G.updateMatrixWorld(true);
  units.forEach(u=>{const b=new T.Box3(),v=V(),m=new T.Matrix4();for(let i=0;i<u.im.count;i+=3){u.im.getMatrixAt(i,m);v.setFromMatrixPosition(m).applyMatrix4(u.im.matrixWorld);b.expandByPoint(v)}box.union(b)});
  const ce=box.getCenter(V()),sz=box.getSize(V());G.position.sub(ce);
  const rad=.5*Math.max(sz.y*1.08,Math.hypot(sz.x,sz.z)*.93)+1;
  return{group:wrap,units,rad,dims:[sz.x+1,sz.y+1,sz.z+1],floor:-sz.y/2-.5,pat}}
function dispose(m){m&&m.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.geometry&&o.geometry!==oGeo&&o.geometry!==vGeo&&o.geometry!==dGeo)o.geometry.dispose()})}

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
  v.host=host;host.prepend(v.cv);v.model=build(pat,pal);v.sc.add(v.model.group);v.auto=o.auto!==false;v.anim=null;if(o.ry!==undefined)v.ry=o.ry;v.rx=o.rx??.16;v.size();if(!o.still)v.start();v.dirty=true;return v.model}
/* idx = steps finished, frac = share of the current round */
function progress(m,st,idx,frac=0){let i=0;m.units.forEach(u=>{const s0=i;i+=u.n;const d=Math.max(0,Math.min(u.n,idx-s0));u.set(d<u.n&&idx>=s0&&idx<s0+u.n?d+frac:d,idx>=s0&&idx<s0+u.n||idx<s0&&u.pi===0);
    if(u.ghost&&idx<s0)u.ghost.visible=true});R&&(R.dirty=true)}
return{mount,progress,build,view,get ok(){return ok},get R(){return R}}})();
