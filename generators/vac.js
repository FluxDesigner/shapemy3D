var NZT = [
  { nzw: 70, nzh: 8, nzlt: 45, nzlb: 60, nzba: 0, nzbr: 40, nzlc: 30, nzsn: 4 },
  {
    nzw: 180,
    nzh: 14,
    nzlt: 70,
    nzlb: 20,
    nzba: 0,
    nzbr: 40,
    nzlc: 30,
    nzsn: 5,
  },
  {
    nzw: 100,
    nzh: 12,
    nzlt: 50,
    nzlb: 20,
    nzba: 0,
    nzbr: 40,
    nzlc: 30,
    nzsn: 5,
  },
  {
    nzw: 60,
    nzh: 8,
    nzlt: 40,
    nzlb: 30,
    nzba: 45,
    nzbr: 45,
    nzlc: 40,
    nzsn: 4,
  },
  {
    nzw: 50,
    nzh: 8,
    nzlt: 35,
    nzlb: 20,
    nzba: 90,
    nzbr: 25,
    nzlc: 45,
    nzsn: 4,
  },
  {
    nzw: 150,
    nzh: 10,
    nzlt: 60,
    nzlb: 60,
    nzba: 0,
    nzbr: 40,
    nzlc: 30,
    nzsn: 5,
  },
  {
    nzw: 60,
    nzh: 60,
    nzlt: 40,
    nzlb: 20,
    nzba: 0,
    nzbr: 40,
    nzlc: 30,
    nzsn: 2,
  },
  {
    nzw: 70,
    nzh: 70,
    nzlt: 40,
    nzlb: 15,
    nzba: 0,
    nzbr: 40,
    nzlc: 30,
    nzsn: 2,
  },
];
function vacItems() {
  var A = [["vcat", 305, "sel", [306, 307, 376]]];
  if (v.vcat == 0)
    A.push(
      ["vtd", 308, "sel", [309, 310, 311, 312, 313]],
      ["vcm", 314, "sel", [315, 316, 317]],
      ["vtm", 318, 20, 70, 0.5],
      ["vcc", 319, 0, 0.8, 0.05],
      ["vci", 320, 10, 80, 1],
    );
  else if (v.vcat == 2)
    A.push(
      ["vum", 380, "sel", [381, 382]],
      ["vud", 377, 20, 60, 0.5],
      ["vux", 378, 24, 70, 0.5],
      ["vul", 379, 25, 120, 1],
      ["vuc", 384, 0, 1.5, 0.1],
      ["vun", 383, 0, 3, 0.2],
    );
  else {
    A.push(
      ["vdw", 368, 1.2, 2.4, 0.1],
      ["vde", 369, 30, 40, 0.5],
      ["vdx", 370, 0, 80, 1],
      ["vdr", 371, 0, 1.5, 0.1],
    );
  }
  A.push(
    ["nzwl", 321, 1.6, 5, 0.2],
    ["nzty", 323, "sel", [324, 325, 326, 327, 328, 329, 330, 331]],
    ["nzw", 332, 10, 250, 1],
    ["nzh", 333, 4, 120, 1],
    ["nzlt", 334, 10, 120, 1],
    ["nzlb", 335, 0, 200, 1],
    ["nzba", 336, 0, 120, 5],
  );
  if (v.nzba > 0)
    A.push(
      ["nzbr", 337, 15, 120, 1],
      ["nzlc", 338, 0, 150, 1],
      ["nzbp", 340, "sel", [341, 342]],
    );
  A.push(["nzsn", 339, 2, 10, 0.5]);
  if (v.nzty == 7)
    A.push(
      ["nzbh", 350, 1.5, 6, 0.5],
      ["nzbn", 351, 4, 24, 1],
      ["nzbk", 352, 1, 4, 1],
      ["nzbs", 353, 0.3, 0.8, 0.05],
    );
  return A;
}
function sgn(x) {
  return x < 0 ? -1 : 1;
}
function ring2(a, b, n, K) {
  var p = [],
    k,
    t,
    c,
    s;
  for (k = 0; k < K; k++) {
    t = (2 * Math.PI * k) / K;
    c = Math.cos(t);
    s = Math.sin(t);
    p.push([
      a * sgn(c) * Math.pow(Math.abs(c), 2 / n),
      b * sgn(s) * Math.pow(Math.abs(s), 2 / n),
    ]);
  }
  return p;
}
function vol3(a) {
  var s = 0,
    i;
  for (i = 0; i < a.length; i += 9)
    s +=
      (a[i] * (a[i + 4] * a[i + 8] - a[i + 7] * a[i + 5]) -
        a[i + 1] * (a[i + 3] * a[i + 8] - a[i + 6] * a[i + 5]) +
        a[i + 2] * (a[i + 3] * a[i + 7] - a[i + 6] * a[i + 4])) /
      6;
  return s;
}
function fixOr(a) {
  if (vol3(a) >= 0) return a;
  for (var i = 0; i < a.length; i += 9)
    for (var j = 0; j < 3; j++) {
      var t = a[i + 3 + j];
      a[i + 3 + j] = a[i + 6 + j];
      a[i + 6 + j] = t;
    }
  return a;
}
function ringPolys(Ro, Ri, gaps) {
  var g = gaps.slice().sort(function (a, b) {
      return a[0] - b[0];
    }),
    out = [],
    i,
    n = g.length;
  for (i = 0; i < n; i++) {
    var a = g[i],
      b = g[(i + 1) % n],
      bo = b[0] + (i == n - 1 ? 2 * Math.PI : 0),
      s0 = a[0] + Math.asin(Math.min(0.99, a[1] / 2 / Ro)),
      e0 = bo - Math.asin(Math.min(0.99, b[1] / 2 / Ro)),
      s1 = a[0] + Math.asin(Math.min(0.99, a[1] / 2 / Ri)),
      e1 = bo - Math.asin(Math.min(0.99, b[1] / 2 / Ri));
    if (e0 - s0 > 0.02 && e1 - s1 > 0.02)
      out.push(carc(0, 0, Ro, s0, e0, 24).concat(carc(0, 0, Ri, e1, s1, 24)));
  }
  return out;
}
/* ADAPTÉR DYSON V7–V12 podle návrhu Stuarta Mackieho (Thingiverse, CC BY-NC-SA 4.0): trubka Ø35, tlačítko s ohebným jazýčkem (U-výřez),
   malé tlačítko (náběh), vodicí lišty a vzduchová těsnicí komora. Převedeno z jeho OpenSCAD souboru na vrstvové sestavení (bez booleovských operací). */
function clipHP(Pp, nx, ny, c) {
  var out = [],
    n = Pp.length,
    i;
  for (i = 0; i < n; i++) {
    var a = Pp[i],
      b = Pp[(i + 1) % n],
      da = nx * a[0] + ny * a[1] - c,
      db = nx * b[0] + ny * b[1] - c;
    if (da >= 0) out.push(a);
    if (da >= 0 != db >= 0) {
      var t = da / (da - db);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  }
  return out.filter(function (pt, q) {
    var w = out[(q + 1) % out.length];
    return Math.hypot(pt[0] - w[0], pt[1] - w[1]) > 1e-6;
  });
}
function ringCuts(Ro, Ri, ivs) {
  var g = ivs
      .map(function (q) {
        return {
          oa: Math.PI - Math.asin(q[1] / Ro),
          ob: Math.PI - Math.asin(q[0] / Ro),
          ia: Math.PI - Math.asin(q[1] / Ri),
          ib: Math.PI - Math.asin(q[0] / Ri),
        };
      })
      .sort(function (a, b) {
        return a.oa - b.oa;
      }),
    out = [],
    i,
    n = g.length;
  for (i = 0; i < n; i++) {
    var a = g[i],
      b = g[(i + 1) % n],
      w = i == n - 1 ? 2 * Math.PI : 0,
      so = a.ob,
      eo = b.oa + w,
      si = a.ib,
      ei = b.ia + w;
    if (eo - so > 0.01 && ei - si > 0.01)
      out.push(carc(0, 0, Ro, so, eo, 20).concat(carc(0, 0, Ri, ei, si, 20)));
  }
  return out;
}
function dysM(P, w, De, Hx, red) {
  var Ro = 17.5,
    Ri = Ro - w,
    zc = 36.1,
    A = [],
    i,
    k,
    z0,
    oc = cir(0, 0, Ro, 72),
    ic = cir(0, 0, Ri, 72),
    nT = 84,
    dz = (45.8 - 4) / nT,
    Pi = Math.PI;
  function add(a) {
    A.push(a);
  }
  function cutIvs(z) {
    if (z < 4 || z >= zc + 9.7) return [];
    if (z <= zc)
      return [
        [8.9, 9.7],
        [-9.7, -8.9],
      ];
    var d = z - zc,
      ob = d <= 0.8 ? 9.7 : Math.sqrt(Math.max(0, 94.09 - d * d)),
      ib = d < 8.9 ? Math.sqrt(79.21 - d * d) : 0;
    return ib > 0.05
      ? [
          [ib, ob],
          [-ob, -ib],
        ]
      : [[-ob, ob]];
  }
  /* trubka s U-výřezem kolem tlačítka (ohebný jazýček) */
  add(ex(oc, 4, ic));
  for (i = 0; i < nT; i++) {
    z0 = 4 + i * dz;
    var ivs = cutIvs(z0 + dz / 2);
    if (!ivs.length) add(tz(ex(oc, dz, ic), z0));
    else
      ringCuts(Ro, Ri, ivs).forEach(function (pg) {
        add(tz(ex(pg, dz), z0));
      });
  }
  add(tz(ex(oc, 52 - 45.8, ic), 45.8));
  /* velké tlačítko (Ø17,8, výška 4 mm) */
  for (z0 = 27.2; z0 < 44.99; z0 += 0.5) {
    var dd = z0 + 0.25 - zc,
      ww = Math.sqrt(Math.max(0, 79.21 - dd * dd));
    if (ww < 0.3) continue;
    add(
      tz(
        ex(
          carc(
            0,
            0,
            21.5,
            Pi - Math.asin(ww / 21.5),
            Pi + Math.asin(ww / 21.5),
            10,
          ).concat(
            carc(
              0,
              0,
              17.3,
              Pi + Math.asin(ww / 17.3),
              Pi - Math.asin(ww / 17.3),
              10,
            ),
          ),
          0.5,
        ),
        z0,
      ),
    );
  }
  /* malé tlačítko: Ø14, náběh 8° */
  var c8 = Math.cos((8 * Pi) / 180),
    t8 = Math.tan((8 * Pi) / 180);
  for (k = 0; k < 28; k++) {
    var zl = (k + 0.5) * 0.5,
      wz = Math.sqrt(Math.max(0, 49 - (zl - 7) * (zl - 7)));
    if (wz < 0.3) continue;
    var s = zl * t8,
      ro = 17.5 + s,
      ri = Math.min(15.5 + s, 17.2);
    add(
      tz(
        ex(
          carc(
            0,
            0,
            ro,
            Pi - Math.asin(wz / ro),
            Pi + Math.asin(wz / ro),
            8,
          ).concat(
            carc(0, 0, ri, Pi + Math.asin(wz / ri), Pi - Math.asin(wz / ri), 8),
          ),
          0.5 * c8,
        ),
        9.3 + k * 0.5 * c8,
      ),
    );
  }
  /* vodicí lišty (2×), spodní zkosení 45° */
  var st = carc(0, -19, 1, Pi, 2 * Pi, 8).concat([
    [1, -17.5],
    [-1, -17.5],
  ]);
  for (k = 0; k < 5; k++) {
    var zm = k * 0.5 + 0.25,
      pg = clipHP(st, 0, 1, -17.5 - zm);
    if (pg.length < 3) continue;
    add(tz(ex(pg, 0.5), 5 + k * 0.5));
    add(
      tz(
        ex(
          pg.map(function (q) {
            return [-q[0], -q[1]];
          }),
          0.5,
        ),
        5 + k * 0.5,
      ),
    );
  }
  add(tz(ex(st, 31.1 - 2.5), 7.5));
  add(
    tz(
      ex(
        st.map(function (q) {
          return [-q[0], -q[1]];
        }),
        31.1 - 2.5,
      ),
      7.5,
    ),
  );
  /* vzduchová těsnicí komora (tenká stěna na straně tlačítka, strop zkosený 45°) */
  var bc = cir(0, 0, Ri, 72),
    x0b = -11.3 + w,
    x1b = -10.1 + w,
    xr = 34.5 - w;
  for (i = 0; i < 104; i++) {
    z0 = i * 0.5;
    var zm2 = z0 + 0.25,
      xa,
      xb;
    if (zm2 < 1.2) {
      xa = -Ri;
      xb = x1b;
    } else if (zm2 <= 45) {
      xa = x0b;
      xb = x1b;
    } else {
      xa = x0b - (zm2 - 45);
      xb = Math.min(x1b, xr - zm2);
    }
    if (xb - xa < 0.05) continue;
    var pc = clipHP(clipHP(bc, 1, 0, xa), -1, 0, -xb);
    if (pc.length >= 3) add(tz(ex(pc, 0.5), z0));
  }
  /* přechodový kužel (5 mm) a prodloužení */
  var Re = De / 2,
    nj = 10;
  for (i = 0; i < nj; i++) {
    var t = (i + 0.5) / nj,
      r1 = Ro + (Re - Ro) * t;
    add(
      tz(
        ex(cir(0, 0, r1, 72), 5 / nj, cir(0, 0, r1 - w, 72)),
        52 + (i * 5) / nj,
      ),
    );
  }
  var ne = Math.max(0, Math.ceil(Hx));
  for (i = 0; i < ne; i++) {
    var t2 = (i + 0.5) / ne,
      r2 = Re - (red / 2) * t2;
    add(
      tz(
        ex(cir(0, 0, r2, 72), Hx / ne, cir(0, 0, r2 - w, 72)),
        57 + (i * Hx) / ne,
      ),
    );
  }
  var tot = 0,
    o = 0;
  A.forEach(function (a) {
    tot += a.length;
  });
  var buf = new Float32Array(tot);
  A.forEach(function (a) {
    buf.set(a, o);
    o += a.length;
  });
  P.push({ a: fuseTube(A, [w, De, Hx, red].join(",")), k: 0 });
  var rt = Re - (Hx > 0 ? red / 2 : 0);
  return { z: 57 + Hx, ro: rt, ri: rt - w };
}
function vacParts() {
  var P = [],
    bad = function (t) {
      return {
        P: [{ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 }],
        info: '<span class="warn">' + t + "</span>",
      };
    },
    w = v.nzwl,
    ty = Math.round(v.nzty),
    K = 56,
    i,
    k,
    ro0,
    ri0,
    ro1,
    ri1,
    z0 = 0,
    info = "",
    status = "",
    dys0 = false;
  if (v.nzh < 2 * w + 3 || v.nzw < 2 * w + 3) return bad(T(355));
  /* 1) spojení */
  if (v.vcat == 0) {
    var mode = Math.round(v.vcm),
      tube = v.vtm,
      clr = v.vcc,
      La = v.vci;
    if (mode == 1) {
      ri0 = ri1 = tube / 2 + clr;
      ro0 = ro1 = ri0 + w;
    } else {
      ro1 = tube / 2 - clr;
      ri1 = ro1 - w;
      ro0 = mode == 2 ? ro1 - Math.min(v.vct, La) : ro1;
      ri0 = ro0 - w;
    }
    if (ri1 < 4) return bad(T(356));
    z0 = La;
  } else if (v.vcat == 2) {
    var um = Math.round(v.vum),
      UL = v.vul,
      tipR = v.vud / 2 - v.vuc,
      topR = v.vux / 2 + v.vuc,
      cin = Math.max(0, Math.min(v.vun, UL / 3)),
      led = 1.5,
      uo0,
      uo1,
      ui0,
      ui1,
      uz,
      ut = [];
    if (v.vux <= v.vud + 0.5) return bad(T(389));
    if (um == 0) {
      uo0 = tipR;
      uo1 = topR;
      ui0 = uo0 - w;
      ui1 = uo1 - w;
    } else {
      ui0 = topR;
      ui1 = tipR;
      uo0 = ui0 + w;
      uo1 = ui1 + w;
    }
    if (Math.min(ui0, ui1) < 4) return bad(T(356));
    [v.vud, (v.vud + v.vux) / 2, v.vux].forEach(function (D) {
      uz =
        um == 0
          ? ((D / 2 - uo0) / (uo1 - uo0)) * UL
          : ((ui0 - D / 2) / (ui0 - ui1)) * UL;
      ut.push(
        "Ø" + F(D) + " → " + F(Math.max(0, Math.min(UL, uz))) + " " + unit,
      );
    });
    z0 = UL + (um == 1 ? led : 0);
    ro1 = uo1;
    ri1 = ui1 - (um == 1 ? led : 0);
    ro0 = ro1;
    ri0 = ri1;
    status =
      T(390) +
      ((Math.atan(Math.abs(uo1 - uo0) / UL) * 180) / Math.PI).toFixed(1) +
      "°<br>" +
      T(um == 0 ? 385 : 386) +
      ut.join("; ");
  } else {
    var dm = dysM(P, v.vdw, v.vde, v.vdx, v.vdr);
    z0 = dm.z;
    ro1 = dm.ro;
    ri1 = dm.ri;
    ro0 = ro1;
    ri0 = ri1;
    dys0 = true;
    status = T(365) + "<br>" + T(372);
  }
  /* 2) sekce podél osy */
  var secs = [],
    pos = [0, 0, 0],
    phi = 0,
    TT;
  function add(ao, bo, ai, bi, n) {
    secs.push({
      p: pos.slice(),
      phi: phi,
      ao: ao,
      bo: bo,
      ai: ai,
      bi: bi,
      n: n,
    });
  }
  var aO = v.nzw / 2,
    bO = v.nzh / 2,
    aI = aO - w,
    bI = bO - w,
    sn = v.nzsn;
  if (ty >= 6) {
    aO = bO = Math.min(aO, bO);
    aI = bI = aO - w;
    sn = 2;
  }
  var dGrow = Math.max(0, aO - ro1, bO - ro1, ri1 - aI, ri1 - bI),
    Lt = Math.max(v.nzlt, dGrow),
    ext = Lt > v.nzlt + 0.01;
  if (v.vcat == 0) {
    pos = [0, 0, 0];
    add(ro0, ro0, ri0, ri0, 2);
    pos = [0, 0, z0];
    add(ro1, ro1, ri1, ri1, 2);
  } else if (v.vcat == 2) {
    var uq = function (z) {
        var t = z / UL;
        return [uo0 + (uo1 - uo0) * t, ui0 + (ui1 - ui0) * t];
      },
      q0 = uq(0),
      q1;
    pos = [0, 0, 0];
    if (cin > 0.05) {
      var sg = um == 0 ? -cin : cin;
      add(q0[0] + sg, q0[0] + sg, q0[1] + sg, q0[1] + sg, 2);
      q1 = uq(cin);
      pos = [0, 0, cin];
      add(q1[0], q1[0], q1[1], q1[1], 2);
    } else add(q0[0], q0[0], q0[1], q0[1], 2);
    pos = [0, 0, UL];
    add(uo1, uo1, ui1, ui1, 2);
    if (um == 1) {
      pos = [0, 0, UL + led];
      add(uo1, uo1, ui1 - led, ui1 - led, 2);
    }
  } else {
    if (dys0) {
      pos = [0, 0, z0 - 0.2];
      add(ro1, ro1, ri1, ri1, 2);
    }
    pos = [0, 0, z0];
    add(ro1, ro1, ri1, ri1, 2);
  }
  var NS = 26;
  for (k = 1; k <= NS; k++) {
    var s = k / NS,
      e = s * s * (3 - 2 * s);
    pos = [0, 0, z0 + Lt * s];
    add(
      ro1 + (aO - ro1) * e,
      ro1 + (bO - ro1) * e,
      ri1 + (aI - ri1) * e,
      ri1 + (bI - ri1) * e,
      2 + (sn - 2) * e,
    );
  }
  var zT = z0 + Lt,
    Lb = v.nzlb,
    nb = Math.max(1, Math.ceil(Lb / 20));
  for (k = 1; k <= nb; k++) {
    pos = [0, 0, zT + (Lb * k) / nb];
    add(aO, bO, aI, bI, sn);
  }
  var zB = zT + Lb,
    ang = (v.nzba * Math.PI) / 180;
  if (ang > 0.01) {
    var R = v.nzbr,
      na = Math.max(3, Math.ceil(v.nzba / 4)),
      px = 0,
      pz = zB;
    for (k = 1; k <= na; k++) {
      var f = (ang * k) / na;
      pos = [R * (1 - Math.cos(f)), 0, zB + R * Math.sin(f)];
      phi = f;
      add(aO, bO, aI, bI, sn);
    }
    var Lc = v.nzlc,
      nc = Math.max(1, Math.ceil(Lc / 20)),
      p0 = pos.slice();
    for (k = 1; k <= nc && Lc > 0.01; k++) {
      pos = [
        p0[0] + ((Lc * k) / nc) * Math.sin(phi),
        0,
        p0[2] + ((Lc * k) / nc) * Math.cos(phi),
      ];
      add(aO, bO, aI, bI, sn);
    }
  }
  /* 3) síť (vnější + vnitřní plocha + čela), orientace se sjednotí podle objemu */
  var swap = Math.round(v.nzbp) == 1,
    T3 = [];
  function wp(sc, x, y) {
    var nx = Math.cos(sc.phi),
      nz = -Math.sin(sc.phi);
    return swap
      ? [sc.p[0] + x * nx, sc.p[1] + y, sc.p[2] + x * nz]
      : [sc.p[0] + y * nx, sc.p[1] + x, sc.p[2] + y * nz];
  }
  function tri(a, b, c) {
    T3.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
  }
  var Ro_ = [],
    Ri_ = [],
    minW = 1e9,
    minC = 1e9;
  secs.forEach(function (sc) {
    var po = ring2(sc.ao, sc.bo, sc.n, K),
      pi = ring2(sc.ai, sc.bi, sc.n, K);
    Ro_.push(
      po.map(function (q) {
        return wp(sc, q[0], q[1]);
      }),
    );
    Ri_.push(
      pi.map(function (q) {
        return wp(sc, q[0], q[1]);
      }),
    );
    pi.forEach(function (q, idx) {
      if (idx % 4 == 0) minW = Math.min(minW, dist2poly(q[0], q[1], po));
    });
    minC = Math.min(minC, sc.ai, sc.bi);
  });
  var m = secs.length;
  for (i = 0; i < m - 1; i++)
    for (k = 0; k < K; k++) {
      var kk = (k + 1) % K;
      tri(Ro_[i][k], Ro_[i + 1][k], Ro_[i][kk]);
      tri(Ro_[i + 1][k], Ro_[i + 1][kk], Ro_[i][kk]);
      tri(Ri_[i][k], Ri_[i][kk], Ri_[i + 1][k]);
      tri(Ri_[i + 1][k], Ri_[i][kk], Ri_[i + 1][kk]);
    }
  for (k = 0; k < K; k++) {
    var k2 = (k + 1) % K;
    tri(Ro_[0][k], Ro_[0][k2], Ri_[0][k]);
    tri(Ro_[0][k2], Ri_[0][k2], Ri_[0][k]);
    tri(Ro_[m - 1][k2], Ro_[m - 1][k], Ri_[m - 1][k]);
    tri(Ro_[m - 1][k2], Ri_[m - 1][k], Ri_[m - 1][k2]);
  }
  P.push({ a: fixOr(new Float32Array(T3)), k: 0 });
  /* 4) kartáčová hubice: čelní deska s otvory pro štětiny */
  if (ty == 7) {
    var se = secs[m - 1],
      rs = se.ai * v.nzbs,
      hd = v.nzbh / 2,
      rings = Math.round(v.nzbk),
      per = Math.round(v.nzbn),
      holes = [cir(0, 0, rs, 48)],
      tx = Math.sin(se.phi),
      tzv = Math.cos(se.phi);
    for (k = 0; k < rings; k++) {
      var rk =
        rs +
        hd +
        1.5 +
        (se.ai - rs - 2 * hd - 3) * (rings == 1 ? 0.5 : k / (rings - 1));
      for (i = 0; i < per; i++) {
        var th = (2 * Math.PI * (i + (k % 2) * 0.5)) / per;
        holes.push(cir(rk * Math.cos(th), rk * Math.sin(th), hd, 12));
      }
    }
    var pl = exH(ring2(se.ao, se.bo, 2, 64), holes, 6);
    P.push({
      a: fixOr(
        mv(pl, function (X, Y, Z) {
          var q = wp(se, X, Y);
          return [q[0] + Z * tx, q[1], q[2] + Z * tzv];
        }),
      ),
      k: 0,
    });
  }
  info =
    "↕ " +
    F(secs[m - 1].p[2]) +
    " " +
    unit +
    " · " +
    T(354) +
    ": " +
    minW.toFixed(1) +
    " mm" +
    (ext ? "<br>" + T(367) + F(Lt) + " " + unit : "");
  if (minW < 1.2) info += '<br><span class="warn">' + T(355) + "</span>";
  if (minC < 1.5) info += '<br><span class="warn">' + T(356) + "</span>";
  if (status) info += "<br><span>" + status + "</span>";
  return { P: P, info: info };
}

let dysonCache = {};
function fuseTube(arr, key) {
  if (!window.solid) {
    if (!window.solids) throw Error("CAD");
    solids.then(() => update(true));
    throw Error("CAD …");
  }
  if (dysonCache.key === key) return dysonCache.out;
  let objects = [];
  try {
    for (let a of arr) {
      let map = new Map(),
        vertices = [],
        tri = [];
      for (let i = 0; i < a.length; i += 3) {
        let v = [a[i], a[i + 1], a[i + 2]].map(
            (n) => Math.round(n * 1e5) / 1e5,
          ),
          k = v.join(",");
        if (!map.has(k)) {
          map.set(k, map.size);
          vertices.push(...v);
        }
        tri.push(map.get(k));
      }
      let m = new solid.Manifold(
        new solid.Mesh({
          numProp: 3,
          vertProperties: new Float32Array(vertices),
          triVerts: new Uint32Array(tri),
        }),
      );
      objects.push(m);
    }
    let union = solid.Manifold.union(objects);
    objects.push(union);
    let clean = union.simplify(0.003);
    objects.push(clean);
    let mesh = clean.getMesh(),
      out = new Float32Array(mesh.triVerts.length * 3);
    mesh.triVerts.forEach((v, i) => {
      for (let k = 0; k < 3; k++)
        out[i * 3 + k] = mesh.vertProperties[v * 3 + k];
    });
    dysonCache = { key, out };
    return out;
  } finally {
    objects.forEach((x) => x.delete());
  }
}
