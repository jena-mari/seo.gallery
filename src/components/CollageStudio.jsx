// Reconstructed from your published prototype; editable React source.
import { Icon } from "./shared.jsx";
import { audio } from "./../lib/audio.js";
import * as React from "react";
export let PAPERS = [
  {
    id: "cream",
    label: "Cream",
    bg: "#f1ead9",
  },
  {
    id: "kraft",
    label: "Kraft",
    bg: "#c9a574",
  },
  {
    id: "graph",
    label: "Graph",
    bg: "#f6f4ee",
  },
  {
    id: "blush",
    label: "Blush",
    bg: "#f0cfc8",
  },
  {
    id: "slate",
    label: "Slate",
    bg: "#3a4048",
  },
];
export let COLLAGE_COLOURS = [
  "#e8604c",
  "#f2b84b",
  "#8fb98b",
  "#5b8fd9",
  "#9b7fd1",
  "#f6f2ea",
  "#2a2a2a",
];
export let COLLAGE_TOOLS = ["star", "heart", "sun", "moon"];
export let COLLAGE_NOTES = (e, t, i) => Math.min(i, Math.max(t, e));
export let randomBetween = (e, t) => e + Math.random() * (t - e);
export function clipTear(e) {
  let t = e.pts[0],
    i = e.pts[e.pts.length - 1],
    n = i[0] - t[0],
    r = i[1] - t[1],
    a = Math.hypot(n, r) || 1,
    s = [(-r / a) * e.side * 3e3, (n / a) * e.side * 3e3];
  return [...e.pts, [i[0] + s[0], i[1] + s[1]], [t[0] + s[0], t[1] + s[1]]];
}
export function tornEdge(e, t) {
  let i = t[0] - e[0],
    n = t[1] - e[1],
    r = Math.hypot(i, n) || 1,
    a = -n / r,
    s = i / r,
    o = 0,
    l = [];
  for (let t = 0; t <= 46; t++) {
    o = COLLAGE_NOTES(o + randomBetween(-5, 5), -9, 9);
    let r = t / 46;
    l.push([e[0] + i * r + a * o, e[1] + n * r + s * o]);
  }
  return l;
}
export function CollageStudio({
  story: story,
  photos: photos,
  fragments: fragments,
  defaultTitle: defaultTitle,
  onClose: onClose,
  onFinish: onFinish,
}) {
  let s = React.useRef(null),
    c = React.useRef([]),
    u = React.useRef([]),
    d = React.useRef(1),
    p = React.useRef({
      sel: null,
      paper: fragments?.length ? "kraft" : "cream",
      tool: "move",
      thread: null,
      line: null,
      dirty: true,
    }),
    [, f] = React.useState(0),
    m = () => f((e) => e + 1),
    [g, v] = React.useState(defaultTitle),
    [x, _] = React.useState(""),
    [y, M] = React.useState(COLLAGE_COLOURS[3]),
    [b, S] = React.useState(false),
    [w, T] = React.useState(""),
    E = c.current.find((e) => e.id === p.current.sel) ?? null,
    A = React.useMemo(() => story.replace(/\s+/g, " ").trim(), [story]);
  function R(e) {
    if (c.current.length >= 30) {
      T("That is plenty of layers. Remove one to add another.");
      return null;
    }
    let t = {
      id: d.current++,
      x: 320 + randomBetween(-80, 80),
      y: 410 + randomBetween(-100, 100),
      rot: randomBetween(-0.15, 0.15),
      s: 1,
      o: 1,
      outline: "rect",
      cuts: [],
      color: y,
      variant: 0,
      lift: 0,
      dirty: true,
      ...e,
    };
    c.current.push(t);
    p.current.sel = t.id;
    p.current.dirty = true;
    m();
    return t;
  }
  async function C(e, t = false) {
    let i = await new Promise((t, i) => {
        let n = new Image();
        n.onload = () => t(n);
        n.onerror = i;
        n.src = e;
      }),
      n = Math.min(1, 330 / Math.max(i.naturalWidth, i.naturalHeight)),
      r = R({
        kind: "photo",
        img: i,
        w: Math.round(i.naturalWidth * n),
        h: Math.round(i.naturalHeight * n),
      });
    if (r && t) {
      r.x = randomBetween(120, 520);
      r.y = randomBetween(140, 680);
      r.rot = randomBetween(-0.6, 0.6);
      let e = [-r.w, randomBetween(-r.h / 3, r.h / 3)],
        t = [r.w, randomBetween(-r.h / 3, r.h / 3)];
      r.cuts.push({
        pts: tornEdge(e, t),
        side: 0.5 > Math.random() ? 1 : -1,
      });
      r.dirty = true;
    }
  }
  function N(e, t, i) {
    let n = Math.cos(-e.rot),
      r = Math.sin(-e.rot),
      a = t - e.x,
      s = i - e.y;
    return [(a * n - s * r) / e.s, (a * r + s * n) / e.s];
  }
  function P() {
    let e = p.current.sel;
    null != e &&
      ((c.current = c.current.filter((t) => t.id !== e)),
      (u.current = u.current.filter((t) => t.a !== e && t.b !== e)),
      (p.current.sel = null),
      audio.sfx("paper", 0.4),
      m());
  }
  function L(e) {
    let t = c.current.find((e) => e.id === p.current.sel);
    t && (e(t), m());
  }
  async function I(e) {
    let t = [...(e ?? [])].filter(
      (e) => e.type.startsWith("image/") && e.size <= 2e7,
    );
    if (t.length) {
      S(true);
      try {
        for (let e of t.slice(0, 6)) await C(URL.createObjectURL(e));
        T("");
      } catch {
        T("One of those images could not be read.");
      } finally {
        S(false);
      }
    }
  }
  React.useEffect(() => {
    (async () => {
      for (let e of photos.slice(0, 6)) await C(e).catch(() => {});
      for (let e of (fragments ?? []).slice(0, 8))
        await C(e, true).catch(() => {});
      p.current.sel = null;
      m();
    })();
  }, []);
  React.useEffect(() => {
    let e = s.current;
    if (!e) return;
    let t = e.getContext("2d"),
      i = 0,
      n = (e, t) => {
        let i = p.current;
        for (let t of (((e, t) => {
          e.fillStyle = PAPERS.find((e) => e.id === t).bg;
          e.fillRect(0, 0, 640, 820);
          let i = 7,
            n = () =>
              (i = (Math.imul(i, 1664525) + 0x3c6ef35f) >>> 0) / 0x100000000;
          e.fillStyle =
            "slate" === t ? "rgba(255,255,255,0.05)" : "rgba(90,70,40,0.07)";
          for (let t = 0; t < 700; t++)
            e.fillRect(640 * n(), 820 * n(), 1 + 2 * n(), 1 + 2 * n());
          if ("graph" === t) {
            e.strokeStyle = "rgba(80,120,170,0.18)";
            e.lineWidth = 1;
            for (let t = 0; t < 640; t += 32) {
              e.beginPath();
              e.moveTo(t, 0);
              e.lineTo(t, 820);
              e.stroke();
            }
            for (let t = 0; t < 820; t += 32) {
              e.beginPath();
              e.moveTo(0, t);
              e.lineTo(640, t);
              e.stroke();
            }
          }
        })(e, i.paper),
        c.current)) {
          (t.dirty || !t.cache) &&
            (function (e) {
              let t = Math.ceil(e.w + 60),
                i = Math.ceil(e.h + 60),
                n =
                  e.cache && e.cache.width === t && e.cache.height === i
                    ? e.cache
                    : document.createElement("canvas");
              n.width = t;
              n.height = i;
              let r = n.getContext("2d");
              for (let n of (r.translate(t / 2, i / 2), r.save(), e.cuts)) {
                let e = clipTear(n);
                for (let t of (r.beginPath(),
                r.moveTo(e[0][0], e[0][1]),
                e.slice(1)))
                  r.lineTo(t[0], t[1]);
                r.closePath();
                r.clip();
              }
              let a = e.w / 2,
                s = e.h / 2;
              if ("photo" === e.kind && e.img) {
                let t, i;
                r.save();
                t = e.w / 2;
                i = e.h / 2;
                r.beginPath();
                "circle" === e.outline
                  ? r.ellipse(0, 0, t, i, 0, 0, 2 * Math.PI)
                  : "diamond" === e.outline
                    ? (r.moveTo(0, -i),
                      r.lineTo(t, 0),
                      r.lineTo(0, i),
                      r.lineTo(-t, 0),
                      r.closePath())
                    : "arch" === e.outline
                      ? (r.moveTo(-t, i),
                        r.lineTo(-t, 0),
                        r.arc(0, 0, t, Math.PI, 0),
                        r.lineTo(t, i),
                        r.closePath())
                      : r.rect(-t, -i, e.w, e.h);
                r.clip();
                let n = Math.max(
                  e.w / e.img.naturalWidth,
                  e.h / e.img.naturalHeight,
                );
                r.drawImage(
                  e.img,
                  (-e.img.naturalWidth * n) / 2,
                  (-e.img.naturalHeight * n) / 2,
                  e.img.naturalWidth * n,
                  e.img.naturalHeight * n,
                );
                r.restore();
              } else if ("note" === e.kind) {
                if (
                  ((r.fillStyle = e.variant ? "#f6e48c" : "#fbf8ef"),
                  r.fillRect(-a, -s, e.w, e.h),
                  !e.variant)
                ) {
                  r.strokeStyle = "rgba(80,110,180,0.25)";
                  for (let e = -s + 44; e < s; e += 34) {
                    r.beginPath();
                    r.moveTo(-a, e);
                    r.lineTo(a, e);
                    r.stroke();
                  }
                }
                r.fillStyle = e.color;
                r.font = '500 34px "Caveat", cursive';
                r.textBaseline = "alphabetic";
                let t = (e.text ?? "").split(/\s+/),
                  i = "",
                  n = -s + 38;
                for (let s of t) {
                  r.measureText(`${i}${s}`).width > e.w - 28 &&
                    i &&
                    (r.fillText(i, -a + 14, n), (i = ""), (n += 34));
                  i += `${s} `;
                }
                r.fillText(i, -a + 14, n);
              } else if ("sticker" === e.kind) {
                let t = e.w / 2 - 8;
                r.lineJoin = "round";
                (() => {
                  let i = COLLAGE_TOOLS[e.variant % COLLAGE_TOOLS.length];
                  if ("star" === i) {
                    r.beginPath();
                    for (let e = 0; e < 10; e++) {
                      let i = (e * Math.PI) / 5 - Math.PI / 2,
                        n = e % 2 ? 0.45 * t : t;
                      r.lineTo(Math.cos(i) * n, Math.sin(i) * n);
                    }
                    r.closePath();
                  } else if ("heart" === i) {
                    r.beginPath();
                    r.moveTo(0, 0.9 * t);
                    r.bezierCurveTo(
                      -(1.5 * t),
                      -(0.1 * t),
                      -(0.7 * t),
                      -(1.1 * t),
                      0,
                      -(0.4 * t),
                    );
                    r.bezierCurveTo(
                      0.7 * t,
                      -(1.1 * t),
                      1.5 * t,
                      -(0.1 * t),
                      0,
                      0.9 * t,
                    );
                    r.closePath();
                  } else if ("sun" === i) {
                    r.beginPath();
                    for (let e = 0; e < 16; e++) {
                      let i = (e * Math.PI) / 8,
                        n = e % 2 ? 0.72 * t : t;
                      r.lineTo(Math.cos(i) * n, Math.sin(i) * n);
                    }
                    r.closePath();
                  } else {
                    r.beginPath();
                    r.arc(0, 0, 0.9 * t, 0.5, 2 * Math.PI - 0.5);
                    r.arc(0.35 * t, 0, 0.7 * t, 2 * Math.PI - 0.9, 0.9, true);
                    r.closePath();
                  }
                })();
                r.lineWidth = 14;
                r.strokeStyle = "#fff";
                r.stroke();
                r.fillStyle = e.color;
                r.fill();
              } else if ("tape" === e.kind) {
                r.globalAlpha = 0.82;
                r.fillStyle = e.color;
                r.beginPath();
                r.moveTo(-a, -s);
                for (let t = 0; t <= 8; t++)
                  r.lineTo(-a + (t % 2 ? 6 : 0), -s + (t * e.h) / 8);
                r.lineTo(a, s);
                for (let t = 8; t >= 0; t--)
                  r.lineTo(a - (t % 2 ? 6 : 0), -s + (t * e.h) / 8);
                r.closePath();
                r.fill();
                r.globalAlpha = 0.25;
                r.fillStyle = "#fff";
                for (let t = -a + 8; t < a; t += 18) r.fillRect(t, -s, 7, e.h);
              } else if ("vellum" === e.kind) {
                r.fillStyle = e.color;
                r.globalAlpha = 0.5;
                r.fillRect(-a, -s, e.w, e.h);
                r.globalAlpha = 0.35;
                r.strokeStyle = "#fff";
                r.lineWidth = 1.5;
                for (let e = 0; e < 9; e++) {
                  r.beginPath();
                  r.moveTo(randomBetween(-a, a), randomBetween(-s, s));
                  r.lineTo(randomBetween(-a, a), randomBetween(-s, s));
                  r.stroke();
                }
                r.globalAlpha = 0.8;
                r.strokeStyle = "#fff";
                r.lineWidth = 2;
                r.strokeRect(-a + 1, -s + 1, e.w - 2, e.h - 2);
              } else if ("ribbon" === e.kind) {
                r.lineCap = "butt";
                let t = (t, i, n) => {
                  r.strokeStyle = i;
                  r.lineWidth = t;
                  r.beginPath();
                  for (let t = 0; t <= 40; t++) {
                    let i = t / 40,
                      s = -a + i * e.w,
                      o = Math.sin(i * Math.PI * 2 + e.variant) * (e.h / 4) + n;
                    t ? r.lineTo(s, o) : r.moveTo(s, o);
                  }
                  r.stroke();
                };
                t(30, e.color, 0);
                t(5, "rgba(255,255,255,0.45)", -7);
              } else if ("flower" === e.kind) {
                for (let e of ((r.strokeStyle = "#6f8a5b"),
                (r.lineWidth = 6),
                (r.lineCap = "round"),
                r.beginPath(),
                r.moveTo(0, s),
                r.quadraticCurveTo(14, 0.1 * s, 0, 0),
                r.stroke(),
                (r.fillStyle = "#86a56e"),
                [-1, 1])) {
                  r.save();
                  r.translate(6 * e, 0.45 * s);
                  r.rotate(0.9 * e);
                  r.beginPath();
                  r.ellipse(0, -16, 9, 22, 0, 0, 2 * Math.PI);
                  r.fill();
                  r.restore();
                }
                let t = 5 + (e.variant % 3);
                for (let i = 0; i < t; i++) {
                  r.save();
                  r.rotate((i * Math.PI * 2) / t);
                  r.fillStyle = e.color;
                  r.globalAlpha = 0.88;
                  r.beginPath();
                  r.ellipse(
                    0,
                    -(0.3 * s),
                    0.28 * a,
                    0.3 * s,
                    0,
                    0,
                    2 * Math.PI,
                  );
                  r.fill();
                  r.restore();
                }
                r.globalAlpha = 1;
                r.fillStyle = "#f2d36b";
                r.beginPath();
                r.arc(0, 0, 0.16 * a, 0, 2 * Math.PI);
                r.fill();
              }
              for (let t of ((r.strokeStyle = "rgba(255,255,255,0.95)"),
              (r.lineWidth = 5),
              (r.lineJoin = "round"),
              e.cuts)) {
                r.beginPath();
                t.pts.forEach(([e, t], i) =>
                  i ? r.lineTo(e, t) : r.moveTo(e, t),
                );
                r.stroke();
              }
              r.restore();
              e.cache = n;
              e.dirty = false;
            })(t);
          let i = t.cache;
          e.save();
          e.translate(t.x, t.y);
          e.rotate(t.rot);
          e.scale(t.s * (1 + 0.03 * t.lift), t.s * (1 + 0.03 * t.lift));
          e.globalAlpha = t.o * ("vellum" === t.kind ? 0.92 : 1);
          e.shadowColor = `rgba(40,28,14,${0.22 + 0.18 * t.lift})`;
          e.shadowBlur = 6 + 16 * t.lift;
          e.shadowOffsetY = 2 + 10 * t.lift;
          e.drawImage(i, -i.width / 2, -i.height / 2);
          e.restore();
        }
        for (let t of u.current) {
          let i = c.current.find((e) => e.id === t.a),
            n = c.current.find((e) => e.id === t.b);
          if (i && n)
            for (let r of ((e.strokeStyle = t.color),
            (e.lineWidth = 2.5),
            (e.lineCap = "round"),
            e.beginPath(),
            e.moveTo(i.x, i.y),
            e.quadraticCurveTo((i.x + n.x) / 2, (i.y + n.y) / 2 + 46, n.x, n.y),
            e.stroke(),
            [i, n])) {
              e.fillStyle = "#d0453a";
              e.beginPath();
              e.arc(r.x, r.y, 6, 0, 2 * Math.PI);
              e.fill();
              e.fillStyle = "rgba(255,255,255,0.6)";
              e.beginPath();
              e.arc(r.x - 2, r.y - 2, 2, 0, 2 * Math.PI);
              e.fill();
            }
        }
        if (!t) return;
        let n = c.current.find((e) => e.id === i.sel);
        if (
          (n &&
            (e.save(),
            e.translate(n.x, n.y),
            e.rotate(n.rot),
            e.scale(n.s, n.s),
            e.setLineDash([8, 6]),
            (e.lineWidth = 2 / n.s),
            (e.strokeStyle = "#2338ff"),
            e.strokeRect(-n.w / 2 - 4, -n.h / 2 - 4, n.w + 8, n.h + 8),
            e.restore()),
          null != i.thread)
        ) {
          let t = c.current.find((e) => e.id === i.thread);
          t &&
            ((e.strokeStyle = "#2338ff"),
            (e.lineWidth = 3),
            e.setLineDash([4, 6]),
            e.beginPath(),
            e.arc(t.x, t.y, 14, 0, 2 * Math.PI),
            e.stroke(),
            e.setLineDash([]));
        }
        i.line &&
          ((e.strokeStyle = "#d0453a"),
          (e.lineWidth = 3),
          e.setLineDash([10, 8]),
          e.beginPath(),
          e.moveTo(...i.line.a),
          e.lineTo(...i.line.b),
          e.stroke(),
          e.setLineDash([]));
      },
      r = () => {
        for (let e of ((i = requestAnimationFrame(r)), c.current))
          e.lift > 0 &&
            p.current.sel !== e.id &&
            (e.lift = Math.max(0, e.lift - 0.08));
        n(t, true);
      };
    r();
    e.exportJpeg = () => {
      let e = document.createElement("canvas"),
        t = 0.75,
        i = 0.72,
        r = "";
      for (let a = 0; a < 6; a++) {
        e.width = Math.round(640 * t);
        e.height = Math.round(820 * t);
        let a = e.getContext("2d");
        if (
          (a.save(),
          a.scale(t, t),
          n(a, false),
          a.restore(),
          (r = e.toDataURL("image/jpeg", i)).length <= 12e4)
        )
          break;
        i -= 0.08;
        t -= 0.06;
      }
      return r;
    };
    return () => cancelAnimationFrame(i);
  }, []);
  React.useEffect(() => {
    let e = s.current;
    if (!e) return;
    let t = (t) => {
        let i = e.getBoundingClientRect();
        return [
          ((t.clientX - i.left) / i.width) * 640,
          ((t.clientY - i.top) / i.height) * 820,
        ];
      },
      i = null,
      n = (n) => {
        audio.start();
        let [r, a] = t(n),
          s = p.current,
          o =
            [...c.current].reverse().find((e) => {
              let t, i, n, s, o, l, c, h, u;
              t = Math.cos(-e.rot);
              i = Math.sin(-e.rot);
              n = r - e.x;
              o = (n * t - (s = a - e.y) * i) / e.s;
              l = (n * i + s * t) / e.s;
              c = e.w / 2;
              h = e.h / 2;
              (u = Math.abs(o) <= c && Math.abs(l) <= h) &&
                "circle" === e.outline &&
                (u = (o / c) ** 2 + (l / h) ** 2 <= 1);
              u &&
                "diamond" === e.outline &&
                (u = Math.abs(o) / c + Math.abs(l) / h <= 1);
              u &&
                "arch" === e.outline &&
                l < 0 &&
                (u = o * o + l * l <= c * c);
              return (
                u &&
                e.cuts.every((e) =>
                  (function (e, t, i) {
                    let n = false;
                    for (let r = 0, a = e.length - 1; r < e.length; a = r++) {
                      let [s, o] = e[r],
                        [l, c] = e[a];
                      o > i != c > i &&
                        t < ((l - s) * (i - o)) / (c - o) + s &&
                        (n = !n);
                    }
                    return n;
                  })(clipTear(e), o, l),
                )
              );
            }) ?? null;
        if ((e.setPointerCapture(n.pointerId), "thread" === s.tool)) {
          if (!o) return;
          null == s.thread
            ? (s.thread = o.id)
            : s.thread !== o.id &&
              (u.current.push({
                a: s.thread,
                b: o.id,
                color:
                  COLLAGE_COLOURS[u.current.length % COLLAGE_COLOURS.length],
              }),
              (s.thread = null),
              audio.sfx("thread", 0.7));
          s.sel = o.id;
          m();
          return;
        }
        if ("tear" === s.tool) {
          o &&
            ((s.sel = o.id),
            (s.line = {
              a: [r, a],
              b: [r, a],
            }),
            m());
          return;
        }
        o
          ? (c.current.splice(c.current.indexOf(o), 1),
            c.current.push(o),
            (o.lift = 1),
            (s.sel = o.id),
            (i = {
              id: o.id,
              ox: o.x - r,
              oy: o.y - a,
            }),
            audio.sfx("paper", 0.35))
          : (s.sel = null);
        m();
      },
      r = (e) => {
        let [n, r] = t(e),
          a = p.current;
        if ((a.line && (a.line.b = [n, r]), i)) {
          let e = c.current.find((e) => e.id === i.id);
          e &&
            ((e.x = COLLAGE_NOTES(n + i.ox, 0, 640)),
            (e.y = COLLAGE_NOTES(r + i.oy, 0, 820)));
        }
      },
      a = (t) => {
        e.hasPointerCapture(t.pointerId) &&
          e.releasePointerCapture(t.pointerId);
        let n = p.current;
        if (n.line) {
          let e = c.current.find((e) => e.id === n.sel);
          e &&
            (function (e, t, i) {
              let n = N(e, ...t),
                r = N(e, ...i),
                a = r[0] - n[0],
                s = r[1] - n[1],
                o = Math.hypot(a, s);
              if (o < 30) return false;
              let l = tornEdge(
                [n[0] - (a / o) * 900, n[1] - (s / o) * 900],
                [r[0] + (a / o) * 900, r[1] + (s / o) * 900],
              );
              if (c.current.length >= 30) {
                T("That is plenty of layers. Remove one to tear another.");
                return false;
              }
              let u = {
                ...e,
                id: d.current++,
                cuts: [
                  ...e.cuts,
                  {
                    pts: l,
                    side: -1,
                  },
                ],
                dirty: true,
                cache: undefined,
              };
              e.cuts = [
                ...e.cuts,
                {
                  pts: l,
                  side: 1,
                },
              ];
              e.dirty = true;
              let p = -s / o,
                f = a / o;
              e.x += 12 * p;
              e.y += 12 * f;
              u.x -= 12 * p;
              u.y -= 12 * f;
              e.rot += 0.04;
              u.rot -= 0.05;
              c.current.splice(c.current.indexOf(e) + 1, 0, u);
              audio.sfx("tear", 0.8);
              return true;
            })(e, n.line.a, n.line.b) &&
            (n.tool = "move");
          n.line = null;
          m();
        }
        i && c.current.find((e) => e.id === i.id) && audio.sfx("paper", 0.25);
        i = null;
      },
      o = (e) => {
        let t = c.current.find((e) => e.id === p.current.sel);
        t &&
          (e.preventDefault(),
          e.shiftKey
            ? (t.rot += 0.002 * e.deltaY)
            : (t.s = COLLAGE_NOTES(t.s - 0.001 * e.deltaY, 0.3, 3)),
          m());
      };
    e.addEventListener("pointerdown", n);
    e.addEventListener("pointermove", r);
    e.addEventListener("pointerup", a);
    e.addEventListener("pointercancel", a);
    e.addEventListener("wheel", o, {
      passive: false,
    });
    return () => {
      e.removeEventListener("pointerdown", n);
      e.removeEventListener("pointermove", r);
      e.removeEventListener("pointerup", a);
      e.removeEventListener("pointercancel", a);
      e.removeEventListener("wheel", o);
    };
  }, []);
  React.useEffect(() => {
    let e = (e) => {
      let t = e.target?.tagName;
      "Escape" === e.key && onClose();
      ("Delete" === e.key || "Backspace" === e.key) &&
        "INPUT" !== t &&
        "TEXTAREA" !== t &&
        P();
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  });
  let D = p.current,
    U = (e) => {
      D.tool = D.tool === e ? "move" : e;
      D.thread = null;
      D.line = null;
      m();
    };
  return (
    <div
      className="rise fixed inset-0 z-30 flex flex-col bg-[#f2f0eb] md:flex-row"
      role="dialog"
      aria-modal="true"
      aria-label="Collage studio"
    >
      <div className="relative grid min-h-0 flex-1 place-items-center p-3 pt-16 sm:p-6 sm:pt-16">
        <canvas
          ref={s}
          width={640}
          height={820}
          aria-label="Your collage. Drag pieces to move them; scroll to resize, shift and scroll to turn."
          className="max-h-full max-w-full shadow-[0_18px_50px_rgba(40,28,14,0.25)]"
          style={{
            aspectRatio: "640 / 820",
            height: "min(100%, 46rem)",
            touchAction: "none",
            cursor:
              "tear" === D.tool
                ? "crosshair"
                : "thread" === D.tool
                  ? "cell"
                  : "grab",
          }}
        />
        <div className="pointer-events-none absolute top-0 left-0 p-5 sm:p-8">
          <p className="label">{"Collage studio"}</p>
        </div>
      </div>
      <aside className="max-h-[48vh] w-full shrink-0 overflow-auto border-t border-line bg-white/92 p-4 backdrop-blur md:max-h-none md:w-[21rem] md:border-t-0 md:border-l md:p-6 md:pt-16">
        <label className="sr-only" htmlFor="collage-title">
          {"Title"}
        </label>
        <input
          id="collage-title"
          value={g}
          maxLength={72}
          onChange={(e) => v(e.target.value)}
          className="w-full border-0 border-b border-line bg-transparent pb-1 text-[1.6rem] leading-none font-medium tracking-[-0.04em] outline-none focus:border-cobalt"
        />
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-mute">
          {A}
        </p>
        <p className="label mt-5 mb-2">{"Photographs"}</p>
        <label className={`btn cursor-pointer ${b ? "opacity-60" : ""}`}>
          <input
            type="file"
            accept="image/*"
            multiple={true}
            className="sr-only"
            disabled={b}
            onChange={(e) => {
              I(e.target.files);
              e.target.value = "";
            }}
          />
          {b ? "Reading…" : "+ Add photos"}
        </label>
        <p className="label mt-5 mb-2">{"Write"}</p>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            if ((e.preventDefault(), !x.trim())) return;
            let t = Math.max(2, Math.ceil(x.length / 14));
            R({
              kind: "note",
              text: x.trim().slice(0, 140),
              w: 250,
              h: 30 + 34 * t + 20,
              color: "#f6f2ea" === y ? "#2a2a2a" : y,
              variant: Math.round(Math.random()),
            });
            audio.sfx("paper", 0.5);
            _("");
          }}
        >
          <label className="sr-only" htmlFor="note">
            {"A handwritten note"}
          </label>
          <input
            id="note"
            value={x}
            maxLength={140}
            onChange={(e) => _(e.target.value)}
            placeholder="a handwritten note"
            className="min-w-0 flex-1 border border-line bg-white px-3 py-2"
            style={{
              fontFamily: "var(--font-hand)",
              fontSize: "1.25rem",
            }}
          />
          <button type="submit" className="btn shrink-0" disabled={!x.trim()}>
            {"Add"}
          </button>
        </form>
        <p className="label mt-5 mb-2">{"Colour for new pieces"}</p>
        <div
          className="flex flex-wrap gap-1.5"
          role="radiogroup"
          aria-label="Ink and paper colour"
        >
          {COLLAGE_COLOURS.map((e) => (
            <button
              type="button"
              role="radio"
              aria-checked={y === e}
              aria-label={`Colour ${e}`}
              onClick={() => {
                M(e);
                L((t) => {
                  "photo" !== t.kind &&
                    ((t.color =
                      "#f6f2ea" === e && "note" === t.kind ? "#2a2a2a" : e),
                    (t.dirty = true));
                });
              }}
              className={`size-7 rounded-full border-2 ${y === e ? "border-ink" : "border-line"}`}
              style={{
                background: e,
              }}
              key={e}
            />
          ))}
        </div>
        <p className="label mt-5 mb-2">{"Decorate"}</p>
        <div className="flex flex-wrap gap-2">
          {COLLAGE_TOOLS.map((e, t) => (
            <button
              type="button"
              className="pill capitalize"
              onClick={() => {
                R({
                  kind: "sticker",
                  w: 110,
                  h: 110,
                  variant: t,
                });
                audio.sfx("click", 0.6);
              }}
              key={e}
            >
              {e}
            </button>
          ))}
          <button
            type="button"
            className="pill"
            onClick={() =>
              R({
                kind: "tape",
                w: 150,
                h: 36,
                rot: randomBetween(-0.7, 0.7),
              })
            }
          >
            {"Tape"}
          </button>
          <button
            type="button"
            className="pill"
            onClick={() =>
              R({
                kind: "vellum",
                w: 300,
                h: 230,
              })
            }
          >
            {"Vellum"}
          </button>
          <button
            type="button"
            className="pill"
            onClick={() =>
              R({
                kind: "ribbon",
                w: 380,
                h: 70,
                variant: randomBetween(0, 6),
              })
            }
          >
            {"Ribbon"}
          </button>
          <button
            type="button"
            className="pill"
            onClick={() =>
              R({
                kind: "flower",
                w: 120,
                h: 200,
                variant: Math.floor(randomBetween(0, 3)),
              })
            }
          >
            {"Pressed flower"}
          </button>
        </div>
        <p className="label mt-5 mb-2">{"Paper"}</p>
        <div
          className="flex flex-wrap gap-2"
          role="radiogroup"
          aria-label="Paper"
        >
          {PAPERS.map((e) => (
            <button
              type="button"
              role="radio"
              aria-checked={D.paper === e.id}
              className={`pill ${D.paper === e.id ? "pill-on" : ""}`}
              onClick={() => {
                D.paper = e.id;
                m();
              }}
              key={e.id}
            >
              {e.label}
            </button>
          ))}
        </div>
        <p className="label mt-5 mb-2">{"Tools"}</p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={`pill ${"tear" === D.tool ? "pill-on" : ""}`}
            aria-pressed={"tear" === D.tool}
            onClick={() => U("tear")}
          >
            {"Tear: draw a line across a piece"}
          </button>
          <button
            type="button"
            className={`pill ${"thread" === D.tool ? "pill-on" : ""}`}
            aria-pressed={"thread" === D.tool}
            onClick={() => U("thread")}
          >
            {"Connect with thread"}
          </button>
        </div>
        {"thread" === D.tool && (
          <p className="mt-2 text-xs text-mute">
            {null == D.thread
              ? "Tap the first piece."
              : "Now tap the piece to tie it to."}
          </p>
        )}
        {"tear" === D.tool && (
          <p className="mt-2 text-xs text-mute">
            {"Press on a piece and drag across it, then let go."}
          </p>
        )}
        {E && (
          <div className="mt-5 border-t border-line pt-4">
            <p className="label mb-2">{"Selected piece"}</p>
            <div className="grid gap-2">
              <label className="grid gap-1 text-xs text-mute">
                {"Size"}
                <input
                  type="range"
                  min={0.3}
                  max={3}
                  step={0.01}
                  value={E.s}
                  onChange={(e) => L((t) => (t.s = Number(e.target.value)))}
                  className="accent-[#2338ff]"
                />
              </label>
              <label className="grid gap-1 text-xs text-mute">
                {"Turn"}
                <input
                  type="range"
                  min={-3.14}
                  max={3.14}
                  step={0.01}
                  value={E.rot}
                  onChange={(e) => L((t) => (t.rot = Number(e.target.value)))}
                  className="accent-[#2338ff]"
                />
              </label>
              <label className="grid gap-1 text-xs text-mute">
                {"Translucency"}
                <input
                  type="range"
                  min={0.25}
                  max={1}
                  step={0.01}
                  value={E.o}
                  onChange={(e) => L((t) => (t.o = Number(e.target.value)))}
                  className="accent-[#2338ff]"
                />
              </label>
            </div>
            {"photo" === E.kind && (
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="Cut shape"
              >
                {["rect", "circle", "arch", "diamond"].map((e) => (
                  <button
                    type="button"
                    role="radio"
                    aria-checked={E.outline === e}
                    className={`pill capitalize ${E.outline === e ? "pill-on" : ""}`}
                    onClick={() => {
                      audio.sfx("paper", 0.4);
                      L((t) => {
                        t.outline = e;
                        t.dirty = true;
                      });
                    }}
                    key={e}
                  >
                    {"rect" === e ? "Square cut" : e}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="pill"
                onClick={() => {
                  let e = {
                    ...E,
                    id: d.current++,
                    x: E.x + 24,
                    y: E.y + 24,
                    cache: undefined,
                    dirty: true,
                    cuts: [...E.cuts],
                  };
                  c.current.push(e);
                  p.current.sel = e.id;
                  m();
                }}
              >
                {"Duplicate"}
              </button>
              <button type="button" className="pill" onClick={P}>
                {"Remove"}
              </button>
            </div>
          </div>
        )}
        {w && (
          <p role="alert" className="mt-3 text-sm text-red-600">
            {w}
          </p>
        )}
        <p className="mt-5 text-xs leading-relaxed text-mute">
          {
            "Saved as one compressed picture of the collage. The photos you added stay on this device."
          }
        </p>
        <button
          type="button"
          className="btn btn-solid mt-4 w-full justify-center"
          disabled={!c.current.length}
          onClick={() => {
            p.current.sel = null;
            let e = s.current,
              t = e?.exportJpeg?.();
            !t || t.length > 12e4
              ? T("That collage is too detailed to keep. Remove a few layers.")
              : onFinish({
                  title: g.trim() || defaultTitle,
                  picture: t,
                });
          }}
        >
          {"Place it in the museum "}
          <Icon name="arrow" />
        </button>
        <button
          type="button"
          className="btn mt-2 w-full justify-center"
          onClick={onClose}
        >
          {"Leave the studio"}
        </button>
      </aside>
    </div>
  );
}
