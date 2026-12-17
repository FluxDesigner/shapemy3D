function drawerSplit() {
  var cl = v.xcl,
    W = v.xw - 2 * cl,
    D = v.xd - 2 * cl,
    H = v.xh,
    t = v.xt,
    f = v.xf,
    sg = 0.3,
    tl = v.xtl,
    hd = f + ((H - f) * v.xdh) / 100,
    K = Math.ceil(W / v.xbx) - 1,
    np = Math.max(1, Math.round(v.xpn)),
    pr = v.xpd / 2,
    pl = tl - 2.2,
    ds = pl + 0.6,
    zc = (f + hd) / 2,
    B = [],
    cells = [],
    cand = [],
    S = [],
    i,
    k,
    bad = false;
  walkT(getLay(), t, t, W - t, D - t, t, function (nd, x0, y0, x1, y1, p) {
    if (!nd.d) cells.push([x0, y0, x1, y1]);
    else if (nd.d == "v") {
      if (Math.abs(y0 - t) < 0.01 && Math.abs(y1 - (D - t)) < 0.01)
        cand.push({ p: p, bi: B.length });
      B.push([p - t / 2, y0, f, p + t / 2, y1, hd]);
    } else B.push([x0, p - t / 2, f, x1, p + t / 2, hd]);
  });
  for (k = 1; k <= K; k++) {
    var best = null,
      tg = (k * W) / (K + 1);
    cand.forEach(function (c) {
      if (
        S.indexOf(c) < 0 &&
        (!best || Math.abs(c.p - tg) < Math.abs(best.p - tg))
      )
        best = c;
    });
    if (!best) {
      bad = true;
      break;
    }
    S.push(best);
  }
  S.sort(function (a, b) {
    return a.p - b.p;
  });
  S.forEach(function (c) {
    B[c.bi] = null;
  });
  var PR = [],
    a0 = 0,
    Bp,
    M;
  S.forEach(function (c) {
    PR.push([a0, c.p - sg / 2]);
    a0 = c.p + sg / 2;
  });
  PR.push([a0, W]);
  Bp = PR.map(function () {
    return [];
  });
  M = PR.map(function () {
    return [];
  });
  function add(b) {
    PR.forEach(function (r, q) {
      var a = Math.max(b[0], r[0]),
        c = Math.min(b[3], r[1]);
      if (c - a > 0.01) Bp[q].push([a, b[1], b[2], c, b[4], b[5]]);
    });
  }
  add([0, 0, 0, W, D, f]);
  add([0, 0, f, W, t, H]);
  add([0, D - t, f, W, D, H]);
  add([0, t, f, t, D - t, H]);
  add([W - t, t, f, W, D - t, H]);
  B.forEach(function (b) {
    if (b) add(b);
  });
  var rect = [
    [t, f],
    [D - t, f],
    [D - t, hd],
    [t, hd],
  ];
  S.forEach(function (c, q) {
    var ys = [],
      xb = c.p + sg / 2;
    for (k = 0; k < np; k++) ys.push(t + ((k + 0.5) * (D - 2 * t)) / np);
    Bp[q].push([c.p - sg / 2 - tl, t, f, c.p - sg / 2, D - t, hd]);
    if (v.xlt == 1) {
      var dd = tl - 1.6,
        wn = 5,
        wh = 7.6,
        cc = 0.25,
        hz = hd - f,
        xa = c.p - sg / 2,
        pg = [
          [xb + tl, t],
          [xb + tl, D - t],
          [xb, D - t],
        ];
      ys.forEach(function (yy) {
        M[q].push(
          tz(
            ex(
              [
                [xa - 0.3, yy - wn / 2],
                [xa + dd, yy - wh / 2],
                [xa + dd, yy + wh / 2],
                [xa - 0.3, yy + wn / 2],
              ],
              hz,
            ),
            f,
          ),
        );
      });
      ys.slice()
        .reverse()
        .forEach(function (yy) {
          pg.push(
            [xb, yy + wn / 2 + cc],
            [xb + dd + cc, yy + wh / 2 + cc],
            [xb + dd + cc, yy - wh / 2 - cc],
            [xb, yy - wn / 2 - cc],
          );
        });
      pg.push([xb, t]);
      M[q + 1].push(tz(ex(pg, hz), f));
    } else {
      ys.forEach(function (yy) {
        M[q].push(
          mv(ex(cir(yy, zc, pr, 16), 1 + sg + pl), function (X, Y, Z) {
            return [c.p - sg / 2 - 1 + Z, X, Y];
          }),
        );
      });
      M[q + 1].push(
        mv(
          exH(
            rect,
            ys.map(function (yy) {
              return cir(yy, zc, pr + 0.25, 16);
            }),
            ds,
          ),
          function (X, Y, Z) {
            return [xb + Z, X, Y];
          },
        ),
      );
      Bp[q + 1].push([xb + ds, t, f, xb + tl, D - t, hd]);
    }
  });
  var ok =
      !bad &&
      tl >= 4 &&
      hd - f >= 8 &&
      H > f + 5 &&
      (v.xlt != 1 || (D - 2 * t) / np >= 10) &&
      cells.every(function (q) {
        return q[2] - q[0] >= 8 && q[3] - q[1] >= 8;
      }),
    P = [],
    big = false;
  if (ok)
    PR.forEach(function (r, q) {
      var dx = q * 14,
        sh = function (a) {
          return mv(a, function (X, Y, Z) {
            return [X + dx, Y, Z];
          });
        };
      if (r[1] - r[0] > v.xbx) big = true;
      if (Bp[q].length) P.push({ a: sh(bx(Bp[q])), part: q, k: 0 });
      M[q].forEach(function (a) {
        P.push({ a: sh(a), part: q, k: 0 });
      });
    });
  else P.push({ a: bx([[0, 0, 0, 30, 30, 2]]), k: 0 });
  return {
    P: P,
    info: ok
      ? F(W) +
        " × " +
        F(D) +
        " × " +
        F(H) +
        " " +
        unit +
        "<br>" +
        PR.length +
        " ×" +
        (big ? ' <span class="warn">⚠ &gt; ' + F(v.xbx) + "</span>" : "")
      : '<span class="warn">' + T(57) + "</span>",
  };
}
function walkT(nd, x0, y0, x1, y1, t, fn) {
  if (!nd.d) {
    fn(nd, x0, y0, x1, y1);
    return;
  }
  var vv = nd.d == "v",
    p = vv ? x0 + nd.p * (x1 - x0) : y0 + nd.p * (y1 - y0);
  fn(nd, x0, y0, x1, y1, p);
  if (vv) {
    walkT(nd.a, x0, y0, p - t / 2, y1, t, fn);
    walkT(nd.b, p + t / 2, y0, x1, y1, t, fn);
  } else {
    walkT(nd.a, x0, y0, x1, p - t / 2, t, fn);
    walkT(nd.b, x0, p + t / 2, x1, y1, t, fn);
  }
}
function gridTree(n, m, k1) {
  function wt(i) {
    return i == 0 ? k1 : 1;
  }
  function rw(j0, j1) {
    if (j1 - j0 == 1) return {};
    var mid = Math.floor((j0 + j1) / 2);
    return {
      d: "h",
      p: (mid - j0) / (j1 - j0),
      a: rw(j0, mid),
      b: rw(mid, j1),
    };
  }
  function cs(i0, i1) {
    if (i1 - i0 == 1) return rw(0, m);
    var mid = Math.floor((i0 + i1) / 2),
      a = 0,
      b = 0,
      i;
    for (i = i0; i < i1; i++) {
      if (i < mid) a += wt(i);
      b += wt(i);
    }
    return { d: "v", p: a / b, a: cs(i0, mid), b: cs(mid, i1) };
  }
  return cs(0, n);
}
function getLay() {
  var key = Math.round(v.xc) + "x" + Math.round(v.xr) + "x" + v.xk;
  if (!v.lay || v.layN != key) {
    v.lay = gridTree(
      Math.max(1, Math.round(v.xc)),
      Math.max(1, Math.round(v.xr)),
      v.xk,
    );
    v.layN = key;
  }
  return v.lay;
}
function layEditor(c) {
  var wrap = document.createElement("div"),
    tb = document.createElement("div"),
    cv = document.createElement("canvas"),
    ctx = cv.getContext("2d"),
    tool = "v",
    hits = [],
    drag = null,
    s = 1;
  wrap.className = "laywrap";
  tb.className = "laytb";
  tb.innerHTML =
    '<button class="alt on" data-t="v">' +
    T(168) +
    '</button><button class="alt" data-t="h">' +
    T(169) +
    "</button>";
  Array.prototype.forEach.call(tb.children, function (b) {
    b.onclick = function () {
      tool = b.getAttribute("data-t");
      Array.prototype.forEach.call(tb.children, function (x) {
        x.className = "alt" + (x == b ? " on" : "");
      });
    };
  });
  var hint = document.createElement("div");
  hint.className = "info";
  hint.textContent = T(167);
  cv.style.touchAction = "none";
  cv.style.cursor = "crosshair";
  cv.style.maxWidth = "100%";
  cv.style.border = "1px solid var(--line)";
  wrap.appendChild(tb);
  wrap.appendChild(cv);
  wrap.appendChild(hint);
  c.appendChild(wrap);
  function dims() {
    var W = v.xw - 2 * v.xcl,
      D = v.xd - 2 * v.xcl;
    s = Math.min(300 / W, 300 / D);
    cv.width = Math.max(40, Math.round(W * s));
    cv.height = Math.max(40, Math.round(D * s));
    return [W, D];
  }
  function redraw() {
    var d = dims(),
      t = v.xt,
      ac = css("--acc") || "#0b7a75";
    hits = [];
    ctx.fillStyle = css("--panel") || "#fff";
    ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    walkT(
      getLay(),
      t,
      t,
      d[0] - t,
      d[1] - t,
      t,
      function (nd, x0, y0, x1, y1, p) {
        if (!nd.d) {
          ctx.fillStyle = css("--mute") || "#667";
          ctx.fillText(
            F(x1 - x0) + "×" + F(y1 - y0),
            ((x0 + x1) / 2) * s,
            ((y0 + y1) / 2) * s + 4,
          );
          return;
        }
        ctx.strokeStyle = ac;
        ctx.lineWidth = Math.max(3, t * s);
        ctx.beginPath();
        if (nd.d == "v") {
          ctx.moveTo(p * s, y0 * s);
          ctx.lineTo(p * s, y1 * s);
        } else {
          ctx.moveTo(x0 * s, p * s);
          ctx.lineTo(x1 * s, p * s);
        }
        ctx.stroke();
        hits.push({ nd: nd, x0: x0, y0: y0, x1: x1, y1: y1, p: p });
      },
    );
    ctx.strokeStyle = ac;
    ctx.lineWidth = 3;
    ctx.strokeRect(1, 1, cv.width - 2, cv.height - 2);
  }
  function pt(e) {
    var r = cv.getBoundingClientRect();
    return [
      ((e.clientX - r.left) * cv.width) / r.width / s,
      ((e.clientY - r.top) * cv.height) / r.height / s,
    ];
  }
  function hit(m) {
    var best = null,
      tol = Math.max(6 / s, v.xt);
    hits.forEach(function (q) {
      var inx = m[0] >= q.x0 - tol && m[0] <= q.x1 + tol,
        iny = m[1] >= q.y0 - tol && m[1] <= q.y1 + tol;
      if (
        q.nd.d == "v"
          ? Math.abs(m[0] - q.p) <= tol && iny
          : Math.abs(m[1] - q.p) <= tol && inx
      )
        best = q;
    });
    return best;
  }
  cv.onpointerdown = function (e) {
    var m = pt(e),
      q = hit(m),
      t = v.xt,
      d = dims();
    if (q) {
      drag = q;
      cv.setPointerCapture(e.pointerId);
      return;
    }
    walkT(getLay(), t, t, d[0] - t, d[1] - t, t, function (nd, x0, y0, x1, y1) {
      if (!nd.d && m[0] >= x0 && m[0] <= x1 && m[1] >= y0 && m[1] <= y1) {
        nd.d = tool;
        nd.p = tool == "v" ? (m[0] - x0) / (x1 - x0) : (m[1] - y0) / (y1 - y0);
        nd.a = {};
        nd.b = {};
      }
    });
    update();
  };
  cv.onpointermove = function (e) {
    if (!drag) return;
    var m = pt(e),
      vv = drag.nd.d == "v",
      L = vv ? drag.x1 - drag.x0 : drag.y1 - drag.y0,
      p = (vv ? m[0] - drag.x0 : m[1] - drag.y0) / L,
      mf = Math.min(0.45, 12 / L);
    var o0 = vv ? drag.x0 : drag.y0;
    p = (o0 + Math.round(p * L - v.xt / 2) + v.xt / 2 - o0) / L;
    drag.nd.p = Math.max(mf, Math.min(1 - mf, p));
    update();
  };
  cv.onpointerup = cv.onpointercancel = function () {
    drag = null;
  };
  cv.ondblclick = function (e) {
    var q = hit(pt(e));
    if (q) {
      delete q.nd.d;
      delete q.nd.a;
      delete q.nd.b;
      delete q.nd.p;
      update();
    }
  };
  layRedraw = redraw;
  redraw();
}
function drawerParts() {
  if (v.trayX > 0 && v.trayY > 0) return trays();
  if (v.xsp && Math.ceil((v.xw - 2 * v.xcl) / v.xbx) > 1) return drawerSplit();
  var cl = v.xcl,
    W = v.xw - 2 * cl,
    D = v.xd - 2 * cl,
    H = v.xh,
    t = v.xt,
    f = v.xf,
    R = Math.max(0, Math.min(v.xrr, Math.min(W, D) / 2 - 1)),
    hd = f + ((H - f) * v.xdh) / 100,
    B = [],
    cells = [],
    P = [];
  walkT(getLay(), t, t, W - t, D - t, t, function (nd, x0, y0, x1, y1, p) {
    if (!nd.d) cells.push([x0, y0, x1, y1]);
    else if (nd.d == "v") B.push([p - t / 2, y0, f, p + t / 2, y1, hd]);
    else B.push([x0, p - t / 2, f, x1, p + t / 2, hd]);
  });
  var ok =
    H > f + 5 &&
    cells.every(function (q) {
      return q[2] - q[0] >= 8 && q[3] - q[1] >= 8;
    });
  P.push({ a: ex(rr(0, 0, W, D, R), f), k: 0 });
  if (ok) {
    P.push({
      a: tz(
        ex(
          rr(0, 0, W, D, R),
          H - f,
          rr(t, t, W - t, D - t, Math.max(0, R - t)),
        ),
        f,
      ),
      k: 0,
    });
    if (B.length) P.push({ a: bx(B), k: 0 });
  }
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
      null,
    );
  return {
    P: P,
    info: ok
      ? F(W) +
        " × " +
        F(D) +
        " × " +
        F(H) +
        " " +
        unit +
        "<br>" +
        T(37) +
        ": " +
        cells.length
      : '<span class="warn">' + T(57) + "</span>",
  };
}

/* STOHOVATELNÉ KRABIČKY: zaoblené rohy, okno vpředu (i zaoblené), stohovací patka s nastavitelnou vůlí, text na čelní straně */
// Independent trays sized to fit the bed. The user can remove any tray.
function trays() {
  const P = [],
    w = v.xw - 2 * v.xcl,
    d = v.xd - 2 * v.xcl,
    t = v.xt,
    h = v.xh;
  let nx = Math.ceil(w / v.trayX),
    ny = Math.ceil(d / v.trayY);
  if (nx * ny > 100 || nx * ny < 1) throw Error("XYZ");
  let W = w / nx - 0.3,
    D = d / ny - 0.3;
  if (W < 2 * t + 10 || D < 2 * t + 10 || h <= v.xf + 2) throw Error("XYZ");
  for (let j = 0; j < ny; j++)
    for (let i = 0; i < nx; i++) {
      let x = i * (W + 4),
        y = j * (D + 4),
        R = Math.min(v.xrr, W / 3, D / 3);
      let outer = rr(x, y, x + W, y + D, R);
      let inner = rr(x + t, y + t, x + W - t, y + D - t, Math.max(0, R - t));
      P.push(
        { part: j * nx + i, k: 0, a: ex(outer, v.xf) },
        { part: j * nx + i, k: 0, a: tz(ex(outer, h - v.xf, inner), v.xf) },
      );
    }
  return {
    P,
    info:
      "XY · " +
      nx +
      " × " +
      ny +
      " · " +
      W.toFixed(2) +
      " × " +
      D.toFixed(2) +
      " mm",
  };
}
