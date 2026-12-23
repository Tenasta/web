const { sin, cos, PI } = Math,
  tau = PI * 2;
const n = (x) => Math.round(x * 10) / 10;
const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i));
const point = (p) => p.map(n).join(",");
const line = (pts) => "M" + pts.map(point).join("L");
const ink = "var(--i)",
  accent = "var(--a)",
  none = "none";
const group = (content, attrs = "") => `<g ${attrs}>${content}</g>`;
const path = (
  d,
  stroke = ink,
  width = 1,
  fill = none,
  extra = "",
  child = ""
) =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}" ${extra}>${child}</path>`;
// Each track freezes at its own final frame.
const timing = (seconds) => `dur="${seconds}s" begin="0s" fill="freeze"`;
const motion = (name, values, seconds) =>
  `<animate attributeName="${name}" values="${values.join(";")}" ${timing(seconds)}/>`;

// Keep the original Bézier curves and colour stops from tenasta-monogram.svg.
// One centred master per SVG, shared by every instance and the final lock-up.
const outline =
  "M1236,1210.906l-73.939-53.24a48.25,48.25,0,0,0-50.752-3.656l-62.854,32.9v38.862l79.346-41.35a12.919,12.919,0,0,1,13.583.982l75.542,54.392a13.6,13.6,0,0,1,5.395,7.464,13.949,13.949,0,0,1-7.149,16.306l-171.612,86.521a13.9,13.9,0,0,1-20.162-12.414V1170.885l149.655-77.039c15.047-7.789,25.218-21.858,27.2-37.629a47.913,47.913,0,0,0-19.724-45.467l-70.765-51.074a48.151,48.151,0,0,0-28.35-9.2,48.8,48.8,0,0,0-21.713,5.147l-11.243,5.62V999.91l27.2-13.6a12.947,12.947,0,0,1,13.4,1.085l71.19,51.373a13.562,13.562,0,0,1,5.2,7.078,14.049,14.049,0,0,1-6.9,16.56L1023.4,1131.221V922.485a48.481,48.481,0,0,0-20.78-39.782l-89.282-62.185a39.951,39.951,0,0,0-22.222-7.39q-.507-.009-1.014-.01c-13.972,0-26.789,5.063-36.187,14.32a48.053,48.053,0,0,0-14.407,34.517V1258.1a39.157,39.157,0,0,0,6,21.517c10.026,15.327,25.5,24.121,42.464,24.121a48.706,48.706,0,0,0,22.473-5.568l78.375-40.935v78.883c0,16.55,7.493,31.81,20.049,40.829a48.2,48.2,0,0,0,50.266,4.013l171.613-86.521a47.913,47.913,0,0,0,26.641-41.942C1257.868,1236.443,1249.879,1220.893,1236,1210.906Zm-247.187,7.216-94.381,49.393a13.9,13.9,0,0,1-20.339-12.321V861.955a13.69,13.69,0,0,1,7.458-12.321,14.278,14.278,0,0,1,6.54-1.625,13.568,13.568,0,0,1,7.844,2.536l92.878,64.686Z";
const gradient = `<linearGradient id="ID-blue" x1="0.664" y1="0.218" x2="0.14" y2="0.879" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#61dcff"/>
      <stop offset="0.124" stop-color="#60d2fe"/>
      <stop offset="0.329" stop-color="#5eb9fd"/>
      <stop offset="0.592" stop-color="#5c8ffb"/>
      <stop offset="0.898" stop-color="#5956f8"/>
      <stop offset="1" stop-color="#5842f8"/>
    </linearGradient>`;
const glyph = `<g id="ID-t"><path transform="translate(-1048.458 -1099.6625)" d="${outline}"/></g>`;

function mark(height, fill, extra = "") {
  return `<use href="#ID-t" transform="scale(${(height / 573.089).toFixed(7)})" fill="${fill}" ${extra}/>`;
}

function tween(type, times, values, curves, seconds) {
  return `<animate attributeName="${type}" values="${values.join(";")}" keyTimes="${times.join(";")}" calcMode="spline" keySplines="${curves.join(";")}" ${timing(seconds)}/>`;
}

// Extrude the actual master in the same direction as the rear truss.
// Offset highlights and shadows stay inside the silhouette of its face.
function glintMark(animated) {
  const colour = "url(#ID-blue)";
  const face = (fill, attr = "") => mark(573.089 * 0.44, fill, attr);
  const side = "url(#ID-side)";
  // Studio carries the orange signal from the truss into the reflection.
  const [edgeTint, glow, centre] = ["#804afb", "#ff7d8e", "#ff8736"];
  const defs = `<defs>
  <mask id="ID-face" maskUnits="userSpaceOnUse" x="-120" y="-145" width="240" height="290">${face("white")}</mask>
  <linearGradient id="ID-side" x1=".8" y1="0" x2=".2" y2="1">
    <stop stop-color="#398ede"/><stop offset=".18" stop-color="#223c99"/><stop offset=".34" stop-color="#417df2"/>
    <stop offset=".55" stop-color="#232894"/><stop offset=".78" stop-color="#4332c8"/><stop offset="1" stop-color="#261978"/>
  </linearGradient>
  <linearGradient id="ID-flare">
    <stop stop-color="${edgeTint}" stop-opacity="0"/>
    <stop offset=".22" stop-color="${edgeTint}" stop-opacity=".12"/>
    <stop offset=".41" stop-color="${glow}" stop-opacity=".28"/>
    <stop offset=".54" stop-color="${centre}" stop-opacity=".72"/>
    <stop offset=".63" stop-color="${glow}" stop-opacity=".31"/>
    <stop offset=".81" stop-color="${glow}" stop-opacity=".09"/>
    <stop offset="1" stop-color="${glow}" stop-opacity="0"/>
  </linearGradient>
  </defs>`;
  const offset = (body, x, y) =>
    group(body, `transform="translate(${x} ${y})"`);
  const edge = range(11, (i) => {
    const d = 10 - i;
    return offset(face(side), -0.5 * d, 0.35 * d);
  }).join("");
  const bevel =
    face(colour) +
    offset(face("#fff", 'opacity=".75"'), 0, 0.8) +
    offset(face(colour), -0.85, 1.2) +
    face(
      "#ffffff",
      'fill-opacity="0" stroke="#fff" stroke-opacity=".42" stroke-width="3.1"'
    );
  // A single soft band sweeps across the face, with no flare outside the T.
  const sweep = `<g transform="translate(218 0)">
    <animateTransform attributeName="transform" type="translate" values="-218 0;218 0" data-finish="" begin="4.55s" dur="1.45s" calcMode="spline" keyTimes="0;1" keySplines=".32 .08 .58 1" fill="freeze"/>
    <path d="M-60 -170H60V170H-60Z" transform="skewX(-22)" fill="url(#ID-flare)"/>
  </g>`;
  return (
    defs + edge + group(bevel + (animated ? sweep : ""), 'mask="url(#ID-face)"')
  );
}

// Paired edges across the ribbon in the 417.896 × 573.089 master.
// Follow the left counter, down the spine and around the bottom arm.
// The shorter run joins the spine at the upper arm.
const strips = [
  [
    [149, 444, 149, 405],
    [109, 465, 102, 430],
    [71, 485, 55, 454],
    [42, 490, 44, 455],
    [16, 478, 37, 450],
    [0, 442, 35, 442],
    [0, 385, 35, 385],
    [0, 328, 35, 328],
    [0, 271, 35, 271],
    [0, 214, 35, 214],
    [0, 157, 35, 157],
    [0, 100, 35, 100],
    [0, 49, 35, 49],
    [14, 14, 39, 39],
    [50, 0, 49, 35],
    [74, 7, 56, 37],
    [119, 39, 102, 69],
    [163, 70, 149, 102],
    [178, 86, 149, 102],
    [184, 109, 149, 102],
    [184, 160, 149, 160],
    [184, 212, 149, 212],
    [184, 265, 149, 265],
    [184, 318, 149, 318],
    [184, 358, 149, 358],
    [184, 405, 149, 405],
    [184, 444, 149, 444],
    [184, 484, 149, 484],
    [184, 525, 149, 525],
    [190, 536, 167, 563],
    [204, 537, 220, 568],
    [247, 515, 263, 546],
    [290, 494, 306, 525],
    [333, 472, 349, 503],
    [376, 450, 391, 481],
    [383, 437, 418, 439],
    [377, 427, 397, 398],
    [339, 400, 360, 371],
    [302, 372, 323, 345],
    [288, 371, 272, 341],
    [248, 392, 240, 357],
    [209, 413, 209, 374],
  ],
  [
    [184, 358, 184, 318],
    [234, 332, 228, 295],
    [284, 306, 273, 272],
    [334, 281, 319, 249],
    [361, 243, 326, 235],
    [341, 198, 321, 226],
    [306, 172, 286, 200],
    [270, 147, 250, 175],
    [243, 137, 243, 173],
    [220, 143, 236, 173],
    [209, 148, 209, 187],
  ],
];

const scale = 0.44;
const centre = (x, y) => [(x - 208.948) * scale, (y - 286.5445) * scale];
const rails = strips.map((strip) =>
  strip.map(([x, y, u, v]) => [centre(x, y), centre(u, v)])
);
const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const samplesPerSecond = 8;
const duration = (frames) => (frames.length - 1) / samplesPerSecond;

// Keep the ends of stationary spans. The extra samples during the sphere
// transition do not need to duplicate the paths while the T holds still.
function pathMotion(frames) {
  if (frames.every((d) => d === frames[0])) return "";
  if (duration(frames) <= 3) return motion("d", frames, duration(frames));
  const keys = [];
  const values = frames.filter((d, i) => {
    if (d === frames[i - 1] && d === frames[i + 1]) return false;
    keys.push(i / (frames.length - 1));
    return true;
  });
  return `<animate attributeName="d" values="${values.join(";")}" keyTimes="${keys.join(";")}" ${timing(duration(frames))}/>`;
}

function animated(frames, stroke, width, fill = none, attr = "", extra = "") {
  return path(frames[0], stroke, width, fill, attr, pathMotion(frames) + extra);
}
const xy = ([x, y]) => [x, y];
const border = (strip) =>
  line([
    ...strip.map((r) => xy(r[0])),
    ...strip.map((r) => xy(r[1])).reverse(),
  ]) + "Z";
const round = (x) => Math.round(100 * x) / 100;

// An antiprism belt between each pair of latitudes. Two poles and eight
// rings of thirteen vertices give us one vertex for each endpoint in the T.
function sphere(angle) {
  const nodes = [[0, -1, 0]];
  for (let row = 0; row < 8; row++) {
    const latitude = ((row + 1) * Math.PI) / 9;
    for (let i = 0; i < 13; i++) {
      const u = ((i + row * 0.5) * tau) / 13 + angle;
      nodes.push([
        sin(latitude) * cos(u),
        -cos(latitude),
        sin(latitude) * sin(u),
      ]);
    }
  }
  nodes.push([0, 1, 0]);
  return nodes.map(([x, y, z]) => {
    const v = y * cos(0.43) - z * sin(0.43),
      w = z * cos(0.43) + y * sin(0.43);
    const k = 122 / (1 - 0.14 * w);
    return [
      k * (x * cos(0.32) - v * sin(0.32)),
      k * (v * cos(0.32) + x * sin(0.32)),
      w,
    ];
  });
}

function edges() {
  const lines = [];
  const id = (row, i) => 1 + row * 13 + (i % 13);
  for (let i = 0; i < 13; i++) {
    lines.push([0, id(0, i)], [105, id(7, i)]);
    for (let j = 0; j < 8; j++) {
      const a = id(j, i),
        b = id(j, i + 1);
      lines.push([a, b]);
      if (j < 7) lines.push([a, id(j + 1, i)], [b, id(j + 1, i)]);
    }
  }
  return lines;
}

// Pair nearby projected vertices. Swapping two destinations only when
// it reduces total travel untangles long crossings during the collapse.
function assign(points, targets) {
  const distance = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2;
  const ids = range(points.length, (i) => i);
  for (let pass = 0; pass < 12; pass++) {
    let changed = false;
    for (let i = 0; i < points.length; i++)
      for (let j = 0; j < i; j++) {
        const a = points[ids[i]],
          b = points[ids[j]],
          p = targets[i],
          q = targets[j];
        if (
          distance(a, p) + distance(b, q) >
          distance(a, q) + distance(b, p) + 0.01
        ) {
          [ids[i], ids[j]] = [ids[j], ids[i]];
          changed = true;
        }
      }
    if (!changed) break;
  }
  return ids;
}

function cage(frames, colour) {
  const links = edges();
  // Fade edges on the far side independently to keep the sphere readable.
  const lines = links
    .map(([i, j]) => {
      const ds = frames.map(({ globe }) => line([xy(globe[i]), xy(globe[j])]));
      const opacity = frames.map(({ globe }) =>
        round(0.14 + 0.78 * smooth(0.48 + 0.47 * (globe[i][2] + globe[j][2])))
      );
      if (frames.length === 1)
        return `<path d="${ds[0]}" opacity="${opacity[0]}"/>`;
      return animated(
        ds,
        colour,
        1,
        none,
        "",
        motion("opacity", opacity, duration(frames))
      );
    })
    .join("");
  return frames.length === 1
    ? group(lines, `fill="none" stroke="${colour}"`)
    : lines;
}

function joints(frames, colour, signal) {
  const dot = (p) => line([xy(p), xy(p)]);
  const dots = frames.map((points) => points.map(dot).join(""));
  const nodes = animated(dots, colour, 3.1);
  if (!signal) return nodes;
  // Keep the highlights attached to the same six moving vertices.
  const lights = frames.map((points) =>
    points
      .filter((_, i) => i % 18 === 5)
      .map(dot)
      .join("")
  );
  return nodes + animated(lights, signal, 5);
}

// Anchor the front of the T to the master. Only the rear rail moves in
// depth, along a constant oblique projection. The mark never turns.
function beamsAtDepth(front, depth) {
  return front.map((strip) =>
    strip.map((row) => {
      const back = row.map(([x, y]) => [x - 20 * depth, y + 13 * depth]);
      return [...row, ...back];
    })
  );
}

// Seconds from the first frame to the open truss and the solid mark.
const assembly = 2.75;
const solid = 4.5;
const easing = ".36 0 .64 1";

function orbitFrames() {
  const assignment = assign(sphere(0), rails.flat(2));
  return range(samplesPerSecond * solid + 1, (k) => {
    const t = k / samplesPerSecond;
    const gather = smooth((t - 1) / (assembly - 1));
    const depth =
      gather * Math.min(1, Math.abs(t - solid) / (solid - assembly));
    // Slow the sphere while its joints approach the rails.
    const globe = sphere(0.72 * sin(tau * (t / 8)));
    let index = 0;
    const front = rails.map((strip) =>
      strip.map((row) =>
        row.map(([u, v]) => {
          const id = assignment[index++];
          const [x, y, z] = globe[id];
          const f = gather + 0.28 * z * gather * (1 - gather);
          const point = [x + (u - x) * f, y + (v - y) * f];
          globe[id] = [...point, z];
          return point;
        })
      )
    );
    return { beams: beamsAtDepth(front, depth), globe };
  });
}

// Triangles share their edges along the length of each beam. The side
// walls get a lighter stroke so the front lattice stays legible in motion.
function lattice(frames, colour, signal, panelMotion) {
  function layer(a, b, width, alpha, fill) {
    const triangles = [0, 1].map((side) =>
      frames.map(({ beams }) => {
        let d = "";
        for (const strip of beams) {
          for (let i = 1; i < strip.length; i++) {
            const prev = strip[i - 1],
              row = strip[i];
            const vertices = side
              ? [prev[a], row[b], prev[b]]
              : [prev[a], row[a], row[b]];
            d += line(vertices.map(xy)) + "Z";
          }
        }
        return d;
      })
    );
    return triangles
      .map((ds, side) =>
        path(
          ds[0],
          colour,
          width,
          colour,
          `stroke-opacity="${alpha}" fill-opacity="${fill[side]}"`,
          panelMotion(ds)
        )
      )
      .join("");
  }
  const contours = frames.map(({ beams }) => beams.map(border).join(""));
  const points = frames.map(({ beams }) =>
    beams
      .map((strip) =>
        strip.map(([a], i) => (i % 2 ? "" : line([xy(a), xy(a)]))).join("")
      )
      .join("")
  );
  return (
    layer(2, 3, 0.68, 0.32, [0.03, 0.09]) +
    layer(0, 2, 0.8, 0.47, [0.22, 0.02]) +
    layer(1, 3, 0.8, 0.47, [0.02, 0.22]) +
    layer(0, 1, 1, 0.98, [0.23, 0.69]) +
    animated(contours, colour, 1.35) +
    animated(points, ink, 2.9) +
    animated(
      contours,
      signal ?? ink,
      signal ? 2.4 : 1.6,
      none,
      'pathLength="100" stroke-dasharray="3 22"',
      motion("stroke-dashoffset", [100, 0], solid)
    )
  );
}

// Follow the sphere samples until the joints settle. Across the fixed T
// interpolate the depth with a single spline.
function orbitPanelMotion(frames) {
  const indices = range(frames.length, (i) => i).filter((i) => {
    const t = i / samplesPerSecond;
    return t <= assembly || t === solid;
  });
  const times = indices.map((i) => i / samplesPerSecond);
  const curves = times.slice(1).map((end) => {
    if (end === solid) return easing;
    // Ease into the fully extended truss.
    if (end === assembly) return ".333 .667 .667 1";
    return "0 0 1 1";
  });
  return (paths) =>
    tween(
      "d",
      times.map((t) => t / solid),
      indices.map((i) => paths[i]),
      curves,
      solid
    );
}

function orbitGlint(colour, logo) {
  const frames = orbitFrames();
  const through = (seconds) => frames.slice(0, 1 + samplesPerSecond * seconds);
  const appear = (art, start, finish, enter = true) => {
    const values = enter ? [0, 0, 1] : [1, 1, 0];
    const fade = tween(
      "opacity",
      [0, start / finish, 1],
      values,
      [easing, easing],
      finish
    );
    return group(fade + art, `opacity="${enter ? 1 : 0}"`);
  };
  const globe = cage(through(2.25), colour);
  const points = joints(
    through(3).map((frame) => frame.globe),
    colour,
    accent
  );
  const beams = lattice(frames, colour, accent, orbitPanelMotion(frames));
  return (
    appear(globe, 1.4, 2.24, false) +
    appear(points, 2.36, 2.92, false) +
    appear(appear(beams, 2.12, 2.75), 3.716, 4.5, false) +
    appear(logo, 3.38, 4.5)
  );
}

const surface =
  '<defs><linearGradient id="ID-surface" href="#ID-blue" gradientUnits="userSpaceOnUse" x1="30" y1="-71" x2="-66" y2="95"/></defs>';

// The first frame needs only the sphere, before any points move to the T.
// Keep its gradient IDs separate from the static monogram in the same page.
export function openingOrbit() {
  const globe = sphere(0);
  const colour = "url(#ID-surface)";
  return (
    `<defs>${gradient}</defs>` +
    surface +
    cage([{ globe }], colour) +
    joints([globe], colour, accent)
  ).replaceAll("ID-", "orbit-");
}

export function studioMark(animated = true) {
  const logo = glintMark(animated);
  const body = animated ? surface + orbitGlint("url(#ID-surface)", logo) : logo;
  return (`<defs>${glyph}${gradient}</defs>` + body).replaceAll("ID-", "hero-");
}
