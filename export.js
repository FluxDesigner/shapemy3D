function groupItems(P, fn) {
  let out = {};
  for (let p of P) (out[fn(p)] ??= []).push(p);
  return out;
}
function groups(P) {
  return groupItems(
    P,
    (p) => p.part ?? (mode === "box" && v.hg && p.k === 1 ? 0 : p.k),
  );
}
function mf(P, colors) {
  let resources =
      '<basematerials id="1">' +
      colors
        .map((c, i) => '<base name="Flux ' + i + '" displaycolor="' + c + '"/>')
        .join("") +
      "</basematerials>",
    items = "";
  for (let [k, group] of Object.entries(groupItems(P, (p) => p.part ?? p.k))) {
    let indices = new Map(),
      vertices = [],
      tri = [],
      id = 2 + Number(k);
    for (let p of group) {
      let a = p.a;
      for (let i = 0; i < a.length; i += 9) {
        let v = [];
        for (let j = i; j < i + 9; j += 3) {
          let key = a[j] + "," + a[j + 1] + "," + a[j + 2];
          if (!indices.has(key)) {
            indices.set(key, indices.size);
            vertices.push(
              '<vertex x="' +
                a[j] +
                '" y="' +
                a[j + 1] +
                '" z="' +
                a[j + 2] +
                '"/>',
            );
          }
          v.push(indices.get(key));
        }
        tri.push(
          '<triangle v1="' + v[0] + '" v2="' + v[1] + '" v3="' + v[2] + '"/>',
        );
      }
    }
    resources +=
      '<object type="model" id="' +
      id +
      '" pid="1" pindex="' +
      group[0].k +
      '"><mesh><vertices>' +
      vertices.join("") +
      "</vertices><triangles>" +
      tri.join("") +
      "</triangles></mesh></object>";
    items += '<item objectid="' + id + '"/>';
  }
  let str = fflate.strToU8;
  return fflate.zipSync(
    {
      "[Content_Types].xml": str(
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>',
      ),
      "_rels/.rels": str(
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>',
      ),
      "3D/3dmodel.model": str(
        '<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><resources>' +
          resources +
          "</resources><build>" +
          items +
          "</build></model>",
      ),
    },
    { level: 4 },
  );
}
function stepFile(P) {
  let lines = [],
    ref = (x) => {
      lines.push("#" + (lines.length + 1) + "=" + x + ";");
      return "#" + lines.length;
    };
  ref("APPLICATION_CONTEXT('automotive design')");
  ref("PRODUCT_CONTEXT('',#1,'mechanical')");
  ref("PRODUCT('Flux','ShapeMy3D','',(#2))");
  ref("PRODUCT_DEFINITION_FORMATION('1','',#3)");
  ref("PRODUCT_DEFINITION_CONTEXT('part definition',#1,'design')");
  ref("PRODUCT_DEFINITION('design','',#4,#5)");
  ref("PRODUCT_DEFINITION_SHAPE('','',#6)");
  ref("(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.))");
  ref("(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.))");
  ref("(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT())");
  ref(
    "(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNIT_ASSIGNED_CONTEXT((#8,#9,#10)) REPRESENTATION_CONTEXT('','3D'))",
  );
  let bodies = [];
  for (let { a } of P) {
    let points = new Map(),
      edges = new Map(),
      faces = [];
    function direction(vec) {
      let norm = Math.hypot(...vec);
      return ref(
        "DIRECTION('',(" + vec.map((x) => (x / norm).toFixed(12)) + "))",
      );
    }
    for (let i = 0; i < a.length; i += 9) {
      let vs = [];
      for (let j = i; j < i + 9; j += 3) {
        let xyz = [a[j], a[j + 1], a[j + 2]],
          key = xyz.map((n) => n.toFixed(7)).join(",");
        if (!points.has(key)) {
          let point = ref("CARTESIAN_POINT('',(" + key + "))");
          points.set(key, {
            xyz,
            point,
            id: ref("VERTEX_POINT(''," + point + ")"),
          });
        }
        vs.push(points.get(key));
      }
      let curve = [],
        vectors = [];
      for (let j = 0; j < 3; j++) {
        let u = vs[j],
          v = vs[(j + 1) % 3],
          vector = v.xyz.map((x, k) => x - u.xyz[k]);
        vectors.push(vector);
        let key = u.id + v.id,
          back = edges.get(v.id + u.id);
        if (!back && !edges.has(key)) {
          let dir = direction(vector),
            vec = ref("VECTOR(''," + dir + ",1.)"),
            line = ref("LINE(''," + u.point + "," + vec + ")");
          edges.set(
            key,
            ref("EDGE_CURVE(''," + u.id + "," + v.id + "," + line + ",.T.)"),
          );
        }
        curve.push(
          ref(
            "ORIENTED_EDGE('',*,*," +
              (back || edges.get(key)) +
              "," +
              (back ? ".F." : ".T.") +
              ")",
          ),
        );
      }
      let [x, y, z] = vectors[0],
        [u, v, w] = vectors[1];
      let norm = direction([y * w - z * v, z * u - x * w, x * v - y * u]),
        axis = direction(vectors[0]);
      let pos = ref(
        "AXIS2_PLACEMENT_3D(''," + vs[0].point + "," + norm + "," + axis + ")",
      );
      let plane = ref("PLANE(''," + pos + ")");
      let loop = ref("EDGE_LOOP('',(" + curve + "))"),
        bound = ref("FACE_OUTER_BOUND(''," + loop + ",.T.)");
      faces.push(ref("ADVANCED_FACE('',(" + bound + ")," + plane + ",.T.)"));
    }
    let shell = ref("CLOSED_SHELL('',(" + faces + "))");
    bodies.push(ref("MANIFOLD_SOLID_BREP(''," + shell + ")"));
  }
  let rep = ref("ADVANCED_BREP_SHAPE_REPRESENTATION('',(" + bodies + "),#11)");
  ref("SHAPE_DEFINITION_REPRESENTATION(#7," + rep + ")");
  return (
    "ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('ShapeMy3D'),'2;1');\nFILE_NAME('Flux.step','" +
    new Date().toISOString() +
    "',('Flux'),('Flux'),'ShapeMy3D','ShapeMy3D','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN'));\nENDSEC;\nDATA;\n" +
    lines.join("\n") +
    "\nENDSEC;\nEND-ISO-10303-21;"
  );
}
if (typeof document === "undefined") {
  importScripts("zip.js");
  onmessage = (e) => {
    let { P, colors } = e.data;
    postMessage(mf(P, colors));
  };
} else {
  let group = document.querySelector(".btns");
  btn(group, "mf", "3MF · Beta", () => {
    let colors = [mBox, mLid, mIns].map((m) => "#" + m.color.getHexString());
    if (location.protocol === "file:")
      return save(mode, "3mf", mf(last.P, colors));
    let worker = new Worker("export.js");
    worker.onmessage = (e) => {
      save(mode, "3mf", e.data);
      worker.terminate();
    };
    worker.onerror = () => {
      msg("3MF error");
      worker.terminate();
    };
    worker.postMessage({ P: last.P, colors });
  });
  if (["plate","seal","knob","clock","spacer", "flange", "tag", "tile", "gear"].includes(mode))
    btn(group, "step", "STEP · Faceted β", () =>
      save(mode, "step", stepFile(last.P)),
    );
  if (["plate","seal","knob","clock","pair","tag", "tile", "gear", "flange", "spacer"].includes(mode))
    btn(group, "svg", "SVG · 1:1", () => {
      let [w, h] = stats.dims;
      save(
        mode,
        "svg",
        '<svg xmlns="http://www.w3.org/2000/svg" width="' +
          w +
          'mm" height="' +
          h +
          'mm" viewBox="' +
          [bb.mn[0], bb.mn[1], w, h].join(" ") +
          '"><path stroke="red" stroke-width="0.05" fill="none" d="' +
          flat
            .flat()
            .map((p) => "M" + p.join(" L") + " Z")
            .join(" ") +
          '"/></svg>',
      );
    });
  if (["drw", "jar", "box", "fit", "car","pair"].includes(mode))
    btn(group, "parts", "ZIP · STL", () => {
      let P = last.P,
        files = {};
      try {
        for (let [k, parts] of Object.entries(groups(P))) {
          last.P = parts;
          files[mode + "-" + k + ".stl"] = new Uint8Array(stl());
        }
      } finally {
        last.P = P;
      }
      save(mode, "zip", fflate.zipSync(files));
    });
  update(true);
}
