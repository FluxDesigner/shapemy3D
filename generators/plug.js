lab(
  "plug",
  "Krytka trubky · Cap",
  [
    ["Ø trubky / tube (mm)", 32, 5, 120, 0.1],
    ["Vůle / gap (mm)", 0.25, 0, 1, 0.05],
    ["Stěna / wall (mm)", 2, 1, 6, 0.1],
    ["H (mm)", 20, 8, 90],
  ],
  (add, d, g, t, h) => {
    let r = d / 2 + g;
    add(circle(r + t), t);
    add(circle(r + t), h - t, [circle(r)], t);
  },
);
