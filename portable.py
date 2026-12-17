"""Build offline HTML with real markup and local resources. Python 3."""
from pathlib import Path
import base64,re,json
base=Path(__file__).resolve().parent
def read(n):return (base/n).read_text()
def data(n,m):return 'data:'+m+';base64,'+base64.b64encode((base/n).read_bytes()).decode()
def css(n):
 return '<style>'+re.sub(r'url\((fonts/[^)]+)\)',lambda m:'url('+data(m[1],'font/woff2')+')',read(n))+'</style>'
def paths(s):
 return s.replace('./index.html','?').replace('editor.html?','?').replace('index.html','?')
def code(n):
 s=paths(read(n)).replace('</script','<\\/script')
 if n=='home.js':
  s='const pictures=Object.fromEntries(Array.from(document.querySelectorAll("[data-preview]"),x=>[x.dataset.preview,x.src]));\n'+s
  s=re.sub(r'src="img/\x27\s*\+\s*k\s*\+\s*\x27\.webp',"""src="'+pictures[k]+'""",s)
 return s
home=paths(read('index.html')).split('<script src="prints.js">')[0]
home=home.replace('<link rel="stylesheet" href="style.css?v=4.9" />',css('style.css')+'</head><body>').replace('<html lang="cs">','<html lang="cs"><head>')
home=re.sub('src="(img/[^"]+)"',lambda m:'src="'+data(m[1],'image/webp' if m[1].endswith('.webp') else 'image/png')+'"',home)
editor=read('editor.html').split('<body class="edit">')[1]
markup=paths(editor.split('<script')[0])
scripts=re.findall(r'<script src="([^"]+)"',editor)
out=home+'<template id="editorUI">'+markup+'</template>'
out+='<template id="editorStyle">'+css('base.css')+'</template>'
for n in scripts:
 out+='<script type="text/plain" data-file="'+n+'">'+code(n)+'</script>\n'
out+='''<script>
(function(){
const route=location.search.slice(1).split('&')[0];
if(route!=='mesh'&&!Array.from(document.querySelectorAll('[data-preview]')).some(x=>x.dataset.preview===route))return;
window.editing=true;
const files=Array.from(document.querySelectorAll('[data-file]'));
const sheet=document.getElementById('editorStyle').content.cloneNode(true);
document.head.prepend(sheet);
const ui=document.getElementById('editorUI').content.cloneNode(true);
document.body.className='edit';
document.body.replaceChildren(ui);
for(const file of files){
 if(file.dataset.file==='manifold.js'&&route!=='vac')continue;
 const tag=document.createElement('script');tag.textContent=file.textContent;
 document.body.appendChild(tag);
}
})();
</script>'''
out+='<script>if(!window.editing){(function(){\n'+code('zip.js')+';\n'+code('prints.js')+'\n'+code('home.js')+'\n})();}</script>'
notes='\n'.join(x.read_text() for x in sorted(base.rglob('*LICENSE')))
out+='<!--'+notes.replace('--','—')+'--></body></html>'
(base.parent/'ShapeMy3D_4.9.html').write_text(out)
