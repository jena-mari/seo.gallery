// Reconstructed from your published prototype; editable React source.
import { SHAPES, MATERIALS } from "./../lib/artwork.js";
import { Icon } from "./shared.jsx";
import { audio } from "./../lib/audio.js";
import {
  WebGLRenderer,
  Scene,
  Fog,
  PerspectiveCamera,
  HemisphereLight,
  DirectionalLight,
  Mesh,
  CylinderGeometry,
  MeshStandardMaterial,
  PlaneGeometry,
  BoxHelper,
  Object3D,
  Raycaster,
  Vector2,
  Plane,
  Vector3,
} from "three";
import * as React from "react";
import { partExtents, makeSculpturePart } from "./../museum/geometry.js";
export let SCULPTURE_COLOURS = [
  "#e8604c",
  "#f2b84b",
  "#8fb98b",
  "#5b8fd9",
  "#9b7fd1",
  "#f3ede2",
  "#2a2a2a",
  "#d98a6a",
];
export let SHAPE_LABELS = {
  sphere: "Sphere",
  cube: "Block",
  cylinder: "Column",
  cone: "Cone",
  torus: "Ring",
  pill: "Pill",
  shard: "Shard",
};
export let MATERIAL_LABELS = {
  clay: "clay",
  glass: "chime",
  stone: "thud",
  metal: "ceramic",
  fabric: "thread",
};
export let SCULPTURE_TOOLS = (e, t, i) => Math.min(i, Math.max(t, e));
export let SCULPTURE_ACTIONS = (e, t) => e + Math.random() * (t - e);
export function stackHeight(e, t) {
  let [i, n, r] = partExtents(e),
    a = 0;
  for (let n of t) {
    let [t, s, o] = partExtents(n);
    Math.abs(e.x - n.x) < (i + t) * 0.75 &&
      Math.abs(e.z - n.z) < (r + o) * 0.75 &&
      (a = Math.max(a, n.y + s));
  }
  return a + n;
}
export function settleParts(e) {
  let t = [];
  for (let i of [...e].sort((e, t) => e.part.y - t.part.y))
    t.push({
      ...i,
      part: {
        ...i.part,
        y:
          stackHeight(
            i.part,
            t.map((e) => e.part),
          ) + i.lift,
      },
    });
  return e.map((e) => t.find((t) => t.id === e.id));
}
export function SculptureStudio({
  story: story,
  colour: colour,
  seed: seed,
  defaultTitle: defaultTitle,
  onClose: onClose,
  onFinish: onFinish,
}) {
  let s = React.useRef(null),
    c = React.useRef(1),
    [u, d] = React.useState(() =>
      settleParts(
        (seed ?? []).slice(0, 24).map((e) => ({
          id: c.current++,
          part: e,
          lift: 0,
        })),
      ),
    ),
    [p, f] = React.useState(null),
    [v, x] = React.useState(defaultTitle),
    [_, y] = React.useState([]),
    M = colour || SCULPTURE_COLOURS[0],
    b = React.useRef({
      items: u,
      sel: p,
      setSel: f,
      setItems: d,
      drag: null,
    });
  b.current.items = u;
  b.current.sel = p;
  let S = React.useMemo(
      () =>
        [
          ...new Set(
            story.split(/[^\p{L}\p{N}']+/u).filter((e) => e.length > 3),
          ),
        ]
          .sort((e, t) => t.length - e.length)
          .slice(0, 5),
      [story],
    ),
    w = u.find((e) => e.id === p) ?? null;
  React.useEffect(() => {
    let e,
      t = s.current;
    if (!t) return;
    try {
      e = new WebGLRenderer({
        antialias: true,
      });
    } catch {
      return;
    }
    e.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    e.setClearColor(0xf8f7f4);
    e.shadowMap.enabled = true;
    let i = e.domElement;
    i.style.cssText =
      "width:100%;height:100%;display:block;touch-action:none;cursor:grab";
    t.appendChild(i);
    let n = new Scene();
    n.fog = new Fog(0xf8f7f4, 6, 16);
    let r = new PerspectiveCamera(40, 1, 0.1, 40);
    n.add(new HemisphereLight(0xffffff, 0xd9d6cf, 2.2));
    let a = new DirectionalLight(0xffffff, 2.2);
    a.position.set(2.5, 4, 2);
    a.castShadow = true;
    a.shadow.mapSize.set(1024, 1024);
    a.shadow.camera.left = a.shadow.camera.bottom = -1.5;
    a.shadow.camera.right = a.shadow.camera.top = 1.5;
    n.add(a);
    let o = new Mesh(
      new CylinderGeometry(0.62, 0.62, 0.06, 64),
      new MeshStandardMaterial({
        color: 0xf1efe9,
        roughness: 0.9,
      }),
    );
    o.position.y = -0.03;
    o.receiveShadow = true;
    n.add(o);
    let l = new Mesh(
      new PlaneGeometry(40, 40),
      new MeshStandardMaterial({
        color: 0xf1efe9,
        roughness: 1,
      }),
    );
    l.rotation.x = -Math.PI / 2;
    l.position.y = -0.06;
    l.receiveShadow = true;
    n.add(l);
    let c = new Map(),
      u = new BoxHelper(new Object3D(), 2308351);
    u.visible = false;
    n.add(u);
    let d = {
        yaw: 0.6,
        pitch: 0.34,
        dist: 5,
        ty: 0.85,
      },
      p = new Raycaster(),
      f = new Vector2(),
      m = (e) => {
        let t = i.getBoundingClientRect();
        f.set(
          ((e.clientX - t.left) / t.width) * 2 - 1,
          -(2 * ((e.clientY - t.top) / t.height)) + 1,
        );
        p.setFromCamera(f, r);
      },
      g = {
        mode: "",
        id: 0,
        lastX: 0,
        lastY: 0,
        plane: new Plane(),
        off: new Vector3(),
        moved: 0,
      },
      v = (e) => {
        i.setPointerCapture(e.pointerId);
        audio.start();
        m(e);
        let t = p.intersectObjects([...c.values()], false)[0];
        if (((g.lastX = e.clientX), (g.lastY = e.clientY), (g.moved = 0), t)) {
          let e = t.object;
          g.mode = "mesh";
          g.id = e.userData.id;
          g.plane.setFromNormalAndCoplanarPoint(new Vector3(0, 1, 0), t.point);
          g.off.copy(e.position).sub(t.point);
          b.current.drag = {
            id: e.userData.id,
          };
          b.current.setSel(e.userData.id);
          i.style.cursor = "grabbing";
        } else {
          g.mode = "orbit";
          i.style.cursor = "grabbing";
        }
      },
      x = (e) => {
        if (!g.mode) return;
        let t = e.clientX - g.lastX,
          i = e.clientY - g.lastY;
        if (
          ((g.lastX = e.clientX),
          (g.lastY = e.clientY),
          (g.moved += Math.abs(t) + Math.abs(i)),
          "orbit" === g.mode)
        ) {
          d.yaw -= 0.008 * t;
          d.pitch = SCULPTURE_TOOLS(d.pitch + 0.006 * i, 0.05, 1.3);
          return;
        }
        m(e);
        let n = new Vector3();
        p.ray.intersectPlane(g.plane, n) &&
          (n.add(g.off),
          b.current.setItems((e) => {
            let t = e.find((e) => e.id === g.id);
            if (!t) return e;
            let i = {
              ...t.part,
              x: SCULPTURE_TOOLS(n.x, -0.4, 0.4),
              z: SCULPTURE_TOOLS(n.z, -0.4, 0.4),
            };
            i.y =
              stackHeight(
                i,
                e.filter((e) => e.id !== t.id).map((e) => e.part),
              ) + t.lift;
            return e.map((e) =>
              e.id === t.id
                ? {
                    ...e,
                    part: i,
                  }
                : e,
            );
          }));
      },
      _ = (e) => {
        if (
          (i.hasPointerCapture(e.pointerId) &&
            i.releasePointerCapture(e.pointerId),
          "orbit" === g.mode && g.moved < 5 && b.current.setSel(null),
          "mesh" === g.mode)
        ) {
          b.current.drag = null;
          b.current.setItems((e) => settleParts(e));
          let e = b.current.items.find((e) => e.id === g.id);
          e && setTimeout(() => audio.sfx(MATERIAL_LABELS[e.part.m], 0.5), 140);
        }
        g.mode = "";
        i.style.cursor = "grab";
      },
      y = (e) => {
        e.preventDefault();
        d.dist = SCULPTURE_TOOLS(d.dist + 0.003 * e.deltaY, 2.4, 8);
      };
    i.addEventListener("pointerdown", v);
    i.addEventListener("pointermove", x);
    i.addEventListener("pointerup", _);
    i.addEventListener("pointercancel", _);
    i.addEventListener("wheel", y, {
      passive: false,
    });
    let M = () => {
        let i = t.clientWidth || 1,
          n = t.clientHeight || 1;
        e.setSize(i, n, false);
        r.aspect = i / n;
        r.fov = i / n < 0.8 ? 58 : 40;
        r.updateProjectionMatrix();
      },
      S = new ResizeObserver(M);
    S.observe(t);
    M();
    let w = 0,
      T = performance.now(),
      E = () => {
        w = requestAnimationFrame(E);
        let t = performance.now(),
          i = Math.min((t - T) / 1e3, 0.033);
        T = t;
        let { items: a, sel: s, drag: o } = b.current,
          l = new Set();
        for (let e of a) {
          l.add(e.id);
          let t = e.part,
            i = `${t.k}|${t.m}|${t.c}|${t.o}|${t.t ?? ""}`,
            r = c.get(e.id);
          if (
            (r &&
              r.userData.sig !== i &&
              (n.remove(r),
              r.geometry.dispose(),
              r.material.dispose(),
              c.delete(e.id),
              (r = undefined)),
            !r)
          ) {
            let a = makeSculpturePart(t, 0);
            a.userData = {
              id: e.id,
              sig: i,
              vy: 0,
              sv: new Vector3(),
              target: t,
            };
            a.castShadow = true;
            a.receiveShadow = true;
            a.position.y = t.y + 0.6;
            a.scale.set(0.4 * t.sx, 0.4 * t.sy, 0.4 * t.sz);
            n.add(a);
            c.set(e.id, a);
            r = a;
          }
          r.userData.target = t;
        }
        for (let [e, t] of c)
          l.has(e) ||
            (n.remove(t),
            t.geometry.dispose(),
            t.material.dispose(),
            c.delete(e));
        for (let e of c.values()) {
          let t = e.userData.target,
            n = 0.12 * (o?.id === e.userData.id),
            r = t.y + n;
          for (let [n, a] of ((e.userData.vy +=
            ((r - e.position.y) * 160 - 11 * e.userData.vy) * i),
          (e.position.y += e.userData.vy * i),
          (e.position.x += (t.x - e.position.x) * Math.min(1, 22 * i)),
          (e.position.z += (t.z - e.position.z) * Math.min(1, 22 * i)),
          [
            ["x", t.sx],
            ["y", t.sy],
            ["z", t.sz],
          ])) {
            let t = e.userData.sv;
            t[n] += ((a - e.scale[n]) * 220 - 12 * t[n]) * i;
            e.scale[n] += t[n] * i;
          }
          e.rotation.y += (t.ry - e.rotation.y) * Math.min(1, 14 * i);
          e.rotation.z += (t.rz - e.rotation.z) * Math.min(1, 14 * i);
        }
        let h = null != s ? c.get(s) : null;
        u.visible = !!h;
        h && u.setFromObject(h);
        r.position.set(
          Math.sin(d.yaw) * Math.cos(d.pitch) * d.dist,
          d.ty + Math.sin(d.pitch) * d.dist,
          Math.cos(d.yaw) * Math.cos(d.pitch) * d.dist,
        );
        r.lookAt(0, d.ty, 0);
        e.render(n, r);
      };
    E();
    return () => {
      cancelAnimationFrame(w);
      S.disconnect();
      i.removeEventListener("pointerdown", v);
      i.removeEventListener("pointermove", x);
      i.removeEventListener("pointerup", _);
      i.removeEventListener("pointercancel", _);
      i.removeEventListener("wheel", y);
      n.traverse((e) => {
        e.geometry?.dispose?.();
        let t = e.material;
        t?.dispose?.();
      });
      e.dispose();
      i.remove();
    };
  }, []);
  React.useEffect(() => {
    let e = (e) => {
      let t = e.target?.tagName;
      "Escape" === e.key && onClose();
      ("Delete" === e.key || "Backspace" === e.key) &&
        null != p &&
        "INPUT" !== t &&
        E(p);
    };
    window.addEventListener("keydown", e);
    return () => window.removeEventListener("keydown", e);
  });
  let T = (e, t, i) =>
    d((n) =>
      settleParts(
        n.map((n) =>
          n.id === e
            ? {
                ...n,
                lift: i ?? n.lift,
                part: {
                  ...n.part,
                  ...("function" == typeof t ? t(n.part) : t),
                },
              }
            : n,
        ),
      ),
    );
  function E(e) {
    d((t) => settleParts(t.filter((t) => t.id !== e)));
    f(null);
    audio.sfx("paper", 0.5);
  }
  let A = (e, t, i, n, r) => (
    <label className="grid gap-1 text-xs text-mute">
      {e}
      <input
        type="range"
        min={i}
        max={n}
        step={0.01}
        value={t}
        onChange={(e) => r(Number(e.target.value))}
        className="w-full accent-[#2338ff]"
      />
    </label>
  );
  return (
    <div
      className="rise fixed inset-0 z-30 bg-[#f8f7f4]"
      role="dialog"
      aria-modal="true"
      aria-label="Sculpture studio"
    >
      <div
        ref={s}
        className="absolute inset-0"
        role="img"
        aria-label="A pedestal where you build a sculpture from soft shapes. Drag shapes to move and stack them; drag the background to turn the view."
      />
      <div className="pointer-events-none absolute top-0 left-0 z-10 max-w-[26rem] p-5 sm:p-8">
        <p className="label">{"Sculpture studio"}</p>
        <label className="sr-only" htmlFor="sculpture-title">
          {"Title"}
        </label>
        <input
          id="sculpture-title"
          value={v}
          maxLength={72}
          onChange={(e) => x(e.target.value)}
          className="pointer-events-auto mt-2 w-full border-0 border-b border-line bg-transparent pb-1 text-[1.8rem] leading-none font-medium tracking-[-0.04em] outline-none focus:border-cobalt"
        />
        <p className="mt-3 line-clamp-3 text-[13px] leading-relaxed text-mute">
          {story}
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close the studio"
        className="absolute top-5 right-5 z-20 grid size-10 place-items-center rounded-full border border-line bg-white hover:border-ink sm:right-8"
      >
        <Icon name="close" />
      </button>
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-8">
        <div className="max-w-[34rem]">
          <p className="label mb-2">
            {u.length
              ? "Add a shape · drag to stack · drag the background to turn"
              : "Start with any shape"}
          </p>
          <div className="flex flex-wrap gap-2">
            {SHAPES.map((e) => (
              <button
                type="button"
                className="pill"
                disabled={u.length >= 24}
                onClick={() =>
                  (function (e) {
                    if (u.length >= 24) return;
                    audio.sfx("click");
                    let t = c.current++,
                      i = {
                        k: e,
                        m: w?.part.m ?? "clay",
                        c: w?.part.c ?? M,
                        x: SCULPTURE_ACTIONS(-0.12, 0.12),
                        y: 0,
                        z: SCULPTURE_ACTIONS(-0.12, 0.12),
                        sx: 1,
                        sy: 1,
                        sz: 1,
                        o: 1,
                        ry: SCULPTURE_ACTIONS(-1, 1),
                        rz: 0,
                      };
                    d((e) =>
                      settleParts([
                        ...e,
                        {
                          id: t,
                          part: i,
                          lift: 0,
                        },
                      ]),
                    );
                    f(t);
                    setTimeout(() => audio.sfx(MATERIAL_LABELS[i.m], 0.5), 280);
                  })(e)
                }
                key={e}
              >
                {SHAPE_LABELS[e]}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              className="pill"
              disabled={!_.length}
              onClick={function () {
                let e = _[_.length - 1];
                if (!e) return;
                audio.sfx("clay", 0.7);
                let t = c.current++;
                d((i) =>
                  settleParts([
                    ...i.filter((t) => !e.ids.includes(t.id)),
                    {
                      id: t,
                      part: e.part,
                      lift: 0,
                    },
                  ]),
                );
                y((e) => e.slice(0, -1));
                f(t);
              }}
            >
              {"Rebuild what you broke"}
            </button>
            <button
              type="button"
              className="btn btn-solid"
              disabled={!u.length}
              onClick={() =>
                onFinish({
                  title: v.trim() || defaultTitle,
                  parts: u.map((e) => e.part),
                })
              }
            >
              {"Place it in the museum "}
              <Icon name="arrow" />
            </button>
          </div>
        </div>
        {w && (
          <section
            aria-label="Selected shape"
            className="w-full border border-line bg-white/94 p-4 backdrop-blur sm:w-[19rem]"
          >
            <div
              className="flex flex-wrap gap-1.5"
              role="radiogroup"
              aria-label="Material"
            >
              {MATERIALS.map((e) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={w.part.m === e}
                  className={`pill capitalize ${w.part.m === e ? "pill-on" : ""}`}
                  onClick={() => {
                    audio.sfx(MATERIAL_LABELS[e], 0.7);
                    T(w.id, {
                      m: e,
                    });
                  }}
                  key={e}
                >
                  {e}
                </button>
              ))}
            </div>
            <div
              className="mt-3 flex flex-wrap items-center gap-1.5"
              role="radiogroup"
              aria-label="Colour"
            >
              {SCULPTURE_COLOURS.map((e) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={w.part.c === e}
                  aria-label={`Colour ${e}`}
                  onClick={() =>
                    T(w.id, {
                      c: e,
                    })
                  }
                  className={`size-6 rounded-full border-2 ${w.part.c === e ? "border-ink" : "border-transparent"}`}
                  style={{
                    background: e,
                  }}
                  key={e}
                />
              ))}
              <input
                type="color"
                aria-label="Custom colour"
                value={w.part.c}
                onChange={(e) =>
                  T(w.id, {
                    c: e.target.value,
                  })
                }
                className="size-6 cursor-pointer border-0 bg-transparent p-0"
              />
            </div>
            <div className="mt-3 grid gap-2">
              {A("Stretch across", w.part.sx, 0.2, 2.2, (e) =>
                T(w.id, {
                  sx: e,
                }),
              )}
              {A("Stretch up", w.part.sy, 0.2, 2.2, (e) =>
                T(w.id, {
                  sy: e,
                }),
              )}
              {A("Stretch deep", w.part.sz, 0.2, 2.2, (e) =>
                T(w.id, {
                  sz: e,
                }),
              )}
              {A("Turn", w.part.ry, -3.1, 3.1, (e) =>
                T(w.id, {
                  ry: e,
                }),
              )}
              {A("Tilt", w.part.rz, -1.6, 1.6, (e) =>
                T(w.id, {
                  rz: e,
                }),
              )}
              {A("Transparency", 1 - w.part.o, 0, 0.8, (e) =>
                T(w.id, {
                  o: Math.round((1 - e) * 100) / 100,
                }),
              )}
              {A("Float", w.lift, 0, 1, (e) => T(w.id, {}, e))}
            </div>
            <label className="field mt-3 !text-xs">
              {"Engrave a word"}
              <input
                value={w.part.t ?? ""}
                maxLength={12}
                placeholder="a word or initials"
                onChange={(e) =>
                  T(w.id, {
                    t: e.target.value || undefined,
                  })
                }
                style={{
                  padding: "0.4rem 0.6rem",
                  fontSize: 14,
                }}
              />
            </label>
            {S.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {S.map((e) => (
                  <button
                    type="button"
                    className="pill !min-h-7 !px-2.5 !py-0.5 !text-xs"
                    onClick={() =>
                      T(w.id, {
                        t: e.slice(0, 12),
                      })
                    }
                    key={e}
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                className="pill"
                onClick={() => {
                  let e, t;
                  audio.sfx("shatter", 0.8);
                  e = [];
                  t = Array.from(
                    {
                      length: 7,
                    },
                    () => {
                      let t = c.current++;
                      e.push(t);
                      let i = SCULPTURE_ACTIONS(0, 2 * Math.PI),
                        n = SCULPTURE_ACTIONS(0.05, 0.2),
                        r =
                          SCULPTURE_ACTIONS(0.25, 0.55) *
                          Math.max(w.part.sx, w.part.sy, w.part.sz);
                      return {
                        id: t,
                        lift: 0,
                        part: {
                          ...w.part,
                          k: "shard",
                          x: SCULPTURE_TOOLS(
                            w.part.x + Math.cos(i) * n,
                            -0.4,
                            0.4,
                          ),
                          z: SCULPTURE_TOOLS(
                            w.part.z + Math.sin(i) * n,
                            -0.4,
                            0.4,
                          ),
                          y: w.part.y + SCULPTURE_ACTIONS(0, 0.15),
                          sx: r,
                          sy: r * SCULPTURE_ACTIONS(0.6, 1.4),
                          sz: r,
                          ry: SCULPTURE_ACTIONS(-3, 3),
                          rz: SCULPTURE_ACTIONS(-1.5, 1.5),
                          t: undefined,
                        },
                      };
                    },
                  );
                  return void (y((t) => [
                    ...t,
                    {
                      part: w.part,
                      ids: e,
                    },
                  ]),
                  d((e) =>
                    settleParts(
                      [...e.filter((e) => e.id !== w.id), ...t].slice(0, 24),
                    ),
                  ),
                  f(null));
                }}
              >
                {"Break"}
              </button>
              <button
                type="button"
                className="pill"
                disabled={u.length >= 24}
                onClick={() => {
                  audio.sfx("click");
                  let e = c.current++;
                  d((t) =>
                    settleParts([
                      ...t,
                      {
                        id: e,
                        lift: 0,
                        part: {
                          ...w.part,
                          x: SCULPTURE_TOOLS(w.part.x + 0.12, -0.4, 0.4),
                          z: SCULPTURE_TOOLS(w.part.z + 0.1, -0.4, 0.4),
                        },
                      },
                    ]),
                  );
                  f(e);
                }}
              >
                {"Duplicate"}
              </button>
              <button type="button" className="pill" onClick={() => E(w.id)}>
                {"Remove"}
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
