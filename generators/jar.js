function jarItems() {
  var A = [
    ["jd", 216, 30, 150, 1],
    ["jh", 217, 30, 200, 1],
    ["jt", 5, 1.6, 6, 0.2],
    ["jf", 6, 1.6, 6, 0.2],
    ["jp", 218, 3, 8, 0.5],
    ["jdp", 219, 0.8, 2.5, 0.1],
    ["jth", 220, 8, 30, 1],
    ["jtol", 221, 0, 1, 0.05],
    ["jtl", 222, 1.6, 4, 0.2],
    ["jdc", 223, "sel", [224, 225, 226, 227, 295]],
  ];
  if (v.jdc > 0)
    A.push(
      ["jdt", 228, "sel", [229, 230, 231]],
      ["jda", 232, 3, 20, 0.5],
      ["jdh", 233, 0.4, 2, 0.1],
    );
  A.push(
    ["jtx", 234, "txt"],
    ["jfo", 12, "fnt"],
    ["jts", 17, 20, 100, 5],
    ["jrl", 16, 0.4, 2.5, 0.1],
    ["jtb", 235, 8, 60, 1],
    ["jang", 236, 0, 360, 5],
    ["jac", 208, "chk"],
  );
  if (!v.jac) A.push(["jdx", 209, -100, 100, 1], ["jdz", 210, -60, 60, 1]);
  return A;
}
function helix(prof, pivot, turns, zs, Pt) {
  var n = Math.max(24, Math.round(turns * 56)),
    K = prof.length,
    R = [],
    T = [],
    k,
    j,
    i;
  function tri(a, b, c) {
    T.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  }
  for (k = 0; k <= n; k++) {
    var u = k / n,
      th = u * turns * 2 * Math.PI,
      z = zs + (Pt * th) / (2 * Math.PI),
      s = Math.max(0, Math.min(1, (u * turns) / 0.6, ((1 - u) * turns) / 0.6));
    s = 0.08 + 0.92 * s * s * (3 - 2 * s);
    R.push(
      prof.map(function (q) {
        var r = pivot + (q[0] - pivot) * s;
        return [r * Math.cos(th), r * Math.sin(th), z + q[1]];
      }),
    );
  }
  for (k = 0; k < n; k++)
    for (j = 0; j < K; j++) {
      var A = R[k][j],
        B = R[k + 1][j],
        C = R[k][(j + 1) % K],
        D = R[k + 1][(j + 1) % K];
      tri(A, B, C);
      tri(B, D, C);
    }
  for (i = 1; i < K - 1; i++) {
    tri(R[0][0], R[0][i], R[0][i + 1]);
    tri(R[n][0], R[n][i + 1], R[n][i]);
  }
  return new Float32Array(T);
}
function jarDecor(Pa, kind, cx, cy, Ro, z0, z1, a, hd, ang, half, kc) {
  var i, j, th, n;
  function pk(g) {
    Pa.push({ a: g, k: kc });
  }
  function skip(t) {
    var d = (((t - ang) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    if (d > Math.PI) d = 2 * Math.PI - d;
    return half > 0 && d < half;
  }
  function place(g, t, zc) {
    return mv(g, function (X, Y, Z) {
      var r = Ro - 0.3 + Z;
      return [
        cx + r * Math.cos(t) - X * Math.sin(t),
        cy + r * Math.sin(t) + X * Math.cos(t),
        zc + Y,
      ];
    });
  }
  if (z1 - z0 < a * 0.8) return;
  if (kind == 1) {
    n = Math.max(6, Math.floor((2 * Math.PI * Ro) / (a * 1.15)));
    var pl = rpl(true, a * 0.85, hd);
    for (i = 0; i < n; i++) {
      th = (i * 2 * Math.PI) / n;
      if (skip(th)) continue;
      var cs = Math.cos(th),
        sn = Math.sin(th);
      pk(
        tz(
          ex(
            pl.map(function (q) {
              return [
                cx + (Ro + q[1]) * cs - q[0] * sn,
                cy + (Ro + q[1]) * sn + q[0] * cs,
              ];
            }),
            z1 - z0,
          ),
          z0,
        ),
      );
    }
  } else if (kind == 2) {
    var rh = a * 0.5774,
      rt = rh * 0.88,
      hx = [0, 1, 2, 3, 4, 5].map(function (k) {
        var an = Math.PI / 6 + (k * Math.PI) / 3;
        return [rt * Math.cos(an), rt * Math.sin(an)];
      });
    n = Math.max(6, Math.floor((2 * Math.PI * Ro) / a));
    var rows = Math.floor((z1 - z0 - 2 * rt) / (1.5 * rh)) + 1,
      dth = (2 * Math.PI) / n,
      g = ex(hx, hd + 0.3);
    for (j = 0; j < rows; j++)
      for (i = 0; i < n; i++) {
        th = (i + (j % 2) * 0.5) * dth;
        if (!skip(th)) pk(place(g, th, z0 + rt + j * 1.5 * rh));
      }
  } else if (kind == 3) {
    var ro = a / 2,
      ri = Math.max(0.5, ro - 1),
      ap = [],
      k2;
    for (k2 = 0; k2 <= 10; k2++)
      ap.push([
        ro * Math.cos((k2 / 10) * Math.PI),
        ro * Math.sin((k2 / 10) * Math.PI),
      ]);
    for (k2 = 10; k2 >= 0; k2--)
      ap.push([
        ri * Math.cos((k2 / 10) * Math.PI),
        ri * Math.sin((k2 / 10) * Math.PI),
      ]);
    n = Math.max(6, Math.floor((2 * Math.PI * Ro) / a));
    var rs = ro * 0.9,
      rows2 = Math.floor((z1 - z0 - ro) / rs) + 1,
      dth2 = (2 * Math.PI) / n,
      g2 = ex(ap, hd + 0.3);
    for (j = 0; j < rows2; j++)
      for (i = 0; i < n; i++) {
        th = (i + (j % 2) * 0.5) * dth2;
        if (!skip(th)) pk(place(g2, th, z0 + j * rs));
      }
  } else if (kind == 4) {
    var rr4 = a * 0.42,
      g4 = ex(
        cir(0, 0, rr4, 16),
        hd + 0.3,
        cir(0, 0, Math.max(0.3, rr4 - 0.9), 16),
      ),
      rs4 = a * 0.85,
      rows4 = Math.floor((z1 - z0 - 2 * rr4) / rs4) + 1,
      dth4;
    n = Math.max(6, Math.floor((2 * Math.PI * Ro) / a));
    dth4 = (2 * Math.PI) / n;
    for (j = 0; j < rows4; j++)
      for (i = 0; i < n; i++) {
        th = (i + (j % 2) * 0.5) * dth4;
        if (!skip(th)) pk(place(g4, th, z0 + rr4 + j * rs4));
      }
  }
}
function jarTextGeom(tx, Ro, cx, cy, z0, z1) {
  var ppm = 5,
    Lmax = Math.min(Math.PI * Ro * 0.9, 150),
    cw = Math.round(Lmax * ppm),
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
    q,
    rl = v.jrl,
    mnx,
    mxx,
    mny,
    mxy,
    dx = 0,
    dy = 0,
    pass,
    ang = (v.jang * Math.PI) / 180;
  cv.width = cw;
  cv.height = ch;
  g = cv.getContext("2d");
  fnt = '700 100px "' + STKF[v.jfo] + '",sans-serif';
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = fnt;
  m = g.measureText(tx).width || 1;
  px = Math.min((100 * cw * (v.jts / 100)) / m, ch * 0.9);
  for (pass = 0; pass < 2; pass++) {
    g.clearRect(0, 0, cw, ch);
    g.font = fnt.replace("100px", px + "px");
    g.fillText(tx, cw / 2 + dx + (v.jac ? 0 : v.jdx * ppm), ch / 2 + dy);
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
    if (!v.jac || mxx < 0 || pass) break;
    dx = cw / 2 - (mnx + mxx) / 2;
    dy = ch / 2 - (mny + mxy) / 2;
  }
  return {
    a: mv2(
      relief(d, cw, ch, -cw / 10, z1, -0.3, rl),
      function (X, Y, Z) {
        var th = ang + X / Ro,
          r = Ro + Y;
        return [cx + r * Math.cos(th), cy + r * Math.sin(th), Z];
      },
      true,
    ),
    half: ((mxx - mnx) / 2 / ppm + 2) / Ro,
  };
}
function jarParts() {
  var Ro = v.jd / 2,
    H = v.jh,
    t = v.jt,
    f = v.jf,
    Pt = v.jp,
    d = v.jdp,
    tol = v.jtol,
    hn = v.jth,
    tl = v.jtl,
    tt = 2.4,
    cwe = 0.6,
    du = 0.35 * d,
    B = d + cwe + du,
    Rc = Ro - tl - d - tol,
    Rr = Rc + d + tol,
    Ri = Ro - t,
    Rni = Math.min(Ri, Rc - 1.6),
    dch = Ri - Rni,
    zsn = H - hn,
    cx = Ro,
    cy = Ro,
    lcx = cx + 2 * Ro + 14,
    hl = hn + 1 + tt,
    zLB = B - ((d + tol) * du) / d + tol,
    zLC = B - (tol * du) / d + tol,
    zHC = Pt,
    zHB = Pt + d,
    tj = (hn - 1.2 - B - 0.8) / Pt,
    tlid = (hn + 0.5 - 0.4 - zHB) / Pt,
    J = [],
    Ld = [],
    i,
    P = [];
  if (
    Rc < 8 ||
    Rni < 4 ||
    Pt < B + 1 ||
    zsn - dch - f < 6 ||
    tj < 0.8 ||
    tlid < 0.8 ||
    zHC - zLC < 0.4 ||
    tl < 1.6
  )
    return {
      P: [{ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 }],
      info: '<span class="warn">' + T(57) + "</span>",
    };
  var oc = cir(cx, cy, Ro, 72),
    nn = Math.max(1, Math.ceil(dch / 0.8));
  J.push(ex(oc, f));
  J.push(tz(ex(oc, zsn - dch - f, cir(cx, cy, Ri, 72)), f));
  for (i = 0; i < nn && dch > 0.01; i++)
    J.push(
      tz(
        ex(oc, dch / nn, cir(cx, cy, Ri - (dch * (i + 0.5)) / nn, 72)),
        zsn - dch + (i * dch) / nn,
      ),
    );
  J.push(tz(ex(cir(cx, cy, Rc, 72), hn, cir(cx, cy, Rni, 72)), zsn));
  J.push(
    mv(
      helix(
        [
          [Rc - 0.4, 0],
          [Rc, 0],
          [Rc + d, d],
          [Rc + d, d + cwe],
          [Rc, B],
          [Rc - 0.4, B],
        ],
        Rc - 0.4,
        tj,
        zsn + 1.2,
        Pt,
      ),
      function (X, Y, Z) {
        return [X + cx, Y + cy, Z];
      },
    ),
  );
  var lc = cir(lcx, cy, Ro, 72);
  Ld.push(ex(lc, hn + 1, cir(lcx, cy, Rr, 72)));
  Ld.push(tz(ex(lc, tt), hn + 1));
  Ld.push(
    mv(
      helix(
        [
          [Rr + 0.4, zLB],
          [Rr + 0.4, zHB],
          [Rr, zHB],
          [Rc + tol, zHC],
          [Rc + tol, zLC],
          [Rr, zLB],
        ],
        Rr + 0.4,
        tlid,
        0.4,
        Pt,
      ),
      function (X, Y, Z) {
        return [X + lcx, Y + cy, Z];
      },
    ),
  );
  var tx = (v.jtx || "").trim(),
    ang = (v.jang * Math.PI) / 180,
    half = 0,
    zb = f + 3,
    zt = zsn - dch - 3,
    zc = (zb + zt) / 2,
    jp = [],
    lp = [],
    kind = Math.round(v.jdc),
    tg = Math.round(v.jdt);
  if (tx && zt - zb > 8) {
    var bh = Math.min(v.jtb, zt - zb),
      z0 = Math.max(zb, Math.min(zt - bh, zc - bh / 2 + (v.jac ? 0 : v.jdz))),
      tg_ = jarTextGeom(tx, Ro, cx, cy, z0, z0 + bh);
    J.push(tg_.a);
    half = tg_.half;
  }
  if (kind > 0 && (tg == 0 || tg == 2))
    jarDecor(jp, kind, cx, cy, Ro, zb, zt, v.jda, v.jdh, ang, half, 0);
  if (kind > 0 && (tg == 1 || tg == 2))
    jarDecor(lp, kind, lcx, cy, Ro, 2.5, hl - 2.5, v.jda, v.jdh, 0, 0, 1);
  J.forEach(function (a) {
    P.push({ a: a, k: 0 });
  });
  jp.forEach(function (q) {
    P.push(q);
  });
  Ld.forEach(function (a) {
    P.push({
      a: mv(a, function (X, Y, Z) {
        return [X, 2 * cy - Y, hl - Z];
      }),
      k: 1,
    });
  });
  lp.forEach(function (q) {
    P.push({
      a: mv(q.a, function (X, Y, Z) {
        return [X, 2 * cy - Y, hl - Z];
      }),
      k: 1,
    });
  });
  return {
    P: P,
    info:
      "⌀ " +
      F(2 * Ro) +
      " × " +
      F(H) +
      " " +
      unit +
      "<br>" +
      T(218) +
      ": " +
      F(Pt) +
      " · " +
      T(221) +
      ": " +
      F(tol) +
      " " +
      unit,
  };
}

/* ZDOBENÍ POVRCHU PO OBVODU (platí pro libovolný obrys): 1 vlny, 2 plástev, 3 obloučky, 4 kroužky */
