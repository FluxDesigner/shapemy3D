function boxParts() {
  var W = v.w,
    D = v.d,
    H = v.h,
    t = v.t,
    f = v.f,
    lt = v.lt,
    lh = v.lh,
    c = v.c,
    lw = Math.max(1, t * 0.75),
    r = 3,
    hg = v.hg,
    R = Math.max(0, Math.min(v.rr, Math.min(W, D) / 2 - 1)),
    oy = hg ? D + 2 * (r + 0.8) - 0.3 : 0,
    ox = hg ? 0 : W + 10,
    Rc = Math.max(0, R - t),
    Rl = Math.max(0, R - t - c - 0.1),
    xs = Math.max(4, R + 1),
    zone = W - 2 * xs;
  var x0 = ox + t + c + 0.1,
    x1 = ox + W - t - c - 0.1,
    y0 = hg
      ? Math.max(
          oy + t + c + 0.1,
          D + 3.8 + Math.sqrt(14.44 + (H - lt) * lh - lh * lh) + 1,
        )
      : oy + t + c + 0.1,
    y1 = oy + D - t - c - 0.1;
  var ok =
    x1 - x0 > 2 * lw + 1 &&
    y1 - y0 > 2 * lw + 1 &&
    H > f + 1 &&
    (!hg || (zone >= (hg == 1 ? 16 : hg * 12 + (hg - 1) * 8) && H + lt >= 8));
  var E = [],
    P = [
      { a: ex(rr(0, 0, W, D, R), f), k: 0 },
      { a: ex(rr(ox, oy, ox + W, oy + D, R), lt), k: 1 },
    ];
  if (ok) {
    P.push({
      a: tz(ex(rr(0, 0, W, D, R), H - f, rr(t, t, W - t, D - t, Rc)), f),
      k: 0,
    });
    var chL = Math.min(0.8, lh - 1),
      inn = rr(x0 + lw, y0 + lw, x1 - lw, y1 - lw, Math.max(0, Rl - lw)),
      qq,
      ins;
    P.push({ a: tz(ex(rr(x0, y0, x1, y1, Rl), lh - chL, inn), lt), k: 1 });
    for (qq = 0; qq < 4; qq++) {
      ins = (chL * (qq + 0.5)) / 4;
      P.push({
        a: tz(
          ex(
            rr(x0 + ins, y0 + ins, x1 - ins, y1 - ins, Math.max(0, Rl - ins)),
            chL / 4,
            inn,
          ),
          lt + lh - chL + (qq * chL) / 4,
        ),
        k: 1,
      });
    }
  }
  if (hg && ok) {
    var za = (H + lt + 0.3) / 2,
      gp = 0.8,
      ya = D + r + gp,
      yp = D + 2 * (r + gp) - 0.3,
      rp = 1.4,
      rh = rp + Math.max(Math.min(c + 0.1, 0.7), 0.3),
      gx = 0.5 + c,
      uw = hg == 1 ? zone : Math.min(20, (zone - (hg - 1) * 8) / hg),
      U = [],
      q,
      k,
      arc = [];
    for (q = 0; q < hg; q++)
      U.push([hg == 1 ? xs : xs + q * (uw + (zone - hg * uw) / (hg - 1)), uw]);
    E = U.map(function (u) {
      return [u[0] - 1.5, u[0] + u[1] + 1.5];
    });
    for (k = 1; k <= 16; k++)
      arc.push([
        ya + r * Math.cos((k / 16) * Math.PI),
        za + r * Math.sin((k / 16) * Math.PI),
      ]);
    var toL = function (pl) {
      return pl.map(function (s) {
        return [-s[1], s[0]];
      });
    };
    var boxK = toL(
      [
        [D - 0.2, 0],
        [ya + r, 0],
        [ya + r, za],
      ].concat(arc, [[D - 0.2, za]]),
    );
    var lidK = toL(
      [
        [ya - r, 0],
        [yp, 0],
        [yp, za],
        [ya + r, za],
      ].concat(arc),
    );
    var bore = cir(-za, ya, rh, 20),
      pinC = cir(-za, ya, rp, 16);
    U.forEach(function (u) {
      var N0 = Math.ceil((u[1] + gx) / (9 + gx));
      if (N0 % 2 == 0) N0++;
      var N = Math.max(3, N0),
        sl = (u[1] - (N - 1) * gx) / N,
        i;
      for (i = 0; i < N; i++) {
        var xi = u[0] + i * (sl + gx);
        if (i % 2 == 0) P.push({ a: mx(ex(boxK, sl), xi), k: 0 });
        else P.push({ a: mx(ex(lidK, sl, bore), xi), k: 1 });
      }
      P.push({ a: mx(ex(pinC, u[1]), u[0]), k: 0 });
    });
  }
  if (ok) ribs(P, { W: W, D: D, R: R, z0: f + 1.5, z1: H - 1.5, E: E });
  if (ok && v.sdk > 0)
    decoOutline(
      P,
      rr(0, 0, W, D, R),
      v.sdk,
      v.sda,
      v.sdh,
      f + 1.5,
      H - 1.5,
      0,
      hg
        ? function (fr) {
            return (
              fr.y > D - 0.5 &&
              E.some(function (e) {
                return fr.x > e[0] - v.sda / 2 && fr.x < e[1] + v.sda / 2;
              })
            );
          }
        : null,
    );
  var inf = "";
  if (v.ins && ok) {
    var ic = v.ic,
      dt = v.dt,
      ix = W - 2 * t - 2 * ic,
      iy = D - 2 * t - 2 * ic,
      ihe = Math.min(v.ih, H - f - lh),
      fi = 1.2,
      px = hg ? W + 10 : 2 * W + 20,
      py = 0,
      n = v.cols,
      m = v.rows,
      cw = (ix - (n + 1) * dt) / n,
      ch = (iy - (m + 1) * dt) / m,
      Ri = Math.max(0, R - t - ic);
    if (cw < 3 || ch < 3 || ihe < fi + 3) ok = false;
    else {
      var I = [],
        i,
        j,
        xx,
        yy,
        xb;
      for (i = 1; i < n; i++) {
        xx = px + dt + i * cw + (i - 1) * dt;
        I.push([xx, py + dt, fi, xx + dt, py + iy - dt, ihe]);
      }
      for (i = 1; i < m; i++) {
        yy = py + dt + i * ch + (i - 1) * dt;
        for (j = 0; j < n; j++) {
          xb = px + dt + j * (cw + dt);
          I.push([xb, yy, fi, xb + cw, yy + dt, ihe]);
        }
      }
      P.push({ a: ex(rr(px, py, px + ix, py + iy, Ri), fi), k: 2 });
      P.push({
        a: tz(
          ex(
            rr(px, py, px + ix, py + iy, Ri),
            ihe - fi,
            rr(
              px + dt,
              py + dt,
              px + ix - dt,
              py + iy - dt,
              Math.max(0, Ri - dt),
            ),
          ),
          fi,
        ),
        k: 2,
      });
      if (I.length) P.push({ a: bx(I), k: 2 });
      inf =
        "<br>" +
        T(37) +
        ": " +
        F(cw) +
        " × " +
        F(ch) +
        " × " +
        F(ihe - fi) +
        " " +
        unit;
    }
  }
  return {
    P: P,
    sim: hg && ok ? { ya: ya, za: za, W: W, D: D, H: H, t: t, f: f } : null,
    info: ok
      ? T(22) +
        ": " +
        F(W - 2 * t) +
        " × " +
        F(D - 2 * t) +
        " × " +
        F(H - f) +
        " " +
        unit +
        inf
      : '<span class="warn">' + T(23) + "</span>",
  };
}
