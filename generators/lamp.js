var LSRC = [
  null,
  { d: 63, h: 27.6, minH: 40, needR: 36.5, ty: "p" },
  { d: 61, h: 8, minH: 40, needR: 35.5, ty: "k", hb: 26 },
  { d: 29, h: 40, minH: 95, needR: 21, ty: "s", hd: 29, hb: 48 },
  { d: 46, h: 45, minH: 95, needR: 31, ty: "s", hd: 46, hb: 58 },
];
function carc(cx, cy, r, a0, a1, n) {
  var p = [],
    k;
  for (k = 0; k <= n; k++) {
    var a = a0 + ((a1 - a0) * k) / n;
    p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return p;
}
function cslot(ox, Ro, Ri, a0, ws, n) {
  var dO = Math.asin(Math.min(0.99, ws / 2 / Ro)),
    dI = Math.asin(Math.min(0.99, ws / 2 / Ri));
  return carc(ox, 0, Ro, a0 + dO, a0 + 2 * Math.PI - dO, n).concat(
    carc(ox, 0, Ri, a0 + 2 * Math.PI - dI, a0 + dI, n),
  );
}
function cdisc(ox, R, a0, ws, rn, n) {
  var d = Math.asin(Math.min(0.99, ws / 2 / R)),
    p = carc(0, 0, R, a0 + d, a0 + 2 * Math.PI - d, n),
    cs = Math.cos(a0),
    sn = Math.sin(a0);
  [
    [rn, -ws / 2],
    [rn, ws / 2],
  ].forEach(function (q) {
    p.push([q[0] * cs - q[1] * sn, q[0] * sn + q[1] * cs]);
  });
  return p.map(function (q) {
    return [q[0] + ox, q[1]];
  });
}
function lampBase(S, Rb, t, ox, cab, ang, hdU, hbU, cd) {
  var P = [],
    a0 = (ang * Math.PI) / 180,
    outer = cir(ox, 0, Rb, 64),
    Rsp = Rb - t - 0.35,
    ws = cd,
    Ri = Rb - 3,
    hb,
    pt,
    rin,
    q;
  if (S.ty == "p") {
    var Rc = S.d / 2 + 0.6,
      fb = 3;
    hb = fb + S.h + 1.5;
    P.push({ a: ex(outer, fb), k: 1 });
    if (cab) {
      // Radial exit from the puck recess, just above the solid floor.
      P.push({ a: tz(ex(cslot(ox, Rb, Rc, a0, cd, 96), cd), fb), k: 1 });
      P.push({ a: tz(ex(outer, hb - fb - cd, cir(ox, 0, Rc, 96)), fb + cd), k: 1 });
    } else P.push({ a: tz(ex(outer, hb - fb, cir(ox, 0, Rc, 48)), fb), k: 1 });
    rin = Math.max(Rc, Rsp - 3);
  } else {
    hb = hbU > 0 ? hbU : S.hb;
    var minBase = (S.ty === "s" ? 4 : S.h + 3) + (cab ? cd + 2 : 1);
    if (!hbU) hb = Math.max(hb, minBase);
    if (hb < minBase) throw Error((lang==="cs"?"Minimální výška základny ":"Minimum base height ")+minBase+" mm");
    if (S.ty==="s" && (hdU || S.hd) > 2*(Rsp-3)) throw Error(lang==="cs"?"Zvětši průměr stínidla nebo zmenši otvor.":"Increase shade diameter or reduce bore.");
    if (S.ty == "s") {
      pt = 4;
      rin = Rsp - 3;
      P.push({
        a: tz(
          ex(outer, pt, cir(ox, 0, (hdU > 0 ? hdU : S.hd) / 2, 48)),
          hb - pt,
        ),
        k: 1,
      });
    } else {
      var Rk = S.d / 2 + 0.6;
      pt = S.h + 3;
      rin = Math.max(Rk, Rsp - 3);
      P.push({
        a: tz(
          ex(
            outer,
            3,
            cab
              ? cdisc(ox, Rk - 6, a0, ws, Rk + 4, 48)
              : cir(ox, 0, Rk - 6, 48),
          ),
          hb - pt,
        ),
        k: 1,
      });
      P.push({
        a: tz(
          ex(
            outer,
            S.h,
            cab ? cdisc(ox, Rk, a0, ws, Rk + 4, 48) : cir(ox, 0, Rk, 48),
          ),
          hb - S.h,
        ),
        k: 1,
      });
    }
    var bh = hb - pt,
      hr = cd / 2,
      nz = 6,
      inner = cir(ox, 0, Ri, 64);
    if (cab) {
      P.push({ a: ex(cslot(ox, Rb, Ri, a0, cd, 48), hr), k: 1 });
      for (q = 0; q < nz; q++) {
        var zc = (q / nz) * hr,
          hw = Math.max(0.4, Math.sqrt(Math.max(0, hr * hr - zc * zc)));
        P.push({
          a: tz(
            ex(cslot(ox, Rb, Ri, a0, 2 * hw, 48), hr / nz),
            hr + (q * hr) / nz,
          ),
          k: 1,
        });
      }
      P.push({ a: tz(ex(outer, bh - 2 * hr, inner), 2 * hr), k: 1 });
    } else P.push({ a: ex(outer, bh, inner), k: 1 });
  }
  if (Rsp - rin >= 1.5)
    P.push({
      a: tz(ex(cir(ox, 0, Rsp, 64), 5, cir(ox, 0, rin, 48)), hb),
      k: 1,
    });
  return { P: P, info: "↧ ⌀ " + F(Rb * 2) + " × " + F(hb + 5) + " " + unit };
}

function lampParts() {
  var H = v.lhght,
    R = v.ld / 2,
    t = v.lwt,
    ribsCount = v.lr,
    holeSize = v.lhs,
    density = v.lden,
    patternType = v.lp,
    shapePattern = v.lpt;
  var SRC = LSRC[v.lsrc | 0] || null,
    adj = false;
  if (SRC) {
    var fac = shapePattern == 0 ? 1 : shapePattern == 1 ? 0.85 : 0.8,
      needR = SRC.needR / fac;
    if (SRC.ty==="k" && v.lcab) needR=Math.max(needR,(Math.hypot(SRC.d/2+4.6,v.lcd/2)+1.5)/fac);
    if (SRC.ty==="s" && !v.lhd) needR=Math.max(needR,(SRC.hd/2+t+3.5)/fac);
    if (R < needR) {
      R = needR;
      adj = true;
    }
    if (H < SRC.minH) {
      H = SRC.minH;
      adj = true;
    }
  }
  var slices = v.lsmooth ? 120 : 72,
    radialSegs = Math.max(v.lsmooth ? 144 : 80, ribsCount * 6);
  var triangles = [];

  function addQuad(p1, p2, p3, p4) {
    triangles.push.apply(triangles, p1);
    triangles.push.apply(triangles, p2);
    triangles.push.apply(triangles, p3);
    triangles.push.apply(triangles, p1);
    triangles.push.apply(triangles, p3);
    triangles.push.apply(triangles, p4);
  }

  function getLampRadius(u) {
    var r = R;
    if (shapePattern == 1) r = R * (0.85 + 0.3 * Math.sin(u * Math.PI));
    else if (shapePattern == 2) r = R * (1.1 - 0.3 * u);
    return Math.max(10, r);
  }

  var outerGrid = [],
    innerGrid = [];

  for (var i = 0; i <= slices; i++) {
    var u = i / slices;
    var rOut = getLampRadius(u);
    var rIn = rOut - t;
    var rowOut = [],
      rowIn = [];

    for (var j = 0; j < radialSegs; j++) {
      var angle = (j / radialSegs) * Math.PI * 2;
      var mod = 0;
      var aSec = angle * ribsCount;
      var zSec = u * density * Math.PI * 2;

      if (patternType == 0) {
        mod = Math.sin(aSec) * Math.cos(zSec) > 0.2 ? holeSize * 0.4 : 0;
      } else if (patternType == 1) {
        mod = Math.sin(zSec) * holeSize * 0.3;
      } else if (patternType == 2) {
        mod =
          Math.sin(aSec + Math.sin(zSec)) *
          Math.cos(zSec * 0.5) *
          holeSize *
          0.4;
      } else if (patternType == 3) {
        mod = Math.sin(aSec + u * Math.PI * 4) * holeSize * 0.35;
      } else if (patternType == 4) {
        mod = Math.cos(aSec) + Math.sin(zSec) > 1.2 ? -t * 0.8 : 0;
      } else if (patternType == 5) {
        mod = Math.sin(aSec * 0.5 + Math.cos(zSec * 1.5) * 3) * holeSize * 0.5;
      } else if (patternType == 6) {
        mod = Math.abs((aSec % 2) - 1) * holeSize * 0.6;
      }

      var currROut = Math.max(rIn + 0.8, rOut + mod);
      rowOut.push([
        currROut * Math.cos(angle),
        currROut * Math.sin(angle),
        u * H,
      ]);
      rowIn.push([rIn * Math.cos(angle), rIn * Math.sin(angle), u * H]);
    }
    outerGrid.push(rowOut);
    innerGrid.push(rowIn);
  }

  for (var i = 0; i < slices; i++) {
    for (var j = 0; j < radialSegs; j++) {
      var jNext = (j + 1) % radialSegs;
      addQuad(
        outerGrid[i][jNext],
        outerGrid[i + 1][jNext],
        outerGrid[i + 1][j],
        outerGrid[i][j],
      );
      addQuad(
        innerGrid[i][j],
        innerGrid[i + 1][j],
        innerGrid[i + 1][jNext],
        innerGrid[i][jNext],
      );
    }
  }

  for (var j = 0; j < radialSegs; j++) {
    var jNext = (j + 1) % radialSegs;
    addQuad(
      outerGrid[slices][j],
      outerGrid[slices][jNext],
      innerGrid[slices][jNext],
      innerGrid[slices][j],
    );
    addQuad(
      outerGrid[0][jNext],
      outerGrid[0][j],
      innerGrid[0][j],
      innerGrid[0][jNext],
    );
  }

  var LP = [{ a: new Float32Array(triangles), k: 0 }],
    baseInfo = "";
  if (SRC) {
    var Rb = getLampRadius(0),
      bp = lampBase(
        SRC,
        Rb,
        t,
        Rb * 1.25 + R * 1.3 + 12,
        !!v.lcab,
        v.lcang,
        v.lhd,
        v.lbh,
        v.lcd,
      );
    LP = LP.concat(bp.P);
    baseInfo = "<br>" + bp.info + (v.lcab ? (lang==="cs"?" · Kabel ":" · Cable ")+v.lcd+" mm · "+v.lcang+"°" : "");
  }
  return {
    P: LP,
    smooth: v.lsmooth,
    info:
      "⌀ " +
      F(R * 2) +
      " " +
      unit +
      " × H: " +
      F(H) +
      " " +
      unit +
      " (t: " +
      F(t) +
      " " +
      unit +
      ")" +
      baseInfo +
      (adj ? "<br>" + T(187) : ""),
  };
}

/* STOLNÍ ORGANIZÉR: vpředu papírky (a přihrádka vpravo), vzadu stupňovitě kapsy na tužky, nůžky a fach na obálky */
