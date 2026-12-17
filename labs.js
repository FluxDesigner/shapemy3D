var extra = {},
  flat = [],
  fallback = false;
function renderer() {
  try {
    return new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      alpha: true,
    });
  } catch (e) {
    fallback = true;
    return {
      domElement: document.createElement("canvas"),
      setPixelRatio() {},
      setSize(w, h) {
        this.domElement.width = w;
        this.domElement.height = h;
      },
      setClearColor() {},
      render() {
        let c = this.domElement.getContext("2d");
        if (!c || !bb) return;
        let w = c.canvas.width,
          h = c.canvas.height,
          z =
            Math.min(w / (bb.mx[0] - bb.mn[0]), h / (bb.mx[1] - bb.mn[1])) *
            0.8;
        c.clearRect(0, 0, w, h);
        c.fillStyle = "#3878db";
        c.fillText("WebGL offline · XY", 14, 54);
        for (let m of meshes) {
          if (!m.isMesh) continue;
          let a = m.geometry.attributes.position.array;
          c.fillStyle = "#" + m.material.color.getHexString();
          for (let i = 0; i < a.length; i += 9) {
            c.beginPath();
            for (let j = i; j < i + 9; j += 3)
              c.lineTo(
                w / 2 + (a[j] - tgt.x) * z,
                h / 2 - (a[j + 1] - tgt.y) * z,
              );
            c.fill();
          }
        }
      },
    };
  }
}
function lab(id, title, fields, build) {
  DEF[id] = fields.map(([name, x, min, max, step], i) => {
    let k = id + i;
    v[k] = V0[k] = x;
    let j = LG.cs.split("|").length;
    for (let l in LG) LG[l] += "|" + name;
    return [k, j, min, max, step || 1];
  });
  extra[id] = () => {
    flat = [];
    let P = [];
    function add(out, height, holes = [], z = 0, k = 0) {
      flat.push([out, ...holes]);
      P.push({ a: tz(exH(out, holes, height), z), k });
    }
    let error = build(add, ...DEF[id].map((d) => v[d[0]]));
    if (error instanceof Float32Array) {
      P.push({ a: error, k: 0 });
      error = false;
      let [l, w, d, g] = DEF[id].map((d) => v[d[0]]);
      for (let i = 0; i < 4; i++)
        add(
          circle(
            d / 2,
            d * (i % 2) + (i % 2) * 4,
            w + d * (Math.floor(i / 2) + 0.5) + 5 + 4 * Math.floor(i / 2),
          ),
          6,
          [
            circle(
              2.5 + g,
              d * (i % 2) + (i % 2) * 4,
              w + d * (Math.floor(i / 2) + 0.5) + 5 + 4 * Math.floor(i / 2),
            ),
          ],
          0,
          1,
        );
      for (let i = 0; i < 2; i++) add(circle(2.5, l + 10 + i * 10, 5), w + 16);
      for (let i = 0; i < 4; i++)
        add(circle(4, l + 10, 18 + 11 * i), 1.6, [
          circle(2.55, l + 10, 18 + 11 * i),
        ]);
    }
    if (error || !P.length)
      throw Error("Zkontroluj rozměry / Check dimensions");
    return { P, info: title };
  };
  extra[id].title = title;
}
function circle(r, x = 0, y = 0) {
  return cir(x, y, r, 96);
}
