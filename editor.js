function cur() {
  if (extra[mode]) return extra[mode]();
  if (mode == "box") return boxParts();
  if (mode == "org") return orgParts();
  if (mode == "vase") return vaseParts();
  if (mode == "lamp") return lampParts();
  if (mode == "desk") return deskParts();
  if (mode == "drw") return drawerParts();
  if (mode == "stk") return stackParts();
  if (mode == "jar") return jarParts();
  if (mode == "thm") return thmParts();
  if (mode == "vac") return vacParts();
  return boxParts();
}

/* 3D NÁHLED & SCÉNA */
var view = $("view"),
  R = renderer(),
  S = new THREE.Scene(),
  C = new THREE.PerspectiveCamera(40, 1, 1, 6500);
C.up.set(0, 0, 1);
view.insertBefore(R.domElement, view.firstChild);
R.localClippingEnabled = true;

S.add(new THREE.HemisphereLight(0xffffff, 0x667788, 0.8));
var dl = new THREE.DirectionalLight(0xffffff, 0.75);
dl.position.set(1, -1.5, 2);
S.add(dl);

var cutPl = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e6),
  mBox = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }),
  mLid = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }),
  mIns = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }),
  meshes = [],
  grid = new THREE.GridHelper(600, 60, 0xffffff, 0xffffff);

grid.rotation.x = Math.PI / 2;
grid.position.z = -0.05;
S.add(grid);

function css(n) {
  return getComputedStyle(document.documentElement).getPropertyValue(n).trim();
}

var th = -1.2,
  ph = 1.0,
  dist = 180,
  tgt = new THREE.Vector3();
var showEdges = 0,
  showDims = 0,
  bb = null,
  layRedraw = null,
  edgeMat = new THREE.LineBasicMaterial({ color: 0x000000 }),
  dimC = $("dim"),
  dctx = dimC.getContext("2d");
function drawDims() {
  var w = view.clientWidth,
    hh = view.clientHeight,
    dp = Math.min(1.5, devicePixelRatio) || 1;
  dimC.width = w * dp;
  dimC.height = hh * dp;
  dctx.setTransform(dp, 0, 0, dp, 0, 0);
  dctx.clearRect(0, 0, w, hh);
  if (!showDims || !bb) return;
  function P3(x, y, z) {
    var q = new THREE.Vector3(x, y, z).project(C);
    return [((q.x + 1) / 2) * w, ((1 - q.y) / 2) * hh];
  }
  var a = bb.mn,
    b = bb.mx,
    ac = css("--acc") || "#0b7a75",
    pn = css("--panel") || "#fff";
  dctx.strokeStyle = ac;
  dctx.lineWidth = 1.5;
  dctx.font = "12px sans-serif";
  [
    [[a[0], a[1], a[2]], [b[0], a[1], a[2]], b[0] - a[0]],
    [[b[0], a[1], a[2]], [b[0], b[1], a[2]], b[1] - a[1]],
    [[a[0], a[1], a[2]], [a[0], a[1], b[2]], b[2] - a[2]],
  ].forEach(function (l) {
    var p = P3(l[0][0], l[0][1], l[0][2]),
      q = P3(l[1][0], l[1][1], l[1][2]);
    dctx.beginPath();
    dctx.moveTo(p[0], p[1]);
    dctx.lineTo(q[0], q[1]);
    dctx.stroke();
    dctx.fillStyle = ac;
    dctx.fillRect(p[0] - 3, p[1] - 3, 6, 6);
    dctx.fillRect(q[0] - 3, q[1] - 3, 6, 6);
    var tx = F(l[2]) + " " + unit,
      mx = (p[0] + q[0]) / 2,
      my = (p[1] + q[1]) / 2,
      tw = dctx.measureText(tx).width;
    dctx.fillStyle = pn;
    dctx.fillRect(mx - tw / 2 - 4, my - 9, tw + 8, 18);
    dctx.fillStyle = ac;
    dctx.fillText(tx, mx - tw / 2, my + 4);
  });
}

function draw() {
  var w = view.clientWidth,
    h = view.clientHeight;
  if (
    R.domElement.height !== Math.floor(h * Math.min(1.5, devicePixelRatio)) ||
    R.domElement.width !== Math.round(w * Math.min(1.5, devicePixelRatio))
  ) {
    R.setPixelRatio(Math.min(1.5, devicePixelRatio));
    R.setSize(w, h, false);
    C.aspect = w / h;
    C.updateProjectionMatrix();
  }
  R.setClearColor(css("--scene"));
  mBox.color.set(col.b || css("--box"));
  mLid.color.set(col.l || css("--lid"));
  mIns.color.set(col.i || css("--ins"));
  grid.material.color.set(css("--grid"));

  C.position.set(
    tgt.x + dist * Math.sin(ph) * Math.cos(th),
    tgt.y + dist * Math.sin(ph) * Math.sin(th),
    tgt.z + dist * Math.cos(ph),
  );
  C.lookAt(tgt);
  edgeMat.color.set(getComputedStyle(document.body).color);
  R.render(S, C);
  drawDims();
}

function rebuild(fit) {
  var g = inspect(cur()),
    mn = [1e9, 1e9, 1e9],
    mxx = [-1e9, -1e9, -1e9];
  meshes.forEach(function (m) {
    S.remove(m);
    m.geometry.dispose();
  });
  meshes = [];

  g.P.forEach(function (p) {
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(p.a, 3));
    geo.computeVertexNormals();
    var m = new THREE.Mesh(geo, p.k == 2 ? mIns : p.k ? mLid : mBox);
    S.add(m);
    m.userData.part = p.part ?? p.k;
    m.userData.lid = !!(g.sim && p.k == 1);
    m.userData.an = p.an || null;
    m.userData.cm = p.cm || null;
    m.userData.ex = p.ex || null;
    m.userData.gen = p.gen || null;
    m.userData.deco = p.deco || 0;
    meshes.push(m);
    if (showEdges) {
      var le = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo, 28),
        edgeMat,
      );
      le.userData = m.userData;
      S.add(le);
      meshes.push(le);
    }
    for (var i = 0; i < p.a.length; i++) {
      var j = i % 3;
      if (p.a[i] < mn[j]) mn[j] = p.a[i];
      if (p.a[i] > mxx[j]) mxx[j] = p.a[i];
    }
  });

  tgt.set((mn[0] + mxx[0]) / 2, (mn[1] + mxx[1]) / 2, (mn[2] + mxx[2]) / 2);
  bb = { mn: mn, mx: mxx };
  if (fit || !bb)
    dist =
      Math.max(mxx[0] - mn[0], mxx[1] - mn[1], mxx[2] - mn[2]) *
      (view.clientHeight<400?2.85:2.38) *
      Math.max(1, view.clientHeight / view.clientWidth);
  curSim = g.sim || null;
  simRes = "";
  if (curSim) {
    simPts = collectPts(g.P);
    simRes = simSweep();
  }
  applySim();
  $("info").innerHTML = g.info + (simRes ? "<br>" + simRes : "");
  if (mode == "drw" && layRedraw) layRedraw();
  if (window.refreshView) refreshView();
  draw();
}

/* OVLÁDÁNÍ & ROZHRANÍ */
function upd() {
  ready = false;
  document.querySelectorAll(".btns button").forEach((e) => (e.disabled = true));
  clearTimeout(delay);
  delay = setTimeout(update, 90);
}
function hex(x) {
  return /^#[0-9a-f]{6}$/i.test(x) ? x : "#888888";
}

function ui() {
  var c = $("ctl");
  c.innerHTML = "";
  layRedraw = null;
  if (mode == "drw" && !v.trayX) layEditor(c);
  var items =
    mode == "box"
      ? DEF.box.concat(ribItems(), surfItems())
      : mode == "org"
        ? orgItems()
        : mode == "desk"
          ? DEF.desk.concat(ribItems(), surfItems())
          : mode == "stk"
            ? stackItems().concat(surfItems())
            : mode == "jar"
              ? jarItems()
              : mode == "vac"
                ? vacItems()
                : mode == "thm"
                  ? thmItems()
                  : mode == "drw"
                    ? DEF.drw.concat(surfItems())
                    : DEF[mode];

  items.forEach(function (d) {
    if (
      mode === "drw" &&
      v.trayX &&
      !["xw", "xd", "xh", "xcl", "xt", "xf", "xrr"].includes(d[0])
    )
      return;
    var k = d[0],
      K = /mm/.test(LG.cs.split("|")[d[1]]) ? window.K : 1,
      lab = U(T(d[1])),
      ty = d[2],
      r = document.createElement("div"),
      id = "i_" + k,
      e;
    r.className = "row";
    if (ty === "sel")
      v[k] = Math.max(0, Math.min(d[3].length - 1, Math.round(v[k])));
    if (typeof ty === "number")
      v[k] = Math.min(
        d[3],
        Math.max(d[2], d[4] === 1 ? Math.round(v[k]) : v[k]),
      );
    if (ty == "chk") {
      r.innerHTML =
        '<label><input type="checkbox" id="' +
        id +
        '"' +
        (v[k] ? " checked" : "") +
        "> " +
        lab +
        "</label>";
      r.firstChild.firstChild.onchange = function (ev) {
        v[k] = ev.target.checked ? 1 : 0;
        ui();
        upd(k);
      };
    } else if (ty == "txt") {
      r.innerHTML =
        '<label for="' +
        id +
        '">' +
        lab +
        '</label><input type="text" id="' +
        id +
        '" maxlength="28">';
      e = r.children[1];
      e.value = v[k];
      e.style.gridColumn = "1/3";
      e.style.width = "100%";
      e.oninput = function () {
        v[k] = e.value;
        flk();
      };
    } else if (ty == "fnt") {
      r.innerHTML =
        '<label for="' +
        id +
        '">' +
        lab +
        '</label><select id="' +
        id +
        '">' +
        STKF.map(function (n, i) {
          return (
            '<option value="' +
            i +
            '"' +
            (v[k] == i ? " selected" : "") +
            ">" +
            n +
            "</option>"
          );
        }).join("") +
        "</select>";
      e = r.children[1];
      e.style.gridColumn = "1/3";
      e.onchange = function () {
        v[k] = +e.value;
        flk();
      };
    } else if (ty == "sel") {
      r.innerHTML =
        '<label for="' +
        id +
        '">' +
        lab +
        '</label><select id="' +
        id +
        '">' +
        d[3]
          .map(function (n, i) {
            return (
              '<option value="' +
              i +
              '"' +
              (v[k] == i ? " selected" : "") +
              ">" +
              T(n) +
              "</option>"
            );
          })
          .join("") +
        "</select>";
      e = r.children[1];
      e.onchange = function () {
        v[k] = +e.value;
        if (k === "lsrc" && v.lsrc) v.lcab = 1;
        if (k == "nzty" && NZT[+e.value]) Object.assign(v, NZT[+e.value]);
        if (k == "vtd" && v.vtd < 4) v.vtm = [32, 35, 36, 38][v.vtd];
        ui();
        update(k == "lsrc" || k == "os" || k == "vs" || k == "lp" || k == "fxt");
      };
    } else {
      var at =
        'min="' +
        d[2] / K +
        '" max="' +
        d[3] / K +
        '" step="' +
        +(d[4] / K).toFixed(10) +
        '" value="' +
        +(v[k] / K).toFixed(5) +
        '"';
      r.innerHTML =
        '<label for="n_' +
        k +
        '">' +
        lab +
        '</label><input type="range" ' +
        at +
        '><input type="number" id="n_' +
        k +
        '" ' +
        at +
        ">";
      var a = r.children[1],
        b = r.children[2];
      a.oninput = function () {
        b.value = a.value;
        v[k] = +Math.min(
          d[3],
          Math.max(
            d[2],
            d[2] + Math.round((+a.value * K - d[2]) / d[4]) * d[4],
          ),
        ).toFixed(5);
        upd(k);
      };
      b.oninput = function () {
        if (b.value !== "" && !isNaN(+b.value)) {
          a.value = b.value;
          v[k] = +Math.min(
            d[3],
            Math.max(
              d[2],
              d[2] + Math.round((+a.value * K - d[2]) / d[4]) * d[4],
            ),
          ).toFixed(5);
          upd(k);
        }
      };
    }
    if (ty !== "chk" && typeof ty === "number")
      b.onblur = () => (b.value = +(v[k]/K).toFixed(5));
    c.appendChild(r);
  });

  $("noticeArea").innerHTML =
    mode == "lamp" ? '<div class="notice">' + T(114) + "</div>" : "";

  if (mode == "box" || mode == "org" || mode == "stk" || mode == "jar") {
    var cd = document.createElement("div");
    cd.className = "crow";
    cd.innerHTML = "<label>" + T(50) + "</label>";
    [
      ["b", 51, "--box"],
      ["l", 52, "--lid"],
      ["i", 53, "--ins"],
    ].forEach(function (q) {
      if (
        (q[0] == "l" && mode != "box" && mode != "stk" && mode != "jar") ||
        (q[0] == "i" && (mode == "stk" || mode == "jar"))
      )
        return;
      var w = document.createElement("label"),
        i = document.createElement("input");
      w.className = "col";
      i.type = "color";
      i.value = col[q[0]] || hex(css(q[2]));
      i.oninput = function () {
        col[q[0]] = i.value;
        draw();
        write(key, config());
      };
      w.appendChild(i);
      w.appendChild(
        document.createTextNode(T(mode == "stk" && q[0] == "l" ? 11 : q[1])),
      );
      cd.appendChild(w);
    });
    c.appendChild(cd);
  }
  if (mode == "box" && v.hg) simUI(c);
}

/* SIMULACE ZAVŘENÍ VÍKA */
var curSim = null,
  simPts = [],
  simRes = "",
  simAng = 0,
  simTimer = null,
  simRange = null,
  simNum = null;
function collectPts(P) {
  var out = [],
    tot = 0;
  P.forEach(function (q) {
    if (q.k == 1) tot += q.a.length / 3;
  });
  var step = Math.max(1, Math.floor(tot / 5000));
  P.forEach(function (q) {
    if (q.k == 1)
      for (var i = 0; i < q.a.length; i += 3 * step)
        out.push(q.a[i], q.a[i + 1], q.a[i + 2]);
  });
  return out;
}
function simHit(x, y, z, s) {
  var e = 0.03;
  if (
    x <= e ||
    x >= s.W - e ||
    y <= e ||
    y >= s.D - e ||
    z <= e ||
    z >= s.H - e
  )
    return false;
  return !(
    x > s.t - e &&
    x < s.W - s.t + e &&
    y > s.t - e &&
    y < s.D - s.t + e &&
    z > s.f - e
  );
}
function simSweep() {
  var s = curSim,
    a,
    i,
    ca,
    sa,
    y,
    z,
    n = simPts.length;
  for (a = 1; a <= 180; a++) {
    ca = Math.cos((a * Math.PI) / 180);
    sa = Math.sin((a * Math.PI) / 180);
    for (i = 0; i < n; i += 3) {
      y = s.ya + (simPts[i + 1] - s.ya) * ca - (simPts[i + 2] - s.za) * sa;
      z = s.za + (simPts[i + 1] - s.ya) * sa + (simPts[i + 2] - s.za) * ca;
      if (simHit(simPts[i], y, z, s))
        return '<span class="warn">' + T(175) + a + "°</span>";
    }
  }
  return T(174) + " ≈";
}
function applySim() {
  var m4 = null;
  if (curSim && simAng > 0) {
    var a = (simAng * Math.PI) / 180;
    m4 = new THREE.Matrix4()
      .makeTranslation(0, curSim.ya, curSim.za)
      .multiply(new THREE.Matrix4().makeRotationX(a))
      .multiply(new THREE.Matrix4().makeTranslation(0, -curSim.ya, -curSim.za));
  }
  meshes.forEach(function (m) {
    if (!m.userData.lid) return;
    if (m4) {
      m.matrixAutoUpdate = false;
      m.matrix.copy(m4);
    } else {
      m.matrixAutoUpdate = true;
      m.updateMatrix();
    }
    m.matrixWorldNeedsUpdate = true;
  });
}

function simUI(c) {
  var d = document.createElement("div"),
    pb = document.createElement("button");
  d.className = "row";
  d.innerHTML =
    "<label>" +
    T(171) +
    " – " +
    T(173) +
    '</label><input type="range" min="0" max="180" step="1" value="' +
    simAng +
    '"><input type="number" min="0" max="180" value="' +
    simAng +
    '">';
  simRange = d.children[1];
  simNum = d.children[2];
  simRange.oninput = function () {
    simAng = +simRange.value;
    simNum.value = simAng;
    applySim();
    draw();
  };
  simNum.oninput = function () {
    simAng = Math.max(0, Math.min(180, +simNum.value || 0));
    simRange.value = simAng;
    applySim();
    draw();
  };
  pb.textContent = "▶ " + T(172);
  pb.className = "alt";
  pb.style.gridColumn = "1/3";
  pb.onclick = function () {
    clearInterval(simTimer);
    simAng = 0;
    simTimer = setInterval(function () {
      simAng = Math.min(180, simAng + 2);
      simRange.value = simAng;
      simNum.value = simAng;
      applySim();
      draw();
      if (simAng >= 180) clearInterval(simTimer);
    }, 30);
  };
  d.appendChild(pb);
  c.appendChild(d);
}

function lbl() {
  $("bEdge").textContent = T(165);
  $("bDim").textContent = T(166);
  $("bEdge").className = "alt" + (showEdges ? " on" : "");
  $("bDim").className = "alt" + (showDims ? " on" : "");
  $("tbox").textContent = T(42);
  $("torg").textContent = T(43);
  $("tvase").textContent = T(82);
  $("tlamp").textContent = T(83);
  $("tdesk").textContent = T(135);
  $("tdrw").textContent = T(150);
  $("tstk").textContent = T(196);
  $("tjar").textContent = T(215);
  $("tthm").textContent = T(281);
  $("tvac").textContent = T(304);

  $("tbox").className = mode == "box" ? "on" : "";
  $("torg").className = mode == "org" ? "on" : "";
  $("tvase").className = mode == "vase" ? "on" : "";
  $("tlamp").className = mode == "lamp" ? "on" : "";
  $("tdesk").className = mode == "desk" ? "on" : "";
  $("tdrw").className = mode == "drw" ? "on" : "";
  $("tstk").className = mode == "stk" ? "on" : "";
  $("tjar").className = mode == "jar" ? "on" : "";
  $("tthm").className = mode == "thm" ? "on" : "";
  $("tvac").className = mode == "vac" ? "on" : "";

  $("lgl").textContent = T(54) + ":";
  $("unl").textContent = T(55) + ":";
  $("preh").textContent = T(66);
  $("sub").textContent = T(29);
  $("hint").textContent = T(30);
  $("bStl").textContent = T(20);
  $("bPng").textContent = T(21);
  document.documentElement.lang = lang;
}

/* PRESETY & MODELOVÉ KARTY */
var TS = new THREE.Scene(),
  TC = new THREE.PerspectiveCamera(35, 4 / 3, 1, 6500);
TC.up.set(0, 0, 1);
TS.add(new THREE.HemisphereLight(0xffffff, 0x667788, 0.8));
var tl = new THREE.DirectionalLight(0xffffff, 0.75);
tl.position.set(1, -1.5, 2);
TS.add(tl);

function thumb(pp) {
  var g = withP(pp, cur),
    mn = [1e9, 1e9, 1e9],
    mx = [-1e9, -1e9, -1e9],
    ms = [];
  mBox.color.set(css("--box"));
  mLid.color.set(css("--lid"));
  mIns.color.set(css("--ins"));
  g.P.forEach(function (q) {
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(q.a, 3));
    geo.computeVertexNormals();
    var m = new THREE.Mesh(geo, q.k == 2 ? mIns : q.k ? mLid : mBox);
    TS.add(m);
    ms.push(m);
    for (var i = 0; i < q.a.length; i++) {
      var j = i % 3;
      if (q.a[i] < mn[j]) mn[j] = q.a[i];
      if (q.a[i] > mx[j]) mx[j] = q.a[i];
    }
  });

  var cx = (mn[0] + mx[0]) / 2,
    cy = (mn[1] + mx[1]) / 2,
    cz = (mn[2] + mx[2]) / 2,
    d = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]) * 1.8;
  TC.position.set(cx + 0.55 * d, cy - d, cz + 0.75 * d);
  TC.lookAt(cx, cy, cz);
  R.setPixelRatio(1);
  R.setSize(720, 540, false);
  R.setClearColor(0, 0);
  R.render(TS, TC);

  var url = R.domElement.toDataURL("image/png");
  ms.forEach(function (m) {
    TS.remove(m);
    m.geometry.dispose();
  });
  return url;
}

$("bEdge").onclick = function () {
  showEdges = !showEdges;
  lbl();
  update();
};
$("bDim").onclick = function () {
  showDims = !showDims;
  lbl();
  draw();
};
$("vtools").addEventListener("pointerdown", function (e) {
  e.stopPropagation();
});

$("un").onchange = function () {
  unit = $("un").value;
  K = unit == "in" ? 25.4 : 1;
  ui();
  update();
  showPre();
};
$("lg").value = lang;
$("lg").onchange = function () {
  lang = $("lg").value;
  lbl();
  ui();
  update();
  showPre();
};
$("th").onclick = function () {
  var d = document.documentElement,
    c =
      d.dataset.theme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  d.dataset.theme = c == "dark" ? "light" : "dark";
  draw();
  showPre();
};

/* INTERAKCE MYŠÍ A DOTYKEM */
var drag = null,
  pts = {},
  pd = 0;
view.addEventListener("pointerdown", function (e) {
  view.setPointerCapture(e.pointerId);
  pts[e.pointerId] = e;
  drag = { x: e.clientX, y: e.clientY };
});
view.addEventListener("pointermove", function (e) {
  if (!pts[e.pointerId]) return;
  pts[e.pointerId] = e;
  var k = Object.keys(pts);
  if (k.length == 2) {
    var d = Math.hypot(
      pts[k[0]].clientX - pts[k[1]].clientX,
      pts[k[0]].clientY - pts[k[1]].clientY,
    );
    if (pd) dist = Math.min(2600, Math.max(20, (dist * pd) / d));
    pd = d;
    draw();
    return;
  }
  th -= (e.clientX - drag.x) * 0.008;
  ph = Math.min(3, Math.max(0.1, ph - (e.clientY - drag.y) * 0.008));
  drag = { x: e.clientX, y: e.clientY };
  draw();
});

function up(e) {
  delete pts[e.pointerId];
  pd = 0;
}
view.addEventListener("pointerup", up);
view.addEventListener("pointercancel", up);
view.addEventListener(
  "wheel",
  function (e) {
    e.preventDefault();
    dist = Math.min(2600, Math.max(20, dist * (1 + e.deltaY * 0.001)));
    draw();
  },
  { passive: false },
);
window.addEventListener("resize", draw);

/* EXPORT BINÁRNÍHO STL */
function stl(parts=last.P) {
  var A = parts.filter(function (p) {
      return !p.nostl;
    }).map(function (p) {
      return p.a;
    }),
    n = 0,
    o = 84;
  A.forEach(function (a) {
    n += a.length / 9;
  });
  var buf = new ArrayBuffer(84 + n * 50),
    dv = new DataView(buf);
  dv.setUint32(80, n, true);

  A.forEach(function (a) {
    for (var i = 0; i < a.length; i += 9) {
      var ux = a[i + 3] - a[i],
        uy = a[i + 4] - a[i + 1],
        uz = a[i + 5] - a[i + 2],
        wx = a[i + 6] - a[i],
        wy = a[i + 7] - a[i + 1],
        wz = a[i + 8] - a[i + 2];
      var nx = uy * wz - uz * wy,
        ny = uz * wx - ux * wz,
        nz = ux * wy - uy * wx,
        l = Math.hypot(nx, ny, nz) || 1;
      dv.setFloat32(o,nx/l,true)
      dv.setFloat32(o+4,ny/l,true)
      dv.setFloat32(o+8,nz/l,true)
      for(let k=0;k<9;k++)dv.setFloat32(o+12+4*k,a[i+k],true)
      o += 50;
    }
  });
  return buf;
}

var DLT = {
  cs: [
    "Soubor připraven: ",
    "Pokud se stahování nespustilo:",
    "Stáhnout znovu",
    "Otevřít v novém okně",
    "Sdílet / uložit",
    "Stránka běží ve vloženém okně, které může stahování blokovat. Otevři ji ve vlastní záložce nebo v běžném prohlížeči (Chrome, Safari, Firefox).",
    "Skicu se nepodařilo vytvořit.",
  ],
  en: [
    "File ready: ",
    "If the download did not start:",
    "Download again",
    "Open in new window",
    "Share / save",
    "The page is running inside an embedded window that may block downloads. Open it in its own browser tab or in a regular browser (Chrome, Safari, Firefox).",
    "The sketch could not be created.",
  ],
  de: [
    "Datei bereit: ",
    "Falls der Download nicht gestartet ist:",
    "Erneut herunterladen",
    "In neuem Fenster öffnen",
    "Teilen / speichern",
    "Die Seite läuft in einem eingebetteten Fenster, das Downloads blockieren kann. Öffne sie in einem eigenen Browser-Tab oder in einem normalen Browser (Chrome, Safari, Firefox).",
    "Die Skizze konnte nicht erstellt werden.",
  ],
  es: [
    "Archivo listo: ",
    "Si la descarga no se inició:",
    "Descargar de nuevo",
    "Abrir en una ventana nueva",
    "Compartir / guardar",
    "La página se ejecuta en una ventana incrustada que puede bloquear las descargas. Ábrela en su propia pestaña o en un navegador normal (Chrome, Safari, Firefox).",
    "No se pudo crear el boceto.",
  ],
  fr: [
    "Fichier prêt : ",
    "Si le téléchargement n’a pas démarré :",
    "Télécharger à nouveau",
    "Ouvrir dans une nouvelle fenêtre",
    "Partager / enregistrer",
    "La page s’exécute dans une fenêtre intégrée qui peut bloquer les téléchargements. Ouvrez-la dans son propre onglet ou dans un navigateur classique (Chrome, Safari, Firefox).",
    "L’esquisse n’a pas pu être créée.",
  ],
};
function dt(i) {
  return (DLT[lang] || DLT.en)[i];
}
var dlUrl = null;

function embedded() {
  try {
    return window.self !== window.top;
  } catch (x) {
    return true;
  }
}

function showDl(name, blob, url) {
  var box = $("dlmsg"),
    row = document.createElement("div"),
    a,
    b;
  box.innerHTML = "";
  box.hidden = false;
  var t = document.createElement("div");
  t.textContent =
    dt(0) +
    name +
    " (" +
    Math.max(1, Math.round(blob.size / 1024)) +
    " kB). " +
    dt(1);
  box.appendChild(t);
  row.className = "dlrow";
  a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.textContent = dt(2);
  row.appendChild(a);
  b = document.createElement("a");
  b.href = url;
  b.target = "_blank";
  b.rel = "noopener";
  b.textContent = dt(3);
  row.appendChild(b);
  try {
    var f = new File([blob], name, { type: blob.type });
    if (
      navigator.share &&
      navigator.canShare &&
      navigator.canShare({ files: [f] })
    ) {
      var sb = document.createElement("button");
      sb.type = "button";
      sb.className = "lnk";
      sb.textContent = dt(4);
      sb.onclick = function () {
        navigator.share({ files: [f], title: name }).catch(function () {});
      };
      row.appendChild(sb);
    }
  } catch (x) {}
  box.appendChild(row);
  if (embedded()) {
    var nt = document.createElement("div");
    nt.className = "dlnote";
    nt.textContent = dt(5);
    box.appendChild(nt);
  }
}

function save(n, e, d) {
  count(e);
  var name = n + "." + e,
    blob =
      d instanceof Blob
        ? d
        : new Blob([d], {
            type: e == "stl" ? "model/stl" : "application/octet-stream",
          });
  if (dlUrl) {
    var old = dlUrl;
    setTimeout(function () {
      URL.revokeObjectURL(old);
    }, 600000);
  }
  dlUrl = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = dlUrl;
  a.download = name;
  a.style.display = "none";
  document.body.appendChild(a);
  try {
    a.click();
  } catch (x) {}
  setTimeout(function () {
    a.remove();
  }, 1500);
  showDl(name, blob, dlUrl);
}

function sketchBlob(cb) {
  draw();
  var c = document.createElement("canvas"),
    w = R.domElement.width,
    h = R.domElement.height,
    x = c.getContext("2d");
  c.width = w;
  c.height = h;
  x.fillStyle = css("--scene") || "#ffffff";
  x.fillRect(0, 0, w, h);
  x.drawImage(R.domElement, 0, 0);
  if (showDims && dimC.width) x.drawImage(dimC, 0, 0, w, h);
  if (c.toBlob)
    c.toBlob(function (b) {
      cb(b || dataBlob(c));
    }, "image/png");
  else cb(dataBlob(c));
}
function dataBlob(c) {
  try {
    var u = c.toDataURL("image/png").split(",")[1],
      bin = atob(u),
      arr = new Uint8Array(bin.length),
      i;
    for (i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: "image/png" });
  } catch (x) {
    return null;
  }
}

$("bStl").onclick = function () {
  var buf;
  try {
    buf = stl();
  } catch (x) {
    console.error(x);
    return;
  }
  if (ready) save(mode, "stl", buf);
};
$("bPng").onclick = function () {
  sketchBlob(function (b) {
    if (!b) {
      var bx_ = $("dlmsg");
      bx_.hidden = false;
      bx_.textContent = dt(6);
      return;
    }
    save("skica-" + mode, "png", new Blob([b], { type: "image/png" }));
  });
};
