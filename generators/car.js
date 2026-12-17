lab(
  "car",
  "Mini Racer · stavebnice",
  [
    ["Délka / length (mm)", 94, 75, 150],
    ["Šířka / width (mm)", 38, 28, 65],
    ["Ø kola / wheel (mm)", 30, 24, 38],
    ["Vůle / gap (mm)", 0.3, 0.15, 0.6, 0.05],
  ],
  (add, l, w, d, g) => {
    let holes = [16, l - 16].map((x) => cir(x, 8, 2.5 + g, 48));
    let profile = [
      [0, 0],
      [l, 0],
      [l, 12],
      [l - 18, 15],
      [l - 34, 28],
      [25, 28],
      [10, 16],
      [0, 16],
    ];
    let body = exH(profile, holes, w);
    let P = mv(body, (x, y, z) => [x, w - z, y]);
    return P;
  },
);
