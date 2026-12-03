// Reconstructed from your published prototype; editable React source.
export let MEDIA = {
  thread: {
    label: "Woven",
    note: "A memory woven into colour and texture.",
  },
  knit: {
    label: "Knit",
    note: "A memory worked stitch by stitch in yarn.",
  },
  clay: {
    label: "Clay",
    note: "A memory pressed and kneaded in clay.",
  },
  ink: {
    label: "Ink",
    note: "A memory that blooms like pigment on paper.",
  },
  sound: {
    label: "Sound",
    note: "A memory expressed in waves and tones.",
  },
  postcard: {
    label: "Postcard",
    note: "A memory written to yourself.",
  },
  polaroid: {
    label: "Polaroid",
    note: "A memory developed on instant film.",
  },
  map: {
    label: "Miniature map",
    note: "Where you went, folded small.",
  },
  ticket: {
    label: "Ticket",
    note: "A journey kept as a stub.",
  },
  cup: {
    label: "Ceramic cup",
    note: "A café visit, glazed and fired.",
  },
  food: {
    label: "Table sculpture",
    note: "A meal, sculpted in miniature.",
  },
  cd: {
    label: "Compact disc",
    note: "A soundtrack you burned yourself.",
  },
  sculpture: {
    label: "Sculpture",
    note: "A moment built from soft shapes.",
  },
  collage: {
    label: "Collage",
    note: "A day, torn, layered and pinned together.",
  },
};
export let DIARY_MEDIA = [
  "thread",
  "knit",
  "clay",
  "ink",
  "sound",
  "postcard",
  "polaroid",
  "cup",
];
export let PEDESTAL_MEDIA = ["cup", "food", "cd", "sculpture"];
export let isImageGrid = (e) =>
  "string" == typeof e && 2304 === e.length && /^[0-9a-f]+$/.test(e);
export let SHAPES = [
  "sphere",
  "cube",
  "cylinder",
  "cone",
  "torus",
  "pill",
  "shard",
];
export let MATERIALS = ["clay", "glass", "stone", "metal", "fabric"];
export function parseExtra(e) {
  if (!e) return {};
  try {
    let t = JSON.parse(e);
    return t && "object" == typeof t && !Array.isArray(t) ? t : {};
  } catch {
    return {};
  }
}
export function memorySeed({ story: e, medium: t, location: i, extra: n }) {
  let r = 0x811c9dc5;
  for (let a of `${t} ${e}${i ? ` ${i}` : ""}${n ? ` ${n}` : ""}`)
    r = Math.imul(r ^ (a.codePointAt(0) ?? 0), 0x1000193);
  return r >>> 0;
}
export function paletteGrid(e) {
  let t = e.map((e) => [1, 3, 5].map((t) => parseInt(e.slice(t, t + 2), 16))),
    i = "";
  for (let e = 0; e < 16; e++)
    for (let n = 0; n < 24; n++) {
      let r =
          Math.min(
            0.999,
            Math.max(
              0,
              (Math.sin(0.45 * n + 0.28 * e) +
                Math.sin(0.5 * e - 0.18 * n) +
                2) /
                4,
            ),
          ) *
          (t.length - 1),
        a = Math.floor(r),
        s = r - a;
      for (let e = 0; e < 3; e++)
        i += Math.round(t[a][e] + (t[a + 1][e] - t[a][e]) * s)
          .toString(16)
          .padStart(2, "0");
    }
  return i;
}
export let TAU = 2 * Math.PI;
export let byte = (e) => Math.max(0, Math.min(255, Math.round(e)));
export let rgb = (e, t, i, n = 1) =>
  n >= 1
    ? `rgb(${byte(e)},${byte(t)},${byte(i)})`
    : `rgba(${byte(e)},${byte(t)},${byte(i)},${n})`;
export let hexColour = ([e, t, i]) =>
  "#" + [e, t, i].map((e) => byte(e).toString(16).padStart(2, "0")).join("");
export function rotatePoint(e, t, i, n, r) {
  let a = Math.cos(r),
    s = Math.sin(r);
  return [e + i * a - n * s, t + i * s + n * a];
}
export let KNIT_PATTERNS = [
  "solid",
  "stripes",
  "twotone",
  "fairisle",
  "chevron",
  "speckle",
];
export let clamp = (e, t = 0, i = 1) => Math.min(i, Math.max(t, e));
export let easeOut = (e) => 1 - Math.pow(1 - clamp(e), 3);
export function seededRandom(e) {
  let t = e;
  return () => (t = (Math.imul(1664525, t) + 0x3c6ef35f) >>> 0) / 0x100000000;
}
export function hslToRgb(e, t, i) {
  let n = t * Math.min(i, 1 - i),
    r = (t) => {
      let r = (t + 12 * e) % 12;
      return i - n * Math.max(-1, Math.min(r - 3, 9 - r, 1));
    };
  return [255 * r(0), 255 * r(8), 255 * r(4)];
}
export let rgba = ([e, t, i], n = 1) => `rgba(${0 | e},${0 | t},${0 | i},${n})`;
export let mixColour = (e, t, i) => [
  e[0] + (t[0] - e[0]) * i,
  e[1] + (t[1] - e[1]) * i,
  e[2] + (t[2] - e[2]) * i,
];
export function decodeGrid(e) {
  if (!isImageGrid(e)) return null;
  let t = new Uint8Array(1152);
  for (let i = 0; i < t.length; i++)
    t[i] = parseInt(e.slice(2 * i, 2 * i + 2), 16);
  return t;
}
export function sampleGrid(e, t, i) {
  let n = 23 * clamp(t),
    r = 15 * clamp(i),
    a = Math.floor(n),
    s = Math.floor(r),
    o = Math.min(23, a + 1),
    l = Math.min(15, s + 1),
    c = n - a,
    h = r - s,
    u = (t, i) => {
      let n = (24 * i + t) * 3;
      return [e[n], e[n + 1], e[n + 2]];
    };
  return mixColour(
    mixColour(u(a, s), u(o, s), c),
    mixColour(u(a, l), u(o, l), c),
    h,
  );
}
export let luminance = ([e, t, i]) =>
  (0.2126 * e + 0.7152 * t + 0.0722 * i) / 255;
export async function imageToGrid(e) {
  let t = await createImageBitmap(e),
    i = document.createElement("canvas");
  i.width = 24;
  i.height = 16;
  let n = i.getContext("2d", {
      willReadFrequently: true,
    }),
    r = Math.max(24 / t.width, 16 / t.height),
    a = t.width * r,
    s = t.height * r;
  n.drawImage(t, (24 - a) / 2, (16 - s) / 2, a, s);
  t.close();
  let { data: o } = n.getImageData(0, 0, 24, 16),
    l = "";
  for (let e = 0; e < o.length; e += 4)
    for (let t = 0; t < 3; t++) l += o[e + t].toString(16).padStart(2, "0");
  return l;
}
export function paintArtwork(e, t, i, n) {
  if ("knit" === t.medium)
    return (function (e, t, i, n) {
      let r = (function (e) {
        let t = `${e.story}|${e.location ?? ""}|${e.imageGrid ?? ""}`,
          i = knitCache.get(t);
        if (i) return i;
        let n = seededRandom(memorySeed(e)),
          r = decodeGrid(e.imageGrid),
          a = n(),
          s = r
            ? pixelOrder(r, n, 4)
            : [
                hslToRgb(a, 0.55, 0.46),
                hslToRgb((a + 0.06) % 1, 0.5, 0.64),
                hslToRgb((a + 0.96) % 1, 0.55, 0.34),
                hslToRgb((a + 0.1) % 1, 0.32, 0.8),
              ],
          {
            stitches: o,
            w: l,
            h: c,
          } = (function (e, t) {
            let i,
              n = t.map((e) =>
                (function (e) {
                  let t,
                    i =
                      "string" == typeof e
                        ? [
                            ((t = parseInt(e.replace("#", ""), 16)) >> 16) &
                              255,
                            (t >> 8) & 255,
                            255 & t,
                          ]
                        : e,
                    [n, r, a] = i;
                  return {
                    rgb: i,
                    base: rgb(n, r, a),
                    dark: rgb(0.66 * n, 0.66 * r, 0.66 * a, 0.75),
                    deep: rgb(0.42 * n + 8, 0.4 * r + 6, 0.42 * a + 6),
                    light: rgb(
                      n + (255 - n) * 0.5,
                      r + (255 - r) * 0.5,
                      a + (255 - a) * 0.5,
                      0.75,
                    ),
                  };
                })(e),
              ),
              r = 40 * 0.66,
              a = Math.max(4, Math.floor(540 / 39.2)),
              s = Math.max(4, Math.floor(700 / (40 * 0.66))),
              o = e || "home",
              l =
                ((i = (977 * o.length + o.charCodeAt(0)) >>> 0),
                () => {
                  let e = (i = (i + 0x6d2b79f5) >>> 0);
                  e = Math.imul(e ^ (e >>> 15), 1 | e);
                  return (
                    (((e ^= e + Math.imul(e ^ (e >>> 7), 61 | e)) ^
                      (e >>> 14)) >>>
                      0) /
                    0x100000000
                  );
                }),
              c = [];
            for (let e = 0; e < s; e++) {
              let t = o.charCodeAt(Math.floor(e / 3) % o.length),
                i = n[t % n.length],
                h = n[(t + 2) % n.length],
                u = n[(t + 4) % n.length],
                d =
                  KNIT_PATTERNS[(t + Math.floor(e / 6)) % KNIT_PATTERNS.length];
              for (let n = 0; n < a; n++) {
                let o = Math.sin(0.9 * n + t) * r * 0.25;
                c.push({
                  x: 39.2 * (n + 0.5),
                  y: r * (e + 0.5) + (e === s - 1 ? o : 0),
                  row: e,
                  col: n,
                  yarn: (function (e, t, i, n, r, a, s, o) {
                    switch (e) {
                      case "stripes":
                        return Math.floor(t / 2) % 2 ? a : r;
                      case "twotone":
                        return i < n ? r : a;
                      case "fairisle":
                        return (t % 4 == 1 && i % 2 == 0) ||
                          (t % 4 == 3 && i % 2 == 1)
                          ? s
                          : r;
                      case "chevron":
                        return (i + (t % 6 < 3 ? t % 6 : 6 - (t % 6))) % 5 < 2
                          ? a
                          : r;
                      case "speckle":
                        return 0.22 > o() ? s : r;
                      default:
                        return 0.06 > o() ? s : r;
                    }
                  })(d, e, n, a / 2, i, h, u, l),
                  order: 0,
                });
              }
            }
            return {
              stitches: c,
              w: 39.2 * a,
              h: s * r,
            };
          })(e.story, s.map(hexColour));
        [...o]
          .sort(
            (e, t) =>
              t.row - e.row || (e.row % 2 ? t.col - e.col : e.col - t.col),
          )
          .forEach((e, t) => (e.order = t));
        let h = {
          stitches: o,
          drawOrder: [...o].sort((e, t) => e.row - t.row || e.col - t.col),
          s: 40,
          w: l,
          h: c,
        };
        knitCache.size > 40 && knitCache.clear();
        knitCache.set(t, h);
        return h;
      })(t);
      e.fillStyle = "#e8e1d3";
      e.fillRect(0, 0, 640, 820);
      let a = (640 - r.w) / 2,
        s = (820 - r.h) / 2;
      e.save();
      e.shadowColor = "rgba(64,38,20,0.38)";
      e.shadowBlur = 26;
      e.shadowOffsetY = 12;
      e.fillStyle = r.stitches[0].yarn.deep;
      e.fillRect(
        a + 0.4 * r.s,
        s + 0.3 * r.s,
        r.w - 0.8 * r.s,
        r.h - 0.6 * r.s,
      );
      e.restore();
      let o = i * r.stitches.length;
      for (let t of r.drawOrder) {
        var l;
        if (t.order >= o) continue;
        let i = o - t.order,
          c =
            i < 5
              ? 0.45 +
                0.55 *
                  ((l = i / 5) <= 0
                    ? 0
                    : l >= 1
                      ? 1
                      : Math.pow(2, -10 * l) *
                          Math.sin(((2 * Math.PI) / 3) * (10 * l - 0.75)) +
                        1)
              : 1,
          h = a + t.x,
          u = s + t.y,
          d = c;
        if (n && n.s > 0.01) {
          let e = h - n.x,
            t = u - n.y,
            i = Math.hypot(e, t) || 1,
            r = Math.exp(-((i / 120) ** 2)) * n.s;
          h += (e / i) * r * 34;
          u += (t / i) * r * 34;
          d *= 1 + 0.16 * r;
        }
        !(function (e, t, i, n, r, a = true) {
          for (let s = -1; s <= 1; s += 2) {
            let o = 0.52 * s,
              l = t + s * n * 0.23;
            if (
              ((e.fillStyle = r.deep),
              e.beginPath(),
              e.ellipse(l, i + 0.05 * n, 0.28 * n, 0.5 * n, o, 0, TAU),
              e.fill(),
              (e.fillStyle = r.base),
              e.beginPath(),
              e.ellipse(
                l - s * n * 0.01,
                i - 0.01 * n,
                0.21 * n,
                0.43 * n,
                o,
                0,
                TAU,
              ),
              e.fill(),
              a)
            ) {
              for (let t of ((e.fillStyle = r.light),
              e.beginPath(),
              e.ellipse(
                l - 0.05 * n,
                i - 0.11 * n,
                0.06 * n,
                0.21 * n,
                o,
                0,
                TAU,
              ),
              e.fill(),
              (e.strokeStyle = r.dark),
              (e.lineWidth = Math.max(0.6, 0.045 * n)),
              e.beginPath(),
              [-0.2, 0.06, 0.3])) {
                let [r, a] = rotatePoint(
                    l,
                    i,
                    -(0.15 * n),
                    t * n - 0.07 * n,
                    o,
                  ),
                  [s, c] = rotatePoint(l, i, 0.15 * n, t * n + 0.07 * n, o);
                e.moveTo(r, a);
                e.lineTo(s, c);
              }
              e.stroke();
            }
          }
        })(e, h, u, r.s * d, t.yarn);
      }
    })(e, t, i, n);
  if ("clay" === t.medium)
    return (function (e, t, i) {
      !(function () {
        if (paperLoading) return;
        paperLoading = true;
        let e = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="820" viewBox="0 0 640 820"><defs><filter id="f" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
<feGaussianBlur in="SourceAlpha" stdDeviation="16" result="b"/>
<feTurbulence type="fractalNoise" baseFrequency="0.016" numOctaves="2" seed="4" result="n1"/>
<feColorMatrix in="n1" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.13 0 0 0 0" result="n1a"/>
<feTurbulence type="fractalNoise" baseFrequency="0.45" numOctaves="2" seed="2" result="n2"/>
<feColorMatrix in="n2" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0 0 0 0" result="n2a"/>
<feComposite in="b" in2="n1a" operator="arithmetic" k2="0.78" k3="1" result="h1"/>
<feComposite in="h1" in2="n2a" operator="arithmetic" k2="1" k3="1" result="h"/>
<feDiffuseLighting in="h" surfaceScale="7" diffuseConstant="1" lighting-color="#fff" result="d"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting>
<feSpecularLighting in="h" surfaceScale="7" specularConstant="0.75" specularExponent="22" lighting-color="#fff6e6" result="s"><feDistantLight azimuth="225" elevation="56"/></feSpecularLighting>
<feComposite in="SourceGraphic" in2="d" operator="arithmetic" k1="0.84" k2="0.33" result="sh"/>
<feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
<feComposite in="sh" in2="s2" operator="arithmetic" k2="1" k3="0.55" result="lit"/>
<feComposite in="lit" in2="SourceAlpha" operator="in"/>
</filter></defs><path d="${getClayOutline().d}" fill="#808080" filter="url(#f)"/></svg>`,
          t = new Image();
        t.onload = () => (paperTexture = t);
        t.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`;
      })();
      let n = getClayArtwork(t);
      e.fillStyle = "#e6dfd2";
      e.fillRect(0, 0, 640, 820);
      let r = Math.min(1, Math.max(0, i)),
        a =
          0.55 +
          0.45 * (1 + 2.4 * Math.pow(r - 1, 3) + 1.4 * Math.pow(r - 1, 2)),
        { path: s } = getClayOutline();
      e.save();
      e.translate(320, 410);
      e.scale(a, a);
      e.translate(-320, -410);
      e.globalAlpha = Math.min(1, 3 * r);
      e.save();
      e.shadowColor = "rgba(60,36,20,0.4)";
      e.shadowBlur = 34;
      e.shadowOffsetY = 20;
      e.fillStyle = PAPER_COLOUR;
      e.fill(s);
      e.restore();
      e.save();
      e.clip(s);
      e.drawImage(n.tex, 0, 0);
      paperTexture &&
        ((e.globalCompositeOperation = "hard-light"),
        e.drawImage(paperTexture, 0, 0));
      e.restore();
      e.restore();
    })(e, t, i);
  if ("postcard" === t.medium) {
    var r,
      a,
      s,
      o = e,
      l = t,
      c = i;
    let n = memoryGrid(l),
      h = parseExtra(l.extra);
    o.fillStyle = "#ddd5c4";
    o.fillRect(0, 0, 640, 820);
    let u = easeOut(c);
    o.save();
    o.translate(320, 410 + (1 - u) * 60);
    o.rotate(-0.025 + (1 - u) * 0.12);
    o.globalAlpha = Math.min(1, 2 * u);
    o.shadowColor = "rgba(50,34,18,0.35)";
    o.shadowBlur = 26;
    o.shadowOffsetY = 14;
    o.fillStyle = "#fbf7ec";
    o.fillRect(-270, -360, 540, 720);
    o.shadowColor = "transparent";
    paintGridPhoto(o, n, -246, -336, 492, 330, memorySeed(l));
    o.strokeStyle = "rgba(255,255,255,0.7)";
    o.lineWidth = 6;
    o.strokeRect(-246, -336, 492, 330);
    o.fillStyle = "#fff";
    o.font = `700 54px ${HAND_FONT}`;
    o.shadowColor = "rgba(0,0,0,0.3)";
    o.shadowBlur = 8;
    o.fillText(
      l.location ? `Greetings from ${l.location.split(",")[0]}` : "Greetings",
      -226,
      -250,
      450,
    );
    o.shadowColor = "transparent";
    o.fillStyle = "#3b3a52";
    o.font = `500 34px ${HAND_FONT}`;
    (function (e, t) {
      let i = t.split(/\s+/),
        n = "",
        r = 0;
      for (let t of i) {
        let i = n ? `${n} ${t}` : t;
        if (e.measureText(i).width > 300 && n) {
          if (
            (e.fillText(6 === r ? `${n}…` : n, -240, 50 + 38 * r),
            r++,
            (n = t),
            r >= 7)
          )
            return;
        } else n = i;
      }
      n && r < 7 && e.fillText(n, -240, 50 + 38 * r);
    })(o, l.story);
    h.with &&
      ((o.font = `600 30px ${HAND_FONT}`),
      o.fillText(`with ${h.with}`, -240, 320, 300));
    o.strokeStyle = "rgba(59,58,82,0.35)";
    o.lineWidth = 2;
    for (let e = 0; e < 4; e++) {
      o.beginPath();
      o.moveTo(90, 150 + 44 * e);
      o.lineTo(246, 150 + 44 * e);
      o.stroke();
    }
    o.setLineDash([5, 4]);
    o.strokeStyle = "#a74a43";
    o.strokeRect(160, 36, 86, 100);
    o.setLineDash([]);
    paintGridPhoto(o, n, 168, 44, 70, 84, memorySeed(l) + 3);
    o.strokeStyle = "rgba(40,40,60,0.55)";
    o.lineWidth = 3;
    o.beginPath();
    o.arc(120, 90, 42, 0, 2 * Math.PI);
    o.stroke();
    o.fillStyle = "rgba(40,40,60,0.7)";
    o.font = `500 13px ${MONO_FONT}`;
    o.textAlign = "center";
    o.fillText(
      (l.location || "SOMEWHERE").split(",")[0].toUpperCase().slice(0, 12),
      120,
      86,
    );
    o.fillText(String(new Date().getFullYear()), 120, 104);
    o.textAlign = "left";
    o.restore();
    return;
  }
  if ("polaroid" === t.medium) {
    let n, o, l;
    r = e;
    a = t;
    s = i;
    n = memoryGrid(a);
    r.fillStyle = "#cfc7b6";
    r.fillRect(0, 0, 640, 820);
    o = easeOut(s);
    r.save();
    r.translate(320, 410 - (1 - o) * 80);
    r.rotate(0.03 - (1 - o) * 0.2);
    r.globalAlpha = Math.min(1, 2 * o);
    r.shadowColor = "rgba(40,28,14,0.4)";
    r.shadowBlur = 28;
    r.shadowOffsetY = 16;
    r.fillStyle = "#fdfcf8";
    r.fillRect(-250, -330, 500, 620);
    r.shadowColor = "transparent";
    paintGridPhoto(r, n, -222, -302, 444, 444, memorySeed(a));
    r.fillStyle = `rgba(230,226,214,${1 - o})`;
    r.fillRect(-222, -302, 444, 444);
    return void ((l = r.createLinearGradient(
      -222,
      -302,
      222,
      142,
    )).addColorStop(0, "rgba(255,255,255,0.28)"),
    l.addColorStop(0.4, "rgba(255,255,255,0)"),
    (r.fillStyle = l),
    r.fillRect(-222, -302, 444, 444),
    (r.fillStyle = "#2a2a33"),
    (r.font = `700 46px ${HAND_FONT}`),
    (r.textAlign = "center"),
    r.fillText(a.title.slice(0, 26), 0, 214, 440),
    (r.font = `500 30px ${HAND_FONT}`),
    (r.fillStyle = "#5a5a66"),
    r.fillText(
      a.location ? a.location.split(",")[0] : String(new Date().getFullYear()),
      0,
      258,
      440,
    ),
    (r.textAlign = "left"),
    (r.fillStyle = "rgba(232,215,168,0.85)"),
    r.translate(0, -338),
    r.rotate(-0.04),
    r.fillRect(-60, -16, 120, 34),
    r.restore());
  }
  if ("map" === t.medium)
    return (function (e, t, i, n) {
      let r = seededRandom(
        null != t.lat && null != t.lng
          ? Math.floor((t.lat + 90) * 1e3 + (t.lng + 180) * 7)
          : memorySeed(t),
      );
      e.fillStyle = "#efe6cf";
      e.fillRect(0, 0, 640, 820);
      let a = null != t.lat ? (t.lat + 90) / 180 : r(),
        s = easeOut(i);
      e.save();
      e.beginPath();
      e.rect(40, 40, 560, 740);
      e.clip();
      e.fillStyle = rgba(hslToRgb(0.3 + 0.1 * a, 0.3, 0.72), 0.7);
      for (let t = 0; t < 4; t++) {
        e.beginPath();
        e.ellipse(
          80 + 480 * r(),
          90 + 640 * r(),
          40 + 70 * r(),
          30 + 50 * r(),
          3 * r(),
          0,
          7,
        );
        e.fill();
      }
      e.strokeStyle = rgba(hslToRgb(0.56, 0.35, 0.72), 0.95);
      e.lineWidth = 34;
      e.lineCap = "round";
      e.beginPath();
      e.moveTo(-20, 120 + 200 * r());
      e.bezierCurveTo(
        200,
        80 + 300 * r(),
        380,
        400 + 200 * r(),
        660,
        300 + 300 * r(),
      );
      e.stroke();
      let o = 0.6 * r() - 0.3;
      e.save();
      e.translate(320, 410);
      e.rotate(o);
      e.strokeStyle = "#fbf8ee";
      let l = Math.floor(30 * s);
      for (let t = 0; t < l; t++) {
        if (((e.lineWidth = t % 5 == 0 ? 10 : 4.5), e.beginPath(), t % 2)) {
          let i = -520 + ((37 * t + 20 * r()) % 1040);
          e.moveTo(i, -700);
          e.lineTo(i + (r() - 0.5) * 60, 700);
        } else {
          let i = -700 + ((53 * t + 20 * r()) % 1400);
          e.moveTo(-520, i);
          e.lineTo(520, i + (r() - 0.5) * 60);
        }
        e.stroke();
      }
      e.restore();
      e.restore();
      e.strokeStyle = "#6b5a3c";
      e.lineWidth = 3;
      e.strokeRect(40, 40, 560, 740);
      e.lineWidth = 1;
      e.strokeRect(50, 50, 540, 720);
      e.fillStyle = "#6b5a3c";
      e.font = `500 14px ${MONO_FONT}`;
      let c =
        null != t.lat && null != t.lng
          ? `${Math.abs(t.lat).toFixed(3)}\xb0${t.lat >= 0 ? "N" : "S"}  ${Math.abs(t.lng).toFixed(3)}\xb0${t.lng >= 0 ? "E" : "W"}`
          : "SOMEWHERE NEAR HERE";
      e.fillText(c, 64, 758);
      e.save();
      e.translate(540, 110);
      e.rotate(o);
      e.beginPath();
      e.moveTo(0, -34);
      e.lineTo(9, 0);
      e.lineTo(0, 34);
      e.lineTo(-9, 0);
      e.closePath();
      e.fill();
      e.font = `700 15px ${SANS_FONT}`;
      e.fillText("N", -5, -42);
      e.restore();
      let h = 320 + (n ? (n.x - 320) * 0.04 * n.s : 0),
        u = (1.8 * i) % 1;
      e.strokeStyle = `rgba(180,50,40,${(1 - u) * 0.7 * s})`;
      e.lineWidth = 4;
      e.beginPath();
      e.arc(h, 400, 14 + 70 * u, 0, 7);
      e.stroke();
      e.fillStyle = "#b8352c";
      e.beginPath();
      e.arc(h, 400 - 22 * s, 18, 0, 7);
      e.fill();
      e.beginPath();
      e.moveTo(h - 11, 400 - 14 * s);
      e.lineTo(h, 412);
      e.lineTo(h + 11, 400 - 14 * s);
      e.fill();
      e.fillStyle = "#fff";
      e.beginPath();
      e.arc(h, 400 - 22 * s, 6.5, 0, 7);
      e.fill();
      e.fillStyle = "#3d3320";
      e.font = `700 58px ${HAND_FONT}`;
      e.textAlign = "center";
      e.globalAlpha = s;
      e.fillText(
        (t.location || t.title).split(",")[0].slice(0, 22),
        320,
        130,
        500,
      );
      e.globalAlpha = 1;
      e.textAlign = "left";
    })(e, t, i, n);
  if ("ticket" === t.medium)
    return (function (e, t, i) {
      let n = seededRandom(memorySeed(t)),
        r = parseExtra(t.extra),
        a = n();
      e.fillStyle = "#d6cdbb";
      e.fillRect(0, 0, 640, 820);
      let s = easeOut(i);
      e.save();
      e.translate(320 + (1 - s) * 90, 410);
      e.rotate(-Math.PI / 2 + 0.03 - (1 - s) * 0.3);
      e.globalAlpha = Math.min(1, 2 * s);
      e.shadowColor = "rgba(40,28,14,0.4)";
      e.shadowBlur = 24;
      e.shadowOffsetY = 12;
      e.fillStyle = "#f6eed9";
      e.beginPath();
      e.roundRect(-350, -150, 700, 300, 14);
      e.fill();
      e.shadowColor = "transparent";
      e.fillStyle = rgba(hslToRgb(a, 0.55, 0.38));
      e.fillRect(-350, -150, 36, 300);
      e.fillRect(-314, -150, 474, 16);
      e.fillStyle = "#d6cdbb";
      for (let t = -136; t < 150; t += 22) {
        e.beginPath();
        e.arc(160, t, 5, 0, 7);
        e.fill();
      }
      e.beginPath();
      e.arc(-350, 0, 20, 0, 7);
      e.fill();
      e.beginPath();
      e.arc(350, 0, 20, 0, 7);
      e.fill();
      e.fillStyle = "#2a2622";
      e.font = `500 15px ${MONO_FONT}`;
      e.fillText("ADMIT ONE  ·  VALID TODAY", -288, -98);
      e.font = `700 54px ${SANS_FONT}`;
      let o = (t.location || t.title).split(",")[0].toUpperCase();
      e.fillText(o.slice(0, 15), -290, -30, 400);
      e.font = `500 20px ${SANS_FONT}`;
      e.fillStyle = "#5a534a";
      e.fillText((r.detail || t.story).slice(0, 44), -288, 6, 400);
      e.font = `500 15px ${MONO_FONT}`;
      e.fillText(
        `${String(new Date().getFullYear())}   SEAT ${String.fromCharCode(65 + Math.floor(9 * n()))}${1 + Math.floor(40 * n())}   No. ${String(Math.floor(9e5 * n()) + 1e5)}`,
        -288,
        46,
      );
      e.fillStyle = "#2a2622";
      for (let t = 0; t < 150; ) {
        let i = 1 + Math.floor(4 * n());
        e.fillRect(180 + t, -90, i, 150);
        t += i + 1 + Math.floor(3 * n());
      }
      e.font = `700 22px ${HAND_FONT}`;
      e.fillText(t.title.slice(0, 18), 180, 116, 150);
      e.restore();
    })(e, t, i);
  if ("collage" === t.medium)
    return (function (e, t, i, n) {
      e.fillStyle = "#e9e2d3";
      e.fillRect(0, 0, 640, 820);
      let r = t.picture ? loadImage(t.picture) : null,
        a = easeOut(i);
      if (
        (e.save(),
        (e.globalAlpha = Math.min(1, 1.6 * a)),
        r?.complete && r.naturalWidth && e.drawImage(r, 0, 0, 640, 820),
        e.restore(),
        !n || n.s < 0.01)
      )
        return;
      let s = clamp(1 - Math.hypot(640 - n.x, 820 - n.y) / 560) * n.s * 380;
      if (s < 10) return;
      e.save();
      e.beginPath();
      e.moveTo(640 - s, 820);
      e.lineTo(640, 820);
      e.lineTo(640, 820 - s);
      e.closePath();
      e.clip();
      e.fillStyle = "#f4ecd8";
      e.fillRect(0, 0, 640, 820);
      e.fillStyle = "#4a3f33";
      e.font = '500 34px "Caveat", cursive';
      e.textAlign = "right";
      let o = t.story.replace(/\s+/g, " ").slice(0, 70).split(" "),
        l = "",
        c = 820 - 0.55 * s;
      for (let t of o) {
        (l + t).length > 11 && (e.fillText(l, 626, c), (l = ""), (c += 34));
        l += `${t} `;
      }
      e.fillText(l, 626, c);
      e.restore();
      e.save();
      e.beginPath();
      e.moveTo(640 - s, 820);
      e.lineTo(640, 820 - s);
      e.lineTo(640 - s, 820 - s);
      e.closePath();
      e.clip();
      r?.complete &&
        r.naturalWidth &&
        (e.translate(640 - s, 820 - s),
        e.scale(-1, -1),
        e.translate(-(640 - s), -(820 - s)),
        e.translate(s, s),
        e.drawImage(r, -s, -s, 640, 820));
      let h = e.createLinearGradient(640 - s, 820, 640, 820 - s);
      h.addColorStop(0, "rgba(0,0,0,0.28)");
      h.addColorStop(0.5, "rgba(255,255,255,0.1)");
      h.addColorStop(1, "rgba(0,0,0,0.05)");
      e.fillStyle = h;
      e.fillRect(0, 0, 640, 820);
      e.restore();
    })(e, t, i, n);
  let h = seededRandom(memorySeed(t)),
    u = decodeGrid(t.imageGrid),
    d = h(),
    p = 6.283 * h(),
    f = 6.283 * h(),
    m = [
      hslToRgb(d, 0.55, 0.4),
      hslToRgb((d + 0.05) % 1, 0.5, 0.58),
      hslToRgb((d + 0.96) % 1, 0.6, 0.3),
      hslToRgb((d + 0.12) % 1, 0.35, 0.74),
    ],
    g = easeOut(i),
    _ = (e, t, i = 120, r = 46) => {
      if (!n || n.s < 0.01) return 0;
      let a = e - n.x,
        s = t - n.y;
      return (
        Math.sign(a || 1) * Math.exp(-((a * a + s * s) / (i * i))) * r * n.s
      );
    },
    M = (e, t, i = 0) => {
      if (u)
        return mixColour(
          sampleGrid(u, e, t),
          [255, 255, 255],
          i > 0 ? 0.25 * i : 0,
        );
      let n =
          clamp((Math.sin(5 * e + p) + Math.sin(3 * t + f) + 2) / 4) *
          (m.length - 1),
        r = Math.min(Math.floor(n), m.length - 2);
      return mixColour(m[r], m[r + 1], n - r);
    };
  if ("thread" === t.medium) {
    e.fillStyle = "#efece4";
    e.fillRect(0, 0, 640, 820);
    let t = 0.006 + 0.008 * h(),
      i = 8 + 20 * h();
    e.lineCap = "butt";
    for (let n = 0; n < 128; n++) {
      let r = n / 128,
        a = (n + 0.5) * 5,
        s = 820 * g * (0.7 + 0.3 * h()),
        o = h();
      for (let l = 0; l < 24; l++) {
        let c = (l / 24) * 820,
          h = ((l + 1) / 24) * 820;
        if (c > s) break;
        e.beginPath();
        let u = Math.min(h, s);
        for (let r = c; ; r = Math.min(r + 10, u)) {
          let s =
            a + Math.sin(r * t + p + 0.17 * n) * i * (0.3 + r / 820) + _(a, r);
          if ((r === c ? e.moveTo(s, r) : e.lineTo(s, r), r >= u)) break;
        }
        e.strokeStyle = rgba(M(r, (l + 0.5) / 24, o), 0.94);
        e.lineWidth = 4.3;
        e.stroke();
      }
    }
    e.lineWidth = 2.2;
    for (let t = 0; t < 30; t++) {
      let i = ((t + 0.5) * 820) / 30;
      if (i > 820 * g) break;
      e.setLineDash([8.5, 8.5]);
      e.lineDashOffset = (t % 2) * 8.5;
      e.strokeStyle = "rgba(255,255,255,0.28)";
      e.beginPath();
      for (let n = 0; n <= 640; n += 16) {
        let r = i + 1.5 * Math.sin(0.012 * n + t);
        0 === n ? e.moveTo(n, r) : e.lineTo(n, r);
      }
      e.stroke();
    }
    e.setLineDash([]);
  } else if ("ink" === t.medium) {
    e.fillStyle = "#f5f3ee";
    e.fillRect(0, 0, 640, 820);
    for (let t = 0; t < 46; t++) {
      let i = 640 * (0.14 + 0.72 * h()),
        n = 820 * (0.12 + 0.76 * h()),
        r = (26 + h() * h() * 190) * g;
      i += _(i, n, 160, 38);
      let a = u
          ? mixColour(sampleGrid(u, i / 640, n / 820), [20, 20, 22], 0.45)
          : mixColour([18, 18, 20], m[t % m.length], t % 5 == 0 ? 0.65 : 0.12),
        s = e.createRadialGradient(i, n, 0, i, n, Math.max(r, 1));
      s.addColorStop(0, rgba(a, 0.78));
      s.addColorStop(0.6, rgba(a, 0.28));
      s.addColorStop(1, rgba(a, 0));
      e.fillStyle = s;
      e.beginPath();
      e.arc(i, n, Math.max(r, 1), 0, 6.283);
      e.fill();
    }
    for (let t = 0; t < 900; t++) {
      let t = 6.283 * h(),
        i = 330 * Math.pow(h(), 0.6) * g,
        n =
          320 + Math.cos(t) * i * 0.95 + _(320 + Math.cos(t) * i, 410, 160, 26),
        r = 410 + Math.sin(t) * i * 1.2;
      e.fillStyle = rgba(
        u ? sampleGrid(u, n / 640, r / 820) : [20, 20, 22],
        0.15 + 0.6 * h(),
      );
      let a = 1 + 2.6 * h();
      e.fillRect(n, r, a, a);
    }
  } else {
    e.fillStyle = "#0e0f17";
    e.fillRect(0, 0, 640, 820);
    let t = 0.016 + 0.03 * h(),
      i = 0.04 + 0.05 * h(),
      r = Math.ceil(62 * g);
    e.lineWidth = 1.7;
    e.lineJoin = "round";
    for (let a = 0; a < r; a++) {
      let r = a / 61,
        s = 820 * (0.1 + 0.82 * r);
      e.beginPath();
      let o = [];
      for (let e = 0; e <= 640; e += 6) {
        let l = e / 640,
          c = Math.pow(Math.sin(Math.PI * clamp(0.9 * l + 0.05)), 1.4),
          h =
            0.5 * Math.sin(e * t + p + 0.2 * a) +
            0.5 * Math.sin(e * i + f - 0.13 * a),
          d = u ? 0.3 + 1.1 * luminance(sampleGrid(u, l, r)) : 1,
          m =
            n && n.s > 0.01
              ? Math.exp(-(((e - n.x) / 80) ** 2) - ((s - n.y) / 110) ** 2) *
                n.s *
                70
              : 0;
        o.push([e, s - (58 * Math.abs(h) * c * d * g + m)]);
      }
      for (let [t, i] of (e.moveTo(0, s), o)) e.lineTo(t, i);
      e.lineTo(640, s);
      e.closePath();
      e.fillStyle = "#0e0f17";
      e.fill();
      e.beginPath();
      o.forEach(([t, i], n) => (n ? e.lineTo(t, i) : e.moveTo(t, i)));
      e.strokeStyle = rgba(mixColour(M(0.5, r), [255, 255, 255], 0.55), 0.95);
      e.stroke();
    }
  }
}
export function pixelOrder(e, t, i) {
  let n = Array.from(
    {
      length: 384,
    },
    (e, t) => t,
  );
  for (let e = n.length - 1; e > 0; e--) {
    let i = Math.floor(t() * (e + 1));
    [n[e], n[i]] = [n[i], n[e]];
  }
  let r = [];
  for (let t of n) {
    let n = [e[3 * t], e[3 * t + 1], e[3 * t + 2]];
    if (
      (r.every((e) => Math.hypot(e[0] - n[0], e[1] - n[1], e[2] - n[2]) > 64) &&
        r.push(n),
      r.length === i)
    )
      break;
  }
  for (; r.length < i; )
    r.push(
      mixColour(r[r.length - 1] ?? [200, 170, 140], [255, 255, 255], 0.35),
    );
  return r;
}
export let knitCache = new Map();
export let PAPER_COLOUR = "#CDB08F";
export let artworkCache = new Map();
export let paperTexture = null;
export let paperLoading = false;
export let clayOutline = null;
export function getClayOutline() {
  if (clayOutline) return clayOutline;
  let e = seededRandom(11),
    t = Array.from(
      {
        length: 11,
      },
      (t, i) => {
        let n = (i / 11) * Math.PI * 2 + 0.18 * e(),
          r = 0.84 + 0.16 * e();
        return [
          320 + 640 * Math.cos(n) * 0.42 * r,
          410 + 820 * Math.sin(n) * 0.4 * r,
        ];
      },
    ),
    i = (e, t) =>
      `${((e[0] + t[0]) / 2).toFixed(1)} ${((e[1] + t[1]) / 2).toFixed(1)}`,
    n = `M ${i(t[10], t[0])}`;
  for (let e = 0; e < 11; e++)
    n += ` Q ${t[e][0].toFixed(1)} ${t[e][1].toFixed(1)} ${i(t[e], t[(e + 1) % 11])}`;
  return (clayOutline = {
    path: new Path2D(`${n} Z`),
    d: `${n} Z`,
  });
}
export function makeFragment(e, t, i, n) {
  let r = [],
    a = 640 * (0.1 + 0.8 * i()),
    s = 820 * (0.1 + 0.8 * i()),
    o = i() * Math.PI * 2;
  for (let e = 0; e < 6; e++) {
    r.push([a, s]);
    o += (i() - 0.5) * 1.6;
    let e = 640 * (0.08 + 0.1 * i());
    a += Math.cos(o) * e;
    s += Math.sin(o) * e;
  }
  let l = () => {
    e.beginPath();
    e.moveTo(r[0][0], r[0][1]);
    for (let t = 1; t < r.length - 1; t++)
      e.quadraticCurveTo(
        r[t][0],
        r[t][1],
        (r[t][0] + r[t + 1][0]) / 2,
        (r[t][1] + r[t + 1][1]) / 2,
      );
  };
  e.lineCap = "round";
  e.lineJoin = "round";
  let c = 640 * (n ? 0.08 + 0.05 * i() : 0.035 + 0.03 * i());
  l();
  e.strokeStyle = t[0];
  e.lineWidth = c;
  e.stroke();
  l();
  e.strokeStyle = t[1] || t[0];
  e.lineWidth = 0.45 * c;
  e.stroke();
  l();
  e.strokeStyle = t[2] || t[0];
  e.lineWidth = 0.16 * c;
  e.globalAlpha = 0.8;
  e.stroke();
  e.globalAlpha = 1;
}
export let brushCanvas = null;
export let brushCache = new Map();
export function paintStroke(e, t, i, n, r, a) {
  let s = (brushCanvas ??= Object.assign(document.createElement("canvas"), {
      width: 256,
      height: 256,
    })).getContext("2d"),
    o = 2 * (a = Math.round(Math.min(127, Math.max(8, a)))),
    l = brushCache.get(a);
  l ||
    ((l = s.createRadialGradient(a, a, 0, a, a, a)).addColorStop(
      0,
      "rgba(0,0,0,1)",
    ),
    l.addColorStop(0.62, "rgba(0,0,0,1)"),
    l.addColorStop(1, "rgba(0,0,0,0)"),
    brushCache.set(a, l));
  let c = Math.max(1, Math.ceil(Math.hypot(n - t, r - i) / (0.18 * a))),
    h = t,
    u = i;
  s.imageSmoothingEnabled = false;
  e.g.imageSmoothingEnabled = false;
  for (let d = 1; d <= c; d++) {
    let p = t + ((n - t) * d) / c,
      f = i + ((r - i) * d) / c;
    s.globalCompositeOperation = "copy";
    s.drawImage(e.tex, Math.round(h - a), Math.round(u - a), o, o, 0, 0, o, o);
    s.globalCompositeOperation = "destination-in";
    s.fillStyle = l;
    s.fillRect(0, 0, o, o);
    e.g.drawImage(
      brushCanvas,
      0,
      0,
      o,
      o,
      Math.round(p - a),
      Math.round(f - a),
      o,
      o,
    );
    h = p;
    u = f;
  }
  s.globalCompositeOperation = "source-over";
}
export function softenColour([e, t, i]) {
  let n = (e + t + i) / 3;
  e += (n - e) * 0.18;
  t += (n - t) * 0.18;
  i += (n - i) * 0.18;
  return hexColour([0.8 * e + 232 * 0.2, 0.8 * t + 44, 0.8 * i + 40]);
}
export function getClayArtwork(e) {
  let t = `${e.story}|${e.location ?? ""}|${e.imageGrid ?? ""}`,
    i = artworkCache.get(t);
  if (i) return i;
  let n = seededRandom(49575 ^ memorySeed(e)),
    r = decodeGrid(e.imageGrid),
    a = n(),
    s = (
      r
        ? pixelOrder(r, n, 3)
        : [
            hslToRgb(a, 0.45, 0.55),
            hslToRgb((a + 0.07) % 1, 0.4, 0.72),
            hslToRgb((a + 0.96) % 1, 0.5, 0.38),
          ]
    ).map(softenColour),
    o = Object.assign(document.createElement("canvas"), {
      width: 640,
      height: 820,
    }),
    l = o.getContext("2d"),
    c = {
      tex: o,
      g: l,
    };
  l.fillStyle = PAPER_COLOUR;
  l.fillRect(0, 0, 640, 820);
  for (let e = 0; e < 6; e++) {
    !(function (e, t, i, n, r) {
      for (let a = 0; a < 5; a++) {
        e.fillStyle = t[a % t.length];
        (function (e, t, i, n, r) {
          let a = [];
          for (let e = 0; e < 9; e++) {
            let s = (e / 9) * Math.PI * 2 + 0.4 * r(),
              o = n * (0.65 + 0.45 * r());
            a.push([t + Math.cos(s) * o, i + Math.sin(s) * o]);
          }
          e.beginPath();
          for (let t = 0; t < 9; t++) {
            let i = a[t],
              n = a[(t + 1) % 9],
              r = [(i[0] + n[0]) / 2, (i[1] + n[1]) / 2];
            t
              ? e.quadraticCurveTo(i[0], i[1], r[0], r[1])
              : e.moveTo(r[0], r[1]);
          }
          let s = a[0],
            o = a[1];
          e.quadraticCurveTo(s[0], s[1], (s[0] + o[0]) / 2, (s[1] + o[1]) / 2);
          e.closePath();
        })(
          e,
          i + (r() - 0.5) * 38.4,
          n + (r() - 0.5) * 38.4,
          76.8 * (0.45 + 0.4 * r()),
          r,
        );
        e.fill();
      }
      e.lineCap = "round";
      for (let a = 0; a < 7; a++) {
        e.strokeStyle = t[(a + 1) % t.length];
        e.lineWidth = 76.8 * (0.05 + 0.12 * r());
        let s = r() * Math.PI * 2,
          o = 76.8 * r() * 0.6;
        e.beginPath();
        e.arc(
          i + Math.cos(s) * o * 0.3,
          n + Math.sin(s) * o * 0.3,
          o + 15.36,
          s,
          s + 0.6 + 2 * r(),
        );
        e.stroke();
      }
    })(l, s, 640 * (0.25 + 0.5 * n()), 820 * (0.25 + 0.5 * n()), n);
    makeFragment(l, s, n, true);
    makeFragment(l, [s[1] || s[0], s[0], s[2] || s[0]], n, false);
  }
  for (let e = 0; e < 14; e++) {
    let e = 640 * (0.3 + 0.4 * n()),
      t = 820 * (0.3 + 0.4 * n()),
      i = 640 * (0.08 + 0.3 * n()),
      r = n() * Math.PI * 2,
      a = 0.6 + 1.1 * n(),
      s = 0.7 > n() ? 1 : -1,
      o = e + Math.cos(r) * i,
      l = t + Math.sin(r) * i;
    for (let h = 1; h <= 10; h++) {
      let u = r + s * a * (h / 10),
        d = e + Math.cos(u) * i,
        p = t + Math.sin(u) * i;
      paintStroke(c, o, l, d, p, 640 * (0.045 + 0.03 * n()));
      o = d;
      l = p;
    }
  }
  artworkCache.size > 24 && artworkCache.clear();
  artworkCache.set(t, c);
  return c;
}
export let HAND_FONT = '"Caveat", "Reenie Beanie", cursive';
export let SANS_FONT = '"Google Sans", Arial, sans-serif';
export let MONO_FONT = '"Google Sans Code", monospace';
export function memoryGrid(e) {
  let t = decodeGrid(e.imageGrid);
  if (t) return t;
  let i = seededRandom(memorySeed(e))();
  return decodeGrid(
    paletteGrid([
      hexColour(hslToRgb(i, 0.5, 0.55)),
      hexColour(hslToRgb((i + 0.08) % 1, 0.45, 0.72)),
      hexColour(hslToRgb((i + 0.95) % 1, 0.55, 0.4)),
    ]),
  );
}
export function paintGridPhoto(e, t, i, n, r, a, s) {
  let o = document.createElement("canvas");
  o.width = 24;
  o.height = 16;
  let l = o.getContext("2d"),
    c = l.createImageData(24, 16);
  for (let e = 0; e < 384; e++) {
    c.data[4 * e] = t[3 * e];
    c.data[4 * e + 1] = t[3 * e + 1];
    c.data[4 * e + 2] = t[3 * e + 2];
    c.data[4 * e + 3] = 255;
  }
  l.putImageData(c, 0, 0);
  e.save();
  e.beginPath();
  e.rect(i, n, r, a);
  e.clip();
  e.imageSmoothingEnabled = true;
  e.imageSmoothingQuality = "high";
  e.drawImage(o, i, n, r, a);
  let h = seededRandom(s);
  e.lineCap = "round";
  for (let s = 0; s < 26; s++) {
    let s = h(),
      o = h();
    e.strokeStyle = rgba(
      mixColour(
        sampleGrid(t, s, o),
        0.5 > h() ? [255, 255, 255] : [20, 20, 30],
        0.18,
      ),
      0.5,
    );
    e.lineWidth = 10 + 26 * h();
    e.beginPath();
    e.moveTo(i + s * r, n + o * a);
    e.quadraticCurveTo(
      i + (s + (h() - 0.5) * 0.3) * r,
      n + (o + (h() - 0.5) * 0.3) * a,
      i + (s + (h() - 0.5) * 0.4) * r,
      n + (o + (h() - 0.5) * 0.4) * a,
    );
    e.stroke();
  }
  let u = e.createLinearGradient(i, n, i, n + a);
  u.addColorStop(0, "rgba(255,255,255,0.12)");
  u.addColorStop(1, "rgba(0,0,0,0.16)");
  e.fillStyle = u;
  e.fillRect(i, n, r, a);
  e.restore();
}
export function paintDisc(e, t, i) {
  let n = t / 2,
    r = 0.49 * t;
  e.clearRect(0, 0, t, t);
  e.save();
  e.beginPath();
  e.arc(n, n, r, 0, 7);
  e.arc(n, n, 0.085 * r, 0, 7, true);
  e.clip("evenodd");
  let a = e.createRadialGradient(n, n, 0.1 * r, n, n, r);
  if (
    (a.addColorStop(0, "#f1f3f6"),
    a.addColorStop(1, "#cfd4dc"),
    (e.fillStyle = a),
    e.fillRect(0, 0, t, t),
    "function" == typeof e.createConicGradient)
  ) {
    let r = e.createConicGradient(i.seed % 6, n, n),
      a = ["#ff9ad5", "#ffd88a", "#a8ffb8", "#8ad8ff", "#c7a0ff", "#ff9ad5"];
    a.forEach((e, t) => r.addColorStop(t / (a.length - 1), e));
    e.globalAlpha = 0.32;
    e.fillStyle = r;
    e.fillRect(0, 0, t, t);
    e.globalAlpha = 1;
  }
  let s = 0.34 * r,
    o = s + (0.96 * r - s) * Math.min(1, Math.max(0, i.burn));
  if (i.burn > 0) {
    e.beginPath();
    e.arc(n, n, o, 0, 7);
    e.arc(n, n, s, 0, 7, true);
    e.fillStyle = i.tint;
    e.globalAlpha = 0.5;
    e.fill("evenodd");
    e.globalAlpha = 1;
    e.strokeStyle = "rgba(20,20,30,0.14)";
    e.lineWidth = 1;
    for (let t = s; t < o; t += 3) {
      e.beginPath();
      e.arc(n, n, t, 0, 7);
      e.stroke();
    }
    if (i.tracks && i.tracks > 1) {
      e.strokeStyle = "rgba(255,255,255,0.7)";
      e.lineWidth = 2;
      for (let t = 1; t < i.tracks; t++) {
        let a = s + ((0.96 * r - s) * t) / i.tracks;
        a < o && (e.beginPath(), e.arc(n, n, a, 0, 7), e.stroke());
      }
    }
  }
  e.beginPath();
  e.arc(n, n, 0.3 * r, 0, 7);
  e.arc(n, n, 0.12 * r, 0, 7, true);
  e.fillStyle = "rgba(245,247,250,0.9)";
  e.fill("evenodd");
  e.restore();
  e.strokeStyle = "rgba(80,90,110,0.5)";
  e.lineWidth = 2;
  e.beginPath();
  e.arc(n, n, r, 0, 7);
  e.stroke();
  e.beginPath();
  e.arc(n, n, 0.085 * r, 0, 7);
  e.stroke();
  i.note &&
    (e.save(),
    e.translate(n, n),
    e.rotate(-0.12),
    (e.fillStyle = "#1f2330"),
    (e.font = `700 ${0.06 * t}px ${HAND_FONT}`),
    (e.textAlign = "center"),
    e.fillText(i.note.slice(0, 26), 0, 0.2 * r + 0.02 * t, 0.6 * r),
    e.restore());
}
export let imageCache = new Map();
export function loadImage(e) {
  let t = imageCache.get(e);
  t || (((t = new Image()).src = e), imageCache.set(e, t));
  return t;
}
export let artworkReady = (e) =>
  "collage" !== e.medium || !e.picture || loadImage(e.picture).complete;
