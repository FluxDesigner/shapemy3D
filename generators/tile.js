lab(
  "tile",
  "Rozeta · Rosette",
  [
    ["Ø (mm)", 96, 60, 220],
    ["N", 12, 6, 16],
    ["Z (mm)", 4, 1, 12],
  ],
  (add, d, n, t) =>
    add(
      circle(d / 2),
      t,
      Array.from({ length: n }, (_, i) => {
        let a = (i * 2 * Math.PI) / n;
        return circle(
          d * 0.28 * Math.sin(Math.PI / n),
          d * 0.32 * Math.cos(a),
          d * 0.32 * Math.sin(a),
        );
      }),
    ),
);
