function orgParts() {
  var s = v.os,
    W = v.ow,
    D = s == 2 ? v.od : W,
    H = s == 1 ? W : v.oh,
    t = v.ot,
    f = v.of,
    R = s == 0 ? 0 : Math.max(0, Math.min(v.orr, Math.min(W, D) / 2 - 1)),
    ch = Math.max(0, Math.min(v.och, t - 0.4, H - f - 1)),
    Rd = W / 2,
    P = [],
    ok = W - 2 * t > 6 && D - 2 * t > 6 && H > f + 5,
    inf = "",
    q,
    N = 8;
  function sh(i) {
    return s == 0 ? cir(Rd, Rd, Rd - i, 48) : rr(i, i, W - i, D - i, R - i);
  }
  P.push({ a: ex(sh(0), f), k: 0 });
  if (ok) {
    P.push({ a: tz(ex(sh(0), H - ch - f, sh(t)), f), k: 0 });
    if (ch > 0.05)
      for (q = 0; q < N; q++)
        P.push({
          a: tz(
            ex(sh((ch * (q + 0.5)) / N), ch / N, sh(t)),
            H - ch + (q * ch) / N,
          ),
          k: 0,
        });
    ribs(P, {
      cy: s == 0,
      Rd: Rd,
      W: W,
      D: D,
      R: R,
      z0: f + 1.5,
      z1: H - ch - 1.5,
      E: [],
    });
    if (v.sdk > 0)
      decoOutline(
        P,
        sh(0),
        v.sdk,
        v.sda,
        v.sdh,
        f + 1.5,
        H - ch - 1.5,
        0,
        null,
      );
    if (v.oins) {
      var ic = v.oic,
        dt = v.odt,
        ihe = Math.min(v.oih, H - f),
        fi = 1.2,
        px = W + 10,
        py = 0,
        n = v.ocols,
        i,
        j;
      if (s == 0) {
        var Ro = Rd - t - ic,
          cx = px + Rd;
        if (Ro - dt < 6 || ihe < fi + 3) ok = false;
        else {
          P.push({ a: ex(cir(cx, Rd, Ro, 40), fi), k: 2 });
          P.push({
            a: tz(
              ex(cir(cx, Rd, Ro, 40), ihe - fi, cir(cx, Rd, Ro - dt, 40)),
              fi,
            ),
            k: 2,
          });
          for (i = 0; i < n; i++) {
            var an = (i * 6.28318) / n,
              co = Math.cos(an),
              si = Math.sin(an),
              L = Ro - dt + 0.3;
            P.push({
              a: tz(
                ex(
                  [
                    [0, -dt / 2],
                    [L, -dt / 2],
                    [L, dt / 2],
                    [0, dt / 2],
                  ].map(function (p) {
                    return [
                      cx + p[0] * co - p[1] * si,
                      Rd + p[0] * si + p[1] * co,
                    ];
                  }),
                  ihe - fi,
                ),
                fi,
              ),
              k: 2,
            });
          }
          inf = "<br>" + T(56) + ": " + n;
        }
      } else {
        var ix = W - 2 * t - 2 * ic,
          iy = D - 2 * t - 2 * ic,
          m = v.orows,
          cw = (ix - (n + 1) * dt) / n,
          chh = (iy - (m + 1) * dt) / m,
          Ri = Math.max(0, R - t - ic),
          I = [],
          xx,
          yy,
          xb;
        if (cw < 3 || chh < 3 || ihe < fi + 3) ok = false;
        else {
          for (i = 1; i < n; i++) {
            xx = px + dt + i * cw + (i - 1) * dt;
            I.push([xx, py + dt, fi, xx + dt, py + iy - dt, ihe]);
          }
          for (i = 1; i < m; i++) {
            yy = py + dt + i * chh + (i - 1) * dt;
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
            F(chh) +
            " × " +
            F(ihe - fi) +
            " " +
            unit;
        }
      }
    }
  }
  return {
    P: P,
    info: ok
      ? (s == 0
          ? "⌀ " + F(W - 2 * t) + " × " + F(H - f)
          : F(W - 2 * t) + " × " + F(D - 2 * t) + " × " + F(H - f)) +
        " " +
        unit +
        inf
      : '<span class="warn">' + T(57) + "</span>",
  };
}
