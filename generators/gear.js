lab(
  "gear",
  "Ozubené kolo · Spur gear 20°",
  [
    ["Zuby / teeth", 24, 18, 96],
    ["Modul (mm)", 2, 1, 4, 0.1],
    ["Ø otvor (mm)", 8, 1, 60, 0.1],
    ["H (mm)", 8, 2, 45],
  ],
  spur,
);
  function spur(add,n,m,b,h,lash=0){
    let r = (n * m) / 2,
      alpha = Math.PI / 9,
      base = r * Math.cos(alpha),
      root = r - 1.25 * m,
      tip = r + m,
      pts = [];
    if (root < b / 2 + 1) return true;
    for (let i = 0; i < n; i++)
      for (let side of [-1, 1])
        for (let j = -1; j <= 10; j++) {
          let k = side < 0 ? j : 9 - j,
            R =
              k < 0
                ? root
                : Math.max(base, root) +
                  ((tip - Math.max(base, root)) * k) / 10;
          if (k < 0 && root >= base) continue;
          let a = Math.acos(Math.min(1, base / R)),
            q =
              (i * 2 * Math.PI) / n +
              side *
                (Math.PI / (2 * n) - lash/(2*r) + Math.tan(alpha) - alpha - Math.tan(a) + a);
          pts.push([R * Math.cos(q), R * Math.sin(q)]);
        }
    add(pts, h, [circle(b / 2)]);
}
