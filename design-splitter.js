// Body of the free design splitter page. Used by build-pages.js.
// Outline tracing comes from the stencil maker, the ZIP writer from the main tool, so both stay in step.
const fs=require('fs'),path=require('path'),S=require('./stencil-maker.js'),M=fs.readFileSync(path.join(__dirname,'index.html'),'utf8').replace(/\r/g,'');
const grab=(T,a,b)=>{const i=T.indexOf(a),j=T.indexOf(b,i);if(i<0||j<=i)throw Error('source changed: '+a);return T.slice(i,j)};
const LABEL=grab(S,'// groups of touching pixels','function build('),TRACE=grab(S,'// outlines at the half-dark level','function run()');
const z0=M.indexOf('function makeZip('),z1=M.indexOf('\n}',z0);if(z0<0||z1<0)throw Error('makeZip moved');const ZIP=M.slice(z0,z1+2);
module.exports = String.raw`<p>Is the design bigger than your cutting mat? Drop it in, type the finished size, and get one cut file for each mat, with a little overlap so no wall or window shows through the seams. It is free, it does not use up your CutPath exports, and the picture stays on your device.</p>
<style>
.fix label[hidden]{display:none}.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix label{display:block;margin:9px 0}.fix input[type=number],.fix select{font:inherit;padding:7px 9px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit;max-width:100%}.fix input[type=number]{width:90px}.fix input[type=range]{width:100%;accent-color:#c6f432}
.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin:8px 8px 0 0}.fix button:disabled{opacity:.4;cursor:default}
#drop{border:2px dashed #3a414d;text-align:center}#drop.over{border-color:#c6f432}#drop input{max-width:100%}
#view{display:block;max-width:100%;margin:0 auto 6px;border-radius:10px;background:#e9e4d6}.cap{text-align:center;color:#8d96a5;font-size:.9rem;margin-bottom:14px}
</style>
<div class="fix" id="drop"><label>Drop an SVG, PNG or JPG here, or choose one: <input type="file" id="file" accept="image/*,.svg"></label></div>
<canvas id="view" width="10" height="10" role="img" aria-label="Preview of the design with the mat lines"></canvas><p class="cap" id="cap" aria-live="polite"></p>
<div class="fix">
<label>Finished width of the whole design, in inches: <input type="number" id="win" min="1" max="120" step=".25" value="30"></label>
<label>Mat <select id="mat"><option value="11.5x11.5">12 x 12 mat (cuts 11.5 x 11.5)</option><option value="11.5x23.5">12 x 24 mat (cuts 11.5 x 23.5)</option><option value="4.25x6.25">Joy mat, 4.5 x 6.5 (cuts 4.25 x 6.25)</option><option value="own">My own size</option></select></label>
<label id="own" hidden>Largest piece, in inches: <input type="number" id="pw" min="1" max="60" step=".25" value="11.5" aria-label="Piece width in inches"> x <input type="number" id="ph" min="1" max="60" step=".25" value="11.5" aria-label="Piece height in inches"></label>
<label>Overlap at each seam, in inches: <input type="number" id="ov" min="0" max="1" step=".05" value=".1"></label>
<label>Darkness cutoff: everything darker than this is cut <input type="range" id="thr" min="5" max="95" value="50"></label>
<label><input type="checkbox" id="inv"> Swap: cut the light parts instead</label>
<button id="svg" disabled>All pieces as SVG</button><button id="dxf" disabled>All pieces as DXF</button></div>
<h2>How to use it</h2>
<ol><li>Drop in the design. A solid dark shape on a plain or see-through background works best.</li><li>Type how wide the finished sign or decal should be. The height follows.</li><li>Pick your mat. The preview draws the seams and names the pieces A1, A2, B1 and so on, row by row.</li><li>Download the ZIP and unpack it. Each piece has its own file, and a short text file lists the size of each one.</li><li>Upload the pieces one at a time and check each size against that list before you cut. Never resize one piece alone, or it will not line up.</li></ol>
<p>This tool makes one color. For a design with several colors, split each color layer by itself at the same finished width. Split only layers that reach the same outer edges, because each file is measured by its own artwork.</p>
<h2>Do you need to split it at all?</h2>
<ul><li><b>A 12 x 24 mat</b> doubles the length you can cut on the full-size machines. Turning the design 90 degrees is sometimes enough.</li><li><b>Mat-free vinyl</b> made for the newer Cricut machines cuts much longer pieces, but still only about a foot wide.</li><li><b>Separate words or shapes</b> do not need this tool. Put each word on its own mat instead, and you get no seams.</li></ul>
<h2>Where the overlap goes</h2>
<p>Each piece carries a thin extra strip on its right and bottom edges. Stick the pieces in order, A1 first, and let the next one cover that strip. A tenth of an inch hides small mistakes. For iron-on, or for paint stencils, set the overlap to 0, because a double layer shows.</p>
<h2>Lining the pieces up</h2>
<ol><li>Print or sketch a small map from the preview, and mark each piece on its backing paper as it comes off the mat.</li><li>Draw a level line on the wall with painter's tape. Everything is measured from that line.</li><li>Tape all the pieces up dry first and step back.</li><li>Stick A1, then work across the row, then start the next row.</li></ol>
<p>Making a painted sign instead? Build the letters in the <a href="../stencil-svg-for-cricut/">stencil maker</a> first, then drop that SVG in here. Starting from a photo or a colored picture? <a href="../">CutPath</a> turns it into clean layers.</p>
<script>
(function(){
const $=id=>document.getElementById(id),MAX=2400,P=2;let src=null,name='design',res=null,timer=0;
${ZIP}
${LABEL}${TRACE}
function field(){
  const s=MAX/Math.max(src.w,src.h),w=Math.max(1,Math.round(src.w*s)),h=Math.max(1,Math.round(src.h*s)),c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true});
  c.width=w;c.height=h;g.fillStyle='#fff';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(src.img,0,0,w,h);
  const d=g.getImageData(0,0,w,h).data,F=new Float32Array(w*h),cut=+$('thr').value/100,inv=$('inv').checked;
  for(let i=0;i<F.length;i++){const v=(d[4*i]*.299+d[4*i+1]*.587+d[4*i+2]*.114)/255-cut+.5;F[i]=inv?1-v:v}
  const tiny=w*h*.000008,D=label(F,w,h,true),sm=new Set(D.S.filter(o=>o.n<tiny).map(o=>o.id));if(sm.size)for(let i=0;i<F.length;i++)if(sm.has(D.L[i]))F[i]=1;
  return{F,W:w,H:h};
}
function size(){const m=$('mat').value;$('own').hidden=m!=='own';const a=m==='own'?[+$('pw').value,+$('ph').value]:m.split('x').map(Number);return a.map(v=>v>=.5?v:11.5)}
function build(){
  const{F,W,H}=field();let x0=W,x1=-1,y0=H,y1=-1;for(let i=0;i<F.length;i++)if(F[i]<.5){const x=i%W,y=(i-x)/W;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<=x0||y1<=y0)return null;
  const bw=x1-x0+1,bh=y1-y0+1,win=Math.min(120,Math.max(.5,+$('win').value||30)),inch=bw/win,[mw,mh]=size(),ov=Math.min(Math.max(0,+$('ov').value||0),mw/3,mh/3);
  const n=(L,p)=>L<=p+1e-6?1:Math.ceil((L-ov)/(p-ov)-1e-6),cols=n(win,mw),rows=n(bh/inch,mh);if(cols*rows>120)return{many:cols*rows};
  // equal pieces, so the last mat never gets a thin sliver
  const pw=(win+(cols-1)*ov)/cols,ph=(bh/inch+(rows-1)*ov)/rows;
  const T=[];
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const a=x0+Math.round(c*(pw-ov)*inch),b=y0+Math.round(r*(ph-ov)*inch),w=Math.min(Math.floor(pw*inch+(c===cols-1?2:0)),x1+1-a),h=Math.min(Math.floor(ph*inch+(r===rows-1?2:0)),y1+1-b);if(w<1||h<1)continue;
    const w2=w+2*P,h2=h+2*P,G=new Float32Array(w2*h2).fill(1);for(let y=0;y<h;y++)for(let x=0;x<w;x++)G[(y+P)*w2+x+P]=F[(b+y)*W+a+x];
    const loops=trace(G,w2,h2);if(!loops.length)continue;
    let l=1e9,t=1e9,R=-1e9,B=-1e9;for(const k of loops)for(const p of k){l=Math.min(l,p[0]);R=Math.max(R,p[0]);t=Math.min(t,p[1]);B=Math.max(B,p[1])}
    T.push({id:String.fromCharCode(65+r%26)+(r>25?'x':'')+(c+1),w:(R-l)/inch,h:(B-t)/inch,at:[a-P,b-P],loops,in:loops.map(k=>k.map(p=>[(p[0]-l)/inch,(p[1]-t)/inch]))});
  }
  return{T,W,H,x0,y0,bw,bh,inch,win,high:bh/inch,cols,rows,pw,ph,ov};
}
function run(){
  if(!src){demo();return}
  res=build();const v=$('view'),g=v.getContext('2d'),ok=res&&res.T;$('svg').disabled=$('dxf').disabled=!ok;
  if(!ok){v.width=v.height=10;$('cap').textContent=res?'That makes '+res.many+' pieces. Use a bigger mat or a smaller design.':'No dark shapes found. Move the darkness cutoff, or tick Swap.';return}
  const{T,x0,y0,bw,bh,inch,cols,rows,pw,ph,ov}=res,k=Math.min(1,900/Math.max(bw,bh)),m=16,X=x=>(x-x0)*k+m,Y=y=>(y-y0)*k+m;v.width=Math.ceil(bw*k)+2*m;v.height=Math.ceil(bh*k)+2*m;
  g.fillStyle='#e9e4d6';g.fillRect(0,0,v.width,v.height);g.fillStyle='#22262d';for(const t of T){g.beginPath();for(const l of t.loops){l.forEach((p,i)=>g[i?'lineTo':'moveTo'](X(p[0]+t.at[0]+.5),Y(p[1]+t.at[1]+.5)));g.closePath()}g.fill('evenodd')}
  g.strokeStyle='#e0361f';g.lineWidth=2;g.setLineDash([9,6]);g.beginPath();for(let c=1;c<cols;c++){const x=X(x0+c*(pw-ov)*inch);g.moveTo(x,0);g.lineTo(x,v.height)}for(let r=1;r<rows;r++){const y=Y(y0+r*(ph-ov)*inch);g.moveTo(0,y);g.lineTo(v.width,y)}g.stroke();g.setLineDash([]);
  g.font='700 20px Arial';g.textBaseline='top';for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const id=String.fromCharCode(65+r%26)+(r>25?'x':'')+(c+1);if(!T.some(t=>t.id===id))continue;const x=X(x0+c*(pw-ov)*inch)+5,y=Y(y0+r*(ph-ov)*inch)+5;g.fillStyle='#fff';g.fillRect(x-2,y-2,g.measureText(id).width+4,22);g.fillStyle='#e0361f';g.fillText(id,x,y)}
  $('cap').textContent=(src.demo?'Sample shape. ':'')+res.win.toFixed(1)+' x '+res.high.toFixed(1)+' inches finished, in '+T.length+' piece'+(T.length>1?'s':'')+(T.length>1?', one per mat.':'. It fits on one mat.');
}
const f3=v=>v.toFixed(3);
function svgText(t){const n=v=>+(v*100).toFixed(2);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+f3(t.w)+'in" height="'+f3(t.h)+'in" viewBox="0 0 '+n(t.w)+' '+n(t.h)+'"><path id="'+t.id+'" fill="#222222" fill-rule="evenodd" d="'+t.in.map(l=>'M'+l.map(p=>n(p[0])+' '+n(p[1])).join('L')+'Z').join('')+'"/></svg>'}
function dxfText(t){const z=(...a)=>a.join('\n')+'\n';let o=z(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,1,0,'ENDSEC',0,'SECTION',2,'ENTITIES');
  for(const l of t.in){o+=z(0,'POLYLINE',8,'0',66,1,10,'0.0',20,'0.0',30,'0.0',70,1);for(const p of l)o+=z(0,'VERTEX',8,'0',10,p[0].toFixed(5),20,(t.h-p[1]).toFixed(5),30,'0.0');o+=z(0,'SEQEND',8,'0')}return o+z(0,'ENDSEC',0,'EOF')}
function files(ext){const r=res,note='Finished size: '+r.win.toFixed(2)+' x '+r.high.toFixed(2)+' inches\r\nOverlap: '+r.ov.toFixed(2)+' inches, on the right and bottom edge of each piece\r\nLetters are rows from the top, numbers go left to right.\r\nCheck each piece in your cutting software against this list (width x height):\r\n\r\n'+r.T.map(t=>t.id+': '+t.w.toFixed(2)+' x '+t.h.toFixed(2)+' inches').join('\r\n')+'\r\n';
  return[...r.T.map(t=>({name:name+'-'+t.id+'.'+ext,text:ext==='svg'?svgText(t):dxfText(t)})),{name:'piece-sizes.txt',text:note}]}
const go=ext=>$(ext).onclick=()=>{clearTimeout(timer);run();if(!res||!res.T)return;const a=document.createElement('a');a.href=URL.createObjectURL(makeZip(files(ext)));a.download=name+'-pieces-'+ext+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};go('svg');go('dxf');
const later=()=>{clearTimeout(timer);timer=setTimeout(run,150)};
function demo(){const c=document.createElement('canvas');c.width=1200;c.height=800;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,1200,800);g.fillStyle='#000';
  g.beginPath();g.moveTo(600,30);g.lineTo(1170,330);g.lineTo(1100,330);g.lineTo(1100,770);g.lineTo(100,770);g.lineTo(100,330);g.lineTo(30,330);g.closePath();g.fill();g.fillStyle='#fff';g.fillRect(520,480,160,291);for(const x of[230,800])g.fillRect(x,430,170,170);
  src={img:c,w:1200,h:800,demo:1};name='sample';run()}
function load(f){if(!f)return;const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>{src={img:i,w:i.naturalWidth||1000,h:i.naturalHeight||1000};name=f.name.replace(/\.[^.]+$/,'').replace(/[^A-Za-z0-9_-]+/g,'-').replace(/^-|-$/g,'')||'design';run()};i.onerror=()=>{URL.revokeObjectURL(u);$('cap').textContent='That file is not a picture this browser can open. Try an SVG, PNG or JPG.'};i.src=u}
for(const k of['win','mat','pw','ph','ov','thr','inv'])$(k).addEventListener('input',later);
$('file').onchange=e=>load(e.target.files[0]);const d=$('drop');
['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));['dragleave','drop'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.remove('over')}));
d.addEventListener('drop',e=>load(e.dataTransfer.files[0]));window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>e.preventDefault());
window.split={run,load,files,get res(){return res}};run();
})();
</script>`;
