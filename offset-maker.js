// Body of the free offset maker page. Used by build-pages.js.
// Tracing comes from the stencil maker and the distance map from the name decal maker, so they stay in step.
const fs=require('fs'),path=require('path'),S=require('./stencil-maker.js'),N=fs.readFileSync(path.join(__dirname,'name-decal.js'),'utf8').replace(/\r/g,'');
const grab=(T,a,b)=>{const i=T.indexOf(a),j=T.indexOf(b,i);if(i<0||j<=i)throw Error('source changed: '+a);return T.slice(i,j)};
const LABEL=grab(S,'// groups of touching pixels','function build('),TRACE=grab(S,'// outlines at the half-dark level','function run()');
const d0=N.indexOf('function dist('),d1=N.indexOf('\n}',d0);if(d0<0||d1<0)throw Error('dist moved');const DIST=N.slice(d0,d1+2);
module.exports = String.raw`<p>Drop in a picture and get an even border around it: a cut line for a sticker, a backing layer for a cake topper, or a shadow layer for vinyl. It runs in the browser, so it does not depend on which Design Space app you have. It is free, it does not use up your CutPath exports, and the picture stays on your device.</p>
<style>
.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix label{display:block;margin:9px 0}.fix input[type=number]{font:inherit;padding:7px 9px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit;width:90px}.fix input[type=range]{width:100%;accent-color:#c6f432}.fix input[type=color]{width:52px;height:32px;vertical-align:middle;border:1px solid #3a414d;border-radius:7px;background:none}
.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin:8px 8px 0 0}.fix button:disabled{opacity:.4;cursor:default}
#drop{border:2px dashed #3a414d;text-align:center}#drop.over{border-color:#c6f432}#drop input{max-width:100%}
#view{display:block;max-width:100%;max-height:70vh;margin:0 auto 6px;border-radius:10px;background:#5b6472}.cap{text-align:center;color:#8d96a5;font-size:.9rem;margin-bottom:14px}
</style>
<div class="fix" id="drop"><label>Drop a PNG, JPG or SVG here, or choose one: <input type="file" id="file" accept="image/*,.svg"></label></div>
<canvas id="view" width="10" height="10" role="img" aria-label="Preview of the picture with its border"></canvas><p class="cap" id="cap" aria-live="polite"></p>
<div class="fix">
<label>Width of the picture itself, in inches: <input type="number" id="win" min=".5" max="24" step=".1" value="3"></label>
<label>Border on every side, in inches: <input type="number" id="off" min="0" max="3" step=".01" value=".12"></label>
<label>Border color <input type="color" id="col" value="#ffffff"></label>
<label><input type="checkbox" id="solid" checked> Fill the openings inside the border</label>
<label id="tl">Background cleanup, for pictures without a see-through background <input type="range" id="thr" min="3" max="80" value="14"></label>
<button id="png" disabled>Sticker PNG</button><button id="svg" disabled>Border SVG</button><button id="dxf" disabled>Border DXF</button><button id="two" disabled>Two-layer SVG</button></div>
<h2>Which file do you need?</h2>
<ul><li><b>Sticker PNG:</b> your picture in full color on the border shape, with nothing around it. Upload it to Design Space as a Print Then Cut image, and the edge of the border is where it cuts.</li><li><b>Border SVG or DXF:</b> only the outer shape, for a backing layer in card or vinyl. DXF is for the free Silhouette Studio Basic Edition.</li><li><b>Two-layer SVG:</b> the border, with the solid shape of your picture on top. Use it for a two-color decal. Artwork with several colors needs <a href="../layered-svg-from-image/">one layer per color</a> instead.</li></ul>
<h2>How to use it</h2>
<ol><li>Drop in the picture. A PNG with a see-through background gives the cleanest edge. A plain, even background works too.</li><li>Type how wide the picture should be. The border is added on top of that, and the total size is shown under the preview.</li><li>Set the border. If the parts of your design are still separate, the line under the preview says how many pieces there are. Raise the border until it says 1.</li><li>Download, upload to your cutting software, and check that the size matches before you cut.</li></ol>
<h2>How wide should the border be?</h2>
<p>These are starting points, not rules. Test on scrap first.</p>
<ul><li><b>Stickers:</b> about 0.1 inch hides a cut that lands slightly off.</li><li><b>Layered vinyl or card:</b> 0.1 to 0.25 inch, so the back layer is easy to see.</li><li><b>Cake toppers and names:</b> enough to join every letter into one piece. For names, the free <a href="../name-decal-maker/">name decal maker</a> also joins the letters for you.</li></ul>
<h2>Offset tool missing in Design Space?</h2>
<p>Design Space has its own Offset button, on the top row between Edit and Align. Cricut's <a href="https://cricut.com/blog/offset-design-space/" rel="noopener">offset article</a>, written when the feature launched in 2021, gives these reasons for not seeing it. Menus may have moved since then.</p>
<ul><li><b>An old version.</b> It needs version 6.6 or higher on the desktop app.</li><li><b>An old computer.</b> Cricut lists Windows 10 (64-bit) or macOS 10.13 and up.</li><li><b>The old canvas.</b> Open the menu, then Settings, and set Canvas Style to New.</li><li><b>Nothing is selected.</b> Click the design on the canvas first.</li></ul>
<p>The article also says the Design Space offset stops at 1 inch, and that you cannot adjust a border after you press Apply. Here you can go up to 3 inches and change it as often as you like.</p>
<h2>Openings you did not want</h2>
<p>Gaps between parts of a design can leave small holes in the border. Keep "Fill the openings" ticked and they are closed for you. In Design Space, Cricut's answer is the Contour tool: select the layer, open Contour, and click the openings to remove them.</p>
<h2>If the border follows a box</h2>
<p>The background is still part of the picture. Raise the background cleanup until the box is gone. For a photo with a busy background, cut the subject out first. More in <a href="../cricut-cuts-square-around-image/">why Cricut cuts a square around your image</a>.</p>
<script>
(function(){
const $=id=>document.getElementById(id),MAX=1200,B=['png','svg','dxf','two'];let src=null,name='design',res=null,timer=0;
${LABEL}${TRACE}${DIST}
// drops specks, and fills holes: all of them when solid, else only tiny ones
function tidy(F,W,H,tiny,solid){
  const D=label(F,W,H,true),sm=new Set(D.S.filter(c=>c.n<tiny).map(c=>c.id));if(sm.size)for(let i=0;i<F.length;i++)if(sm.has(D.L[i]))F[i]=1;
  const R=label(F,W,H,false),fill=new Set(R.S.filter(c=>c.id!==R.L[0]&&(solid||c.n<tiny)).map(c=>c.id));if(fill.size)for(let i=0;i<F.length;i++)if(fill.has(R.L[i]))F[i]=0;
  return D.S.length-sm.size;
}
function build(){
  const win=Math.min(24,Math.max(.5,+$('win').value||3)),off=Math.min(3,Math.max(0,+$('off').value||0));
  // read the picture once to find the artwork, then draw it again with room for the border
  const s=MAX/Math.max(src.w,src.h),w=Math.max(1,Math.round(src.w*s)),h=Math.max(1,Math.round(src.h*s)),c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  c.width=w;c.height=h;g.imageSmoothingQuality='high';g.drawImage(src.img,0,0,w,h);const im=g.getImageData(0,0,w,h),d=im.data;let clear=0;for(let i=3;i<d.length;i+=4)if(d[i]<128)clear++;
  const seeThrough=clear>w*h*.005,A=new Float32Array(w*h);$('tl').hidden=seeThrough;
  if(seeThrough)for(let i=0;i<A.length;i++)A[i]=1-d[4*i+3]/255;
  else{ // background color: the middle value along the outer edge
    const E=[[],[],[]];for(let x=0;x<w;x++)for(const y of[0,h-1])for(let k=0;k<3;k++)E[k].push(d[4*(y*w+x)+k]);for(let y=0;y<h;y++)for(const x of[0,w-1])for(let k=0;k<3;k++)E[k].push(d[4*(y*w+x)+k]);
    const m=E.map(a=>a.sort((p,q)=>p-q)[a.length>>1]),t=+$('thr').value/100*255;for(let i=0;i<A.length;i++)A[i]=1-Math.min(1,Math.hypot(d[4*i]-m[0],d[4*i+1]-m[1],d[4*i+2]-m[2])/(2*t));
  }
  let x0=w,x1=-1,y0=h,y1=-1;const pre=label(A,w,h,true),tiny=w*h*.00003,big=new Set(pre.S.filter(o=>o.n>=tiny).map(o=>o.id));
  for(const o of pre.S)if(big.has(o.id)){x0=Math.min(x0,o.x0);x1=Math.max(x1,o.x1);y0=Math.min(y0,o.y0);y1=Math.max(y1,o.y1)}
  if(x1<=x0||y1<=y0)return null;
  const bw=x1-x0+1,bh=y1-y0+1,inch=bw/win,o=off*inch,P=Math.ceil(o)+6,W=bw+2*P,H=bh+2*P;if(W*H>9e6)return{big:1};
  const F=new Float32Array(W*H).fill(1);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)F[(y+P)*W+x+P]=A[(y+y0)*w+x+x0];
  tidy(F,W,H,tiny,false);const art=trace(F,W,H),D=dist(F,W,H),G=new Float32Array(W*H);
  for(let i=0;i<G.length;i++)G[i]=o?Math.min(1,Math.max(0,(Math.sqrt(D[i])-o)/2+.25)):F[i];
  const n=tidy(G,W,H,tiny,$('solid').checked),loops=trace(G,W,H);if(!loops.length)return null;
  // full color picture without its background; inside areas keep their color
  const Q=label(F,W,H,false),pic=document.createElement('canvas');pic.width=W;pic.height=H;const pg=pic.getContext('2d'),out=pg.createImageData(W,H);
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const i=(y+P)*W+x+P,j=(y+y0)*w+x+x0;if(!seeThrough&&Q.L[i]===Q.L[0])continue;for(let k=0;k<4;k++)out.data[4*i+k]=d[4*j+k]}
  pg.putImageData(out,0,0);
  let l=1e9,t=1e9,r=-1e9,b=-1e9;for(const k of loops)for(const p of k){l=Math.min(l,p[0]);r=Math.max(r,p[0]);t=Math.min(t,p[1]);b=Math.max(b,p[1])}
  return{W,H,art,loops,pic,n,inch,l,t,w:(r-l)/inch,h:(b-t)/inch,off};
}
function path(g,L){g.beginPath();for(const l of L){l.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+.5,p[1]+.5));g.closePath()}}
function paint(){const c=document.createElement('canvas');c.width=res.W;c.height=res.H;const g=c.getContext('2d');g.fillStyle=$('col').value;path(g,res.loops);g.fill('evenodd');g.drawImage(res.pic,0,0);return c}
function run(){
  if(!src){demo();return}
  res=build();const v=$('view'),g=v.getContext('2d'),ok=res&&res.loops;for(const b of B)$(b).disabled=!ok;
  if(!ok){v.width=v.height=10;$('cap').textContent=res?'That border is very large for this picture. Make the picture wider or the border smaller.':'No artwork found. Move the background cleanup slider.';return}
  v.width=res.W;v.height=res.H;g.drawImage(paint(),0,0);path(g,res.loops);g.strokeStyle='#e0361f';g.lineWidth=Math.max(2,res.W/400);g.setLineDash([12,8]);g.stroke();
  $('cap').textContent=(src.demo?'Sample picture. ':'')+res.w.toFixed(2)+' x '+res.h.toFixed(2)+' inches with the border, '+res.n+' piece'+(res.n>1?'s':'')+'. The dashed line is the cut.';
}
const inches=L=>L.map(l=>l.map(p=>[(p[0]-res.l)/res.inch,(p[1]-res.t)/res.inch]));
function svgText(two){const n=v=>+(v*100).toFixed(2),P=(L,c,id)=>'<path id="'+id+'" fill="'+c+'" fill-rule="evenodd" d="'+inches(L).map(l=>'M'+l.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z').join('')+'"/>';
  return'<svg xmlns="http://www.w3.org/2000/svg" width="'+res.w.toFixed(3)+'in" height="'+res.h.toFixed(3)+'in" viewBox="0 0 '+n(res.w)+' '+n(res.h)+'">'+P(res.loops,two?'#c9ced6':'#222222','border')+(two?P(res.art,'#222222','picture'):'')+'</svg>'}
function dxfText(){const z=(...a)=>a.join('\n')+'\n';let o=z(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,1,0,'ENDSEC',0,'SECTION',2,'ENTITIES');
  for(const l of inches(res.loops)){o+=z(0,'POLYLINE',8,'0',66,1,10,'0.0',20,'0.0',30,'0.0',70,1);for(const p of l)o+=z(0,'VERTEX',8,'0',10,p[0].toFixed(5),20,(res.h-p[1]).toFixed(5),30,'0.0');o+=z(0,'SEQEND',8,'0')}return o+z(0,'ENDSEC',0,'EOF')}
function stickerCanvas(){const p=paint(),x=Math.floor(res.l),y=Math.floor(res.t),c=document.createElement('canvas');c.width=Math.ceil(res.w*res.inch)+1;c.height=Math.ceil(res.h*res.inch)+1;c.getContext('2d').drawImage(p,-x,-y);return c}
const save=(b,end)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name+'-'+end;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
const on=(id,f)=>$(id).onclick=()=>{clearTimeout(timer);run();if(res&&res.loops)f()};
on('svg',()=>save(new Blob([svgText()],{type:'image/svg+xml'}),'border.svg'));on('two',()=>save(new Blob([svgText(true)],{type:'image/svg+xml'}),'two-layer.svg'));on('dxf',()=>save(new Blob([dxfText()],{type:'application/dxf'}),'border.dxf'));on('png',()=>stickerCanvas().toBlob(b=>save(b,'sticker.png')));
const later=()=>{clearTimeout(timer);timer=setTimeout(run,150)};
function demo(){const c=document.createElement('canvas');c.width=900;c.height=700;const g=c.getContext('2d');
  g.strokeStyle='#2f7d4f';g.lineWidth=26;g.beginPath();g.moveTo(450,330);g.quadraticCurveTo(470,520,440,680);g.stroke();g.fillStyle='#2f7d4f';g.beginPath();g.ellipse(560,560,95,38,-.5,0,7);g.fill();
  g.fillStyle='#e8567c';for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.ellipse(450+150*Math.cos(a),215+130*Math.sin(a),82,52,a,0,7);g.fill()}g.fillStyle='#f6c445';g.beginPath();g.arc(450,215,78,0,7);g.fill();
  src={img:c,w:900,h:700,demo:1};name='sample';run()}
function load(f){if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{src={img:i,w:i.naturalWidth||1000,h:i.naturalHeight||1000};name=f.name.replace(/\.[^.]+$/,'').replace(/[^A-Za-z0-9_-]+/g,'-').replace(/^-|-$/g,'')||'design';run()};i.onerror=()=>{URL.revokeObjectURL(u);$('cap').textContent='That file is not a picture this browser can open. Try a PNG, JPG or SVG.'};i.src=u}
for(const k of['win','off','col','solid','thr'])$(k).addEventListener('input',later);
$('file').onchange=e=>load(e.target.files[0]);const d=$('drop');
['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.remove('over')}));
d.addEventListener('drop',e=>load(e.dataTransfer.files[0]));window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>e.preventDefault());
window.offset={run,svgText,dxfText,stickerCanvas,setImage:(img,w,h)=>{src={img,w,h};name='test';run()},get res(){return res}};run();
})();
</script>`;
