lab(
  "fit",
  "ShapeFit · Ø 8 mm",
  [
    ["Vůle od / gap (mm)", 0.1, 0.05, 0.4, 0.05],
    ["Krok / step (mm)", 0.05, 0.05, 0.15, 0.05],
  ],
  (add, g, s) => {
    add(
      rr(0, 0, 88, 18, 3),
      5,
      Array.from({ length: 6 }, (_, i) => circle(4 + g + i * s, 9 + 14 * i, 9)),
    );
    add(circle(4, 99, 9), 16, [], 0, 1);
  },
);
