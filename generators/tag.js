lab(
  "tag",
  "Visačka · Tag",
  [
    ["W (mm)", 76, 36, 200],
    ["H (mm)", 34, 20, 110],
    ["R (mm)", 7, 1, 10],
    ["Ø (mm)", 5, 2, 9],
    ["Z (mm)", 3, 1, 10],
  ],
  (add, w, h, r, b, t) => add(rr(0, 0, w, h, r), t, [circle(b / 2, 9, h / 2)]),
);
