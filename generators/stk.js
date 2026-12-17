var STKF = [
  "Roboto Slab",
  "Oswald",
  "Anton",
  "Fredoka",
  "Righteous",
  "Playfair Display",
];
function stackItems() {
  var A = [
    ["qw", 2, 40, 300, 1],
    ["qd", 3, 40, 300, 1],
    ["qh", 4, 20, 200, 1],
    ["qt", 5, 1.2, 5, 0.2],
    ["qf", 6, 1.2, 5, 0.2],
    ["qr", 41, 0, 30, 1],
    ["qtol", 197, 0, 1.5, 0.05],
    ["qfh", 198, 0, 10, 0.5],
    ["qty", 199, "sel", [200, 201, 202]],
  ];
  if (v.qty == 1) A.push(["qc", 32, 1, 8, 1], ["qrw", 33, 1, 8, 1]);
  A.push(
    ["qww", 203, 0, 250, 1],
    ["qwh", 204, 5, 150, 1],
    ["qwb", 205, 0, 150, 1],
    ["qwr", 206, 0, 20, 1],
    ["qtx", 207, "txt"],
    ["qfo", 12, "fnt"],
    ["qts", 17, 20, 100, 5],
    ["qrl", 16, 0.4, 2.5, 0.1],
    ["qac", 208, "chk"],
  );
  if (!v.qac) A.push(["qdx", 209, -100, 100, 1], ["qdz", 210, -60, 60, 1]);
  return A;
}
function flk() {
  update();
  try {
    var fi = mode == "jar" ? v.jfo : v.qfo,
      tt = mode == "jar" ? v.jtx : v.qtx;
    document.fonts
      .load('700 40px "' + STKF[fi] + '"', tt || "A")
      .then(function () {
        update();
      });
  } catch (x) {}
}
function stackTextGeom(tx, x0, x1, z0, z1) {
  var ppm = 5,
    cw = Math.round((x1 - x0) * ppm),
    ch = Math.round((z1 - z0) * ppm),
    cv = document.createElement("canvas"),
    g,
    fnt,
    m,
    px,
    d,
    o = [],
    y,
    x,
    s,
    rl = v.qrl,
    mnx,
    mxx,
    mny,
    mxy,
    dx = 0,
    dy = 0,
    pass;
  cv.width = cw;
  cv.height = ch;
  g = cv.getContext("2d");
  fnt = '700 100px "' + STKF[v.qfo] + '",sans-serif';
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = fnt;
  m = g.measureText(tx).width || 1;
  px = Math.min((100 * cw * (v.qts / 100)) / m, ch * 0.9);
  for (pass = 0; pass < 2; pass++) {
    g.clearRect(0, 0, cw, ch);
    g.font = fnt.replace("100px", px + "px");
    g.fillText(
      tx,
      cw / 2 + dx + (v.qac ? 0 : v.qdx * ppm),
      ch / 2 + dy + (v.qac ? 0 : -v.qdz * ppm),
    );
    d = g.getImageData(0, 0, cw, ch).data;
    mnx = cw;
    mxx = -1;
    mny = ch;
    mxy = -1;
    for (y = 0; y < ch; y++)
      for (x = 0; x < cw; x++)
        if (d[(y * cw + x) * 4 + 3] > 110) {
          if (x < mnx) mnx = x;
          if (x > mxx) mxx = x;
          if (y < mny) mny = y;
          if (y > mxy) mxy = y;
        }
    if (!v.qac || mxx < 0 || pass) break;
    dx = cw / 2 - (mnx + mxx) / 2;
    dy = ch / 2 - (mny + mxy) / 2;
  }
  return relief(d, cw, ch, x0, z1, -rl, 0.3);
}
function stackParts() {
  var W = v.qw,
    D = v.qd,
    H = v.qh,
    t = v.qt,
    f = v.qf,
    R = Math.max(1, Math.min(v.qr, Math.min(W, D) / 2 - 1)),
    Rc = Math.max(0.5, R - t),
    tol = v.qtol,
    fh = v.qfh,
    ty = Math.round(v.qty),
    zr = fh + f,
    P = [],
    wb = v.qwb,
    ww = ty == 2 ? W - 2 * R - 2 : Math.min(v.qww, W - 2 * R - 2),
    wh = ty == 2 ? H - zr - wb : Math.min(v.qwh, H - zr - wb - 2),
    hasW = ww > 1 && wh > 2,
    i,
    j;
  if (W < 30 || D < 30 || H < zr + 12)
    return {
      P: [{ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 }],
      info: '<span class="warn">' + T(57) + "</span>",
    };
  var outer = rr(0, 0, W, D, R),
    inner = rr(t, t, W - t, D - t, Rc),
    wz0 = zr + wb,
    wz1 = wz0 + wh;
  P.push({ a: tz(ex(outer, f), fh), k: 0 });
  if (fh > 0)
    P.push({
      a: ex(
        rr(t + tol, t + tol, W - t - tol, D - t - tol, Math.max(0.3, Rc - tol)),
        fh,
      ),
      k: 0,
    });
  function ring(z0, h) {
    if (h > 0.01) P.push({ a: tz(ex(outer, h, inner), z0), k: 0 });
  }
  function cring(xa, xb) {
    return outer.concat(
      [
        [xa, 0],
        [xa, t],
      ],
      inner.slice().reverse(),
      [
        [xb, t],
        [xb, 0],
      ],
    );
  }
  if (!hasW) ring(zr, H - zr);
  else {
    ring(zr, wz0 - zr);
    var N = Math.max(1, Math.ceil(wh / 0.8)),
      sl = wh / N,
      zc,
      de,
      ins,
      wi,
      rw = ty == 2 ? 0 : v.qwr;
    for (i = 0; i < N; i++) {
      zc = wz0 + (i + 0.5) * sl;
      de = Math.min(zc - wz0, wz1 - zc);
      ins =
        rw > 0 && de < rw
          ? rw - Math.sqrt(Math.max(0, rw * rw - (rw - de) * (rw - de)))
          : 0;
      wi = Math.max(2, ww - 2 * ins);
      P.push({
        a: tz(ex(cring(W / 2 - wi / 2, W / 2 + wi / 2), sl), wz0 + i * sl),
        k: 0,
      });
    }
    ring(wz1, H - wz1);
  }
  if (ty == 1) {
    var n = Math.max(1, Math.round(v.qc)),
      m = Math.max(1, Math.round(v.qrw)),
      cw = (W - 2 * t - (n - 1) * t) / n,
      rh = (D - 2 * t - (m - 1) * t) / m,
      B = [],
      hd = H - fh - 1,
      xx,
      yy;
    for (i = 1; i < n; i++) {
      xx = t + i * cw + (i - 1) * t;
      B.push([xx, t, zr, xx + t, D - t, hd]);
    }
    for (j = 1; j < m; j++) {
      yy = t + j * rh + (j - 1) * t;
      B.push([t, yy, zr, W - t, yy + t, hd]);
    }
    if (B.length) P.push({ a: bx(B), k: 0 });
  }
  var zx0 = R + 2,
    zx1 = W - R - 2,
    zlo = 0,
    zhi = 0,
    tx = (v.qtx || "").trim();
  if (hasW && wb >= 10) {
    zlo = zr + 1.5;
    zhi = wz0 - 1.5;
  } else if (hasW && ty != 2 && H - wz1 >= 10) {
    zlo = wz1 + 1.5;
    zhi = H - 1.5;
  } else if (!hasW) {
    zlo = zr + 2;
    zhi = H - 2;
  }
  if (tx && zhi - zlo >= 4 && zx1 - zx0 >= 10)
    P.push({ a: stackTextGeom(tx, zx0, zx1, zlo, zhi), k: 1 });
  if (v.sdk > 0)
    decoOutline(
      P,
      outer,
      v.sdk,
      v.sda,
      v.sdh,
      zr + 1.5,
      H - 1.5,
      0,
      function (fr) {
        return fr.y < 1;
      },
    );
  return {
    P: P,
    info:
      F(W) +
      " × " +
      F(D) +
      " × " +
      F(H) +
      " " +
      unit +
      "<br>↕ " +
      F(H - fh) +
      " " +
      unit,
  };
}

/* DÓZY SE ZÁVITEM: pravotočivý lichoběžníkový závit (spodní bok 45° = bez podpor), víko se tiskne dnem nahoru; zdobení a text na boku */
