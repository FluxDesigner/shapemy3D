if (!fallback) {
  const tools = document.createElement("div");
  tools.className = "viewport";
  view.append(tools);
  tools.onpointerdown = (e) => e.stopPropagation();
  tools.innerHTML =
    '<select id="isolate" aria-label="Part"></select><label>Z <input aria-label="Section Z" type="range" min="0" max="100" value="100" id="sectionZ"></label>';
  const bed = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(
      [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ].map(([x, y]) => new THREE.Vector3(x, y, 0)),
    ),
    new THREE.LineBasicMaterial({ color: 0x4783ff }),
  );
  S.add(bed);
  bed.visible = false;
  btn(tools, "bed", "XYZ", () => {
    bed.visible = !bed.visible;
    draw();
  });
  btn(tools, "ghost", "◩", () => {
    for (let m of [mBox, mLid, mIns]) {
      m.transparent = !m.transparent;
      m.opacity = m.transparent ? 0.45 : 1;
      m.depthWrite = !m.transparent;
      m.needsUpdate = true;
    }
    draw();
  });
  $("ghost").title = "Průhlednost / Transparency";
  $("bed").title = "Podložka / Bed";
  function selectPart() {
    for (let m of meshes)
      m.visible =
        !$("isolate").value || String(m.userData.part) === $("isolate").value;
  }
  function slice() {
    let q = $("sectionZ").value / 100;
    cutPl.constant = q === 1 ? 1e6 : bb.mn[2] + q * (bb.mx[2] - bb.mn[2]);
    for (let m of [mBox, mLid, mIns, edgeMat]) {
      m.clippingPlanes = [cutPl];
      m.needsUpdate = true;
    }
  }
  $("sectionZ").oninput = () => {
    slice();
    draw();
  };
  $("isolate").onchange = () => {
    selectPart();
    draw();
  };
  window.refreshView = function () {
    let sel = $("isolate"),
      old = sel.value,
      parts = new Set(meshes.map((m) => m.userData.part));
    sel.replaceChildren(new Option(lang === "cs" ? "Celek" : "All", ""));
    for (let i of parts) sel.add(new Option("#" + (i + 1), i));
    if (parts.has(+old)) sel.value = old;
    sel.hidden = parts.size < 2;
    selectPart();
    slice();
    bed.scale.set(+$("px").value, +$("py").value, 1);
    bed.position.set(
      tgt.x - bed.scale.x / 2,
      tgt.y - bed.scale.y / 2,
      bb.mn[2] - 0.02,
    );
  };
  $("print").addEventListener("change", () => {
    refreshView();
    draw();
  });
  if (ready) {
    refreshView();
    draw();
  }
  new ResizeObserver(() => draw()).observe(view);
} else {
  $("vtools").hidden = true;
  $("hint").textContent = "2D · WebGL offline";
}
const mobile = document.createElement("nav");
mobile.className = "mobile";
bar.after(mobile);
function panelSide(right) {
  document.body.classList.toggle("printing", right);
  $("params").classList.toggle("active", !right);
  $("outputs").classList.toggle("active", right);
}
btn(mobile, "params", "Parametry", () => panelSide(false));
btn(mobile, "outputs", "Tisk a export", () => panelSide(true));
panelSide(false);
function translateStudio() {
  let t = {
    cs: "← Galerie|Uložit|Sdílet|Parametry|Tisk a export|Kontrola sítě|Rozdělit X|Samostatné misky XY|Vlastní mřížka|Odhad z objemu celé sestavy. Ověř v sliceru.",
    en: "← Gallery|Save|Share|Parameters|Print & export|Mesh check|Split X|XY trays|Custom grid|Assembly volume estimate. Verify in slicer.",
    de: "← Galerie|Speichern|Teilen|Parameter|Druck & Export|Netz prüfen|X teilen|XY Schalen|Raster|Volumenschätzung. Im Slicer prüfen.",
    es: "← Galería|Guardar|Compartir|Parámetros|Imprimir|Revisar malla|Dividir X|Bandejas XY|Cuadrícula|Volumen estimado. Verifica en el laminador.",
    fr: "← Galerie|Enregistrer|Partager|Paramètres|Imprimer|Maillage|Diviser X|Bacs XY|Grille|Estimation de volume. Vérifiez dans le trancheur.",
  }[lang].split("|");
  [
    "home",
    "store",
    "share",
    "params",
    "outputs",
    "audit",
    "split",
    "xy",
    "normal",
  ].forEach((id, i) => {
    if ($(id)) $(id).textContent = t[i];
  });
  document.querySelector("#print small").textContent = t[9];
}
translateStudio();
$("lg").addEventListener("change", translateStudio);

if(mode==='pair'&&!fallback){
 let active=false,frame=0,angle=0,time=0
 const play=btn(bar,'spin','▶ Převod',()=>{
 active=!active;cancelAnimationFrame(frame)
 play.textContent=active?'❚❚ Stop':'▶ Převod'
 if(active){time=performance.now();animate(time)}
 else{for(const m of meshes){m.position.set(0,0,0);m.rotation.z=0}angle=0;draw()}
 })
 $('redo').after(play)
 function animate(now){
 if(!active)return
 angle+=Math.min(50,now-time)*.0009;time=now
 const distance=(v.pair0+v.pair1)*v.pair2/2
 for(const m of meshes){
 let b=m.userData.part===1,q=b?-angle*v.pair0/v.pair1:angle
 m.rotation.z=q
 if(b){let x=distance+3*v.pair2;m.position.set(distance-x*Math.cos(q),-x*Math.sin(q),0)}
 }
 draw();frame=requestAnimationFrame(animate)
 }
}

if(document.querySelector('#ctl input') && (ready||$('info').textContent))$('startup')?.remove()
