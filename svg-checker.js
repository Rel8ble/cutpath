// Body of the free SVG checker page. Used by build-pages.js.
module.exports = `<p>Drop in an SVG before you upload it. This free check shows the size it will open at, the layers inside, and anything Design Space is known to refuse. The file stays on your device.</p>
<style>
.drop{display:block;border:2px dashed #3a414d;border-radius:14px;padding:34px 18px;text-align:center;cursor:pointer;margin:22px 0;background:#14171c}.drop.over,.drop:focus-within{border-color:#c6f432}.drop input{position:absolute;opacity:0;width:1px;height:1px}
#out{margin:20px 0}#out img{display:block;max-width:100%;max-height:260px;margin:0 auto 16px;background:#fff;border-radius:10px;padding:10px}
.ck{border-left:4px solid #c6f432;background:#14171c;padding:11px 14px;margin:8px 0;border-radius:0 8px 8px 0}.ck.bad{border-color:#ff6b5e}.ck.warn{border-color:#ffc24b}.ck b{display:block}
.fix{background:#14171c;border-radius:12px;padding:16px;margin:16px 0}.fix input[type=number]{width:90px;font:inherit;padding:7px;border-radius:7px;border:1px solid #3a414d;background:#0c0e11;color:inherit}.fix label{display:block;margin:8px 0}.fix button{font:inherit;font-weight:700;background:#c6f432;color:#141a00;border:0;border-radius:9px;padding:11px 18px;cursor:pointer;margin-top:8px}
</style>
<label class="drop" id="drop"><input type="file" id="file" accept=".svg,image/svg+xml"><b>Drop an SVG here, or click to choose one</b></label>
<div id="out" aria-live="polite"></div>
<h2>What it looks for</h2>
<ul><li><b>Live text.</b> Letters that are still editable text have to be turned into shapes. In Inkscape that is Path, Object to Path. In Illustrator it is Type, Create Outlines.</li><li><b>Pattern fills.</b> Use a plain color instead.</li><li><b>Linked pictures.</b> The file only points at a picture stored somewhere else. Embed it, or upload the PNG itself.</li><li><b>Clipping paths and masks.</b> One shape hiding part of another. Merge or cut the shapes so only the visible part is left.</li><li><b>More than 5,000 paths.</b> Usually a busy photo trace. Trace again with fewer colors and fewer specks.</li><li><b>No real size.</b> A width without "in" makes each program guess. More in <a href="../svg-wrong-size-in-cricut-design-space/">why SVGs open at the wrong size</a>.</li></ul>
<p>The first five come from Cricut's own help page on unsupported files. A clean result means none of these problems were found. It does not test the file in Design Space itself.</p>
<h2>A picture inside an SVG is not a cut file</h2><p>Some SVG files are only a PNG in a wrapper. They open, but there are no separate shapes to cut. If the checker says so, get the original picture and <a href="../">trace it into real cut lines</a>.</p>
<script>
(function(){
const $=id=>document.getElementById(id),out=$('out'),NS='http://www.w3.org/2000/svg';
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e};
const add=(kind,head,text)=>{const d=el('div','ck '+kind);d.append(el('b','',head),el('span','',text));out.append(d)};
const IN={in:1,cm:1/2.54,mm:1/25.4,pt:1/72,pc:1/6};
const len=s=>{const m=/^\\s*([\\d.]+(?:e[-+]?\\d+)?)\\s*([a-z%]*)\\s*$/i.exec(s||'');return m?{n:+m[1],u:m[2].toLowerCase()}:null};
const r2=n=>+n.toFixed(2);
async function check(f){
  out.replaceChildren();
  if(!f)return;
  const text=await f.text(),doc=new DOMParser().parseFromString(text,'image/svg+xml'),svg=doc.documentElement;
  if(doc.querySelector('parsererror')||svg.localName!=='svg'){add('bad','This is not a readable SVG','The file is damaged, or it is another type that was renamed to .svg.');return}
  const all=t=>[...doc.getElementsByTagNameNS('*',t)];
  const shapes=['path','rect','circle','ellipse','polygon','polyline','line'].flatMap(all).filter(e=>!e.closest('defs,clipPath,mask,pattern,symbol'));
  const imgs=all('image'),texts=all('text'),href=e=>e.getAttribute('href')||e.getAttributeNS('http://www.w3.org/1999/xlink','href')||'';
  const linked=imgs.filter(e=>!/^data:/i.test(href(e)));
  const w=len(svg.getAttribute('width')),h=len(svg.getAttribute('height'));
  let vb=(svg.getAttribute('viewBox')||'').trim().split(/[\\s,]+/).map(Number);
  if(vb.length!==4||vb.some(isNaN)||vb[2]<=0||vb[3]<=0)vb=w&&h&&w.n>0&&h.n>0&&w.u!=='%'&&h.u!=='%'?[0,0,w.n*(IN[w.u]?IN[w.u]*96:1),h.n*(IN[h.u]?IN[h.u]*96:1)]:null;
  const sized=w&&IN[w.u]&&w.n>0;
  // picture of the file, shown through an image tag so nothing inside it can run
  let box=null;
  if(vb){
    const c=svg.cloneNode(true),k=900/Math.max(vb[2],vb[3]);c.setAttribute('viewBox',vb.join(' '));c.setAttribute('width',Math.max(1,vb[2]*k));c.setAttribute('height',Math.max(1,vb[3]*k));
    const im=new Image(),u=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)],{type:'image/svg+xml'}));
    im.alt='Preview of your SVG';
    const ok=await new Promise(r=>{im.onload=()=>r(true);im.onerror=()=>r(false);im.src=u});
    if(ok){out.append(im);try{
      const cv=el('canvas'),W=cv.width=Math.max(1,Math.round(vb[2]*k)),H=cv.height=Math.max(1,Math.round(vb[3]*k)),g=cv.getContext('2d');g.drawImage(im,0,0,W,H);
      const d=g.getImageData(0,0,W,H).data;let a=W,b=H,x=-1,y=-1;
      for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(d[(j*W+i)*4+3]>20){if(i<a)a=i;if(i>x)x=i;if(j<b)b=j;if(j>y)y=j}
      if(x>=0)box=[vb[0]+a/k,vb[1]+b/k,(x-a+1)/k,(y-b+1)/k];
    }catch(e){}}
  }
  const before=out.childElementCount;
  if(texts.length)add('bad',texts.length+' piece'+(texts.length>1?'s':'')+' of live text','Turn the text into shapes, then save again.');
  if(linked.length)add('bad',linked.length+' linked picture'+(linked.length>1?'s':''),'The picture is not inside the file. Embed it or upload the picture itself.');
  if(all('pattern').length)add('bad','Pattern fill','Replace it with a plain color.');
  if(all('clipPath').length)add('bad','Clipping path','Cut or merge the shapes so nothing is hidden behind a clip.');
  if(all('mask').length)add('bad','Mask','Remove the mask, or merge the shapes it hides.');
  if(shapes.length>5000)add('bad',shapes.length.toLocaleString('en-US')+' shapes','Over the 5,000 path limit. Simplify or trace again with fewer colors.');
  if(!shapes.length)add('bad','No cut shapes found',imgs.length?'This is a picture inside an SVG wrapper. Trace it to get lines a blade can follow.':'There is nothing in this file to cut.');
  else if(imgs.length>linked.length)add('warn','Contains a picture','A picture inside the SVG is not cut line by line. Trace it if it should be cut.');
  if(all('linearGradient').length+all('radialGradient').length)add('warn','Gradient color','Vinyl is one color per layer, so a plain fill is safer.');
  if(out.childElementCount===before)add('','No blocked features found','No live text, patterns, linked pictures, clips or masks, and it is under the path limit.');
  if(sized)add('','Real size: '+r2(w.n*IN[w.u])+' in wide','The page width is stated in real units.');
  else if(w&&w.n>0&&w.u!=='%')add('warn','No real size in the file','It says '+w.n+(w.u||' with no unit')+'. That is '+r2(w.n/72)+' in at 72 per inch, or '+r2(w.n/96)+' in at 96.');
  else add('warn','No width in the file','The program has to guess. Set the size below.');
  if(shapes.length&&box&&vb&&(box[2]/vb[2]<.97||box[3]/vb[3]<.97))add('warn','Blank space around the art','The art fills '+Math.round(box[2]/vb[2]*100)+'% of the page width and '+Math.round(box[3]/vb[3]*100)+'% of its height, so it can open smaller than you expect.');
  const cols=new Set(shapes.map(e=>{for(let n=e;n&&n.getAttribute;n=n.parentNode){const s=/(?:^|;)\\s*fill\\s*:\\s*([^;]+)/.exec(n.getAttribute('style')||''),v=s?s[1].trim():n.getAttribute('fill');if(v&&v!=='inherit')return v.toLowerCase()}return 'black'}));
  const styled=all('style').length>0;
  if(shapes.length)add('',shapes.length.toLocaleString('en-US')+' shape'+(shapes.length>1?'s':''),styled?'Colors are set in a style sheet inside the file, so they were not counted.':cols.size+' fill setting'+(cols.size>1?'s':'')+': '+[...cols].slice(0,8).join(', ')+(cols.size>8?' and more':''));
  if(vb&&shapes.length){
    const b=box||vb,fx=el('div','fix'),l1=el('label','','Finished width in inches: '),n=el('input'),l2=el('label'),cb=el('input'),bt=el('button','','Download with this size');
    n.type='number';n.min='.1';n.step='.1';n.value=sized?r2(w.n*IN[w.u]*(b[2]/vb[2])):6;cb.type='checkbox';cb.checked=!!box;cb.disabled=!box;
    l1.append(n);l2.append(cb,' Trim the blank space');fx.append(el('b','','Set the exact size (free)'),l1,l2,bt,el('p','','This changes only the size. It does not fix the red items above.'));out.append(fx);
    bt.onclick=()=>{const v=+n.value;if(!(v>0)){n.focus();return}
      const q=cb.checked&&box?box:vb,c=svg.cloneNode(true);c.setAttribute('viewBox',q.map(z=>+z.toFixed(4)).join(' '));c.setAttribute('width',v+'in');c.setAttribute('height',+(v*q[3]/q[2]).toFixed(3)+'in');
      const a=el('a');a.href=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)],{type:'image/svg+xml'}));a.download=f.name.replace(/\\.svg$/i,'')+'-'+v+'in.svg';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
  }
}
const d=$('drop');$('file').onchange=e=>check(e.target.files[0]);
['dragenter','dragover'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.add('over')}));
['dragleave','drop'].forEach(t=>d.addEventListener(t,e=>{e.preventDefault();d.classList.remove('over')}));
d.addEventListener('drop',e=>check(e.dataTransfer.files[0]));
window.addEventListener('dragover',e=>e.preventDefault());window.addEventListener('drop',e=>e.preventDefault());
window.checkSVG=check;
})();
</script>`;
