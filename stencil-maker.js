// Body of the free stencil maker page. Used by build-pages.js.
module.exports = String.raw`<p>Type a word or drop in a picture. This page finds every loose middle, like the center of an O, adds the thin strips that hold it in place, and saves a stencil as SVG or DXF at the size you set. It is free, it does not use up your CutPath exports, and nothing leaves your device.</p>
<style>
.drop{display:block;border:2px dashed #3a414d;border-radius:14px;padding:22px 18px;text-align:center;cursor:pointer;margin:14px 0;background:#14171c}.drop.over,.drop:focus-within{border-color:#c6f432}.drop input{position:absolute;opacity:0;width:1px;height:1px}
.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix label{display:block;margin:9px 0}.fix input[type=number],.fix textarea,.fix select{font:inherit;padding:7px 9px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit}.fix input[type=number]{width:90px}.fix textarea{width:100%;margin-top:4px;display:block;resize:vertical}.fix label[hidden]{display:none}.fix input[type=range]{width:100%;accent-color:#c6f432}
.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin:8px 8px 0 0}.fix button:disabled{opacity:.4;cursor:default}
#view{display:block;max-width:100%;margin:0 auto 6px;border-radius:10px}.cap{text-align:center;color:#8d96a5;font-size:.9rem;margin-bottom:14px}
</style>
<div class="fix"><label>Type your text <textarea id="txt" maxlength="80" rows="2">BAKED
GOODS</textarea></label>
<label>Lettering <select id="font"><option value="900 200px Arial, Helvetica, sans-serif">Bold sans</option><option value="700 200px Georgia, serif">Bold serif</option><option value="400 200px Impact, 'Arial Narrow Bold', sans-serif">Tall poster</option><option value="700 200px 'Courier New', monospace">Typewriter</option></select></label></div>
<label class="drop" id="drop"><input type="file" id="file" accept="image/png,image/jpeg,image/webp,image/svg+xml"><b>Or drop a picture here, or click to choose one</b></label>
<canvas id="view" width="10" height="10" role="img" aria-label="Stencil preview"></canvas><p class="cap" id="cap" aria-live="polite"></p>
<div class="fix">
<label>Finished width in inches: <input type="number" id="win" min="1" max="60" step=".1" value="8"></label>
<label>Bridge width in inches: <input type="number" id="bw" min=".03" max="1" step=".01" value=".12"></label>
<label>Bridges per loose piece: <select id="bn"><option value="2">2, one on each side</option><option value="1">1</option></select></label>
<label id="tl" hidden>Darkness cutoff <input type="range" id="thr" min="10" max="90" value="50"></label>
<label><input type="checkbox" id="inv"> Swap: paint the light parts instead</label>
<label><input type="checkbox" id="frame"> Add a sheet edge, half an inch around the design</label>
<button id="svg">Download SVG</button><button id="dxf">Download DXF</button></div>
<h2>How to use it</h2>
<ol><li>Type your text, or drop in a picture with strong contrast. Logos and silhouettes work best.</li><li>In the preview, dark areas are holes you paint through. Green marks show each bridge.</li><li>Set the finished width first, then the bridge width. Bridges are measured at the real size.</li><li>Download the SVG for Cricut Design Space, or the DXF for Silhouette Studio Basic Edition.</li><li>Open the file, click it, and check that the width matches. If it does not, type the width there with the proportions locked.</li><li>Cut, then weed out the letters and keep the sheet.</li></ol>
<h2>Why letters need bridges</h2><p>With a stencil you keep the sheet and paint through the holes. The middle of A, B, D, O, P, Q and R is not joined to anything, so it falls out with the letter and an O paints as a solid dot. A bridge is a thin strip of the sheet that keeps the middle attached. It leaves a small gap in the paint, which is why stencil lettering looks the way it does.</p>
<h2>How wide should a bridge be?</h2><ul><li><b>Around 0.1 to 0.15 inch</b> is a sensible start for a sign about 8 inches wide.</li><li><b>Go wider</b> for paper or card, for big signs, and for a stencil you will wash and use again.</li><li><b>Go narrower</b> for sticky stencil vinyl, which is held down flat while you paint.</li><li>Cut one letter from scrap first and peel it. If the bridge tears or stretches, widen it.</li></ul>
<h2>Material</h2><ul><li><b>Stencil vinyl or adhesive vinyl</b> for one-time use on wood, glass or a wall. It sticks down, so paint bleeds less. Loose middles can also be placed by hand with transfer tape, so bridges are optional here.</li><li><b>Stencil film (Mylar)</b> for a stencil you wash and use again. Bridges are a must. Follow your machine's material list for the blade setting.</li></ul>
<h2>Painting without bleeding</h2><ul><li>Dab with a nearly dry stencil brush or sponge instead of brushing across the edges.</li><li>Two thin coats beat one thick one.</li><li>Peel the stencil while the paint is still slightly wet, pulling back low and slow.</li></ul>
<h2>Prefer to do it by hand in Design Space?</h2><ol><li>Add a square from Shapes, unlock it, and make it a thin bar.</li><li>Lay the bar across the letter where the loose middle meets the edge.</li><li>Select the bar and the letter, click Slice, and delete the leftover pieces.</li><li>Repeat for every loose piece.</li></ol>
<p>Have a photo or a picture with many colors? <a href="../">CutPath</a> cleans it up and splits it into layers first. More in <a href="../photo-to-svg-for-cricut/">photo to SVG</a>.</p>
<script>
(function(){
const $=id=>document.getElementById(id),MAX=1000,PAD=14;
let src=null,name='stencil',res=null,timer=0;
// gray field, 0 is dark and 1 is light, with a light margin all around
function field(){
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});let w,h;
  if(src){const s=Math.min(MAX/Math.max(src.w,src.h),4);w=Math.max(1,Math.round(src.w*s));h=Math.max(1,Math.round(src.h*s));c.width=w+2*PAD;c.height=h+2*PAD;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(src.img,PAD,PAD,w,h)}
  else{
    const T=$('txt').value.split('\n').map(l=>l.trim()).filter(Boolean);if(!T.length)return null;const f=$('font').value;g.font=f;
    // lines are centered and spaced by the real height of the lettering
    const M=T.map(l=>g.measureText(l)),X=M.map(m=>-(m.actualBoundingBoxRight-m.actualBoundingBoxLeft)/2),Y=[0];for(let i=1;i<T.length;i++)Y[i]=Y[i-1]+M[i-1].actualBoundingBoxDescent+34+M[i].actualBoundingBoxAscent;
    const L=Math.min(...M.map((m,i)=>X[i]-m.actualBoundingBoxLeft)),top=-M[0].actualBoundingBoxAscent,W=Math.max(...M.map((m,i)=>X[i]+m.actualBoundingBoxRight))-L,H=Y[T.length-1]+M[T.length-1].actualBoundingBoxDescent-top,k=Math.min(MAX/W,MAX/H,4);
    if(!(W>0&&H>0))return null;
    c.width=Math.ceil(W*k)+2*PAD;c.height=Math.ceil(H*k)+2*PAD;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#000';g.font=f;
    g.setTransform(k,0,0,k,PAD-L*k,PAD-top*k);T.forEach((l,i)=>g.fillText(l,X[i],Y[i]));
  }
  const W=c.width,H=c.height,d=g.getImageData(0,0,W,H).data,F=new Float32Array(W*H),cut=src?+$('thr').value/100:.5,inv=$('inv').checked;
  for(let i=0;i<F.length;i++){let v=(d[4*i]*.299+d[4*i+1]*.587+d[4*i+2]*.114)/255-cut+.5;F[i]=inv?1-v:v}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<PAD||y<PAD||x>=W-PAD||y>=H-PAD)F[y*W+x]=1;
  return{F,W,H};
}
// groups of touching pixels; light uses 4 neighbours, dark uses 8
function label(F,W,H,dark){
  const L=new Int32Array(W*H),S=[],q=new Int32Array(W*H);
  for(let s=0;s<L.length;s++){
    if(L[s]||(F[s]<.5)!==dark)continue;
    const id=S.length+1,o={id,n:0,x0:W,y0:H,x1:0,y1:0};S.push(o);let a=0,b=0;q[b++]=s;L[s]=id;
    while(a<b){const p=q[a++],x=p%W,y=(p-x)/W;o.n++;if(x<o.x0)o.x0=x;if(x>o.x1)o.x1=x;if(y<o.y0)o.y0=y;if(y>o.y1)o.y1=y;
      for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(!i&&!j||!dark&&i&&j)continue;const X=x+i,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const n=Y*W+X;if(!L[n]&&(F[n]<.5)===dark){L[n]=id;q[b++]=n}}}
  }
  return{L,S};
}
function build(o){
  const{F,W,H}=o,tiny=W*H*.00003;
  for(const c of label(F,W,H,true).S)if(c.n<tiny)o.drop=(o.drop||new Set).add(c.id);
  if(o.drop){const D=label(F,W,H,true);for(let i=0;i<F.length;i++)if(D.L[i]&&o.drop.has(D.L[i]))F[i]=1}
  let R=label(F,W,H,false);{const fill=new Set(R.S.filter(c=>c.id!==R.L[0]&&c.n<tiny).map(c=>c.id));if(fill.size)for(let i=0;i<F.length;i++)if(fill.has(R.L[i]))F[i]=0}
  let x0=W,x1=0,y0=H,y1=0;for(let i=0;i<F.length;i++)if(F[i]<.5){const x=i%W,y=(i-x)/W;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<=x0||y1<=y0)return null;
  const inch=(x1-x0+1)/(+$('win').value||8),half=Math.max(1,(+$('bw').value||.12)*inch/2),want=+$('bn').value,mark=new Uint8Array(W*H);let loose=0,bridges=0;
  for(let pass=0;pass<12;pass++){
    R=label(F,W,H,false);const out=R.L[0],isl=R.S.filter(c=>c.id!==out);if(!pass)loose=isl.length;if(!isl.length)break;
    for(const c of isl){
      // best straight line from this piece to other sheet material, for each of the 4 directions
      const best=[null,null,null,null];
      for(let dir=0;dir<4;dir++){
        const up=dir<2,s=dir%2?1:-1,lo=up?c.x0:c.y0,hi=up?c.x1:c.y1,mid=(lo+hi)/2,r=(hi-lo)/4;
        for(let k=Math.floor(mid-r);k<=Math.ceil(mid+r);k++){
          const at=t=>up?t*W+k:k*W+t,from=up?(s<0?c.y0:c.y1):(s<0?c.x0:c.x1),end=up?H:W;let t=from;
          while(t>=0&&t<end&&R.L[at(t)]!==c.id)t-=s;if(t<0||t>=end)continue;
          const a=t;t+=s;while(t>=0&&t<end&&!R.L[at(t)])t+=s;if(t<0||t>=end)continue;
          const len=Math.abs(t-a),cost=len+Math.abs(k-mid)*.5;if(!best[dir]||cost<best[dir].cost)best[dir]={cost,len,k,a,b:t,s,up};
        }
      }
      const sum=(p,q)=>(p?p.cost:1e9)+(q?q.cost:1e9),pair=sum(best[0],best[1])<=sum(best[2],best[3])?[best[0],best[1]]:[best[2],best[3]];
      let use=pass||want===1?[best.filter(Boolean).sort((p,q)=>p.cost-q.cost)[0]]:pair;use=use.filter(Boolean);
      for(const b of use){
        bridges++;
        for(let k=Math.round(b.k-half);k<Math.round(b.k-half)+Math.max(2,Math.round(2*half));k++){
          if(k<1||k>=(b.up?W:H)-1)continue;
          // follow this strip until it leaves the dark area, but never far past the center line
          const from=b.a-b.s*Math.ceil(half),stop=b.b+b.s*Math.ceil(half),lim=b.up?H:W;let seen=false;
          for(let t=from;t!==stop&&t>0&&t<lim-1;t+=b.s){const i=b.up?t*W+k:k*W+t;
            if(!R.L[i]){seen=true;F[i]=1;mark[i]=1}else if(R.L[i]!==c.id&&seen)break}
        }
      }
    }
  }
  const left=label(F,W,H,false),still=left.S.filter(c=>c.id!==left.L[0]).length;
  // slivers left beside a bridge are too small to cut
  const D=label(F,W,H,true),sm=new Set(D.S.filter(c=>c.n<tiny).map(c=>c.id));if(sm.size)for(let i=0;i<F.length;i++)if(sm.has(D.L[i]))F[i]=1;
  return{F,W,H,mark,loose,bridges,still,inch,holes:D.S.length-sm.size,loops:trace(F,W,H),b:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}};
}
// outlines at the half-dark level, joined into closed loops
function trace(F,W,H){
  const A=new Int32Array(2*W*H).fill(-1),B=new Int32Array(2*W*H).fill(-1),join=(p,q)=>{A[p]<0?A[p]=q:B[p]=q;A[q]<0?A[q]=p:B[q]=p};
  for(let y=0;y<H-1;y++)for(let x=0;x<W-1;x++){
    const i=y*W+x,a=F[i]<.5,b=F[i+1]<.5,c=F[i+W+1]<.5,d=F[i+W]<.5,k=a|b<<1|c<<2|d<<3;if(!k||k===15)continue;
    const T=2*i,Q=2*i+1,U=2*(i+W),V=2*(i+1)+1;
    if(k===5){join(T,V);join(Q,U)}else if(k===10){join(T,Q);join(U,V)}
    else{const e=[];if(a!==b)e.push(T);if(b!==c)e.push(V);if(c!==d)e.push(U);if(d!==a)e.push(Q);join(e[0],e[1])}
  }
  const P=e=>{const i=e>>1,x=i%W,y=(i-x)/W,j=e&1?i+W:i+1,t=(.5-F[i])/(F[j]-F[i]),u=Math.min(.98,Math.max(.02,t));return e&1?[x,y+u]:[x+u,y]};
  const done=new Uint8Array(A.length),res=[];
  for(let s=0;s<A.length;s++){if(A[s]<0||done[s])continue;const l=[];let p=s,prev=-1;while(!done[p]){done[p]=1;l.push(P(p));const n=A[p]===prev?B[p]:A[p];prev=p;p=n}if(l.length>5){const r=simple(l,.45);if(r.length>2)res.push(r)}}
  return res;
}
function simple(l,tol){
  let far=0,m=0;l.forEach((p,i)=>{const d=Math.hypot(p[0]-l[0][0],p[1]-l[0][1]);if(d>m){m=d;far=i}});
  const rdp=a=>{const keep=new Uint8Array(a.length),st=[[0,a.length-1]];keep[0]=keep[a.length-1]=1;while(st.length){const[i,j]=st.pop();const[ax,ay]=a[i],dx=a[j][0]-ax,dy=a[j][1]-ay,n=Math.hypot(dx,dy)||1;let q=-1,b=tol;for(let k=i+1;k<j;k++){const d=Math.abs((a[k][0]-ax)*dy-(a[k][1]-ay)*dx)/n;if(d>b){b=d;q=k}}if(q>0){keep[q]=1;st.push([i,q],[q,j])}}return a.filter((_,i)=>keep[i])};
  return[...rdp(l.slice(0,far+1)).slice(0,-1),...rdp([...l.slice(far),l[0]]).slice(0,-1)];
}
function run(){
  const o=field();res=o&&build(o);const v=$('view'),g=v.getContext('2d');$('svg').disabled=$('dxf').disabled=!res;
  if(!res){v.width=v.height=10;$('cap').textContent=src?'No dark shapes found. Move the darkness cutoff, or tick Swap.':'Type some text, or drop in a picture.';return}
  const{W,H,mark,loops,b,inch}=res;v.width=W;v.height=H;g.fillStyle='#e9e4d6';g.fillRect(0,0,W,H);g.fillStyle='#22262d';g.beginPath();
  for(const l of loops){l.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+.5,p[1]+.5));g.closePath()}g.fill('evenodd');
  g.fillStyle='#5fae1e';for(let i=0;i<mark.length;i++)if(mark[i])g.fillRect(i%W,Math.floor(i/W),1,1);
  $('cap').textContent=(b.w/inch).toFixed(1)+' x '+(b.h/inch).toFixed(1)+' inches. '+(res.loose?res.loose+' loose piece'+(res.loose>1?'s':'')+' found, '+res.bridges+' bridge'+(res.bridges>1?'s':'')+' added.':'No loose pieces, so no bridges needed.')+(res.still?' '+res.still+' could not be joined: make the bridges wider.':'');
}
const later=()=>{clearTimeout(timer);timer=setTimeout(run,120)};
function sheet(){const{loops,b,inch}=res,m=$('frame').checked?inch/2:0,x=b.x+.0-m,y=b.y-m,w=b.w+2*m,h=b.h+2*m,L=loops.map(l=>l.map(p=>[(p[0]+.5-x)/inch,(p[1]+.5-y)/inch]));
  if(m)L.unshift([[0,0],[w/inch,0],[w/inch,h/inch],[0,h/inch]]);return{L,w:w/inch,h:h/inch}}
function svgText(){const s=sheet(),n=v=>+(v*100).toFixed(2);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+s.w.toFixed(3)+'in" height="'+s.h.toFixed(3)+'in" viewBox="0 0 '+n(s.w)+' '+n(s.h)+'"><path fill="#222222" fill-rule="evenodd" d="'+s.L.map(l=>'M'+l.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z').join('')+'"/></svg>'}
function dxfText(){const s=sheet(),z=(...a)=>a.join('\n')+'\n';let o=z(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,1,0,'ENDSEC',0,'SECTION',2,'ENTITIES');
  for(const l of s.L){o+=z(0,'POLYLINE',8,'0',66,1,10,'0.0',20,'0.0',30,'0.0',70,1);for(const p of l)o+=z(0,'VERTEX',8,'0',10,p[0].toFixed(5),20,(s.h-p[1]).toFixed(5),30,'0.0');o+=z(0,'SEQEND',8,'0')}return o+z(0,'ENDSEC',0,'EOF')}
function save(t,type,ext){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type}));a.download=(src?name:$('txt').value.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'text')+'-stencil.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
$('svg').onclick=()=>{clearTimeout(timer);run();if(res)save(svgText(),'image/svg+xml','svg')};$('dxf').onclick=()=>{clearTimeout(timer);run();if(res)save(dxfText(),'application/dxf','dxf')};
function load(f){if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{src={img:i,w:i.naturalWidth||1000,h:i.naturalHeight||1000};name=f.name.replace(/\.[^.]+$/,'');$('tl').hidden=false;run()};i.onerror=()=>{URL.revokeObjectURL(u);$('cap').textContent='That file is not a picture this browser can open. Try a PNG or JPG.'};i.src=u}
$('txt').oninput=()=>{src=null;$('file').value='';$('tl').hidden=true;later()};$('font').onchange=()=>{src=null;$('file').value='';$('tl').hidden=true;run()};
for(const k of['win','bw','bn','thr','inv'])$(k).addEventListener('input',later);
$('file').onchange=e=>load(e.target.files[0]);const d=$('drop');
['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.remove('over')}));
d.addEventListener('drop',e=>load(e.dataTransfer.files[0]));window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>e.preventDefault());
window.stencil={run,get res(){return res},svgText,dxfText,label};run();
})();
</script>`;
