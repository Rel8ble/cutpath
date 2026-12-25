// Body of the free name decal maker page. Used by build-pages.js.
// The outline tracing is shared with the stencil maker.
const S=require('./stencil-maker.js'),grab=(a,b)=>{const i=S.indexOf(a),j=S.indexOf(b);if(i<0||j<=i)throw Error('stencil-maker.js changed: '+a);return S.slice(i,j)};
const LABEL=grab('// groups of touching pixels','function build('),TRACE=grab('// outlines at the half-dark level','function run()');
module.exports = String.raw`<p>Type a name and get a cut file with overlapping letters already joined and a backing layer around them. Save both layers as one SVG for Cricut, or each one as a DXF for Silhouette. It is free, it does not use up your CutPath exports, and nothing leaves your device.</p>
<style>
.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix label{display:block;margin:9px 0}.fix input[type=number],.fix textarea,.fix select{font:inherit;padding:7px 9px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit}.fix input[type=number]{width:90px}.fix textarea{width:100%;margin-top:4px;display:block;resize:vertical}.fix input[type=range]{width:100%;accent-color:#c6f432}.fix input[type=color]{vertical-align:middle}
.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin:8px 8px 0 0}.fix button:disabled{opacity:.4;cursor:default}
#view{display:block;max-width:100%;margin:0 auto 6px;border-radius:10px;background:#e9e4d6}.cap{text-align:center;color:#8d96a5;font-size:.9rem;margin-bottom:14px}
</style>
<div class="fix"><label>Name or short text <textarea id="txt" maxlength="60" rows="2">Olivia</textarea></label>
<label>Lettering <select id="font"><option value="700 200px 'Segoe Script', 'Snell Roundhand', 'Brush Script MT', cursive">Handwritten</option><option value="400 200px 'Brush Script MT', 'Snell Roundhand', 'Segoe Script', cursive">Brush script</option><option value="900 200px Arial, Helvetica, sans-serif">Bold sans</option><option value="700 200px Georgia, serif">Bold serif</option><option value="400 200px Impact, 'Arial Narrow Bold', sans-serif">Tall poster</option></select></label>
<label>Letter spacing: slide left until the letters touch <input type="range" id="sp" min="-60" max="40" value="0"></label></div>
<canvas id="view" width="10" height="10" role="img" aria-label="Name decal preview"></canvas><p class="cap" id="cap" aria-live="polite"></p>
<div class="fix">
<label>Finished width in inches: <input type="number" id="win" min="1" max="48" step=".1" value="5"></label>
<label>Backing border in inches (0 for none): <input type="number" id="off" min="0" max="1" step=".01" value=".16"></label>
<label><input type="checkbox" id="solid" checked> Solid backing, with no holes inside the letters</label>
<label>Letter color <input type="color" id="c1" value="#1f4e8c"> Backing color <input type="color" id="c2" value="#ffffff"></label>
<button id="svg">Download SVG</button><button id="dxf">DXF, letters</button><button id="dxf2">DXF, backing</button></div>
<h2>How to use it</h2>
<ol><li>Type the name. In the handwritten styles most letters join by themselves.</li><li>Look at the line under the preview. It counts the separate pieces in the letters and in the backing.</li><li>If the letters are in several pieces, slide the spacing left until they touch. An i, a j or an accent keeps its own dot.</li><li>Set the finished width and the border, then download.</li><li><b>Cricut:</b> upload the SVG to Design Space and add it to your canvas. The two colors arrive as two layers, already lined up.</li><li><b>Silhouette Studio Basic Edition:</b> open the two DXF files. Both are drawn at the same scale, so do not resize one without the other.</li></ol>
<p>Lettering comes from the fonts on your own device, so the same style can look a little different on another computer. Check the size after you open the file.</p>
<h2>Why the letters have to be joined</h2><p>Type a script name straight into a design program and each letter can be its own shape. Where two letters overlap, the blade cuts through both of them, and the name comes apart when you peel it. The usual fix is Weld. Here the overlaps are merged before the file is saved, so there is nothing to weld.</p>
<h2>What the backing layer does</h2><ul><li><b>Easier to read.</b> A light border keeps dark letters visible on a dark bottle, laptop or car window.</li><li><b>Easier to place.</b> The backing is often one piece even when the letters are not, so it works as a guide for the rest.</li><li><b>Works alone too.</b> Set the border to 0 for a plain one-color decal.</li></ul>
<h2>Putting two layers together</h2><ol><li>Cut each color from its own sheet and weed both.</li><li>Stick the backing down first and rub it firmly.</li><li>Pick up the letters with transfer tape, line them up inside the border, and press from the middle outward.</li><li>Peel the tape back low and slow.</li></ol>
<h2>Which vinyl?</h2><ul><li><b>Permanent vinyl</b> for bottles, mugs and anything that gets washed. Follow the vinyl maker's advice on washing and curing.</li><li><b>Removable vinyl</b> for walls and things you want to change later.</li><li><b>Iron-on</b> for shirts and bags. Turn on Mirror before you cut.</li></ul>
<p>First time using the machine? Start with <a href="../first-cricut-project/">your first Cricut project</a>. Painting the name instead of sticking it? Use the <a href="../stencil-svg-for-cricut/">stencil maker</a>. Want to cut a drawing, a logo or a photo? <a href="../">CutPath</a> turns the picture into layers.</p>
<script>
(function(){
const $=id=>document.getElementById(id),MAX=900;let res=null,timer=0;
function ink(){
  const T=$('txt').value.split('\n').map(l=>l.trim()).filter(Boolean);if(!T.length)return null;
  const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),f=$('font').value;g.font=f;
  // each letter is placed by hand so the spacing works in every browser and script letters still overlap
  const sp=+$('sp').value,R=[];let y=0;
  T.forEach((l,i)=>{const m=g.measureText(l);if(i)y+=R[i-1].d+30+m.actualBoundingBoxAscent;const ch=[...l],at=ch.map((_,k)=>g.measureText(ch.slice(0,k).join('')).width+k*sp),w=g.measureText(l).width+(ch.length-1)*sp;R.push({l,ch,at,w,y,a:m.actualBoundingBoxAscent,d:m.actualBoundingBoxDescent,o:Math.max(0,m.actualBoundingBoxLeft)+40})});
  const W0=Math.max(...R.map(r=>r.w))+400,H0=R[R.length-1].y+R[R.length-1].d+R[0].a+200;c.width=Math.ceil(W0);c.height=Math.ceil(H0);
  const draw=(k,ox,oy)=>{g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.fillStyle='#000';g.font=f;g.setTransform(k,0,0,k,ox,oy);for(const r of R){const x=-r.w/2;sp?r.ch.forEach((q,i)=>g.fillText(q,x+r.at[i],r.y)):g.fillText(r.l,x,r.y)}};
  const box=()=>{const d=g.getImageData(0,0,c.width,c.height).data;let x0=c.width,x1=-1,y0=c.height,y1=-1;for(let i=0,p=0;i<d.length;i+=4,p++)if(d[i]<250){const x=p%c.width,y=(p-x)/c.width;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return x1<0?null:{x0,x1,y0,y1}};
  const X=c.width/2,Y=R[0].a+100;draw(1,X,Y);const b=box();if(!b)return null;
  const w=b.x1-b.x0+1,h=b.y1-b.y0+1,k=Math.min(MAX/w,MAX/h,4),want=+$('win').value||5,off=Math.max(0,+$('off').value||0);
  // the finished width includes the border on both sides
  const inch=w*k/Math.max(.2,want-2*off),pad=Math.ceil(off*inch)+12;c.width=Math.ceil(w*k)+2*pad;c.height=Math.ceil(h*k)+2*pad;if(c.width*c.height>9e6)return{big:1};
  draw(k,pad+(X-b.x0)*k,pad+(Y-b.y0)*k);
  const W=c.width,H=c.height,d=g.getImageData(0,0,W,H).data,F=new Float32Array(W*H);for(let i=0;i<F.length;i++)F[i]=d[4*i]/255;return{F,W,H,inch,off};
}
// exact squared distance to the nearest inked pixel, columns then rows
function dist(F,W,H){
  const D=new Float64Array(W*H),n=Math.max(W,H),f=new Float64Array(n),v=new Int32Array(n),z=new Float64Array(n+1),INF=1e12;for(let i=0;i<D.length;i++)D[i]=F[i]<.5?0:INF;
  const pass=(at,m)=>{for(let q=0;q<m;q++)f[q]=D[at(q)];let k=0;v[0]=0;z[0]=-INF;z[1]=INF;for(let q=1;q<m;q++){let s;for(;;){const p=v[k];s=(f[q]+q*q-f[p]-p*p)/(2*q-2*p);if(s<=z[k]&&k>0)k--;else break}k++;v[k]=q;z[k]=s;z[k+1]=INF}k=0;for(let q=0;q<m;q++){while(z[k+1]<q)k++;D[at(q)]=(q-v[k])**2+f[v[k]]}};
  for(let x=0;x<W;x++)pass(q=>q*W+x,H);for(let y=0;y<H;y++)pass(q=>y*W+q,W);return D;
}
function clean(F,W,H,solid){
  const tiny=W*H*.00003,D=label(F,W,H,true),sm=new Set(D.S.filter(c=>c.n<tiny).map(c=>c.id));if(sm.size)for(let i=0;i<F.length;i++)if(sm.has(D.L[i]))F[i]=1;
  const R=label(F,W,H,false),fill=new Set(R.S.filter(c=>c.id!==R.L[0]&&(solid||c.n<tiny)).map(c=>c.id));if(fill.size)for(let i=0;i<F.length;i++)if(fill.has(R.L[i]))F[i]=0;
  return{n:D.S.length-sm.size,loops:trace(F,W,H)};
}
function build(o){
  const{F,W,H,inch,off}=o,a=clean(F,W,H,false);if(!a.loops.length)return null;let b=null;
  if(off>0){const D=dist(F,W,H),r=off*inch,B=new Float32Array(W*H);for(let i=0;i<B.length;i++)B[i]=Math.min(1,Math.max(0,.5+(Math.sqrt(D[i])-r)/2));b=clean(B,W,H,$('solid').checked)}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const l of(b||a).loops)for(const p of l){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
  // small rounding from the pixels is taken out here, so the width is the width that was typed
  const real=(x1-x0)/(+$('win').value||5);return{a,b,W,H,x0,y0,w:(x1-x0)/real,h:(y1-y0)/real,inch:real};
}
${LABEL}${TRACE}function run(){
  const o=ink();res=o&&!o.big?build(o):null;const v=$('view'),g=v.getContext('2d');$('svg').disabled=$('dxf').disabled=!res;$('dxf2').disabled=!(res&&res.b);
  if(!res){v.width=v.height=10;$('cap').textContent=o&&o.big?'That border is too wide for this size. Make it smaller.':'Type a name to start.';return}
  v.width=res.W;v.height=res.H;const fill=(L,c)=>{g.fillStyle=c;g.beginPath();for(const l of L){l.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+.5,p[1]+.5));g.closePath()}g.fill('evenodd');g.strokeStyle='#0003';g.stroke()};
  if(res.b)fill(res.b.loops,$('c2').value);fill(res.a.loops,$('c1').value);
  const pc=n=>n+' piece'+(n>1?'s':'');$('cap').textContent=res.w.toFixed(2)+' x '+res.h.toFixed(2)+' inches. Letters: '+pc(res.a.n)+'.'+(res.b?' Backing: '+pc(res.b.n)+'.':'');
}
const later=()=>{clearTimeout(timer);timer=setTimeout(run,120)};
const inches=L=>L.map(l=>l.map(p=>[(p[0]-res.x0)/res.inch,(p[1]-res.y0)/res.inch]));
function svgText(){const n=v=>+(v*100).toFixed(2),P=(L,c,id)=>'<path id="'+id+'" fill="'+c+'" fill-rule="evenodd" d="'+inches(L).map(l=>'M'+l.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z').join('')+'"/>';
  // two layers with the same color would be merged by some programs
  const c1=$('c1').value,c2=$('c2').value===c1?(c1==='#cccccc'?'#999999':'#cccccc'):$('c2').value;
  return'<svg xmlns="http://www.w3.org/2000/svg" width="'+res.w.toFixed(3)+'in" height="'+res.h.toFixed(3)+'in" viewBox="0 0 '+n(res.w)+' '+n(res.h)+'">'+(res.b?P(res.b.loops,c2,'backing'):'')+P(res.a.loops,c1,'letters')+'</svg>'}
function dxfText(back){const z=(...a)=>a.join('\n')+'\n';let o=z(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,1,0,'ENDSEC',0,'SECTION',2,'ENTITIES');
  for(const l of inches((back?res.b:res.a).loops)){o+=z(0,'POLYLINE',8,'0',66,1,10,'0.0',20,'0.0',30,'0.0',70,1);for(const p of l)o+=z(0,'VERTEX',8,'0',10,p[0].toFixed(5),20,(res.h-p[1]).toFixed(5),30,'0.0');o+=z(0,'SEQEND',8,'0')}return o+z(0,'ENDSEC',0,'EOF')}
function save(t,type,end){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type}));a.download=($('txt').value.trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'name')+end;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
const go=(id,f)=>$(id).onclick=()=>{clearTimeout(timer);run();if(res)f()};
go('svg',()=>save(svgText(),'image/svg+xml','-decal.svg'));go('dxf',()=>save(dxfText(false),'application/dxf','-letters.dxf'));go('dxf2',()=>{if(res.b)save(dxfText(true),'application/dxf','-backing.dxf')});
for(const k of['txt','font','sp','win','off','solid','c1','c2'])$(k).addEventListener('input',later);
window.decal={run,get res(){return res},svgText,dxfText};run();
})();
</script>`;
