function vaseParts() {
  var H = v.vh,
    Rb = v.vb / 2,
    Rm = v.vm / 2,
    t = v.vt,
    waves = v.vw,
    wDepth = v.vd,
    twist = (v.vtws * Math.PI) / 180,
    shapeType = v.vs,
    tex = v.vtex;
  var slices = v.vsmooth ? 120 : 64,
    radialSegs = Math.max(v.vsmooth ? 144 : 96, waves * 6);

  function getRadius(u) {
    var r = Rb;
    if (shapeType == 0) {
      r = Rb;
    } else if (shapeType == 1) {
      r = Rb + (Rm - Rb) * Math.sin(u * Math.PI);
    } else if (shapeType == 2) {
      r = Rb + (Rm - Rb) * u;
    } else if (shapeType == 3) {
      r = Rb + (Rm - Rb) * (0.5 + 0.5 * Math.cos(u * Math.PI * 2));
    } else if (shapeType == 4) {
      r = Rb + (Rm - Rb) * Math.sin(Math.pow(u, 0.7) * Math.PI);
    } else if (shapeType == 5) {
      r = Rb + (Rm - Rb) * (0.5 - 0.5 * Math.cos(u * Math.PI * 2));
    }
    return Math.max(4, r);
  }

  function getPoint(u, angle, isInner) {
    var r = getRadius(u);

    var currTwist = u * twist;
    var a = angle + currTwist;

    if (waves > 0 && wDepth > 0) {
      var waveMod = 0;
      if (tex == 0) {
        waveMod = Math.cos(angle * waves) * wDepth;
      } else if (tex == 1) {
        waveMod = Math.sin(angle * waves + u * Math.PI * 4) * wDepth;
      } else if (tex == 2) {
        waveMod = Math.abs(Math.sin((angle * waves) / 2)) * wDepth;
      } else if (tex == 3) {
        waveMod = Math.sin(angle * waves + u * Math.PI * 8) * wDepth * 0.6;
      }
      r += waveMod;
    }

    r = Math.max(t + 1, r) - (isInner ? t : 0);
    var z = u * H;
    return [r * Math.cos(a), r * Math.sin(a), z];
  }

  var outerGrid = [],
    innerGrid = [];
  for (var i = 0; i <= slices; i++) {
    var u = (t + (i / slices) * (H - t)) / H;
    var rowOut = [],
      rowIn = [];
    for (var j = 0; j < radialSegs; j++) {
      var angle = (j / radialSegs) * Math.PI * 2;
      rowOut.push(getPoint(u, angle, false));
      rowIn.push(getPoint(u, angle, true));
    }
    outerGrid.push(rowOut);
    innerGrid.push(rowIn);
  }

  var triangles = [];
  function addQuad(p1, p2, p3, p4) {
    triangles.push.apply(triangles, p1);
    triangles.push.apply(triangles, p2);
    triangles.push.apply(triangles, p3);
    triangles.push.apply(triangles, p1);
    triangles.push.apply(triangles, p3);
    triangles.push.apply(triangles, p4);
  }

  for (var i = 0; i < slices; i++) {
    for (var j = 0; j < radialSegs; j++) {
      var jNext = (j + 1) % radialSegs;
      addQuad(
        outerGrid[i][jNext],
        outerGrid[i + 1][jNext],
        outerGrid[i + 1][j],
        outerGrid[i][j],
      );
      addQuad(
        innerGrid[i][j],
        innerGrid[i + 1][j],
        innerGrid[i + 1][jNext],
        innerGrid[i][jNext],
      );
    }
  }

  for (var j = 0; j < radialSegs; j++) {
    var jNext = (j + 1) % radialSegs;
    addQuad(
      outerGrid[slices][j],
      outerGrid[slices][jNext],
      innerGrid[slices][jNext],
      innerGrid[slices][j],
    );
  }

  outerGrid.unshift(outerGrid[0].map(([x, y]) => [x, y, 0]));
  for (let j = 0; j < radialSegs; j++) {
    let k = (j + 1) % radialSegs;
    addQuad(outerGrid[0][j], outerGrid[0][k], outerGrid[1][k], outerGrid[1][j]);
  }
  var botCenterOut = [0, 0, 0];
  var botCenterIn = [0, 0, t];
  for (var j = 0; j < radialSegs; j++) {
    var jNext = (j + 1) % radialSegs;
    triangles.push.apply(triangles, botCenterOut);
    triangles.push.apply(triangles, outerGrid[0][jNext]);
    triangles.push.apply(triangles, outerGrid[0][j]);

    triangles.push.apply(triangles, botCenterIn);
    triangles.push.apply(triangles, innerGrid[0][j]);
    triangles.push.apply(triangles, innerGrid[0][jNext]);
  }

  return {
    P: [{ a: new Float32Array(triangles), k: 0 }],
    smooth: v.vsmooth,
    info:
      "⌀ " +
      F(Rb * 2) +
      "–" +
      F(Rm * 2) +
      " " +
      unit +
      " × H: " +
      F(H) +
      " " +
      unit +
      " (t: " +
      F(t) +
      " " +
      unit +
      ")",
  };
}

/* ROZŠÍŘENÝ A VYHLAZENÝ GENERÁTOR LAMP */
