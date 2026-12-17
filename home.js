const el = (k) => document.getElementById(k);
function read(k, d) {
  try {
    return JSON.parse(localStorage.getItem("sm2" + k)) ?? d;
  } catch {
    return d;
  }
}
function set(k, x) {
  try {
    localStorage.setItem("sm2" + k, JSON.stringify(x));
  } catch {}
}
let l = read("lang", "cs"),
  fav = read("fav", []),
  f = 0;
if(!['cs','de','es','fr','en'].includes(l))l='cs'
if(!Array.isArray(fav))fav=[]
el("lang").value = l;
el("lang").onchange = (e) => {
  set("lang", e.target.value);
  location.reload();
};
let root = document.documentElement;
root.lang = l;
root.dataset.theme = read("theme", "light");
el("theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
  set("theme", root.dataset.theme);
};
let texts = {
  cs: "Tvůj model.<br>Tvoje rozměry.|26 generátorů pro 3D tisk a laser.|Upravit vázu|Generátory|Hledat model|Moje návrhy|Vše|Organizace|Dekorace|Repair Lab|Mechanika|Hračky|Laser|Kalibrace|Uložené návrhy se zobrazí na tomto zařízení.|Návštěvy / exporty na zařízení",
  en: "Make it yours.<br>Print in 3D.|26 free generators. No sign-up. Runs locally.|Design a vase|Generators|Find a model|My designs|All|Storage|Decor|Repair Lab|Mechanics|Toys|Laser|Calibration|Your designs are stored on this device.|Local visits / exports",
  de: "Dein eigenes<br>3D-Modell.|26 kostenlose Generatoren direkt im Browser.|Vase gestalten|Generatoren|Modell suchen|Meine Entwürfe|Alle|Ordnung|Deko|Repair Lab|Mechanik|Spielzeug|Laser|Kalibrierung|Lokal gespeichert.|Lokale Besuche / Exporte",
  fr: "Créez votre<br>modèle 3D.|26 générateurs gratuits sans inscription.|Créer un vase|Générateurs|Rechercher|Mes créations|Tous|Rangement|Déco|Repair Lab|Mécanique|Jouets|Laser|Calibration|Stockage local.|Visites / exports locaux",
  es: "Diseña tu<br>modelo 3D.|26 generadores gratis sin registro.|Crear jarrón|Generadores|Buscar|Mis diseños|Todos|Organización|Decoración|Repair Lab|Mecánica|Juguetes|Láser|Calibración|Almacenamiento local.|Visitas / exportaciones locales",
}[l].split("|");
let names = [
  "Krabička s pantem|Hinged box|Klappbox|Boîte à charnière|Caja con bisagra",
  "Váza|Vase|Vase|Vase|Jarrón",
  "Stolní organizér|Desk organizer|Schreibtisch|Bureau|Escritorio",
  "Dóza se závitem|Screw-top jar|Schraubdose|Pot à vis|Tarro",
  "Organizér|Organizer|Organizer|Organiseur|Organizador",
  "Stínidlo|Lamp shade|Lampenschirm|Abat-jour|Pantalla",
  "Vložka do šuplíku|Drawer insert|Schublade|Tiroir|Cajón",
  "Stohovatelný box|Stackable box|Stapelbox|Boîte empilable|Caja apilable",
  "Stojánek na teploměr|Thermometer stand|Thermometerhalter|Support thermomètre|Soporte termómetro",
  "Hubice vysavače|Vacuum nozzle|Saugdüse|Embout aspirateur|Boquilla",
  "Distanční pouzdro|Spacer|Distanzhülse|Entretoise|Espaciador",
  "Krytka trubky|Tube cap|Rohrkappe|Bouchon|Tapón",
  "Příruba|Flange|Flansch|Bride|Brida",
  "Ozubené kolo|Spur gear|Zahnrad|Engrenage|Engranaje",
  "Mini Racer",
  "Visačka|Tag|Anhänger|Étiquette|Etiqueta",
  "Rozeta|Rosette|Rosette|Rosace|Roseta",
  "ShapeFit",
 "Hvězdicový knoflík|Grip knob|Sterngriff|Bouton étoile|Pomo",
 "Úchytka|Handle|Griff|Poignée|Tirador",
 "Ciferník|Clock face|Zifferblatt|Cadran|Esfera",
 "Redukce hadice|Hose adapter|Schlauchadapter|Adaptateur|Adaptador",
 "Ozubený převod|Gear pair|Zahnradpaar|Engrenages|Par de engranajes",
 "Pouzdro s přírubou|Flanged bush|Bundbuchse|Douille|Casquillo",
 "Montážní deska|Mounting plate|Montageplatte|Platine|Placa",
 "Ploché těsnění|Gasket|Dichtung|Joint plat|Junta",
];
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
let models =
  "box1 vase2 desk1 jar1 org1 lamp2 drw1 stk1 thm3 vac3 spacer3 plug3 flange3 gear4 car5 tag6 tile6 fit7 knob3 handle3 clock6 reducer3 pair4 bushing3 plate3 seal3"
    .split(" ")
    .map((x, i) => [
      x.slice(0, -1),
      +x.at(-1),
      names[i].split("|")[["cs", "en", "de", "fr", "es"].indexOf(l)] ||
        names[i],
    ]);
el("title").innerHTML = texts[0];
el("subtitle").textContent = texts[1];
el("go").textContent = texts[2] + "  →";
el("heading").textContent = texts[3];
el("query").placeholder = texts[4];
el("mine").textContent = el("library").textContent = texts[5];
const canStep=new Set(['plate','seal','knob','clock','spacer','flange','tag','tile','gear']),canSvg=new Set([...canStep,'pair'])
const examples={"box": {"p": {"w": 80, "d": 60, "h": 30, "hg": 1, "rr": 6, "ins": 1, "cols": 3, "rows": 2, "dt": 1.2, "ic": 0.3, "ih": 20}, "d": [165.4, 127.3, 30], "col": {"b": "#2466ec", "l": "#fa902c", "i": "#eff6ff"}}, "org": {"p": {"os": 2, "ow": 120, "od": 80, "oh": 100, "orr": 6, "och": 1.5, "oins": 1, "ocols": 3, "orows": 2}, "d": [243.2, 80, 100], "col": {"b": "#16969c", "l": "#fa902c", "i": "#eff6ff"}}, "vase": {"p": {"vh": 150, "vb": 60, "vm": 85, "vs": 2, "vt": 2.5, "vw": 8, "vd": 6, "vtws": 90, "vtex": 0, "vsmooth": 1}, "d": [97, 97, 150], "col": {"b": "#1465d6", "l": "#fa902c", "i": "#eff6ff"}}, "lamp": {"p": {"lhght": 150, "ld": 85, "lwt": 2, "lr": 12, "lhs": 7, "lden": 5, "lp": 3, "lpt": 1, "lsmooth": 1}, "d": [102.09, 102.09, 150], "col": {"b": "#f79942", "l": "#fa902c", "i": "#eff6ff"}}, "desk": {"p": {"fl": 2, "fo": 1, "fw": 2, "fp": 6, "fd": 1, "dwr": 110, "des": 20, "dsc": 26, "dnp": 3, "dhh": 120, "dhn": 30, "dhf": 60, "dgn": 40}, "d": [215.4, 185.4, 120], "col": {"b": "#3972d6", "l": "#fa902c", "i": "#eff6ff"}}, "drw": {"p": {"xw": 300, "xd": 200, "xh": 50, "xc": 3, "xr": 2, "xk": 1, "layN": "3x2x1", "lay": {"d": "v", "p": 0.3, "a": {"d": "v", "p": 0.5, "a": {}, "b": {}}, "b": {"d": "v", "p": 0.35, "a": {"d": "h", "p": 0.4, "a": {}, "b": {}}, "b": {"d": "h", "p": 0.25, "a": {}, "b": {"d": "h", "p": 0.33, "a": {}, "b": {"d": "h", "p": 0.5, "a": {}, "b": {}}}}}}}, "d": [298.8, 198.8, 50], "col": {"b": "#00a795", "l": "#fa902c", "i": "#eff6ff"}}, "stk": {"p": {"qw": 100, "qd": 70, "qh": 50, "qty": 0, "qww": 60, "qwh": 22, "qwb": 16, "qwr": 5, "qtx": "\u0160ROUBY", "qr": 10}, "d": [100, 70.8, 50], "col": {"b": "#3052bf", "l": "#fa902c", "i": "#eff6ff"}}, "jar": {"p": {"jd": 80, "jh": 70, "jdc": 2, "jdt": 2, "jda": 9, "jdh": 0.7, "jtx": ""}, "d": [175.58, 81.72, 70], "col": {"b": "#17878b", "l": "#fa902c", "i": "#eff6ff"}}, "thm": {"p": {"hys": 0, "hyw": 76, "hyv": 88, "hyz": 30, "hya": 15, "sdk": 2, "sda": 8, "sdh": 0.8, "hyg": 0}, "d": [77.93, 88.55, 30], "col": {"b": "#3f56a8", "l": "#fa902c", "i": "#eff6ff"}}, "vac": {"p": {"vcat": 0, "vtd": 0, "vcm": 0, "vtm": 32, "nzty": 3, "nzw": 60, "nzh": 8, "nzlt": 40, "nzlb": 30, "nzba": 45, "nzbr": 45, "nzlc": 40, "nzsn": 4}, "d": [60.04, 60, 162.93], "col": {"b": "#2a4d75", "l": "#fa902c", "i": "#eff6ff"}}, "spacer": {"p": {}, "d": [24, 24, 14], "col": {"b": "#098da3", "l": "#fa902c", "i": "#eff6ff"}}, "plug": {"p": {}, "d": [36.5, 36.5, 20], "col": {"b": "#2273e6", "l": "#fa902c", "i": "#eff6ff"}}, "flange": {"p": {}, "d": [72, 72, 6], "col": {"b": "#3a5bb5", "l": "#fa902c", "i": "#eff6ff"}}, "gear": {"p": {}, "d": [51.98, 51.98, 8], "col": {"b": "#f48b23", "l": "#fa902c", "i": "#eff6ff"}}, "car": {"p": {}, "d": [131.5, 107, 54], "col": {"b": "#236ce0", "l": "#233357", "i": "#eff6ff"}}, "tag": {"p": {}, "d": [76, 34, 3], "col": {"b": "#f18232", "l": "#fa902c", "i": "#eff6ff"}}, "tile": {"p": {}, "d": [96, 96, 4], "col": {"b": "#2969d8", "l": "#fa902c", "i": "#eff6ff"}}, "fit": {"p": {}, "d": [103, 18, 16], "col": {"b": "#008f91", "l": "#fa902c", "i": "#eff6ff"}}, "knob": {"p": {}, "d": [44, 39, 14], "col": {"b": "#3051ad", "l": "#fa902c", "i": "#eff6ff"}}, "handle": {"p": {}, "d": [114, 18, 32], "col": {"b": "#1c7894", "l": "#fa902c", "i": "#eff6ff"}}, "clock": {"p": {}, "d": [160, 160, 3], "col": {"b": "#263f78", "l": "#fa902c", "i": "#eff6ff"}}, "reducer": {"p": {}, "d": [50, 50, 73], "col": {"b": "#2376e4", "l": "#fa902c", "i": "#eff6ff"}}, "pair": {"p": {}, "d": [117.9, 75.82, 8], "col": {"b": "#2361da", "l": "#fa902c", "i": "#eff6ff"}}, "bushing": {"p": {}, "d": [22, 22, 18], "col": {"b": "#159493", "l": "#fa902c", "i": "#eff6ff"}}, "plate": {"p": {}, "d": [96, 64, 5], "col": {"b": "#255cae", "l": "#fa902c", "i": "#eff6ff"}}, "seal": {"p": {}, "d": [88, 55, 2], "col": {"b": "#364567", "l": "#fa902c", "i": "#eff6ff"}}}
const words={
 cs:['Ukázka','Rozměry celé sestavy','Upravit ukázku','Otevřít generátor','Render modelu','Rozpracovaný návrh zůstane zachovaný. Změny ukázky ulož jako nový návrh.'],
 en:['Example','Overall dimensions','Edit example','Open generator','Model render','Your draft stays intact. Save edits as a new design.'],
 de:['Beispiel','Gesamtmaße','Beispiel bearbeiten','Generator öffnen','Modellrendering','Der Entwurf bleibt erhalten. Änderungen als neues Modell speichern.'],
 fr:['Exemple','Dimensions totales','Modifier cet exemple','Ouvrir le générateur','Rendu 3D','Votre brouillon est conservé. Enregistrez les modifications comme nouveau modèle.'],
 es:['Ejemplo','Dimensiones totales','Editar ejemplo','Abrir generador','Render 3D','Se conserva tu borrador. Guarda los cambios como un nuevo diseño.']
}[l]
const viewer=document.createElement('dialog')
viewer.id='showcase';viewer.setAttribute('aria-labelledby','showTitle')
viewer.innerHTML='<button autofocus aria-label="Close">×</button><img alt=""><section><small></small><h2 id="showTitle"></h2><p></p><nav><a class="cta" id="editSample"></a><a id="openRegular"></a></nav><aside></aside></section>'
document.body.append(viewer)
viewer.querySelector('button').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
function previewCard(card,k,n){
 const img=card.querySelector('img'),entry=examples[k]
 if(!entry)return
 img.alt=words[4]+' · '+n
 const preview=document.createElement('button')
 preview.className='sampleOpen';preview.setAttribute('aria-label',words[0]+' · '+n)
 const chip=document.createElement('span')
 chip.textContent='⤢  '+words[0]
 preview.append(img,chip);card.prepend(preview)
 preview.onclick=()=>{
  const large=viewer.querySelector('img');large.src=img.src;large.alt=img.alt
  el('showTitle').textContent=n
  viewer.querySelector('small').textContent='SHAPEMY3D   /   '+words[4]
  viewer.querySelector('p').textContent=words[1]+' · '+entry.d.map(x=>x.toLocaleString(l)).join(' × ')+' mm'
  viewer.querySelector('aside').textContent=words[5]
  el('editSample').href='editor.html?'+k+'&example=1#'+encodeURIComponent(JSON.stringify({rev:2,mode:k,p:entry.p,col:entry.col}))
  el('editSample').textContent=words[2]+' →'
  el('openRegular').textContent=words[3]
  el('openRegular').href='editor.html?'+k
  viewer.showModal()
 }
}

function render() {
  let left=el('filters').scrollLeft
  el("filters").replaceChildren();
  [...texts.slice(6, 14), "♥"].forEach((x, i) => {
    let b = document.createElement("button");
    b.textContent = x;
    b.className = f === i ? "active" : "";
    b.onclick = () => {
      f = i;
      render();
    };
    el("filters").append(b);
  });
  el('filters').scrollLeft=left
  el("list").replaceChildren();
  for (let [k, c, n] of models) {
    if (
      (f && f !== c && !(f === 8 && fav.includes(k))) ||
      !clean(n+' '+texts[c+6]+' '+k+' STL 3MF '+(canSvg.has(k)?'SVG DXF ':'')+(canStep.has(k)?'STEP':'')).includes(clean(el('query').value))
    )
      continue;
    let a = document.createElement("article");
    a.className = "item";
    a.innerHTML =
      '<a href="editor.html?' +
      k +
      '"><img loading="lazy" src="img/' +
      k +
      '.webp" alt=""><section><small>' +
      texts[c + 6] +
      " · " +
      (canSvg.has(k)?"SVG":"STL") +
      "</small><strong>" +
      n +
      '</strong></section></a><button aria-label="Favorite">' +
      (fav.includes(k) ? "♥" : "♡") +
      "</button>";
    a.dataset.kind=k;previewCard(a,k,n)
    a.lastChild.setAttribute('aria-pressed',String(fav.includes(k)))
    a.lastChild.onclick = () => {
      fav = fav.includes(k) ? fav.filter((x) => x !== k) : [...fav, k];
      set("fav", fav);
      render();
    };
    el("list").append(a);
  }
  el('heading').dataset.count=el('list').children.length
  if(!el('list').children.length){
   let reset=document.createElement('button');reset.textContent='↺ '+texts[6]+' · 26';reset.onclick=()=>{el('query').value='';f=0;render()};el('list').append(reset)
  }
}
render();
el("query").oninput = render;
const featured=[
  ['vase',{vh:128,vb:54,vm:81,vw:24,vd:3,vtws:66,vs:1,vtex:0},{b:'#66e5e2'}],
  ['vac',{"vcat": 1, "vdw": 1.6, "vde": 35, "vdx": 10, "vdr": 0.5, "nzty": 1, "nzw": 180, "nzh": 14, "nzlt": 70, "nzlb": 20, "nzba": 0, "nzsn": 5},{b:'#e3edff'}],
  ['box',examples.box.p,{b:'#ff842e',l:'#ff9c40',i:'#fff3d4'}]
]
document.querySelectorAll('.art a').forEach((a,i)=>{
 const [mode,p,col]=featured[i]
 a.href='editor.html?'+mode+'&example=1#'+encodeURIComponent(JSON.stringify({rev:2,mode,p,col}))
 a.querySelector('img').alt=models.find(m=>m[0]===mode)[2]
 if(i===0)el('go').href=a.href
})

let designs = read("saved", []);
if (!designs.length) el("saved").textContent = texts[14];
designs.forEach((x, i) => {
  let a = document.createElement("a"),
    b = document.createElement("button");
  a.textContent = x.name + " ↗";
  a.href =
    "editor.html?" + x.mode + "#" + encodeURIComponent(JSON.stringify(x));
  b.textContent = "×";
  b.onclick = () => {
    if (confirm("× " + x.name + "?")) {
      designs.splice(i, 1);
      set("saved", designs);
      location.reload();
    }
  };
  el("saved").append(a, b);
});
set("visits", read("visits", 0) + 1);
el("stats").textContent =
  texts[15] + " · " + read("visits", 1) + " / " + read("exports", 0);
const cz = l === "cs";
el("prints").innerHTML =
  '<div class="lineup"><h2>' +
  (cz ? "Galerie výtisků" : "Print gallery") +
  '</h2><span class="sp"></span><button id="photo">' +
  (cz ? "+ Můj výtisk" : "+ My print") +
  '</button></div><p id="note"></p><div id="photos" class="catalog"></div>';
function drawPhotos() {
  let photos = read("photos", []);
  el("photos").replaceChildren();
  el("note").textContent = cz
    ? "Vlastní fotografie zůstávají v tomto prohlížeči. Ověřené výtisky Flux Designer: " +
      verifiedPrints.length
    : "Local photos · Verified by Flux Designer: " + verifiedPrints.length;
  for (let [i, x] of [...photos, ...verifiedPrints].entries()) {
    let item = document.createElement("article");
    item.className = "item";
    let img = new Image();
    img.src = x.src;
    img.style.objectFit = "cover";
    let a = document.createElement("section");
    a.textContent = (i < photos.length ? "◉ " : "✓ Flux · ") + x.title;
    item.append(img, a);
    el("photos").append(item);
    if (i < photos.length) {
      let remove = document.createElement("button");
      remove.textContent = "×";
      remove.onclick = () => {
        if (confirm("× " + x.title + "?")) {
          photos.splice(i, 1);
          set("photos", photos);
          drawPhotos();
        }
      };
      item.append(remove);
    } else if (x.url) {
      let link = document.createElement("a");
      link.textContent = " ↗";
      link.href = x.url;
      a.append(link);
    }
  }
}
drawPhotos();
el("photo").onclick = () => {
  let choose = document.createElement("input");
  choose.type = "file";
  choose.accept = "image/png,image/jpeg,image/webp";
  choose.onchange = async () => {
    try {
      let img = await createImageBitmap(choose.files[0]),
        s = Math.min(1, 800 / Math.max(img.width, img.height)),
        canvas = document.createElement("canvas");
      canvas.width = img.width * s;
      canvas.height = img.height * s;
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      img.close();
      let title = prompt("Model · Printer · Material");
      if (!title) return;
      let src = canvas.toDataURL("image/jpeg", 0.78);
      set("photos", [{ src, title }, ...read("photos", [])]);
      if (read("photos", [])[0]?.src !== src) throw Error();
      drawPhotos();
    } catch {
      alert("Image / storage error");
    }
  };
  choose.click();
};

// Portable collection of named designs and drafts. No local paths or photographs.
const collection=document.createElement('nav')
collection.className='collection'
el('mine').after(collection)
const known=new Set(models.map(x=>x[0]))
function action(label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;collection.append(b)
}
action(cz?'↓ Záloha návrhů':'↓ Backup designs',()=>{
 const drafts=[...known].map(id=>read('draft'+id,null)).filter(Boolean).map(x=>({...x,name:(cz?'Rozpracováno · ':'Draft · ')+x.mode}))
 const data={version:1,items:[...designs,...drafts],favorites:fav}
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}))
 a.download='ShapeMy3D-'+new Date().toISOString().slice(0,10)+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
})
action(cz?'↑ Přidat ze zálohy':'↑ Import designs',()=>{
 const input=document.createElement('input');input.type='file';input.accept='.json'
 input.onchange=async()=>{
 try{
 let file=input.files[0];if(file.size>20000000)throw Error('20 MB')
 let data=JSON.parse(await file.text())
 if(data.workshop===1)return recover(data.records)
 let items=data.rev===2?[data]:data.items
 if(!Array.isArray(items))throw Error('JSON')
 let merged=[...designs],names=new Set(merged.map(x=>JSON.stringify([x.mode,x.p,x.col])))
 for(let x of items){
 if(!known.has(x.mode)||x.rev!==2||!x.p||typeof x.p!=='object'||Array.isArray(x.p))throw Error('Model')
 let id=JSON.stringify([x.mode,x.p,x.col]);if(names.has(id))continue
 names.add(id);merged.push({name:String(x.name||x.mode).slice(0,120),mode:x.mode,p:x.p,col:x.col,rev:2})
 }
 if(merged.length>500)throw Error('Max 500')
 localStorage.setItem('sm2saved',JSON.stringify(merged))
 if(Array.isArray(data.favorites))set('fav',[...new Set([...fav,...data.favorites.filter(x=>known.has(x))])])
 location.reload()
 }catch(e){alert('Import ✕ '+e.message)}
 }
 input.click()
})
let recent=read('recent',[]).filter(k=>known.has(k))
if(recent.length){
 let nav=document.createElement('nav')
 nav.className='recent'
 let title=document.createElement('strong');title.textContent=cz?'Pokračovat':'Resume';nav.append(title)
 for(let k of recent){
 let link=document.createElement('a');link.textContent=models.find(m=>m[0]===k)[2]+' ↗';link.href='editor.html?'+k;nav.append(link)
 }
 el('heading').parentNode.before(nav)
}

// A full local snapshot is separate from sharing individual model settings.
const archiveKey=k=>/^(machine|recent|fav|photos|saved|shop|theme|lang|visits|exports|tests|profiles|labSpec|pricing|margin)$/.test(k)||k.startsWith('fit.')||k.startsWith('scale.')||k.startsWith('draft')&&known.has(k.slice(5))
action(cz?'↓ Celá dílna včetně fotek':'↓ Workshop with photos',()=>{
 const records=Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('sm2')&&archiveKey(k.slice(3))).map(k=>[k.slice(3),read(k.slice(3),null)]))
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({workshop:1,records})],{type:'application/json'}))
 a.download='ShapeMy3D-workshop-'+new Date().toISOString().slice(0,10)+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
})
function recover(records){
 const changes=new Map()
 const design=x=>x&&known.has(x.mode)&&x.rev===2&&x.p&&typeof x.p==='object'&&!Array.isArray(x.p)
 for(let [k,x] of Object.entries(records)){
 if(!archiveKey(k))continue
 let ok=false
 if(k==='saved')ok=Array.isArray(x)&&x.every(design)
 if(k==="tests")ok=Array.isArray(x)&&x.every(y=>design(y.model)&&typeof y.date==="string"&&typeof y.name==="string")
 if(k==='photos')ok=Array.isArray(x)&&x.every(y=>typeof y.title==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(y.src))
 if(k==='recent'||k==='fav')ok=Array.isArray(x)&&x.every(y=>known.has(y))
 if(k==='theme')ok=['light','dark'].includes(x)
 if(k==='lang')ok=['cs','en','fr','de','es'].includes(x)
 if(k==='machine')ok=['A1 mini','A1','P1S','X1C','Prusa MINI+','MK4S','Ender 3','Custom'].includes(x.machine)&&['1.24','1.27','1.04'].includes(x.mat)&&['px','py','pz','price','fill'].every(y=>Number.isFinite(+x[y])&&+x[y]>=0)
 if(k==='shop')ok=Array.isArray(x)&&x.length===4&&x.every(y=>Number.isFinite(y)&&y>=0)
 if(k.startsWith('scale.'))ok=Array.isArray(x)&&x.length===6&&x.every(n=>Number.isFinite(n)&&n>0)
 if(k==="pricing")ok=Array.isArray(x)&&x.length===7&&x.every(Number.isFinite)
 if(k==="labSpec"||k==="profiles"){let spec=p=>["nozzle","layer","line","diam","spool"].every(a=>Number.isFinite(p[a])&&p[a]>=0);ok=k==="labSpec"?spec(x):Array.isArray(x)&&x.every(p=>spec(p)&&typeof p.name==="string"&&["1.24","1.27","1.04"].includes(p.mat)&&["px","py","pz","price"].every(a=>Number.isFinite(p[a]))) }
 if(k.startsWith('draft'))ok=design(x)&&k==='draft'+x.mode
 if(k.startsWith('fit.')||k==='visits'||k==='margin'||k==='exports')ok=Number.isFinite(x)&&x>=0
 if(!ok)throw Error(k)
 changes.set('sm2'+k,JSON.stringify(x))
 }
 if(!changes.size||!confirm(cz?'Obnovit dílnu? Tím přepíšeš místní položky obsažené v záloze včetně seznamu návrhů a fotek.':'Restore workshop? Included local collections will be replaced.'))return
 let before=new Map([...changes.keys()].map(k=>[k,localStorage.getItem(k)]))
 try{for(let [k,x] of changes)localStorage.setItem(k,x)}
 catch(e){for(let k of before.keys())localStorage.removeItem(k);for(let [k,x] of before)if(x!==null)localStorage.setItem(k,x);throw e}
 location.reload()
}

document.getElementById("startup")?.remove();

function projectURL(x){
 if(!x||!known.has(x.mode)||x.rev!==2||!x.p||typeof x.p!=='object'||Array.isArray(x.p))throw Error('Model')
 return 'editor.html?'+x.mode+'#'+encodeURIComponent(JSON.stringify(x))
}
action(cz?'Otevřít projekt ZIP':'Open project ZIP',()=>{
 const picker=document.createElement('input')
 picker.type='file';picker.accept='.zip'
 picker.onchange=async()=>{
  const file=picker.files[0]
  if(!file)return
  try{
   if(file.size>32000000)throw Error('32 MB')
   let found=false,mesh=false
   const bytes=fflate.unzipSync(new Uint8Array(await file.arrayBuffer()),{filter:e=>{
    if(e.name==='model.stl')mesh=true
    if(e.name!=='settings.json')return false
    if(found||e.originalSize>100000)throw Error('ZIP')
    return found=true
   }})['settings.json']
   if(!bytes&&mesh){
    if(confirm(cz?'Projekt obsahuje pouze geometrii. Otevřít STL Studio a vybrat ZIP znovu?':'Mesh only. Open STL Studio and select this ZIP again?'))location.href='editor.html?mesh'
    return
   }
   if(!bytes)throw Error('ZIP')
   location.href=projectURL(JSON.parse(fflate.strFromU8(bytes)))
  }catch{alert(cz?'Nelze načíst projekt ShapeMy3D (ZIP do 32 MB).':'Invalid ShapeMy3D project (max 32 MB).')}
 }
 picker.click()
})
collection.lastElementChild.id='openProject'
collection.prepend(collection.lastElementChild)
const journal=read('tests',[])
if(Array.isArray(journal)&&journal.length){
 const section=document.createElement('section')
 section.id='journal'
 const title=document.createElement('h2'),filter=document.createElement('input'),grid=document.createElement('div')
 title.textContent=(cz?'Deník výtisků':'Print log')+' · '+journal.length
 filter.type='search';filter.placeholder=cz?'Hledat název, materiál, poznámku…':'Search sample, material, notes…'
 section.append(title,filter,grid)
 el('prints').before(section)
 const records=new Map()
 const choice=document.createElement('select')
 choice.id='qcFilter'
 for(const [key,caption] of [['all',cz?'Všechny výsledky':'All results'],['pass',cz?'V toleranci':'Within tolerance'],['fail',cz?'Mimo toleranci':'Out of tolerance'],['none',cz?'Bez měření':'No readings']])choice.add(new Option(caption,key))
 const output=document.createElement('p'),download=document.createElement('button')
 download.id='logCSV';download.textContent='↓ CSV'
 grid.before(choice,download,output)
 function update(){
  let count=0,ok=0,total=0
  for(const [card,x] of records){
   const state=x.quality?(x.quality.pass?'pass':'fail'):'none'
   card.hidden=(choice.value!=='all'&&state!==choice.value)||!card.textContent.toLowerCase().includes(filter.value.trim().toLowerCase())
   if(card.hidden)continue
   count++
   if(state!=='none')total++
   if(state==='pass')ok++
  }
  output.textContent=(cz?'Záznamů ':'Records ')+count+'  ·  '+(cz?'V toleranci ':'Within tolerance ')+ok+' / '+total
  download.disabled=!count
 }
 download.onclick=()=>{
  const rows=[['UTC','model','sample','printer','material','nozzle_mm','result','target_mm','tolerance_mm','mm_1','mm_2','mm_3','mean_mm','range_mm','within_tolerance','notes']]
  for(const [card,x] of records){
   if(card.hidden)continue
   const q=x.quality||{},v=q.values||[]
   rows.push([x.date,x.model.mode,x.name,x.printer,x.material,x.nozzle,x.state,q.target,q.limit,v[0],v[1],v[2],q.mean,q.span,q.pass,x.note])
  }
  const cell=v=>{
   if(typeof v==='number')return String(+v.toFixed(5)).replace('.',cz?',':'.')
   const s=String(v??'')
   return '"'+(/^\s*[=+@-]/.test(s)?"'":"")+s.replaceAll('"','""')+'"'
  }
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(row=>row.map(cell).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}))
  a.download='ShapeMy3D-tests.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
 for(const x of journal){
  const card=document.createElement('a')
  try{card.href=projectURL(x.model)}catch{continue}
  const head=document.createElement('strong'),meta=document.createElement('small'),note=document.createElement('span')
  head.textContent=(x.state==='ok'?'✓ ':'⚠ ')+x.name+' ↗'
  meta.textContent=[String(x.date).slice(0,10),x.printer,x.material,'Ø '+x.nozzle].join(' · ')
  note.textContent=x.note
  card.append(head,meta,note);grid.append(card)
  records.set(card,x);const q=x.quality;if(q&&Array.isArray(q.values)){const tag=document.createElement('b');tag.textContent=(q.pass?'✓ ':'⚠ ')+q.target+' ± '+q.limit+' mm → '+q.values.join(' · ');card.append(tag)}
 }
 filter.oninput=choice.onchange=update;update()
}
