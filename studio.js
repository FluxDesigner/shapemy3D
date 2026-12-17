var delay,
  last,
  ready,
  stats,
  ids = [
    "box",
    "org",
    "vase",
    "lamp",
    "desk",
    "drw",
    "stk",
    "jar",
    "thm",
    "vac",
    ...Object.keys(extra),
  ];
function read(k, d) {
  try {
    return JSON.parse(localStorage.getItem("sm2" + k)) ?? d;
  } catch {
    return d;
  }
}
function write(k, d) {
  try {
    localStorage.setItem("sm2" + k, JSON.stringify(d));
    return true;
  } catch {
    return false;
  }
}
function count(e) {
  if (e !== "json") write("exports", read("exports", 0) + 1);
}
function msg(x) {
  $("dlmsg").hidden = false;
  $("dlmsg").textContent = x;
}
lang = read("lang", "cs");if(!Object.prototype.hasOwnProperty.call(LG,lang))lang="cs";
$("lg").value = lang;
document.documentElement.dataset.theme = read("theme", "light");
mode = location.search.slice(1).split("&")[0];
if (!ids.includes(mode)) mode = "box";
const key = "draft" + mode;
function config() {
  return {
    rev: 2,
    mode,
    p: Object.fromEntries(Object.entries(v).filter(([k, x]) => x !== V0[k])),
    col,
  };
}
function restore(o) {
  if (o?.mode !== mode || o.rev !== 2 || !o.p) throw Error("JSON");
  let tmp = { ...V0 };
  for (let [k, x] of Object.entries(o.p)) {
    if (k === "lay" && mode === "drw" && x) {
      let n = 0;
      function tree(t, d) {
        if (!t || d > 20 || ++n > 500) throw Error();
        if (!t.d) return {};
        if (!["h", "v"].includes(t.d) || !(t.p > 0 && t.p < 1)) throw Error();
        return { d: t.d, p: +t.p, a: tree(t.a, d + 1), b: tree(t.b, d + 1) };
      }
      tmp.lay = tree(x, 0);
      tmp.layN = o.p.layN;
      continue;
    }
    if (!Object.prototype.hasOwnProperty.call(V0,k)) continue;
    if (typeof V0[k] === "string") {
      if (typeof x === "string") tmp[k] = x.slice(0, 28);
    } else if (Number.isFinite(x) && Math.abs(x) <= 1000) tmp[k] = x;
  }
  for (let [k, x] of Object.entries(tmp)) {
    if (typeof x !== "number") continue;
    if ((k === "trayX" || k === "trayY") && x < 15) tmp[k] = 0;
    if (k === "xc" || k === "xr")
      tmp[k] = Math.min(10, Math.max(1, Math.round(x)));
    if (["xk", "xw", "xd", "xt", "xbx"].includes(k) && x <= 0) tmp[k] = V0[k];
    if (k === "nzbn") tmp[k] = Math.min(24, Math.max(4, Math.round(x)));
  }
  v = tmp;
  col = Object.fromEntries(
    ["b", "l", "i"].filter((k) => o.col?.[k]).map((k) => [k, hex(o.col[k])]),
  );
}
function inspect(g) {
  if (!g.P.length || g.info.startsWith('<span class="warn"'))
    throw Error(g.info.replace(/<[^>]+>/g, ""));
  let lo = [Infinity, Infinity, Infinity],
    hi = lo.map((x) => -x),
    vol = 0,
    n = 0;
  for (let p of g.P) {
    let a = p.a,
      j = 0,
      V = 0;
    for (let i = 0; i < a.length; i += 9) {
      let x = a[i],
        y = a[i + 1],
        z = a[i + 2],
        u = a[i + 3] - x,
        b = a[i + 4] - y,
        c = a[i + 5] - z,
        d = a[i + 6] - x,
        e = a[i + 7] - y,
        f = a[i + 8] - z;
      let X = b * f - c * e,
        Y = c * d - u * f,
        Z = u * e - b * d;
      if (!Number.isFinite(X + Y + Z)) throw Error("NaN");
      if (!X && !Y && !Z) continue;
      V += x * X + y * Y + z * Z;
      n++;
      for (let k = 0; k < 9; k++) {
        let q = k % 3,
          r = a[i + k];
        lo[q] = Math.min(lo[q], r);
        hi[q] = Math.max(hi[q], r);
        a[j++] = r;
      }
    }
    p.a = a.subarray(0, j);
    vol += Math.abs(V) / 6000;
  }
  if (!n) throw Error("∅");
  last = g;
  stats = { dims: hi.map((x, i) => x - lo[i]), vol, n };
  return g;
}
function update(fit) {
  clearTimeout(delay);
  ready = false;
  try {
    rebuild(fit);
    ready = true;
    if(mode!=="mesh"&&!new URLSearchParams(location.search).has('example'))write(key, config());
    measure();
  } catch (e) {
    ready=false; $("info").textContent = "⚠ " + e.message;
    $("result").textContent = "⚠ Export blokován · poslední náhled";
    console.warn(e);
  }
  for (let el of document.querySelectorAll("#bStl,#mf,#parts,#svg,#step,#bPng"))
    el.disabled = !ready;
}
function measure() {
  let [w, d, h] = stats.dims,
    bed = ["px", "py", "pz"].map((k) => +$(k).value),
    mass = (stats.vol * +$("mat").value * +$("fill").value) / 100;
  let ok = w <= bed[0] && d <= bed[1] && h <= bed[2];
  $("result").textContent =
    (ok ? "✓ XYZ " : "⚠ XYZ > ") +
    stats.dims.map((x) => +x.toFixed(2)).join(" × ") +
    " mm · " +
    stats.n +
    " △\n≈ " +
    mass.toFixed(1) +
    " g · " +
    ((mass * +$("price").value) / 1000).toFixed(2) +
    " Kč";
  $("result").style.color = ok ? "var(--ink)" : "var(--warn)";
  write("machine", Object.fromEntries(inputs.map((k) => [k, $(k).value])));
}
function showPre() {
  let a = $("pre");
  a.replaceChildren();
  function option(name, p) {
    let b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => {
      v = JSON.parse(JSON.stringify({ ...V0, ...p }));
      start();
    };
    a.append(b);
  }
  option("↺ Reset", {});
  for (let q of PRE[mode] || []) option(T(q.n), q.p);
  $("secTitle").textContent = extra[mode]?.title || $("t" + mode).textContent;
  write("lang", lang);
  write("theme", document.documentElement.dataset.theme);
}
let printers = {
  "A1 mini": [180, 180, 180],
  A1: [256, 256, 256],
  P1S: [256, 256, 256],
  X1C: [256, 256, 256],
  "Prusa MINI+": [180, 180, 180],
  MK4S: [250, 210, 220],
  "Ender 3": [220, 220, 250],
  Custom: null,
};
let inputs = ["machine", "px", "py", "pz", "mat", "price", "fill"];
$("print").innerHTML =
  '<b>Print lab</b><select id="machine">' +
  Object.keys(printers)
    .map((x) => "<option>" + x + "</option>")
    .join("") +
  '</select><div class="xyz">' +
  ["px", "py", "pz"]
    .map(
      (k, i) =>
        "<label>" +
        "XYZ"[i] +
        " mm<input type=number min=1 value=180 id=" +
        k +
        "></label>",
    )
    .join("") +
  '</div><div class="xyz"><label>Filament<select id="mat"><option value="1.24">PLA</option><option value="1.27">PETG</option><option value="1.04">ABS</option></select></label><label>Kč/kg<input id="price" type=number min=0 value=399></label><label title="Efektivní podíl plastu včetně stěn">Objem %<input id="fill" type=number min=1 max=100 value=100></label></div><p id="result"></p><small>Odhad z objemu celé sestavy. Ověř v sliceru.</small>';
for (let k of inputs) {
  let el = $(k);
  el.value = read("machine", {})[k] ?? el.value;
  el.onchange = () => {
    if (k === "machine" && printers[el.value])
      printers[el.value].forEach((x, i) => ($(inputs[i + 1]).value = x));
    if (k.startsWith("p") && k !== "price") $("machine").value = "Custom";
    if (el.type === "number")
      el.value = Math.min(+el.max || 50000, Math.max(+el.min, +el.value));
    if (ready) measure();
  };
}
function btn(parent, id, name, fn) {
  let el = document.createElement("button");
  el.id = id;
  el.textContent = name;
  el.onclick = fn;
  parent.append(el);
  return el;
}
let bar = document.createElement("nav");
$("view").after(bar);
bar.className = "actions";
btn(bar, "home", "← Galerie", () => (location.href = "index.html"));
btn(bar, "store", "Uložit", () => {
  let name = prompt("Název", mode);
  if(name && read("saved",[]).length>=500)return msg("Max 500")
  if (name)
    msg(
      write("saved", [{ name, ...config() }, ...read("saved", [])])
        ? "✓ Uloženo"
        : "Storage error",
    );
});
btn(bar, "share", "Sdílet", async () => {
  if(location.protocol==="file:"){save(mode,"json",JSON.stringify(config()));msg("Offline · JSON");return}
  let url =
    location.href.split("#")[0] +
    "#" +
    encodeURIComponent(JSON.stringify(config()));
  try {
    await navigator.clipboard.writeText(url);
    msg("✓ URL");
  } catch {
    prompt("URL", url);
  }
});
btn(bar, "json", "↓ JSON", () => save(mode, "json", JSON.stringify(config())));
btn(bar, "load", "↑ JSON", () => {
  let input = document.createElement("input");
  input.type = "file";
  input.accept = ".json";
  input.onchange = async () => {
    try {
      let o = JSON.parse(await input.files[0].text());
      if (o.mode !== mode) throw Error();
      restore(o);
      start();
    } catch {
      msg("⚠ JSON / generátor");
    }
  };
  input.click();
});
for (let [name, a, b] of [
  ["XY", -Math.PI / 2, 0.001],
  ["XZ", -Math.PI / 2, Math.PI / 2],
  ["YZ", 0, Math.PI / 2],
  ["ISO", -1.2, 1],
])
  btn($("vtools"), name, name, () => {
    th = a;
    ph = b;
    update(true);
  });
btn(bar, "full", "⛶", () => $("view").requestFullscreen?.());
if (mode === "drw")
  btn(bar, "split", "Rozdělit X", () => {
    v.trayX = v.trayY = 0;
    v.xsp = 1;
    v.xbx = Math.max(100, Math.min(500, +$("px").value - 10));
    v.xc = Math.max(2, Math.ceil(v.xw / v.xbx));
    v.xk = 1;
    v.lay = null;
    start();
  });
if (mode === "car" || mode === "fit")
  $("noticeArea").after(
    Object.assign(document.createElement("p"), {
      textContent:
        mode === "car"
          ? "Osy protáhni karoserií. Nasaď kola a přilep pouze koncové kroužky. Malé díly, prototyp."
          : "Zleva 6 otvorů s rostoucí radiální vůlí. Vyber volný chod a přenes hodnotu do spoje.",
    }),
  );
function start() {
  lbl();
  ui();
  showPre();
  update(true);
  if (["jar", "stk"].includes(mode)) flk();
}
try {
  restore(
    location.hash
      ? JSON.parse(decodeURIComponent(location.hash.slice(1)))
      : read(key, null),
  );
} catch {}
start();
function wrapPanel(cl, selectors) {
  let el = document.createElement("div");
  el.className = cl;
  document.querySelector(".panel").append(el);
  for (let node of document.querySelectorAll(selectors)) el.append(node);
}
wrapPanel("left", "#secTitle,#ctl,#noticeArea,.panel>p");
wrapPanel("right", "#info,#print,.btns,#dlmsg");

// Keep undo snapshots independent of saved designs and of other generators.
(function(){
 const past=[],future=[]
 let current=JSON.stringify(config()),replaying=false
 const undo=btn(bar,'undo','↶',()=>move(past,future)),redo=btn(bar,'redo','↷',()=>move(future,past))
 undo.title='Zpět · ⌘Z';redo.title='Znovu · ⇧⌘Z'
 $('home').after(undo,redo)
 function state(){undo.disabled=!past.length&&ready;redo.disabled=!future.length}
 function remember(){
 if(replaying)return
 const next=JSON.stringify(config())
 if(ready&&next!==current){past.push(current);if(past.length>50)past.shift();current=next;future.length=0}
 state()
 }
 function move(from,to){
 if(!ready){replaying=true;restore(JSON.parse(current));start();replaying=false;state();return}
 if(!from.length)return
 to.push(current);current=from.pop();replaying=true
 try{restore(JSON.parse(current));start()}finally{replaying=false;state()}
 }
 const originalUpdate=update
 update=function(fit){originalUpdate(fit);remember()}
 document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.target.matches('input,textarea')){e.preventDefault();(e.shiftKey?redo:undo).click()}})
 $('ctl').addEventListener('change',e=>{if(e.target.type==='color')remember()})
 state()
})()
write('recent',[mode,...read('recent',[]).filter(x=>x!==mode)].slice(0,4))
