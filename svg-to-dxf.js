// Body of the free SVG to DXF page. Used by build-pages.js.
module.exports = String.raw`<p>Bought an SVG and Silhouette Studio Basic Edition will not open it? Drop it in here and save it as a DXF, which Basic Edition does open. It is free, it does not use up your CutPath exports, and the file stays on your device.</p>
<style>
.drop{display:block;border:2px dashed #3a414d;border-radius:14px;padding:34px 18px;text-align:center;cursor:pointer;margin:22px 0;background:#14171c}.drop.over,.drop:focus-within{border-color:#c6f432}.drop input{position:absolute;opacity:0;width:1px;height:1px}
#out{margin:20px 0}#out canvas{display:block;max-width:100%;margin:0 auto 6px;background:#fff;border-radius:10px}
.cap{text-align:center;color:#8d96a5;font-size:.88rem;margin-bottom:14px}
.ck{border-left:4px solid #c6f432;background:#14171c;padding:11px 14px;margin:8px 0;border-radius:0 8px 8px 0}.ck.bad{border-color:#ff6b5e}.ck.warn{border-color:#ffc24b}.ck b{display:block}
.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix input[type=number]{width:90px;font:inherit;padding:7px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit}.fix label{display:block;margin:8px 0}.fix i{display:inline-block;width:15px;height:15px;border-radius:4px;border:1px solid #8d96a5;vertical-align:-2px;margin:0 6px}.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin-top:8px}
</style>
<label class="drop" id="drop"><input type="file" id="file" accept=".svg,image/svg+xml"><b>Drop an SVG here, or click to choose one</b></label>
<div id="out" aria-live="polite"></div>
<h2>Open the DXF in Silhouette Studio</h2>
<ol><li>If the SVG came in a zip file, unzip it first, then drop the SVG above.</li><li>Check the pink lines in the preview. Those are the lines the blade will follow.</li><li>Type the finished width and download the DXF.</li><li>In Silhouette Studio, choose File, then Open, and pick the DXF.</li><li>Select everything and read the width. If it is not what you typed, type it again there with the proportions locked.</li></ol>
<h2>Check your shop download first</h2><p>Many SVG bundles already include a DXF in the same zip. If yours does, use that one. You only need this page when the DXF is missing or will not open.</p>
<h2>What changes in a DXF</h2><ul><li><b>No fill colors.</b> A DXF holds lines, so the design opens as outlines. Untick colors above to save one color at a time, one file per sheet of vinyl.</li><li><b>Curves become short straight lines.</b> They are kept to a tiny fraction of the design's size, so they look smooth, but a DXF has more points to edit than the SVG.</li><li><b>Overlapping shapes stay overlapping.</b> Nothing is welded. If letters overlap, weld them in Silhouette Studio before you cut.</li><li><b>Text has to be shapes already.</b> Live text, pictures, clipping and masks do not carry over, and the page warns you when it finds them.</li></ul>
<h2>Only have a PNG or JPG?</h2><p>A picture has no cut lines to convert. <a href="../">CutPath</a> traces it first, then saves a DXF or SVG at the size you set. More in <a href="../png-to-dxf-for-silhouette/">PNG to DXF for Silhouette</a>.</p>
<script>
(function(){
const $=id=>document.getElementById(id),out=$('out');
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const add=(kind,head,text)=>{const d=el('div','ck '+kind);d.append(el('b','',head),el('span','',text));out.append(d)};
const IN={in:1,cm:1/2.54,mm:1/25.4,pt:1/72,pc:1/6,px:1/96};
const num=(e,a)=>{try{return e[a].baseVal.value}catch(x){return 0}};
// path text to segments: [['M',x,y],['L',x,y],['C',x1,y1,x2,y2,x,y],['Z']]
function parse(d){
  const S=[],N={M:2,L:2,H:1,V:1,C:6,S:4,Q:4,T:2,A:7,Z:0};let i=0,x=0,y=0,sx=0,sy=0,px=0,py=0,prev='',cmd='';
  const ws=()=>{while(i<d.length&&/[\s,]/.test(d[i]))i++};
  const n=()=>{ws();const m=/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/.exec(d.slice(i,i+40));if(!m)return NaN;i+=m[0].length;return +m[0]};
  const flag=()=>{ws();const c=d[i];if(c!=='0'&&c!=='1')return NaN;i++;return +c};
  for(;;){
    ws();if(i>=d.length)break;
    if(/[a-zA-Z]/.test(d[i]))cmd=d[i++];else if(!cmd||/z/i.test(cmd))break;
    const C=cmd.toUpperCase(),r=cmd!==C;if(!(C in N))break;
    if(C==='Z'){S.push(['Z']);x=sx;y=sy;prev='Z';continue}
    const a=[];for(let k=0;k<N[C];k++)a.push(C==='A'&&(k===3||k===4)?flag():n());
    if(a.some(isNaN))break;
    const ox=r?x:0,oy=r?y:0;
    if(prev==='Z'&&C!=='M')S.push(['M',x,y]);
    if(C==='M'){x=a[0]+ox;y=a[1]+oy;sx=x;sy=y;S.push(['M',x,y]);cmd=r?'l':'L'}
    else if(C==='L'){x=a[0]+ox;y=a[1]+oy;S.push(['L',x,y])}
    else if(C==='H'){x=a[0]+ox;S.push(['L',x,y])}
    else if(C==='V'){y=a[0]+oy;S.push(['L',x,y])}
    else if(C==='C'||C==='S'){
      let x1,y1,q=a;
      if(C==='C'){x1=a[0]+ox;y1=a[1]+oy;q=a.slice(2)}else{const s=prev==='C'||prev==='S';x1=s?2*x-px:x;y1=s?2*y-py:y}
      px=q[0]+ox;py=q[1]+oy;x=q[2]+ox;y=q[3]+oy;S.push(['C',x1,y1,px,py,x,y]);
    }else if(C==='Q'||C==='T'){
      let q=a;if(C==='Q'){px=a[0]+ox;py=a[1]+oy;q=a.slice(2)}else{const s=prev==='Q'||prev==='T';px=s?2*x-px:x;py=s?2*y-py:y}
      const X=q[0]+ox,Y=q[1]+oy;S.push(['C',x+2/3*(px-x),y+2/3*(py-y),X+2/3*(px-X),Y+2/3*(py-Y),X,Y]);x=X;y=Y;
    }else{const X=a[5]+ox,Y=a[6]+oy;arc(S,x,y,Math.abs(a[0]),Math.abs(a[1]),a[2]*Math.PI/180,a[3],a[4],X,Y);x=X;y=Y}
    prev=C;
  }
  return S;
}
function arc(S,x1,y1,rx,ry,phi,la,sw,x2,y2){
  if(x1===x2&&y1===y2)return;if(!rx||!ry){S.push(['L',x2,y2]);return}
  const c=Math.cos(phi),s=Math.sin(phi),dx=(x1-x2)/2,dy=(y1-y2)/2,u=c*dx+s*dy,v=c*dy-s*dx,l=u*u/(rx*rx)+v*v/(ry*ry);
  if(l>1){rx*=Math.sqrt(l);ry*=Math.sqrt(l)}
  const den=rx*rx*v*v+ry*ry*u*u,k=(la===sw?-1:1)*Math.sqrt(Math.max(0,(rx*rx*ry*ry-den)/den)),cx=k*rx*v/ry,cy=-k*ry*u/rx;
  const X=c*cx-s*cy+(x1+x2)/2,Y=s*cx+c*cy+(y1+y2)/2,t1=Math.atan2((v-cy)/ry,(u-cx)/rx);let dt=Math.atan2((-v-cy)/ry,(-u-cx)/rx)-t1;
  if(sw&&dt<0)dt+=2*Math.PI;if(!sw&&dt>0)dt-=2*Math.PI;
  const m=Math.max(1,Math.ceil(Math.abs(dt)/(Math.PI/2)-1e-9)),h=dt/m,q=4/3*Math.tan(h/4);
  const P=(a,b)=>[X+rx*a*c-ry*b*s,Y+rx*a*s+ry*b*c];
  for(let j=0;j<m;j++){const a=t1+j*h,b=a+h,p=P(Math.cos(a)-q*Math.sin(a),Math.sin(a)+q*Math.cos(a)),w=P(Math.cos(b)+q*Math.sin(b),Math.sin(b)-q*Math.cos(b)),e=j===m-1?[x2,y2]:P(Math.cos(b),Math.sin(b));S.push(['C',...p,...w,...e])}
}
function shapeD(e){
  const t=e.localName;
  if(t==='path')return e.getAttribute('d')||'';
  if(t==='line')return 'M'+num(e,'x1')+' '+num(e,'y1')+'L'+num(e,'x2')+' '+num(e,'y2');
  if(t==='polygon'||t==='polyline'){const p=(e.getAttribute('points')||'').trim();return p?'M'+p+(t==='polygon'?'Z':''):''}
  if(t==='rect'){
    const x=num(e,'x'),y=num(e,'y'),w=num(e,'width'),h=num(e,'height');if(!(w>0&&h>0))return '';
    let a=num(e,'rx'),b=num(e,'ry');if(!e.hasAttribute('ry'))b=a;if(!e.hasAttribute('rx'))a=b;a=Math.min(a,w/2);b=Math.min(b,h/2);
    if(!a||!b)return 'M'+x+' '+y+'h'+w+'v'+h+'h'+-w+'z';
    const q=(X,Y)=>'a'+a+' '+b+' 0 0 1 '+X+' '+Y;
    return 'M'+(x+a)+' '+y+'h'+(w-2*a)+q(a,b)+'v'+(h-2*b)+q(-a,b)+'h'+(2*a-w)+q(-a,-b)+'v'+(2*b-h)+q(a,-b)+'z';
  }
  const x=num(e,'cx'),y=num(e,'cy'),a=t==='circle'?num(e,'r'):num(e,'rx'),b=t==='circle'?a:num(e,'ry');
  return a>0&&b>0?'M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 1 '+2*a+' 0a'+a+' '+b+' 0 1 1 '+-2*a+' 0z':'';
}
const hex=c=>{const m=/rgba?\(([^)]+)\)/.exec(c);if(!m)return null;const v=m[1].split(/[\s,\/]+/).map(Number);if(v.length>3&&v[3]===0)return null;return '#'+v.slice(0,3).map(n=>Math.round(n).toString(16).padStart(2,'0')).join('')};
// read the file inside a frame that is not allowed to run scripts or load anything
async function read(text){
  const doc=new DOMParser().parseFromString(text,'image/svg+xml');
  if(doc.querySelector('parsererror')||doc.documentElement.localName!=='svg')return null;
  const f=el('iframe');f.setAttribute('sandbox','allow-same-origin');f.style.cssText='position:fixed;left:-9999px;top:0;width:1000px;height:1000px;border:0';
  f.srcdoc='<!DOCTYPE html><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><body>';
  await new Promise(r=>{f.onload=r;document.body.append(f)});
  try{
    const D=f.contentDocument,w=f.contentWindow,svg=D.importNode(doc.documentElement,true),all=t=>[...svg.getElementsByTagNameNS('*',t)];
    const info={w:svg.getAttribute('width')||'',vb:(svg.getAttribute('viewBox')||'').trim().split(/[\s,]+/).map(Number)};
    const count={text:all('text').length,image:all('image').length,clip:all('clipPath').length+all('mask').length};
    svg.setAttribute('width','1000');svg.setAttribute('height','1000');svg.style.display='block';D.body.append(svg);
    for(let pass=0;pass<6;pass++){
      const us=all('use');if(!us.length||us.length>5000)break;
      for(const u of us){
        const id=(u.getAttribute('href')||u.getAttributeNS('http://www.w3.org/1999/xlink','href')||'').replace(/^#/,''),t=id&&all('*').find(e=>e.id===id);
        const g=D.createElementNS('http://www.w3.org/2000/svg','g');
        for(const a of ['fill','stroke','style','class','display'])if(u.hasAttribute(a))g.setAttribute(a,u.getAttribute(a));
        g.setAttribute('transform',(u.getAttribute('transform')||'')+' translate('+num(u,'x')+' '+num(u,'y')+')');
        if(t&&!t.contains(u)){if(t.localName==='symbol'){for(const k of t.children)g.append(k.cloneNode(true))}else{const k=t.cloneNode(true);k.removeAttribute('id');g.append(k)}}
        u.replaceWith(g);
      }
    }
    const base=svg.getScreenCTM().inverse(),shapes=[];
    for(const e of ['path','rect','circle','ellipse','polygon','polyline','line'].flatMap(all)){
      if(e.closest('defs,clipPath,mask,pattern,symbol,marker'))continue;
      const cs=w.getComputedStyle(e),m0=e.getScreenCTM();if(cs.visibility!=='visible'||!m0)continue;
      let hide=false;for(let n=e;n&&n!==D.body;n=n.parentNode)if(w.getComputedStyle(n).display==='none')hide=true;if(hide)continue;
      const line=e.localName==='line',fill=line?null:/^url/.test(cs.fill)?'#808080':hex(cs.fill),stroke=/^url/.test(cs.stroke)?'#808080':hex(cs.stroke),color=fill||stroke;if(!color)continue;
      const m=base.multiply(m0),T=(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f];
      const segs=parse(shapeD(e)).map(s=>{const o=[s[0]];for(let i=1;i<s.length;i+=2)o.push(...T(s[i],s[i+1]));return o});
      if(segs.length)shapes.push({color,filled:!!fill,segs});
    }
    return {info,count,shapes};
  }finally{f.remove()}
}
function loops(shapes){
  let a=1/0,b=1/0,c=-1/0,d=-1/0;
  for(const s of shapes)for(const g of s.segs)for(let i=1;i<g.length;i+=2){a=Math.min(a,g[i]);c=Math.max(c,g[i]);b=Math.min(b,g[i+1]);d=Math.max(d,g[i+1])}
  const tol=Math.max(c-a,d-b)*.0002||1e-6,res=[];
  for(const s of shapes){
    let cur=null;
    const end=z=>{
      if(cur){const p=cur,f=p[0],l=p[p.length-1],same=Math.hypot(f[0]-l[0],f[1]-l[1])<=tol/10;if(same&&p.length>2)p.pop();
        if(p.length>1)res.push({color:s.color,closed:p.length>2&&(z||same||s.filled),pts:p})}
      cur=null;
    };
    for(const g of s.segs){
      if(g[0]==='M'){end(false);cur=[[g[1],g[2]]]}
      else if(g[0]==='Z')end(true);
      else if(cur&&g[0]==='L')cur.push([g[1],g[2]]);
      else if(cur){
        const p=cur[cur.length-1],[,x1,y1,x2,y2,x,y]=g,q=Math.max(Math.hypot(p[0]-2*x1+x2,p[1]-2*y1+y2),Math.hypot(x1-2*x2+x,y1-2*y2+y)),n=Math.min(200,Math.max(1,Math.ceil(Math.sqrt(.75*q/tol))));
        for(let i=1;i<=n;i++){const t=i/n,u=1-t,A=u*u*u,B=3*u*u*t,C=3*u*t*t,E=t*t*t;cur.push(i===n?[x,y]:[A*p[0]+B*x1+C*x2+E*x,A*p[1]+B*y1+C*y2+E*y])}
      }
    }
    end(false);
  }
  return res;
}
const box=L=>{let a=1/0,b=1/0,c=-1/0,d=-1/0;for(const l of L)for(const p of l.pts){a=Math.min(a,p[0]);c=Math.max(c,p[0]);b=Math.min(b,p[1]);d=Math.max(d,p[1])}return{x:a,y:b,w:c-a,h:d-b}};
// b is the box of the whole design, so separate color files still line up
function dxf(L,b,s){
  const names=[...new Set(L.map(l=>l.color))],nm=c=>'COLOR_'+c.slice(1).toUpperCase(),z=(...a)=>a.join('\n')+'\n';
  let o=z(0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1009',9,'$INSUNITS',70,1,0,'ENDSEC',0,'SECTION',2,'TABLES',0,'TABLE',2,'LAYER',70,names.length);
  names.forEach((c,i)=>{o+=z(0,'LAYER',2,nm(c),70,0,62,i%6+1,6,'CONTINUOUS')});
  o+=z(0,'ENDTAB',0,'ENDSEC',0,'SECTION',2,'ENTITIES');
  const parts=[o];
  for(const l of L){
    const n=nm(l.color);let q=z(0,'POLYLINE',8,n,66,1,10,'0.0',20,'0.0',30,'0.0',70,l.closed?1:0);
    for(const p of l.pts)q+=z(0,'VERTEX',8,n,10,((p[0]-b.x)*s).toFixed(5),20,((b.y+b.h-p[1])*s).toFixed(5),30,'0.0');
    parts.push(q+z(0,'SEQEND',8,n));
  }
  return parts.join('')+z(0,'ENDSEC',0,'EOF');
}
let job=0;
async function run(f){
  const me=++job;out.replaceChildren();if(!f)return;
  let r=null;try{r=await read(await f.text())}catch(e){}
  if(me!==job)return;
  if(!r){add('bad','This is not a readable SVG','The file is damaged, or it is another type that was renamed to .svg. If you picked a zip, unzip it first.');return}
  const L=loops(r.shapes),b=L.length?box(L):null,long=b?Math.max(b.w,b.h):0;
  if(r.count.text)add('bad',r.count.text+' piece'+(r.count.text>1?'s':'')+' of live text left out','A DXF cannot hold them as cut lines. Turn the text into shapes first: Path, Object to Path in Inkscape, or Type, Create Outlines in Illustrator.');
  if(r.count.image)add('bad','Picture inside the SVG left out','A picture has no cut lines. Trace the original picture with CutPath instead.');
  if(r.count.clip)add('warn','Clipping or mask ignored','Parts that were hidden may show up as lines. Compare the preview with your design.');
  if(!b||!(long>0)){add('bad','No cut lines found','There are no visible shapes in this file to convert.');return}
  const cv=el('canvas'),k=640/long,P=12;cv.width=Math.max(1,b.w*k)+2*P;cv.height=Math.max(1,b.h*k)+2*P;
  const cap=el('p','cap'),fx=el('div','fix'),lw=el('label','','Finished width in inches: '),n=el('input'),bt=el('button','','Download DXF'),cols=[...new Set(L.map(l=>l.color))],on=new Set(cols);
  const draw=()=>{const g=cv.getContext('2d');g.clearRect(0,0,cv.width,cv.height);g.strokeStyle='#e0218a';g.lineWidth=1.4;let pts=0,c=0;
    for(const l of L){if(!on.has(l.color))continue;c++;pts+=l.pts.length;g.beginPath();l.pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](P+(p[0]-b.x)*k,P+(p[1]-b.y)*k));if(l.closed)g.closePath();g.stroke()}
    cap.textContent=c.toLocaleString('en-US')+' cut line'+(c===1?'':'s')+', '+pts.toLocaleString('en-US')+' points';bt.disabled=!c};
  const m=/^\s*([\d.]+)\s*([a-z%]*)\s*$/i.exec(r.info.w),u=m?m[2].toLowerCase():'',vb=r.info.vb,vbw=vb.length===4&&vb[2]>0?vb[2]:0;
  const real=m&&+m[1]>0&&IN[u]&&u!=='px',px=m&&+m[1]>0&&(u===''||u==='px')?+m[1]:vbw;
  const page=real?+m[1]*IN[u]:px/96,unit=vbw?page/vbw:(real?IN[u]/(IN[u]*96):1/96);
  const guess=b.w*unit;
  n.type='number';n.min='.1';n.step='.01';n.id='win';n.value=guess>=.1?+guess.toFixed(2):6;lw.append(n);
  fx.append(lw,el('p','',real?'This is the size stated in the file.':'The file gives no size in inches, so this is a guess at 96 units per inch. Type the width you want.'));
  if(cols.length>1&&cols.length<=24){fx.append(el('b','','Colors to include'));for(const c of cols){const l=el('label'),x=el('input'),i=el('i');x.type='checkbox';x.checked=true;i.style.background=c;x.onchange=()=>{x.checked?on.add(c):on.delete(c);draw()};l.append(x,i,c);fx.append(l)}}
  fx.append(bt);
  bt.onclick=()=>{const v=+n.value;if(!(v>0)||!b.w){n.focus();return}
    const a=el('a');a.href=URL.createObjectURL(new Blob([dxf(L.filter(l=>on.has(l.color)),b,v/b.w)],{type:'application/dxf'}));a.download=f.name.replace(/\.svg$/i,'')+(on.size<cols.length&&on.size===1?'-'+[...on][0].slice(1):'')+'.dxf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
  draw();out.append(cv,cap,fx);
}
const d=$('drop');$('file').onchange=e=>run(e.target.files[0]);
['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));
['dragleave','drop'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.remove('over')}));
d.addEventListener('drop',e=>run(e.dataTransfer.files[0]));
window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>e.preventDefault());
window.svgToDxf={run,read,loops,box,dxf,parse};
})();
</script>`;
