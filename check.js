function auditMesh(P) {
  let odd = 0,
    over = 0;
  for (let { a } of P) {
    let edges = new Map();
    for (let i = 0; i < a.length; i += 9) {
      let v = [];
      for (let j = i; j < i + 9; j += 3)
        v.push(
          [a[j], a[j + 1], a[j + 2]]
            .map((n) => Math.round(n * 10000))
            .join(","),
        );
      for (let j = 0; j < 3; j++) {
        let l = v[j],
          r = v[(j + 1) % 3],
          k = l < r ? l + "|" + r : r + "|" + l;
        edges.set(k, (edges.get(k) || 0) + 1);
      }
      let x = a[i + 3] - a[i],
        y = a[i + 4] - a[i + 1],
        z = a[i + 5] - a[i + 2],
        u = a[i + 6] - a[i],
        b = a[i + 7] - a[i + 1],
        c = a[i + 8] - a[i + 2];
      let Z = x * b - y * u;
      if (
        Z < -Math.hypot(y * c - z * b, z * u - x * c) &&
        Math.min(a[i + 2], a[i + 5], a[i + 8]) > 0.25
      )
        over++;
    }
    for (let n of edges.values()) if (n !== 2) odd++;
  }
  return { odd, over };
}
if (typeof document === "undefined")
  onmessage = (e) => postMessage(auditMesh(e.data));
else {
  let printPanel = $("print");
  let report = document.createElement("p"),
    seq = 0;
  btn(printPanel, "audit", "Kontrola sítě", () => {
    if (!ready) return;
    let now = last,
      id = ++seq;
    function display({ odd, over }) {
      if (now === last && id === seq)
        report.textContent =
          "Hrany s počtem stěn ≠ 2: " +
          odd +
          " · spodní trojúhelníky nad 45°: " +
          over +
          ". Orientační test po částech, ověř v sliceru.";
    }
    if (location.protocol === "file:") display(auditMesh(last.P));
    else {
      let worker = new Worker("check.js");
      worker.onmessage = (e) => {
        display(e.data);
        worker.terminate();
      };
      worker.postMessage(last.P);
    }
  });
  printPanel.append(report);
  let fitKey = () => {const spec=read("labSpec",{}),n=spec.nozzle??.4;return "fit."+$("machine").value+"."+$("mat").value+(n===.4?"":".nozzle"+n)};
  let target = {
    bushing:"bushing1",box: "c",
    org: "oic",
    stk: "qtol",
    plug: "plug1",
    car: "car3",
    thm: "hyt",
    vac: "vcc",
  }[mode];
  let calibration = document.createElement("div");
  printPanel.append(calibration);
  function refresh() {
    report.textContent = "";
    calibration.replaceChildren();
    if (!ready) return;
    if (mode === "fit") {
      let label = document.createElement("p");
      label.textContent =
        "Vyber radiální vůli pro tento materiál a tiskárnu (mm)";
      calibration.append(label);
      for (let i = 0; i < 6; i++) {
        let gap = +(v.fit0 + i * v.fit1).toFixed(2);
        btn(calibration, "gap" + i, gap.toFixed(2), () => {
          write(fitKey(), gap);
          refresh();
        }).className = gap === read(fitKey(), -1) ? "active" : "";
      }
    } else if (target && $("n_" + target)) {
      let gap = read(fitKey(), null);
      if (gap != null)
        btn(calibration, "apply", "ShapeFit → " + gap + " mm", () => {
          let x = $("n_" + target);
          x.value = gap / K;
          x.dispatchEvent(new Event("input"));
          x.dispatchEvent(new Event("change"));
        });
      else
        btn(
          calibration,
          "calibrate",
          "ShapeFit ↗",
          () => (location.href = "editor.html?fit"),
        );
    }
    if (["drw", "jar", "box", "fit", "car","pair"].includes(mode)) {
      for (let [k, parts] of Object.entries(groups(last.P))) {
        let b = new THREE.Box3();
        for (let p of parts) b.union(new THREE.Box3().setFromArray(p.a));
        let dims = b.getSize(new THREE.Vector3()).toArray(),
          el = document.createElement("div");
        el.textContent =
          "ZIP " +
          k +
          " · " +
          dims.map((x) => +x.toFixed(1)).join(" × ") +
          " mm " +
          (dims.every((x, i) => x <= +$(inputs[i + 1]).value + 0.001)
            ? "✓"
            : "⚠");
        calibration.append(el);
      }
    }
  }
  let baseMeasure = measure;
  measure = function () {
    baseMeasure();
    refresh();
  };
  refresh();
  if (mode === "drw") {
    btn(bar, "xy", "Samostatné misky XY", () => {
      v.xsp = 0;
      v.trayX = Math.max(15, +$("px").value - 5);
      v.trayY = Math.max(15, +$("py").value - 5);
      start();
    });
    btn(bar, "normal", "Vlastní mřížka", () => {
      v.trayX = v.trayY = v.xsp = 0;
      start();
    });
  }
}

if(typeof document!=='undefined'){
 const cost=document.createElement('details')
 cost.className='cost'
 const labels=lang==='cs'?['Zakázka · náklady','Kusů','Min / kus','Průměr W','Kč / kWh']:['Job cost','Copies','Min / item','Average W','Kč / kWh']
 cost.innerHTML='<summary>'+labels[0]+'</summary>'
 const defaults=read('shop',[1,0,0,0])
 const controls=defaults.map((val,i)=>{
 const label=document.createElement('label')
 label.textContent=labels[i+1]
 const field=document.createElement('input')
 field.type='number';field.min=i?0:1;field.step=i?'any':1;field.value=val
 field.onchange=()=>{field.value=Math.min(100000,Math.max(i?0:1,i?+field.value:Math.round(+field.value)));compute()}
 label.append(field);cost.append(label);return field
 })
 const result=document.createElement('p');cost.append(result)
 $('print').append(cost)
 function compute(){
 if(!ready){result.textContent='—';return}
 const vals=controls.map(x=>+x.value),[n,min,w,price]=vals
 const g=stats.vol*+$('mat').value*+$('fill').value/100
 const power=min*w*price/60000
 const total=n*(power+g*+$('price').value/1000)
 result.textContent=(n*g).toFixed(1)+' g · '+(n*min/60).toFixed(2)+' h · '+(lang==='cs'?'energie ':'energy ')+(power*n).toFixed(2)+' Kč · Σ '+total.toFixed(2)+' Kč'
 write('shop',vals)
 }
 const prev=measure
 measure=function(){prev();compute()}
 compute()
 const oldUpdate=update
 update=function(fit){oldUpdate(fit);if(!ready)compute()}
}
