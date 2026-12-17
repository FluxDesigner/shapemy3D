lab(
  "flange",
  "Příruba · Flange",
  [
    ["Ø (mm)", 72, 24, 200],
    ["Ø otvor (mm)", 28, 2, 160, 0.1],
    ["PCD (mm)", 52, 12, 190],
    ["Ø šroub (mm)", 5.3, 2, 12, 0.1],
    ["N", 6, 3, 16],
    ["H (mm)", 6, 2, 40],
  ],
  (add, d, b, p, s, n, h) =>
    p + s + 3 > d ||
    p - s - 3 < b ||
    p * Math.sin(Math.PI / n) < s + 2 ||
    add(circle(d / 2), h, [
      circle(b / 2),
      ...Array.from({ length: n }, (_, i) =>
        circle(
          s / 2,
          (p / 2) * Math.cos((i * 2 * Math.PI) / n),
          (p / 2) * Math.sin((i * 2 * Math.PI) / n),
        ),
      ),
    ]),
);
