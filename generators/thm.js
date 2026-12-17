function thmItems() {
  var A = [
    ["hyh", 282, 30, 60, 0.1],
    ["hyf", 283, 30, 70, 0.1],
    ["hyd", 284, 5, 40, 0.5],
    ["hyr", 285, 0, 6, 0.25],
    ["hyp", 286, 2, 8, 0.25],
    ["hyt", 287, 0, 0.6, 0.05],
    ["hys", 288, "sel", [289, 290, 291, 292]],
    ["hyw", 2, 50, 160, 1],
  ];
  if (v.hys == 0 || v.hys == 2) A.push(["hyv", 4, 50, 200, 1]);
  if (v.hys == 0 || v.hys == 2) A.push(["hyc", 41, 0, 40, 1]);
  A.push(
    ["hyz", 293, 14, 80, 1],
    ["hya", 302, 0, 65, 1],
    ["hyl", 5, 1.6, 6, 0.2],
    ["hyg", 294, 0, 4, 1],
  );
  return A.concat(surfItems());
}
function thmOutline(sh, W, Hh, rc) {
  var Rr = W / 2,
    p,
    k;
  if (sh == 0) {
    var yc = Math.max(Rr, Hh - Rr),
      rb = Math.max(0.5, Math.min(rc, Rr - 0.5, yc - 0.5));
    p = carc(Rr - rb, rb, rb, -Math.PI / 2, 0, 6).concat(
      carc(0, yc, Rr, 0, Math.PI, 36),
      carc(-Rr + rb, rb, rb, Math.PI, 1.5 * Math.PI, 6),
    );
    return { p: p, cy: yc };
  }
  if (sh == 1) {
    var cut = Rr * 0.3,
      th = Math.asin((Rr - cut) / Rr);
    return { p: carc(0, Rr - cut, Rr, -th, Math.PI + th, 72), cy: Rr - cut };
  }
  if (sh == 2)
    return {
      p: rr(-Rr, 0, Rr, Hh, Math.max(0, Math.min(rc, Rr - 0.5, Hh / 2 - 0.5))),
      cy: Hh / 2,
    };
  p = [];
  for (k = 0; k < 6; k++)
    p.push([
      Rr * Math.cos((k * Math.PI) / 3),
      Rr * Math.sin((k * Math.PI) / 3) + Rr * 0.866,
    ]);
  return { p: p, cy: Rr * 0.866 };
}
function clipY(Pp, yc) {
  var out = [],
    n = Pp.length,
    i;
  for (i = 0; i < n; i++) {
    var a = Pp[i],
      b = Pp[(i + 1) % n],
      ia = a[1] >= yc,
      ib = b[1] >= yc;
    if (ia) out.push(a);
    if (ia != ib) {
      var t = (yc - a[1]) / (b[1] - a[1]);
      out.push([a[0] + t * (b[0] - a[0]), yc]);
    }
  }
  return out.filter(function (pt, q) {
    var w = out[(q + 1) % out.length];
    return Math.hypot(pt[0] - w[0], pt[1] - w[1]) > 1e-6;
  });
}
function thmParts() {
  var tol = v.hyt,
    hr = v.hyh / 2 + tol,
    fr = v.hyf / 2 + tol + 0.1,
    tp = v.hyp,
    cb = Math.min(v.hyr, tp - 1),
    Dp = v.hyz,
    tw = v.hyl,
    sh = Math.round(v.hys),
    o = thmOutline(sh, v.hyw, v.hyv, v.hyc),
    ol = o.p,
    cy = o.cy,
    inn = insetPoly(ol, tw),
    P = [],
    i,
    ta = Math.tan((v.hya * Math.PI) / 180),
    tilt = ta > 0.005,
    dO = dist2poly(0, cy, ol),
    dI = dist2poly(0, cy, inn),
    warn = {
      P: [{ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 }],
      info: '<span class="warn">' + T(57) + "</span>",
    };
  function oc(zt) {
    return tilt ? clipY(ol, zt * ta) : ol;
  }
  function ic(zt) {
    return tilt ? clipY(inn, zt * ta + tw) : inn;
  }
  if (v.hyf <= v.hyh || dO < fr + 3 || dI < hr + 1 || Dp - tp < 6 || hr < 10)
    return warn;
  if (
    tilt &&
    ((tp + v.hyd) * ta + tw + 0.5 > cy - hr ||
      oc(Dp).length < 3 ||
      ic(Dp).length < 3)
  )
    return {
      P: warn.P,
      info:
        '<span class="warn">' +
        T(303) +
        " (max ≈ " +
        Math.max(
          0,
          Math.floor(
            (Math.atan((cy - hr - tw - 0.5) / (tp + v.hyd)) * 180) / Math.PI,
          ),
        ) +
        "°)</span>",
    };
  var ng = Math.min(Math.round(v.hyg), Math.floor((dO - 2 - (fr + 2)) / 3));
  if (cb > 0.05) {
    var gd = 0.6;
    if (ng > 0 && cb >= 1.2) {
      var prev = fr;
      for (i = 0; i < ng; i++) {
        var ai = fr + 2 + i * 3,
          bi = ai + 1.2;
        if (ai - prev > 0.3)
          P.push({ a: ex(cir(0, cy, ai, 72), gd, cir(0, cy, prev, 72)), k: 0 });
        prev = bi;
      }
      P.push({ a: ex(oc(gd), gd, cir(0, cy, prev, 72)), k: 0 });
      P.push({ a: tz(ex(oc(cb), cb - gd, cir(0, cy, fr, 72)), gd), k: 0 });
    } else P.push({ a: ex(oc(cb), cb, cir(0, cy, fr, 72)), k: 0 });
    P.push({ a: tz(ex(oc(tp), tp - cb, cir(0, cy, hr, 72)), cb), k: 0 });
  } else P.push({ a: ex(oc(tp), tp, cir(0, cy, hr, 72)), k: 0 });
  if (!tilt) P.push({ a: tz(ex(ol, Dp - tp, inn), tp), k: 0 });
  else {
    var nsl = Math.max(1, Math.ceil((Dp - tp) / 0.5)),
      dz = (Dp - tp) / nsl;
    for (i = 0; i < nsl; i++) {
      var zt = tp + (i + 1) * dz;
      P.push({ a: tz(ex(oc(zt), dz, ic(zt)), tp + i * dz), k: 0 });
    }
  }
  /* zdobení jen na viditelných částech: spodní (stojná) strana se nezdobí a vzor nezasahuje pod šikmou podložku */
  if (v.sdk > 0)
    decoOutline(
      P,
      ol,
      v.sdk,
      v.sda,
      v.sdh,
      1.5,
      Dp - 1.5,
      0,
      function (f) {
        return f.tx > 0.35;
      },
      tilt
        ? function (f) {
            return (f.y - v.sda * 0.5) / ta;
          }
        : null,
    );
  return {
    P: P,
    info:
      "⌀ " +
      F(2 * hr) +
      " / " +
      F(2 * fr) +
      " " +
      unit +
      " · ↕ " +
      F(Dp) +
      " " +
      unit +
      " · ↗ " +
      Math.round(v.hya) +
      "°<br>" +
      T(301),
  };
}

/* HUBICE PRO VYSAVAČE: spojení (univerzální nebo Dyson) -> přechod z kruhu na otvor hubice -> tělo -> volitelný ohyb. Sací kanál je průchozí. */
