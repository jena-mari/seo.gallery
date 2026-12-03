// Reconstructed from your published prototype; editable React source.
import { audio, materialSounds } from "./../lib/audio.js";
import { addFurnishings } from "./furnishings.js";
import { clearFocusPosition, clearFloorPosition } from "./navigation.js";
import {
  MEDIA,
  PEDESTAL_MEDIA,
  parseExtra,
  memorySeed,
  paintDisc,
  paintArtwork,
  paintStroke,
  getClayArtwork,
  paperTexture,
  artworkReady,
} from "./../lib/artwork.js";
import {
  standardMaterial,
  textPlaque,
  hitSphere,
  radialTexture,
  PEDESTAL_POSITIONS,
  memoryColours,
  geometryRandom,
  makeSculpturePart,
  partExtents,
  clampGeometry,
} from "./geometry.js";
import {
  WebGLRenderer,
  Scene,
  Fog,
  PerspectiveCamera,
  Mesh,
  PlaneGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  BoxGeometry,
  HemisphereLight,
  DirectionalLight,
  Group,
  CylinderGeometry,
  SphereGeometry,
  Vector3,
  SpriteMaterial,
  Sprite,
  BufferGeometry,
  BufferAttribute,
  Points,
  PointsMaterial,
  Color,
  CanvasTexture,
  SRGBColorSpace,
  LatheGeometry,
  Vector2,
  TubeGeometry,
  CatmullRomCurve3,
  TorusGeometry,
  CircleGeometry,
  TorusKnotGeometry,
  Raycaster,
} from "three";
import * as React from "react";
export function MuseumScene({
  pieces: pieces,
  theme: theme,
  focusId: focusId,
  reveal: reveal,
  interactive: interactive,
  introActive = false,
  orb: orb,
  pulse: pulse,
  playingId: playingId,
  onSelect: onSelect,
  onHover: onHover,
  onLeave: onLeave,
  onLock: onLock,
}) {
  let _ = React.useRef(null),
    y = React.useRef({
      pieces: pieces,
      focusId: focusId,
      reveal: reveal,
      interactive: interactive,
      introActive,
      orb: orb,
      pulse: pulse,
      playingId: playingId,
      handlers: {
        onSelect: onSelect,
        onHover: onHover,
        onLeave: onLeave,
        onLock: onLock,
      },
      sync: null,
    });
  React.useEffect(() => {
    let e = y.current;
    e.focusId = focusId;
    e.reveal = reveal;
    e.interactive = interactive;
    e.introActive = introActive;
    e.orb = orb;
    e.pulse = pulse;
    e.playingId = playingId;
    e.handlers = {
      onSelect: onSelect,
      onHover: onHover,
      onLeave: onLeave,
      onLock: onLock,
    };
  });
  React.useEffect(() => {
    let e,
      i = _.current;
    if (!i) return;
    try {
      e = new WebGLRenderer({
        antialias: true,
      });
    } catch {
      return;
    }
    let n = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reducedMotion = n;
    e.setPixelRatio(
      Math.min(
        window.devicePixelRatio,
        window.matchMedia("(max-width: 640px)").matches ? 1.5 : 2,
      ),
    );
    let r =
      "dark" === theme
        ? {
            wall: 3685432,
            side: 3290931,
            floor: 2698795,
            ceiling: 3225138,
            trim: 4936011,
          }
        : "warm" === theme
          ? {
              wall: 0xe9dfce,
              side: 0xe4d8c5,
              floor: 0xc8b49a,
              ceiling: 0xeee5d7,
              trim: 0xbca991,
            }
          : {
              wall: 0xf7f6f3,
              side: 0xf3f2ee,
              floor: 0xefede8,
              ceiling: 0xeeede9,
              trim: 0xdedcd5,
            };
    e.setClearColor(r.wall);
    let a = e.domElement;
    a.style.cssText =
      "width:100%;height:100%;display:block;touch-action:none;cursor:grab";
    i.appendChild(a);
    let s = new Scene();
    s.fog = new Fog(r.wall, 0.4, 7);
    let o = new PerspectiveCamera(60, 1, 0.1, 80);
    o.position.set(0, 1.65, 4.6);
    let l = [],
      c = (e) => (l.push(e), e),
      d = (e, t, i, n = 0.9) => {
        let r = new Mesh(
          c(new PlaneGeometry(e, t)),
          c(
            new MeshStandardMaterial({
              color: i,
              roughness: n,
            }),
          ),
        );
        s.add(r);
        return r;
      },
      f = 19,
      m = -1.5,
      g = d(14, 19, r.floor, 0.55);
    g.rotation.x = -Math.PI / 2;
    g.position.set(0, 0, m);
    let M = new Mesh(
      c(new PlaneGeometry(14, f)),
      c(
        new MeshBasicMaterial({
          color: r.ceiling,
        }),
      ),
    );
    s.add(M);
    M.rotation.x = Math.PI / 2;
    M.position.set(0, 6.4, m);
    d(14, 6.4, r.wall).position.set(0, 3.2, -11);
    let b = d(14, 6.4, r.wall);
    b.rotation.y = Math.PI;
    b.position.set(0, 3.2, 8);
    let S = d(f, 6.4, r.side);
    S.rotation.y = Math.PI / 2;
    S.position.set(-7, 3.2, m);
    let w = d(f, 6.4, r.side);
    w.rotation.y = -Math.PI / 2;
    w.position.set(7, 3.2, m);
    let T = (e, t, i, n) => {
      let a = new Mesh(
        c(new BoxGeometry(e, 0.14, t)),
        c(
          new MeshStandardMaterial({
            color: r.trim,
            roughness: 0.8,
          }),
        ),
      );
      a.position.set(i, 0.07, n);
      s.add(a);
    };
    T(14, 0.03, 0, -10.985);
    T(0.03, f, -6.985, m);
    T(0.03, f, 6.985, m);
    let E = new HemisphereLight(0xffffff, 0xf0eee9, 2.6),
      A = new DirectionalLight(0xffffff, 1.1);
    A.position.set(3, 6, 5);
    s.add(E, A);
    const furnishings = addFurnishings(s, theme, n);
    let I = (function () {
        let e = [];
        {
          let t = new Group(),
            i = new Mesh(
              new BoxGeometry(1.5, 0.06, 0.8),
              standardMaterial(0xf6f4ef, 0.6),
            );
          i.position.y = 0.95;
          let n = [
              [-0.65, -0.32],
              [0.65, -0.32],
              [-0.65, 0.32],
              [0.65, 0.32],
            ].map(([e, t]) => {
              let i = new Mesh(
                new BoxGeometry(0.05, 0.92, 0.05),
                standardMaterial(1776413, 0.5),
              );
              i.position.set(e, 0.46, t);
              return i;
            }),
            r = new Mesh(
              new BoxGeometry(0.75, 0.2, 0.55),
              standardMaterial(2763826, 0.4, 0.3),
            );
          r.position.set(-0.2, 1.08, 0);
          let a = new Mesh(
            new BoxGeometry(0.5, 0.012, 0.03),
            new MeshBasicMaterial({
              color: 6727935,
            }),
          );
          a.position.set(-0.2, 1.1, 0.28);
          let s = new Group();
          for (let e = 0; e < 6; e++) {
            let t = new Mesh(
              new CylinderGeometry(0.12, 0.12, 0.012, 32),
              standardMaterial(0xe9edf2, 0.25, 0.5),
            );
            t.position.y = 0.99 + 0.014 * e;
            s.add(t);
          }
          s.position.set(0.5, 0, 0.05);
          let { mesh: o, repaint: l } = textPlaque(
            "Burn a CD",
            1.5,
            0.3,
            "#0f0f0e",
            true,
          );
          o.position.set(0, 1.62, 0.05);
          let c = hitSphere(0.9, 1.05);
          c.userData.id = "prop:burner";
          t.add(i, ...n, r, a, s, o, c);
          t.position.set(4.3, 0, 2.3);
          t.rotation.y = -0.5;
          e.push({
            id: "prop:burner",
            group: t,
            pos: new Vector3(4.3, 1.05, 2.3),
            normal: new Vector3(-0.48, 0, 0.88),
            label: "Burn a CD",
            hit: c,
            radius: 0.95,
            repaint: l,
          });
        }
        {
          let t = new Group(),
            i = new Mesh(
              new CylinderGeometry(0.62, 0.62, 0.05, 40),
              standardMaterial(0xf6f4ef, 0.6),
            );
          i.position.y = 0.95;
          let n = new Mesh(
            new CylinderGeometry(0.05, 0.05, 0.92, 12),
            standardMaterial(1776413, 0.5),
          );
          n.position.y = 0.46;
          let r = new Mesh(
            new CylinderGeometry(0.34, 0.34, 0.03, 32),
            standardMaterial(1776413, 0.5),
          );
          r.position.y = 0.015;
          let a = new Mesh(
            new SphereGeometry(0.17, 24, 18),
            standardMaterial(0xd98a6a, 0.9),
          );
          a.scale.set(1.2, 0.8, 1);
          a.position.set(-0.3, 1.1, 0);
          let s = [0xf2d58a, 0xa9c7d8, 0xf1b8b0].map((e, t) => {
              let i = new Mesh(
                new PlaneGeometry(0.34, 0.26),
                standardMaterial(e, 0.9),
              );
              i.rotation.x = -Math.PI / 2;
              i.rotation.z = 0.5 + 0.7 * t;
              i.position.set(
                0.12 + 0.03 * t,
                0.985 + 0.004 * t,
                0.08 - 0.04 * t,
              );
              return i;
            }),
            o = new Mesh(
              new CylinderGeometry(0.07, 0.07, 0.14, 20),
              standardMaterial(0xc2402f, 0.6),
            );
          o.position.set(0.42, 1.05, -0.12);
          let { mesh: l, repaint: c } = textPlaque(
            "The Studio",
            1.5,
            0.3,
            "#0f0f0e",
            true,
          );
          l.position.set(0, 1.62, 0.05);
          let h = hitSphere(0.9, 1.05);
          h.userData.id = "prop:studio";
          t.add(i, n, r, a, ...s, o, l, h);
          t.position.set(-4.3, 0, 2.3);
          t.rotation.y = 0.5;
          e.push({
            id: "prop:studio",
            group: t,
            pos: new Vector3(-4.3, 1.05, 2.3),
            normal: new Vector3(0.48, 0, 0.88),
            label: "The Studio",
            hit: h,
            radius: 0.85,
            repaint: c,
          });
        }
        {
          const group = new Group();
          const frame = new Mesh(
            new BoxGeometry(1.94, 3.15, 0.12),
            standardMaterial(theme === "dark" ? "#5b6357" : "#b7b9a8"),
          );
          frame.position.y = 1.575;
          const door = new Mesh(
            new BoxGeometry(1.63, 2.95, 0.08),
            standardMaterial("#7d8977"),
          );
          door.position.set(0, 1.475, 0.1);
          const handle = new Mesh(
            new SphereGeometry(0.045, 10, 8),
            standardMaterial("#d2b783", 0.3, 0.6),
          );
          handle.position.set(0.58, 1.25, 0.19);
          const label = textPlaque("The Deleter", 2.35, 0.4, "#303b30", true);
          label.mesh.position.set(0, 3.47, 0.14);
          const hit = new Mesh(
            new BoxGeometry(2.1, 3.85, 0.26),
            new MeshBasicMaterial({ visible: false }),
          );
          hit.position.set(0, 1.925, 0.1);
          hit.userData.id = "prop:deleter";
          group.add(frame, door, handle, label.mesh, hit);
          group.position.set(0, 0, -10.84);
          e.push({
            id: "prop:deleter",
            group,
            pos: new Vector3(0, 1.6, -10.84),
            normal: new Vector3(0, 0, 1),
            mode: "door",
            label: "The Deleter",
            hit,
            radius: 0,
            repaint: label.repaint,
          });
        }
        return e;
      })(),
      D = new Map();
    for (let e of I) {
      s.add(e.group);
      D.set(e.id, e);
    }
    let U = new Group(),
      F = new MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        fog: false,
      }),
      k = new Mesh(new SphereGeometry(0.34, 40, 28), F),
      z = new SpriteMaterial({
        map: c(
          radialTexture("rgba(255,255,255,0.9)", "rgba(255,255,255,0)", 256),
        ),
        transparent: true,
        fog: false,
        depthWrite: false,
      }),
      B = new Sprite(z);
    B.scale.setScalar(2.6);
    let H = new Float32Array(960),
      V = Array.from(
        {
          length: 320,
        },
        () => [
          6.283 * Math.random(),
          0.5 + 1.1 * Math.random(),
          (Math.random() - 0.5) * 1.1,
          0.15 + 0.5 * Math.random(),
        ],
      ),
      j = new BufferGeometry();
    j.setAttribute("position", new BufferAttribute(H, 3));
    let W = new Points(
      j,
      new PointsMaterial({
        size: 0.028,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
        fog: false,
        depthWrite: false,
      }),
    );
    U.add(B, k, W);
    U.position.set(0, 1.7, 2.2);
    s.add(U);
    let X = new Color(0xb9b2ff),
      q = new Map(),
      $ = c(radialTexture("rgba(0,0,0,0.3)", "rgba(0,0,0,0)")),
      J = (e) =>
        `${e.medium}|${e.story}|${e.location ?? ""}|${e.imageGrid ?? ""}|${e.extra ?? ""}`;
    function Z(e) {
      !(function (e, t, i, n) {
        let r = e.canvas.width,
          a = e.canvas.height;
        e.fillStyle = "#fbfbf9";
        e.fillRect(0, 0, r, a);
        e.strokeStyle = "#d9d8d2";
        e.lineWidth = 3;
        e.strokeRect(1.5, 1.5, r - 3, a - 3);
        e.fillStyle = "#0f0f0e";
        e.textBaseline = "top";
        e.font = '600 34px "Google Sans", Arial, sans-serif';
        let s = t.title;
        for (; e.measureText(s).width > r - 56 && s.length > 4; )
          s = s.slice(0, -2);
        e.fillText(s === t.title ? s : `${s.trim()}…`, 28, 26);
        e.fillStyle = "#6b6a66";
        e.font = '400 24px "Google Sans", Arial, sans-serif';
        let o = t.location ? `${t.location}, ${n}` : n;
        e.fillText(o.length > 34 ? `${o.slice(0, 33)}…` : o, 28, 76);
        e.font = '400 22px "Google Sans Code", monospace';
        e.fillText(i.toUpperCase(), 28, a - 48);
      })(
        e.plaqueCtx,
        e.memory,
        e.note ?? MEDIA[e.memory.medium].label,
        e.note ?? String(new Date().getFullYear()),
      );
      e.plaqueTex.needsUpdate = true;
    }
    function Q(e) {
      s.remove(e.group);
      audio.removeSource(e.id);
      e.group.traverse((e) => {
        for (let t of (e.geometry?.dispose(),
        Array.isArray(e.material) ? e.material : [e.material])) {
          t?.map?.dispose();
          t?.dispose();
        }
      });
    }
    y.current.sync = (e) => {
      let t = new Set(e.map((e) => e.id));
      for (let [e, i] of q) t.has(e) || (Q(i), q.delete(e));
      let i = 0;
      for (let t of e) {
        let e = q.get(t.id);
        if (e && e.sig === J(t.memory)) {
          let i = e.memory.title !== t.memory.title;
          e.memory = t.memory;
          i && Z(e);
          continue;
        }
        e && Q(e);
        q.set(
          t.id,
          (function (e, t, i) {
            let n,
              r,
              a = ((n = e.memory.medium), PEDESTAL_MEDIA.includes(n))
                ? (function (e) {
                    let [t, i] =
                      PEDESTAL_POSITIONS[e % PEDESTAL_POSITIONS.length];
                    return {
                      pos: new Vector3(t, 1.25, i),
                      normal: new Vector3(0, 0, 1),
                      tier: 0,
                    };
                  })(e.slot)
                : (function (e) {
                    let t = e % 20,
                      i = Math.floor(t / 10),
                      n = i ? 4.75 : 1.95,
                      r = t % 10,
                      a = r % 2 ? 1 : -1;
                    return r >= 8
                      ? {
                          pos: new Vector3(3 * a, n, -10.98),
                          normal: new Vector3(0, 0, 1),
                          tier: i,
                        }
                      : {
                          pos: new Vector3(
                            6.98 * a,
                            n,
                            [-8.2, -5.2, -2.2, 0.8][Math.floor(r / 2)],
                          ),
                          normal: new Vector3(-a, 0, 0),
                          tier: i,
                        };
                  })(e.slot),
              o = ((r = e.memory.medium), PEDESTAL_MEDIA.includes(r)),
              l = new Group(),
              {
                plaque: c,
                plaqueCtx: u,
                plaqueTex: d,
              } = (function (e = 0.62, t = 0.31) {
                let i = document.createElement("canvas");
                i.width = 512;
                i.height = 256;
                let n = i.getContext("2d"),
                  r = new CanvasTexture(i);
                r.colorSpace = SRGBColorSpace;
                r.anisotropy = 4;
                return {
                  plaque: new Mesh(
                    new PlaneGeometry(e, t),
                    new MeshBasicMaterial({
                      map: r,
                      toneMapped: false,
                    }),
                  ),
                  plaqueCtx: n,
                  plaqueTex: r,
                };
              })(),
              f = {
                id: e.id,
                sig: J(e.memory),
                memory: e.memory,
                note: e.note,
                solid: o,
                group: l,
                plaque: c,
                plaqueCtx: u,
                plaqueTex: d,
                pose: a,
                bornAt: performance.now() / 1e3 + t,
                dur: i,
                pointer: {
                  x: 0,
                  y: 0,
                  s: 0,
                },
                hover: false,
                dirty: true,
                insert: 0,
              };
            if ((s.add(l), o)) {
              let t;
              l.position.set(a.pos.x, 0, a.pos.z);
              let i = (function (e) {
                  switch (e.medium) {
                    case "cup":
                      return (function (e) {
                        let t = parseExtra(e.extra);
                        if ("pottery" === t.activity) {
                          let e = new Group(),
                            i = new Group(),
                            n = new Mesh(
                              new LatheGeometry(
                                [
                                  [0, 0],
                                  [0.12, 0],
                                  [0.23, 0.04],
                                  [0.34, 0.16],
                                  [0.4, 0.32],
                                  [0.38, 0.32],
                                  [0.32, 0.18],
                                  [0.21, 0.07],
                                  [0, 0.04],
                                ].map(([e, t]) => new Vector2(e, t)),
                                48,
                              ),
                              standardMaterial(0xeee7da, 0.42),
                            );
                          n.material.side = 2;
                          i.add(n);
                          let r = standardMaterial(
                            t.seams ?? "#bd9454",
                            0.3,
                            0.5,
                          );
                          for (let e = 0; e < (t.fragments?.length ?? 0); e++) {
                            let t = (e * Math.PI) / 2,
                              n = [0, 1, 2, 3, 4].map((e) => {
                                let i = 0.02 + 0.073 * e,
                                  n = 0.16 + 0.058 * e,
                                  r = t + (e % 2 ? 0.12 : -0.04);
                                return new Vector3(
                                  Math.cos(r) * n,
                                  i,
                                  Math.sin(r) * n,
                                );
                              });
                            i.add(
                              new Mesh(
                                new TubeGeometry(
                                  new CatmullRomCurve3(n),
                                  20,
                                  0.006,
                                  6,
                                  false,
                                ),
                                r,
                              ),
                            );
                          }
                          e.add(i);
                          e.position.y = 0.95;
                          return {
                            group: e,
                            spin: i,
                            height: 0.4,
                            textures: [],
                          };
                        }
                        let [i, n] = memoryColours(e, 2),
                          r = new Group(),
                          a = new Mesh(
                            new LatheGeometry(
                              [
                                [0, 0],
                                [0.16, 0],
                                [0.2, 0.02],
                                [0.27, 0.16],
                                [0.31, 0.3],
                                [0.32, 0.36],
                                [0.305, 0.36],
                                [0.285, 0.31],
                                [0.22, 0.05],
                                [0, 0.04],
                              ].map(([e, t]) => new Vector2(e, t)),
                              48,
                            ),
                            standardMaterial(i, 0.2),
                          );
                        a.material.side = 2;
                        a.position.y = 0.06;
                        let s = new Mesh(
                          new LatheGeometry(
                            [
                              [0, 0],
                              [0.34, 0],
                              [0.45, 0.04],
                              [0.47, 0.06],
                              [0.45, 0.055],
                              [0.3, 0.02],
                              [0, 0.02],
                            ].map(([e, t]) => new Vector2(e, t)),
                            48,
                          ),
                          standardMaterial(n, 0.25),
                        );
                        s.material.side = 2;
                        let o = new Mesh(
                          new TorusGeometry(0.1, 0.022, 12, 24, 1.35 * Math.PI),
                          standardMaterial(i, 0.2),
                        );
                        o.position.set(0.33, 0.26, 0);
                        o.rotation.z = -(0.68 * Math.PI);
                        let l = new Mesh(
                          new CircleGeometry(0.255, 36),
                          standardMaterial(4860954, 0.15),
                        );
                        l.rotation.x = -Math.PI / 2;
                        l.position.y = 0.37;
                        r.add(s, a, o, l);
                        r.position.y = 0.95;
                        r.scale.setScalar(1.25);
                        return {
                          group: r,
                          height: 0.5,
                          textures: [],
                        };
                      })(e);
                    case "food":
                      return (function (e) {
                        let t = parseExtra(e.extra);
                        if ("meal" === t.activity) {
                          let e = new Group(),
                            i = new Group(),
                            n = new Mesh(
                              new LatheGeometry(
                                [
                                  [0, 0],
                                  [0.22, 0],
                                  [0.34, 0.08],
                                  [0.4, 0.2],
                                  [0.38, 0.2],
                                  [0.3, 0.08],
                                  [0, 0.03],
                                ].map(([e, t]) => new Vector2(e, t)),
                                48,
                              ),
                              standardMaterial(0xeee9de, 0.4),
                            );
                          n.material.side = 2;
                          i.add(n);
                          let r = new Mesh(
                            new CircleGeometry(0.34, 32),
                            standardMaterial(0xd8b58d, 0.5),
                          );
                          r.rotation.x = -Math.PI / 2;
                          r.position.y = 0.15;
                          i.add(r);
                          let a = {
                            Carrot: 0xdd884f,
                            Tomato: 0xce6654,
                            Mushroom: 0xd6c0a0,
                            Greens: 8559981,
                            Noodles: 0xe7cf8d,
                            Egg: 0xf7eac7,
                          };
                          (t.ingredients ?? []).forEach((e, t) => {
                            let n = new Mesh(
                              new SphereGeometry(0.07, 16, 10),
                              standardMaterial(a[e] ?? 0xd8b58d, 0.65),
                            );
                            n.scale.y = 0.4;
                            n.position.set(
                              0.19 * Math.cos(2.4 * t),
                              0.16,
                              0.19 * Math.sin(2.4 * t),
                            );
                            i.add(n);
                          });
                          e.add(i);
                          e.position.y = 0.95;
                          return {
                            group: e,
                            spin: i,
                            height: 0.3,
                            textures: [],
                          };
                        }
                        let i = memoryColours(e, 4),
                          n = geometryRandom(memorySeed(e)),
                          r = new Group(),
                          a = new Mesh(
                            new LatheGeometry(
                              [
                                [0, 0],
                                [0.3, 0],
                                [0.5, 0.05],
                                [0.53, 0.07],
                                [0.5, 0.065],
                                [0.3, 0.025],
                                [0, 0.025],
                              ].map(([e, t]) => new Vector2(e, t)),
                              48,
                            ),
                            standardMaterial(0xf8f6f0, 0.25),
                          );
                        a.material.side = 2;
                        r.add(a);
                        let s = Math.floor(3 * n());
                        if (0 === s)
                          for (let e = 0; e < 7; e++) {
                            let t = new Mesh(
                              new TorusKnotGeometry(
                                0.17 - 0.012 * e,
                                0.022,
                                90,
                                8,
                                2,
                                3 + (e % 2),
                              ),
                              standardMaterial(i[e % 2], 0.5),
                            );
                            t.position.set(
                              (n() - 0.5) * 0.12,
                              0.14 + 0.02 * e,
                              (n() - 0.5) * 0.12,
                            );
                            t.rotation.set(3 * n(), 3 * n(), 3 * n());
                            r.add(t);
                          }
                        else if (1 === s)
                          for (let e = 0; e < 5; e++) {
                            let t = new Mesh(
                              new SphereGeometry(0.08 + 0.05 * n(), 20, 14),
                              standardMaterial(i[e % i.length], 0.45),
                            );
                            t.position.set(
                              0.18 * Math.cos(1.3 * e),
                              0.12 + 0.1 * (e > 2),
                              0.18 * Math.sin(1.3 * e),
                            );
                            r.add(t);
                          }
                        else {
                          for (let e = 0; e < 4; e++) {
                            let t = new Mesh(
                              new CylinderGeometry(
                                0.2 - 0.025 * e,
                                0.21 - 0.025 * e,
                                0.07,
                                32,
                              ),
                              standardMaterial(i[e % i.length], 0.55),
                            );
                            t.position.y = 0.075 + 0.07 * e;
                            r.add(t);
                          }
                          let e = new Mesh(
                            new SphereGeometry(0.045, 16, 12),
                            standardMaterial(0xb8352c, 0.2),
                          );
                          e.position.y = 0.4;
                          r.add(e);
                        }
                        r.position.y = 0.95;
                        r.scale.setScalar(1.3);
                        return {
                          group: r,
                          height: 0.4,
                          textures: [],
                        };
                      })(e);
                    case "sculpture":
                      return (function (e) {
                        let t = parseExtra(e.extra).parts ?? [],
                          i = new Group(),
                          n = [];
                        for (let e of t) {
                          let t = makeSculpturePart(e, 0.95),
                            r = t.material.map;
                          r && n.push(r);
                          i.add(t);
                        }
                        let r = 0.3,
                          a = 0.2;
                        for (let e of t) {
                          let [t, i, n] = partExtents(e);
                          r = Math.max(r, e.y + i);
                          a = Math.max(
                            a,
                            Math.max(Math.abs(e.x) + t, Math.abs(e.z) + n),
                          );
                        }
                        let s = Math.min(1, 1.25 / r, 0.62 / a);
                        i.scale.setScalar(s);
                        i.position.y = 0.95 * (1 - s);
                        let o = new Group();
                        o.add(i);
                        return {
                          group: o,
                          height: r * s,
                          spin: i,
                          textures: n,
                        };
                      })(e);
                    default:
                      let t, i, n, r, a, s, o, l, c, h, u, d, p, f;
                      t = parseExtra(e.extra);
                      i = new Group();
                      (n = document.createElement("canvas")).width =
                        n.height = 512;
                      paintDisc(n.getContext("2d"), 512, {
                        tint: t.cover || "#7a6cff",
                        burn: 1,
                        seed: memorySeed(e),
                        note: t.note,
                        tracks: t.tracks?.length,
                      });
                      (r = new CanvasTexture(n)).colorSpace = SRGBColorSpace;
                      r.anisotropy = 4;
                      a = new Mesh(
                        new CylinderGeometry(0.46, 0.46, 0.012, 64),
                        [
                          new MeshStandardMaterial({
                            color: 0xdfe3ea,
                            roughness: 0.3,
                            metalness: 0.6,
                          }),
                          new MeshStandardMaterial({
                            map: r,
                            transparent: true,
                            alphaTest: 0.4,
                            roughness: 0.25,
                            metalness: 0.35,
                          }),
                          new MeshStandardMaterial({
                            color: 0xb8bec9,
                            roughness: 0.4,
                          }),
                        ],
                      );
                      (s = new Group()).add(a);
                      (o = new Mesh(
                        new BoxGeometry(0.62, 0.05, 0.22),
                        standardMaterial(1776413, 0.5),
                      )).position.set(-0.3, 0.975, 0.05);
                      (l = new Mesh(
                        new BoxGeometry(0.62, 0.04, 0.04),
                        standardMaterial(1776413, 0.5),
                      )).position.set(-0.3, 1, -0.04);
                      c = new Group();
                      (h = new Mesh(
                        new BoxGeometry(0.62, 0.16, 0.62),
                        standardMaterial(2369067, 0.45, 0.2),
                      )).position.y = 0.08;
                      (u = new Mesh(
                        new BoxGeometry(0.5, 0.012, 0.5),
                        standardMaterial(855569, 0.3),
                      )).position.y = 0.166;
                      (d = new Mesh(
                        new SphereGeometry(0.012, 10, 8),
                        new MeshBasicMaterial({
                          color: 5898150,
                        }),
                      )).position.set(0.24, 0.16, 0.3);
                      c.add(h, u, d);
                      c.position.set(0.32, 0.95, 0.02);
                      p = new Vector3(-0.3, 1.46, 0.05);
                      f = new Vector3(0.32, 1.145, 0.02);
                      s.position.copy(p);
                      s.rotation.x = -0.28;
                      i.add(o, l, c, s);
                      return {
                        group: i,
                        height: 0.6,
                        disc: s,
                        holder: p,
                        slot: f,
                        textures: [r],
                      };
                  }
                })(e.memory),
                n =
                  (((t = new Mesh(
                    new BoxGeometry(0.95, 0.95, 0.95),
                    standardMaterial(0xf3f2ee, 0.85),
                  )).position.y = 0.475),
                  t);
              c.position.set(0, 0.55, 0.477);
              let r = new Mesh(
                new SphereGeometry(0.95, 12, 8),
                new MeshBasicMaterial({
                  visible: false,
                }),
              );
              r.position.y = 1.25;
              r.userData.id = e.id;
              l.add(n, i.group, c, r);
              let s = {
                ...f,
                hit: r,
                parts: i,
              };
              Z(s);
              ("draft" === e.id || e.id.startsWith("adv:")) &&
                audio.sfx("ceramic", 0.6);
              return s;
            }
            l.position.copy(a.pos);
            l.lookAt(a.pos.clone().add(a.normal));
            let m = new Mesh(
              new PlaneGeometry(1.8 + 1.1, 3.4),
              new MeshBasicMaterial({
                map: $,
                transparent: true,
                depthWrite: false,
                opacity: 0.55,
              }),
            );
            m.position.set(0.04, -0.1, 0.004);
            let g = new Mesh(
              new BoxGeometry(1.92, 2.42, 0.07),
              new MeshStandardMaterial({
                color: 1381652,
                roughness: 0.5,
              }),
            );
            g.position.z = 0.04;
            let _ = document.createElement("canvas");
            _.width = 640;
            _.height = 820;
            let y = _.getContext("2d"),
              M = new CanvasTexture(_);
            M.colorSpace = SRGBColorSpace;
            M.anisotropy = 4;
            let b = new Mesh(
              new PlaneGeometry(1.8, 2.3),
              new MeshBasicMaterial({
                map: M,
                toneMapped: false,
              }),
            );
            b.position.z = 0.078;
            b.userData.id = e.id;
            c.position.set(0.9 + 0.55, -0.95, 0.01);
            l.add(m, g, b, c);
            let S = {
              ...f,
              hit: b,
              art: b,
              ctx: y,
              tex: M,
            };
            Z(S);
            "draft" === e.id &&
              ("knit" === e.memory.medium && materialSounds.knit(2.2),
              "clay" === e.memory.medium && materialSounds.squish());
            paintArtwork(y, e.memory, 0, null);
            M.needsUpdate = true;
            "sound" === e.memory.medium &&
              audio.addSource(
                e.id,
                a.pos.x + 0.5 * a.normal.x,
                a.pos.y,
                a.pos.z + 0.5 * a.normal.z,
                180 + (memorySeed(e.memory) % 140),
              );
            return S;
          })(
            t,
            e || y.current.reveal === 1 ? 0 : 0.2 + 0.35 * i++,
            y.current.reveal === 1 ? 0.85 : e ? 1.4 : 2.4,
          ),
        );
      }
    };
    y.current.sync(y.current.pieces);
    function floorObstacles() {
      return [
        ...[...q.values()]
          .filter((work) => work.solid)
          .map((work) => ({
            id: work.id,
            x: work.group.position.x,
            z: work.group.position.z,
            r: 0.82,
            height: Math.max(1.8, 1 + (work.parts?.height ?? 0.6)),
          })),
        ...I.filter((prop) => prop.radius > 0).map((prop) => ({
          id: prop.id,
          x: prop.group.position.x,
          z: prop.group.position.z,
          r: prop.radius,
          height: 1.8,
        })),
        ...furnishings.obstacles,
      ];
    }
    Promise.all([
      document.fonts.load('600 34px "Google Sans"'),
      document.fonts.load('400 24px "Google Sans"'),
      document.fonts.load('400 22px "Google Sans Code"'),
    ]).then(
      () => {
        for (let e of q.values()) Z(e);
        for (let e of I) e.repaint();
      },
      () => {},
    );
    let ee = {
        x: 0,
        z: 4.6,
        yaw: 0,
        pitch: 0,
        vx: 0,
        vz: 0,
        bob: 0,
        stride: 0,
      },
      et = {
        down: false,
        moved: 0,
        lastX: 0,
        lastY: 0,
        px: 0,
        py: 0,
        hover: null,
        dist: 4,
        fov: 60,
        locked: false,
        walk: null,
        settle: 0,
        hadFocus: false,
      },
      en = new Set(),
      er = new Raycaster(),
      es = new Vector2(),
      eo = () => [...[...q.values()].map((e) => e.hit), ...I.map((e) => e.hit)];
    function el(e, t) {
      let i = a.getBoundingClientRect();
      es.set(
        ((e - i.left) / i.width) * 2 - 1,
        -(2 * ((t - i.top) / i.height)) + 1,
      );
      er.setFromCamera(es, o);
      return er.intersectObjects(eo(), false)[0] ?? null;
    }
    function ec() {
      es.set(0, 0);
      er.setFromCamera(es, o);
      return er.intersectObjects(eo(), false)[0] ?? null;
    }
    let eh = (e) => (e ? e.object.userData.id : null),
      eu = () => (y.current.focusId ? q.get(y.current.focusId) : undefined),
      ed = (e) =>
        e && e !== y.current.focusId
          ? "pointer"
          : y.current.focusId
            ? "crosshair"
            : "grab",
      ep = new Set([
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
      ]),
      ef = (e) => {
        let t;
        !(
          !ep.has(e.code) ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          ((t = e.target) instanceof HTMLElement &&
            t.closest('input, textarea, select, [contenteditable="true"]'))
        ) &&
          y.current.interactive &&
          (e.preventDefault(),
          y.current.focusId && y.current.handlers.onLeave(),
          (et.walk = null),
          en.add(e.code));
      },
      em = (e) => en.delete(e.code),
      eg = () => en.clear();
    window.addEventListener("keydown", ef);
    window.addEventListener("keyup", em);
    window.addEventListener("blur", eg);
    let ev = () => {
      et.locked = document.pointerLockElement === a;
      y.current.handlers.onLock(et.locked);
      a.style.cursor = et.locked ? "none" : "grab";
    };
    document.addEventListener("pointerlockchange", ev);
    let ex = (e) => {
      et.locked &&
        !y.current.focusId &&
        ((ee.yaw -= 0.0022 * e.movementX),
        (ee.pitch = clampGeometry(ee.pitch - 0.0022 * e.movementY, -1.2, 1.2)));
    };
    document.addEventListener("mousemove", ex);
    let e_ = window.matchMedia("(pointer: fine)").matches,
      ey = (e) => {
        et.down = false;
        let t = eu();
        if ((t && (t.pointer.down = false), et.moved < 6)) {
          audio.start();
          let t = eh(el(e.clientX, e.clientY));
          if (t) {
            audio.sfx("click");
            y.current.handlers.onSelect(t);
          } else if (y.current.focusId) y.current.handlers.onSelect(null);
          else if (y.current.interactive && !y.current.focusId) {
            var i, n;
            let t,
              r =
                ((i = e.clientX),
                (n = e.clientY),
                (t = a.getBoundingClientRect()),
                es.set(
                  ((i - t.left) / t.width) * 2 - 1,
                  -(2 * ((n - t.top) / t.height)) + 1,
                ),
                er.setFromCamera(es, o),
                er.intersectObject(g, false)[0] ?? null);
            r && r.point.y < 0.1 && r.distance < 12
              ? (et.walk = {
                  x: r.point.x,
                  z: r.point.z,
                })
              : e_ && a.requestPointerLock?.();
          }
        }
        a.style.cursor = et.locked ? "none" : ed(et.hover);
      },
      eM = (e) => {
        e.preventDefault();
        y.current.focusId
          ? (et.dist = clampGeometry(et.dist + 0.003 * e.deltaY, 1.9, 5))
          : (et.fov = clampGeometry(et.fov + 0.03 * e.deltaY, 42, 76));
      };
    a.addEventListener("pointerdown", (e) => {
      et.down = true;
      et.moved = 0;
      et.lastX = e.clientX;
      et.lastY = e.clientY;
      et.locked || a.setPointerCapture(e.pointerId);
      y.current.focusId || et.locked || (a.style.cursor = "grabbing");
    });
    a.addEventListener("pointermove", (e) => {
      if (et.locked) return;
      let t = a.getBoundingClientRect();
      et.px = ((e.clientX - t.left) / t.width - 0.5) * 2;
      et.py = ((e.clientY - t.top) / t.height - 0.5) * 2;
      let i = eu();
      if (et.down && !i) {
        let t = e.clientX - et.lastX,
          i = e.clientY - et.lastY;
        et.moved += Math.abs(t) + Math.abs(i);
        y.current.interactive &&
          ((ee.yaw += 0.0034 * t),
          (ee.pitch = clampGeometry(ee.pitch + 0.0024 * i, -1.1, 1.1)));
        et.lastX = e.clientX;
        et.lastY = e.clientY;
        return;
      }
      et.down &&
        (et.moved +=
          Math.abs(e.clientX - et.lastX) + Math.abs(e.clientY - et.lastY));
      let n = el(e.clientX, e.clientY),
        r = eh(n);
      if (i && i.art && ((i.hover = !!n && r === i.id), i.hover && n?.uv)) {
        let e = 640 * n.uv.x,
          t = (1 - n.uv.y) * 820;
        if (et.down && i.pointer.down && "clay" === i.memory.medium) {
          var s, o, l;
          s = i.memory;
          o = i.pointer.x;
          l = i.pointer.y;
          "clay" === s.medium &&
            paintStroke(getClayArtwork(s), o, l, e, t, 0.07 * 640);
          i.dirty = true;
          materialSounds.squish();
        }
        i.pointer.x = e;
        i.pointer.y = t;
        i.pointer.down = et.down;
      }
      r !== et.hover &&
        ((et.hover = r),
        y.current.handlers.onHover(r),
        et.down || (a.style.cursor = ed(r)));
    });
    a.addEventListener("pointerup", ey);
    a.addEventListener("pointercancel", ey);
    a.addEventListener("pointerleave", () => {
      let e = eu();
      e && (e.hover = false);
    });
    a.addEventListener("click", () => {
      if (!et.locked) return;
      audio.start();
      let e = eh(ec());
      e &&
        (audio.sfx("click"),
        document.exitPointerLock?.(),
        y.current.handlers.onSelect(e));
    });
    a.addEventListener("wheel", eM, {
      passive: false,
    });
    let eb = () => {
        let t = i.getBoundingClientRect();
        t.width &&
          t.height &&
          (e.setSize(t.width, t.height, false),
          (o.aspect = t.width / t.height),
          o.updateProjectionMatrix());
      },
      eS = new ResizeObserver(eb);
    eS.observe(i);
    eb();
    let ew = new Vector3(),
      eT = new Vector3(),
      eE = new Vector3(0, 1.65, -6),
      eA = new Vector3(),
      eR = new Vector3(),
      eC = y.current.reveal === 1 ? 1 : Math.min(0.1, y.current.reveal),
      eN = performance.now() / 1e3,
      eP = 0,
      eL = false,
      eD = y.current.pulse,
      eU = 0,
      eO = 0;
    function eF(e) {
      let t = q.get(e);
      if (t)
        return {
          pos: t.pose.pos,
          normal: t.pose.normal,
          mode: t.solid ? "solid" : "framed",
        };
      let i = D.get(e);
      return i
        ? {
            pos: i.pos,
            normal: i.normal,
            mode: i.mode ?? "prop",
          }
        : null;
    }
    !(function t() {
      eP = requestAnimationFrame(t);
      let i = performance.now() / 1e3,
        r = Math.min(i - eN, 0.05);
      eN = i;
      furnishings.update(i);
      let a = y.current,
        l = eu(),
        c = (eC += (a.reveal - eC) * Math.min(1, 1.1 * r)) * eC * (3 - 2 * eC),
        u = s.fog;
      u.near = 0.4 + 17.6 * c;
      u.far = 7 + 33 * c;
      E.intensity = 2.6 * (0.45 + 0.55 * c);
      A.intensity = 1.1 * (0.3 + 0.7 * c);
      let d = clampGeometry((eC - 0.62) / 0.36, 0, 1);
      a.pulse !== eD && ((eD = a.pulse), (eU = 1));
      eU = Math.max(0, eU - 2.4 * r);
      X.setHSL(a.orb.hue, 0.55 + 0.2 * a.orb.energy, 0.7 - 0.12 * a.orb.energy);
      F.color.lerp(X, 0.06);
      z.color.copy(F.color);
      W.material.color.copy(F.color);
      let p = 1 - clampGeometry((eC - 0.93) / 0.06, 0, 1);
      U.visible = p > 0.01;
      F.opacity = p;
      z.opacity = 0.55 * p;
      W.material.opacity = 0.8 * p;
      let f = +!n,
        m = 0.55 * Math.sin(0.37 * i) * f + 1.1 * et.px + 0.8 * o.position.x,
        g = 1.7 + 0.22 * Math.sin(0.51 * i) * f - 0.55 * et.py,
        v = 2.2 + 0.4 * Math.sin(0.29 * i) * f;
      U.position.x += (m - U.position.x) * Math.min(1, 2.2 * r);
      U.position.y += (g - U.position.y) * Math.min(1, 2.2 * r);
      U.position.z += (v - U.position.z) * Math.min(1, 2.2 * r);
      let x =
        0.8 + 0.55 * a.orb.energy + 0.22 * eU + 0.04 * Math.sin(1.6 * i) * f;
      k.scale.setScalar(x);
      B.scale.setScalar(2.2 + 1.6 * a.orb.energy + 0.6 * eU);
      let _ = j.attributes.position.array;
      for (let e = 0; e < 320; e++) {
        let [t, n, r, s] = V[e],
          o = t + i * s * (0.4 + a.orb.energy) * (reducedMotion ? 0 : 1),
          l = n * (0.6 + 0.6 * a.orb.energy) * (1 + 0.25 * eU);
        _[3 * e] = Math.cos(o) * l;
        _[3 * e + 1] = r * (0.5 + a.orb.energy) + 0.12 * Math.sin(1.7 * o);
        _[3 * e + 2] = Math.sin(o) * l;
      }
      if (
        ((j.attributes.position.needsUpdate = true),
        !eL && null !== paperTexture)
      )
        for (let e of ((eL = true), q.values())) e.dirty = true;
      for (let e of q.values()) {
        let t = Math.min(clampGeometry((i - e.bornAt) / e.dur, 0, 1), d);
        if (((e.group.visible = d > 0.02), e.solid && e.parts)) {
          e.group.scale.setScalar(0.6 + 0.4 * clampGeometry(t, 0, 1));
          e.parts.spin &&
            (!reducedMotion || l === e) &&
            (l === e
              ? (e.parts.spin.rotation.y +=
                  (et.px * Math.PI * 1.3 - e.parts.spin.rotation.y) *
                  Math.min(1, 4 * r))
              : (e.parts.spin.rotation.y += 0.25 * r));
          let i = e.parts.disc;
          if (i && e.parts.holder && e.parts.slot) {
            let t = +(a.playingId === e.id);
            e.insert += (t - e.insert) * Math.min(1, 3 * r);
            let n = e.insert * e.insert * (3 - 2 * e.insert);
            i.position.lerpVectors(e.parts.holder, e.parts.slot, n);
            i.rotation.x = (Math.PI / 2 - 0.2) * (1 - n);
            n > 0.9 && !reducedMotion && (i.children[0].rotation.y += 5.5 * r);
          }
          continue;
        }
        if (!e.ctx || !e.tex) continue;
        let n = e.hover && l === e;
        e.pointer.s += (!!n - e.pointer.s) * Math.min(1, 6 * r);
        let s = t < 1 || e.pointer.s > 0.01;
        (s || e.dirty) &&
          (paintArtwork(
            e.ctx,
            e.memory,
            t,
            e.pointer.s > 0.01 ? e.pointer : null,
          ),
          (e.tex.needsUpdate = true),
          (e.dirty = s || !artworkReady(e.memory)));
      }
      for (let e of I) e.group.visible = d > 0.05;
      let M = o.aspect < 0.8,
        b = et.fov * (o.aspect < 1 ? 1.25 : 1),
        S = l ? eF(l.id) : a.focusId ? eF(a.focusId) : null;
      if (S) {
        et.hadFocus = true;
        let e = et.dist * (M ? 1.65 : 1);
        if ("framed" === S.mode) {
          ew.copy(S.pos).addScaledVector(S.normal, e);
          ew.y = S.pos.y - 0.3;
          eT.set(S.pos.x, ew.y, S.pos.z);
        } else if ("solid" === S.mode) {
          let e = Math.max(
            0,
            (q.get(l ? l.id : (a.focusId ?? ""))?.parts?.height ?? 0.4) - 0.45,
          );
          ew.copy(S.pos).addScaledVector(
            S.normal,
            (2.3 + 2.4 * e) * (M ? 1.5 : 1),
          );
          ew.y = S.pos.y + 0.55 + 0.5 * e;
          eT.copy(S.pos);
          eT.y += -0.1 + 0.45 * e;
        } else {
          ew.copy(S.pos).addScaledVector(
            S.normal,
            "door" === S.mode ? 3.2 : 2.7,
          );
          ew.y = 1.55;
          eT.set(S.pos.x, "door" === S.mode ? 1.55 : S.pos.y + 0.1, S.pos.z);
        }
        b = M ? 56 : 50;
        const clearView = clearFocusPosition(
          ew,
          eT,
          floorObstacles(),
          a.focusId,
        );
        ew.set(clearView.x, clearView.y, clearView.z);
        et.settle = 1;
      } else {
        if (
          (et.hadFocus &&
            ((et.hadFocus = false),
            o.getWorldDirection(eA),
            (ee.x = clampGeometry(o.position.x, -5.8, 5.8)),
            (ee.z = clampGeometry(o.position.z, -9.9, 7)),
            (ee.yaw = Math.atan2(-eA.x, -eA.z)),
            (ee.pitch = clampGeometry(
              Math.asin(clampGeometry(eA.y, -1, 1)),
              -0.6,
              0.6,
            ))),
          a.interactive)
        ) {
          let e = 0,
            t = 0;
          (en.has("KeyW") || en.has("ArrowUp")) && (e += 1);
          (en.has("KeyS") || en.has("ArrowDown")) && (e -= 1);
          en.has("KeyD") && (t += 1);
          en.has("KeyA") && (t -= 1);
          en.has("ArrowLeft") && (ee.yaw += 1.8 * r);
          en.has("ArrowRight") && (ee.yaw -= 1.8 * r);
          let i = -(e * Math.sin(ee.yaw)) + t * Math.cos(ee.yaw),
            n = -(e * Math.cos(ee.yaw)) + -(t * Math.sin(ee.yaw)),
            a = Math.hypot(i, n);
          if ((a > 1 && ((i /= a), (n /= a)), !a && et.walk)) {
            let e = et.walk.x - ee.x,
              t = et.walk.z - ee.z,
              r = Math.hypot(e, t);
            r < 0.2 ? (et.walk = null) : ((i = e / r), (n = t / r));
          }
          ee.vx += (2.7 * i - ee.vx) * Math.min(1, 9 * r);
          ee.vz += (2.7 * n - ee.vz) * Math.min(1, 9 * r);
          let s = ee.x + ee.vx * r,
            o = ee.z + ee.vz * r,
            l = clampGeometry(s, -5.8, 5.8),
            c = clampGeometry(o, -9.9, 7);
          const clearStep = clearFloorPosition(
            { x: l, z: c },
            floorObstacles(),
          );
          l = clearStep.x;
          c = clearStep.z;
          let u = Math.hypot(l - ee.x, c - ee.z);
          ee.x = l;
          ee.z = c;
          ee.stride += u;
          ee.bob += 7.5 * u;
          ee.stride > 0.78 && ((ee.stride = 0), audio.footstep());
        } else
          ee.yaw = n ? 0.04 * Math.sin(0.2 * i) * !n : 0.3 * Math.sin(0.1 * i);
        let e = a.interactive && !n ? 0.028 * Math.sin(ee.bob) : 0,
          t = (!a.interactive || a.introActive) && !n;
        ew.set(
          ee.x +
            (a.interactive ? 0 : 0.18 * et.px) +
            (t ? 1.4 * Math.sin(0.12 * i) : 0),
          1.65 + e - (a.interactive ? 0 : 0.06 * et.py),
          ee.z - (t ? (1 + Math.sin(0.07 * i)) * 0.8 : 0),
        );
        eA.set(
          -Math.sin(ee.yaw) * Math.cos(ee.pitch),
          Math.sin(ee.pitch),
          -Math.cos(ee.yaw) * Math.cos(ee.pitch),
        );
        eT.copy(ew).addScaledVector(eA, 10);
        et.settle = Math.max(0, et.settle - 0.9 * r);
      }
      let w =
        1 -
        Math.exp(
          -r * (S ? 2.6 : a.interactive ? 3.4 + (1 - et.settle) * 14 : 4),
        );
      if (S) {
        const next = o.position.clone().lerp(ew, w);
        const safe = clearFloorPosition(next, floorObstacles(), 0.12);
        o.position.set(safe.x, next.y, safe.z);
      } else o.position.lerp(ew, w);
      if (
        (eE.lerp(eT, w),
        (o.fov += (b - o.fov) * w),
        o.updateProjectionMatrix(),
        o.lookAt(eE),
        o.getWorldDirection(eR),
        audio.listener(
          o.position.x,
          o.position.y,
          o.position.z,
          Math.atan2(-eR.x, -eR.z),
        ),
        et.locked && ++eO % 6 == 0)
      ) {
        let e = eh(ec());
        e !== et.hover && ((et.hover = e), a.handlers.onHover(e));
      }
      e.render(s, o);
    })();
    return () => {
      for (let e of (cancelAnimationFrame(eP),
      eS.disconnect(),
      window.removeEventListener("keydown", ef),
      window.removeEventListener("keyup", em),
      window.removeEventListener("blur", eg),
      document.removeEventListener("pointerlockchange", ev),
      document.removeEventListener("mousemove", ex),
      document.pointerLockElement === a && document.exitPointerLock?.(),
      a.removeEventListener("wheel", eM),
      q.values()))
        Q(e);
      q.clear();
      furnishings.dispose();
      for (const prop of I)
        prop.group.traverse((object) => {
          object.geometry?.dispose();
          for (const material of Array.isArray(object.material)
            ? object.material
            : [object.material]) {
            material?.map?.dispose();
            material?.dispose();
          }
        });
      l.forEach((e) => e.dispose());
      e.dispose();
      a.remove();
      y.current.sync = null;
    };
  }, []);
  React.useEffect(() => {
    y.current.pieces = pieces;
    y.current.sync?.(pieces);
  }, [pieces]);
  return (
    <div
      ref={_}
      className="absolute inset-0"
      role="img"
      aria-label="A white-walled museum. Walk with W, A, S and D and look with the mouse, or drag to look and click the floor to walk. Select a work to step up to it."
    />
  );
}
