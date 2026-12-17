function deskParts() {
  var t = v.dwl,
    f = v.dfl,
    hh = v.dhh,
    hn = Math.min(v.dhn, hh - 10),
    hf = Math.min(v.dhf, hh),
    hp = Math.round(hh * 0.65),
    np = Math.max(1, Math.round(v.dnp)),
    Nw = v.dnw + 2 * v.dtol,
    Nd = v.dnd + 2 * v.dtol,
    Wr = v.dwr,
    bd = v.dbd,
    es = v.des,
    sc = v.dsc,
    gn = v.dgn,
    W = Nw + 2 * t + (Wr > 0 ? Wr + t : 0),
    yb0 = 2 * t + Nd,
    D = yb0 + bd + t,
    yS = D - 2 * t - es,
    yP1 = sc > 0 ? yS - sc - t : yS,
    Wb = W - 2 * t,
    pcw = (Wb - (np - 1) * t) / np,
    ok = yP1 - yb0 >= 20 && pcw >= 14 && hn > f + 5,
    B = [],
    i,
    xc = W / 2,
    P = [],
    y1 = t + Nd,
    y2 = yb0;
  var side = [
      [0, 0],
      [D, 0],
      [D, hh],
      [y2, hh],
    ],
    sk,
    ss,
    Ld = Math.min(22, Nd * 0.35);
  for (sk = 1; sk <= 14; sk++) {
    ss = sk / 14;
    side.push([
      y2 - (Ld * sk) / 14,
      hh + (hn - hh) * (3 * ss * ss - 2 * ss * ss * ss),
    ]);
  }
  side.push([0, hn]);
  B.push(
    [0, 0, 0, W, D, f],
    [t, 0, f, W - t, t, hn],
    [t, D - t, f, W - t, D, hh],
    [t, y1, f, W - t, yb0, hp],
  );
  if (Wr > 0) B.push([t + Nw, t, f, t + Nw + t, y1, Math.min(hh, hn + 14)]);
  if (gn > 0 && gn < Wb - 6)
    B.push(
      [t, yS, f, xc - gn / 2, yS + t, hf],
      [xc + gn / 2, yS, f, W - t, yS + t, hf],
    );
  else B.push([t, yS, f, W - t, yS + t, hf]);
  if (sc > 0) B.push([t, yP1, f, W - t, yP1 + t, hp]);
  for (i = 1; i < np; i++) {
    var xx = t + i * pcw + (i - 1) * t;
    B.push([xx, yb0, f, xx + t, yP1, hp]);
  }
  if (ok) {
    P.push({ a: bx(B), k: 0 });
    [0, W - t].forEach(function (x0) {
      P.push({
        a: mv(ex(side, t), function (X, Y, Z) {
          return [x0 + Z, X, Y];
        }),
        k: 0,
      });
    });
    ribs(P, { W: W, D: D, R: 0, z0: f + 1.5, z1: hn - 1.5, E: [] });
  } else P.push({ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 });
  if (ok && v.sdk > 0)
    decoOutline(
      P,
      rr(0, 0, W, D, 0),
      v.sdk,
      v.sda,
      v.sdh,
      f + 1.5,
      Math.max(f + 3, hn - 1.5),
      0,
      null,
    );
  return {
    P: P,
    info: ok
      ? T(22) +
        ": " +
        F(v.dnw) +
        " × " +
        F(v.dnd) +
        " " +
        unit +
        "<br>" +
        F(W) +
        " × " +
        F(D) +
        " × " +
        F(hh) +
        " " +
        unit
      : '<span class="warn">' + T(57) + "</span>",
  };
}

/* VLOŽKA DO ŠUPLÍKU / KUFŘÍKU */
