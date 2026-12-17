lab(
  "spacer",
  "Distanční pouzdro · Spacer",
  [
    ["Ø (mm)", 24, 4, 150, 0.1],
    ["Ø otvor / bore (mm)", 8.3, 1, 145, 0.05],
    ["H (mm)", 14, 1, 150, 0.1],
  ],
  (add, d, b, h) => d - b < 1.6 || add(circle(d / 2), h, [circle(b / 2)]),
);
