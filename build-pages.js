// Builds the guide pages and sitemap.xml. Run: node build-pages.js
const fs=require('fs'),path=require('path'),BASE='https://rel8ble.github.io/cutpath/';
const G=[
['svg-checker','Free SVG checker for Cricut: why your file will not upload','Cricut Design Space refusing your SVG? Check it free for live text, linked pictures, pattern fills, clipping paths, too many paths and wrong size.',
require('./svg-checker.js')],
['svg-wrong-size-in-cricut-design-space','SVG uploads to Cricut Design Space at the wrong size? How to fix it','SVG opening huge, tiny or a bit too small in Cricut Design Space? What causes it, how to check the file, and how to set the exact size in inches.',
`<p>You drew it at 6 inches and it lands on the canvas at 4, or at 80. The shape is usually fine. The size information in the file is what went wrong, and you can fix it in under a minute.</p>
<h2>Quickest fix: type the size</h2><ol><li>Click the design on the canvas in Design Space.</li><li>Keep the lock closed, so width and height change together.</li><li>Type the width you want. An SVG stays sharp at any size.</li></ol>
<p>Do this with all the layers selected together. Resizing one layer alone means the colors will not line up.</p>
<h2>Why it happens</h2><ul><li><b>No real units.</b> An SVG can store its size as plain numbers. Some programs count 72 of them to an inch and others 96, so the same file opens at two sizes.</li><li><b>Blank space around the art.</b> If the page is 6 inches wide but the drawing fills two thirds of it, the drawing itself is only 4 inches.</li><li><b>Page scale.</b> In Inkscape, a document scale other than 1 can make a file come in huge or tiny.</li></ul>
<h2>Check the file</h2><p>Open the SVG in a text editor such as Notepad and read the first lines. <code>width="6in"</code> states a real size. <code>width="432"</code> has no unit, so each program guesses.</p>
<h2>Fix it at the source</h2><ul><li><b>Inkscape:</b> open File, Document Properties. Set the display units to inches, check that the scale is 1, then resize the page to the drawing and save.</li><li><b>Illustrator:</b> choose Object, Artboards, Fit to Artwork Bounds, then save the SVG again.</li><li><b>From a PNG or JPG:</b> open <a href="../">CutPath</a>, add the picture and type the design width. It trims the blank space and writes the size in inches. The finished width and height show under the preview.</li></ul>
<h2>Before you use good vinyl</h2><p>Click the design in Design Space and read the width there one last time. If the size has to be exact, cut a scrap first and measure it with a ruler.</p>`],
['handwriting-to-svg-for-cricut','How to turn handwriting into an SVG for Cricut','Turn a handwritten recipe card, note or signature into a cut-ready SVG for Cricut, even if the photo has shadows on the paper.',
`<p>A handwritten recipe, a note or a child's signature makes a good gift on a towel, mug or sign. Two things usually spoil the file: shadows on the paper, and pen lines too thin to cut. Here is how to fix both.</p>
<p><img src="../handwriting-before-after.jpg" width="1200" height="520" style="width:100%;height:auto;border-radius:10px" alt="A sample handwritten card with a shadow across it, next to the clean cut file CutPath made from it"></p>
<h2>Take a usable photo</h2><ol><li>Lay the paper flat near a window and shoot from straight above.</li><li>Fill the frame with the writing. Crop out the table, or its edge gets traced too.</li><li>Old cards are often faint. Scan them if you can, and never trace over the original.</li></ol>
<h2>Convert it</h2><ol><li>Open <a href="../">CutPath</a> and drop in the photo.</li><li>Press the Handwriting quick start. It evens out shadows and thickens the strokes a little.</li><li>Letters still thin? Raise "Thicken lines". Loops in letters like e and a closing up? Lower it.</li><li>Dots or commas missing? Lower "Remove specks". Dust showing up? Raise it.</li><li>Press Cut lines to check the outline, set the width in inches, and download the SVG.</li></ol>
<h2>Cut or draw?</h2><ul><li>To cut vinyl or iron-on, leave the layer on Basic Cut. The blade follows the outline of each letter.</li><li>With a pen, the machine draws that outline too, so wide letters look hollow. A true single-line pen file needs different software.</li><li>For iron-on, turn on Mirror before you cut.</li><li>Small writing is hard to weed. Make the design larger, or cut fewer lines of text.</li></ul>
<h2>Lined or stained paper</h2><p>Ruled lines that are nearly as dark as the ink will be traced. Lower the threshold until they fade, or paint over them in white in any photo editor first.</p>`],
['cricut-cuts-square-around-image','Why your Cricut cuts a square around your image, and how to fix it','Cricut cutting a box instead of your shape? The usual cause is a solid background in the picture. How to check it and fix it.',
`<p>If Design Space shows your picture with a white box behind it, the machine will cut the box. Your file still has a solid background, even if it looks blank on a white page.</p>
<h2>Check the file first</h2><ol><li>Open the picture over a dark background, or drop it on a colored page in any editor.</li><li>If you see a white or checkered rectangle, the background is part of the picture.</li><li>JPG files cannot be transparent, so a JPG always has a background.</li></ol>
<h2>Fix 1: remove it in Design Space</h2><p>Upload the image again and use the background tools on the upload screen to clear the parts you do not want. Cricut's automatic background remover needs a Cricut Access plan.</p>
<h2>Fix 2: turn the picture into an SVG</h2><ol><li>Open <a href="../">CutPath</a> and drop in the picture.</li><li>For a logo or a single color design, pick Logo or text. For artwork with several colors, pick Color clipart and leave "Remove background" ticked.</li><li>Press Cut lines. You should see the outline of your design and no rectangle around it.</li><li>If a rectangle is still there, find that color in the layer list and untick it.</li><li>Download the SVG and upload it to Design Space.</li></ol>
<h2>Still seeing a box?</h2><ul><li>Check the canvas for a leftover square shape and delete it.</li><li>Scanned or photographed art often has a gray background. Raise the threshold or use fewer colors until it drops out.</li><li>For stickers, a print then cut image with a transparent background cuts around the art, not the page.</li></ul>`],
['png-to-svg-for-cricut','How to turn a PNG into an SVG for Cricut','Convert a PNG or JPG into a layered SVG that opens in Cricut Design Space. Free to try, works in your browser.',
`<p>Design Space can cut a PNG, but it treats it as one flat picture. An SVG gives you clean cut lines and a separate layer for each color.</p>
<h2>Steps</h2><ol><li>Open <a href="../">CutPath</a> and drop in your PNG or JPG.</li><li>Pick a quick start: Logo or text, Line art, Color clipart, or Photo.</li><li>Choose how many colors you want. Each one becomes its own layer.</li><li>Switch the preview to Cut lines to see what the blade will follow.</li><li>Set the width in inches and press Download SVG.</li><li>In Design Space, choose Upload, then Upload Image, and pick the file.</li></ol>
<h2>If the cut looks messy</h2><ul><li>Raise "Remove specks" to drop tiny bits that tear vinyl.</li><li>Raise "Simplify" a little for smoother, faster cuts.</li><li>Use fewer colors. Two to four is plenty for most decals.</li><li>Start from the biggest, sharpest copy of the picture you have.</li></ul>`],
['png-to-dxf-for-silhouette','How to turn a PNG into a DXF for Silhouette Studio Basic','Silhouette Studio Basic Edition opens DXF files but not SVG. Convert your PNG to DXF in your browser.',
`<p>The free Basic Edition of Silhouette Studio does not open SVG files. It does open DXF, so you can use your own designs without paying for an upgrade.</p>
<h2>Steps</h2><ol><li>Open <a href="../">CutPath</a> and drop in your PNG or JPG.</li><li>Pick the Logo or Line art quick start for a single clean outline.</li><li>Check the Cut lines preview.</li><li>Set the width in inches and press DXF.</li><li>In Silhouette Studio, choose File, then Open, and pick the file.</li></ol>
<h2>Good to know</h2><ul><li>DXF holds lines, not fill colors, so shapes open as outlines.</li><li>If the size looks off, select everything and type the width you want.</li><li>Designer Edition and higher can open the SVG instead.</li></ul>`],
['layered-svg-from-image','How to make a layered SVG from any image','Split a picture into one layer per color for multi-color vinyl. Works in your browser with nothing to install.',
`<p>Multi-color vinyl needs one piece per color. A layered SVG does that split for you, so each color can go on its own mat.</p>
<h2>Steps</h2><ol><li>Open <a href="../">CutPath</a> and add your image.</li><li>Choose Color layers, then set the number of colors.</li><li>Turn on Remove background if the picture sits on a plain backdrop.</li><li>Recolor or hide any layer you do not need.</li><li>Download everything as one SVG, or one layer at a time.</li></ol>
<h2>Picking the number of colors</h2><ul><li>Logos: match the colors you can count.</li><li>Clipart: start at four and go up only if detail is lost.</li><li>Photos: three or four shades gives a poster look that is still possible to weed.</li></ul>`]];
const page=([s,t,d,b])=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t} | CutPath</title><meta name="description" content="${d}"><link rel="canonical" href="${BASE}${s}/">
<meta property="og:image" content="${BASE}og.png"><meta name="twitter:card" content="summary_large_image"><meta property="og:title" content="${t}"><meta property="og:description" content="${d}">
<style>*{box-sizing:border-box;margin:0}body{font:17px/1.65 "Segoe UI",system-ui,sans-serif;background:#0c0e11;color:#eef1f5}
header,main,footer{max-width:700px;margin:0 auto;padding:0 22px}header{padding-top:22px;font-weight:800;font-size:1.15rem}header a{color:inherit;text-decoration:none}
a{color:#c6f432}h1{font-size:clamp(1.8rem,5.5vw,2.7rem);line-height:1.12;letter-spacing:-.02em;margin:34px 0 16px;text-wrap:balance}h2{font-size:1.25rem;margin:30px 0 8px}li{margin:7px 0}ol,ul{padding-left:22px}
.btn{display:inline-block;background:#c6f432;color:#141a00;font-weight:700;text-decoration:none;padding:13px 22px;border-radius:10px;margin:30px 0 10px}footer{color:#8d96a5;font-size:.88rem;padding-top:26px;padding-bottom:44px}</style></head>
<body><header><a href="../">CutPath</a></header><main><h1>${t}</h1>
${b}
<a class="btn" href="../">Convert an image</a><p>Your first 3 exports are free. Unlimited is $9, one time. Your image stays on your device.</p>
<h2>More guides</h2><ul>${G.filter(g=>g[0]!==s).map(g=>`<li><a href="../${g[0]}/">${g[1]}</a></li>`).join('')}</ul></main>
<footer>CutPath is independent and not affiliated with Cricut or Silhouette America.</footer></body></html>
`;
for(const g of G){fs.mkdirSync(path.join(__dirname,g[0]),{recursive:true});fs.writeFileSync(path.join(__dirname,g[0],'index.html'),page(g));}
const u=[BASE,...G.map(g=>BASE+g[0]+'/')];
fs.writeFileSync(path.join(__dirname,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${u.map(x=>`  <url><loc>${x}</loc></url>`).join('\n')}\n</urlset>\n`);
const f=path.join(__dirname,'index.html');let h=fs.readFileSync(f,'utf8');
if(!h.includes('rel="canonical"'))h=h.replace('<meta property="og:title"',`<link rel="canonical" href="${BASE}">\n<meta property="og:title"`);
const links=`<!--guides-->Guides: ${G.map(g=>`<a href="${g[0]}/">${g[1]}</a>`).join(' · ')}<br><!--/guides-->`;
h=h.includes('<!--guides-->')?h.replace(/<!--guides-->[\s\S]*?<!--\/guides-->/,()=>links):h.replace('<footer><div class="wrap">',()=>'<footer><div class="wrap">'+links);
fs.writeFileSync(f,h);console.log(u.join('\n'));
