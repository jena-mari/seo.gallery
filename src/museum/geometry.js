// Reconstructed from your published prototype; editable React source.
import { memorySeed } from "./../lib/artwork.js";
import {
  Vector3,
  BoxGeometry,
  Color,
  MeshStandardMaterial,
  CanvasTexture,
  SRGBColorSpace,
  Mesh,
  PlaneGeometry,
  MeshBasicMaterial,
  SphereGeometry,
  CylinderGeometry,
  ConeGeometry,
  TorusGeometry,
  CapsuleGeometry,
  TetrahedronGeometry,
  MeshPhysicalMaterial,
} from "three";
export let roundedNormal = new Vector3();
export function roundedUv(e, t, i, n, r, a) {
  let s = (2 * Math.PI * r) / 4,
    o = Math.max(a - 2 * r, 0),
    l = Math.PI / 4;
  roundedNormal.copy(t);
  roundedNormal[n] = 0;
  roundedNormal.normalize();
  let c = (0.5 * s) / (s + o),
    h = 1 - roundedNormal.angleTo(e) / l;
  return 1 === Math.sign(roundedNormal[i])
    ? h * c
    : o / (s + o) + c + c * (1 - h);
}
export class RoundedBoxGeometry extends BoxGeometry {
  constructor(e = 1, t = 1, i = 1, n = 2, r = 0.1) {
    let a = 2 * n + 1;
    if (
      ((r = Math.min(e / 2, t / 2, i / 2, r)),
      super(1, 1, 1, a, a, a),
      (this.type = "RoundedBoxGeometry"),
      (this.parameters = {
        width: e,
        height: t,
        depth: i,
        segments: n,
        radius: r,
      }),
      1 === a)
    )
      return;
    let s = this.toNonIndexed();
    this.index = null;
    this.attributes.position = s.attributes.position;
    this.attributes.normal = s.attributes.normal;
    this.attributes.uv = s.attributes.uv;
    let o = new Vector3(),
      l = new Vector3(),
      c = new Vector3(e, t, i).divideScalar(2).subScalar(r),
      h = this.attributes.position.array,
      u = this.attributes.normal.array,
      d = this.attributes.uv.array,
      p = h.length / 6,
      f = new Vector3(),
      m = 0.5 / a;
    for (let n = 0, a = 0; n < h.length; n += 3, a += 2)
      switch (
        (o.fromArray(h, n),
        l.copy(o),
        (l.x -= Math.sign(l.x) * m),
        (l.y -= Math.sign(l.y) * m),
        (l.z -= Math.sign(l.z) * m),
        l.normalize(),
        (h[n + 0] = c.x * Math.sign(o.x) + l.x * r),
        (h[n + 1] = c.y * Math.sign(o.y) + l.y * r),
        (h[n + 2] = c.z * Math.sign(o.z) + l.z * r),
        (u[n + 0] = l.x),
        (u[n + 1] = l.y),
        (u[n + 2] = l.z),
        Math.floor(n / p))
      ) {
        case 0:
          f.set(1, 0, 0);
          d[a + 0] = roundedUv(f, l, "z", "y", r, i);
          d[a + 1] = 1 - roundedUv(f, l, "y", "z", r, t);
          break;
        case 1:
          f.set(-1, 0, 0);
          d[a + 0] = 1 - roundedUv(f, l, "z", "y", r, i);
          d[a + 1] = 1 - roundedUv(f, l, "y", "z", r, t);
          break;
        case 2:
          f.set(0, 1, 0);
          d[a + 0] = 1 - roundedUv(f, l, "x", "z", r, e);
          d[a + 1] = roundedUv(f, l, "z", "x", r, i);
          break;
        case 3:
          f.set(0, -1, 0);
          d[a + 0] = 1 - roundedUv(f, l, "x", "z", r, e);
          d[a + 1] = 1 - roundedUv(f, l, "z", "x", r, i);
          break;
        case 4:
          f.set(0, 0, 1);
          d[a + 0] = 1 - roundedUv(f, l, "x", "y", r, e);
          d[a + 1] = 1 - roundedUv(f, l, "y", "x", r, t);
          break;
        case 5:
          f.set(0, 0, -1);
          d[a + 0] = roundedUv(f, l, "x", "y", r, e);
          d[a + 1] = 1 - roundedUv(f, l, "y", "x", r, t);
      }
  }
  static fromJSON(e) {
    return new RoundedBoxGeometry(
      e.width,
      e.height,
      e.depth,
      e.segments,
      e.radius,
    );
  }
}
export let geometryRandom = (e) => {
  let t = e;
  return () => (t = (Math.imul(1664525, t) + 0x3c6ef35f) >>> 0) / 0x100000000;
};
export function memoryColours(e, t) {
  let i = geometryRandom(memorySeed(e)),
    n = i(),
    r = e.imageGrid;
  if (r && 2304 === r.length) {
    let e = [];
    for (let n = 0; n < t; n++) {
      let t = 6 * Math.floor(384 * i());
      e.push(new Color(`#${r.slice(t, t + 6)}`));
    }
    return e;
  }
  return Array.from(
    {
      length: t,
    },
    (e, t) => {
      var i, r;
      i = n + 0.07 * t;
      r = 0.55 + (t % 2) * 0.12;
      return new Color().setHSL(i % 1, 0.5, r);
    },
  );
}
export let standardMaterial = (e, t = 0.5, i = 0) =>
  new MeshStandardMaterial({
    color: e,
    roughness: t,
    metalness: i,
  });
export function textPlaque(e, t = 1.8, i = 0.34, n = "#0f0f0e", r = false) {
  let a = document.createElement("canvas");
  a.width = 1024;
  a.height = Math.round((1024 * i) / t);
  let s = new CanvasTexture(a);
  s.colorSpace = SRGBColorSpace;
  let o = () => {
    let t = a.getContext("2d");
    t.clearRect(0, 0, a.width, a.height);
    r &&
      ((t.fillStyle = "rgba(255,255,255,0.9)"),
      t.beginPath(),
      t.roundRect(
        0.04 * a.width,
        0.1 * a.height,
        0.92 * a.width,
        0.8 * a.height,
        0.4 * a.height,
      ),
      t.fill());
    t.fillStyle = n;
    t.font = `600 ${0.52 * a.height}px "Google Sans", Arial, sans-serif`;
    t.textBaseline = "middle";
    t.textAlign = "center";
    t.fillText(e, a.width / 2, a.height / 2);
    s.needsUpdate = true;
  };
  o();
  return {
    mesh: new Mesh(
      new PlaneGeometry(t, i),
      new MeshBasicMaterial({
        map: s,
        transparent: true,
        toneMapped: false,
      }),
    ),
    repaint: o,
  };
}
export function hitSphere(e, t) {
  let i = new Mesh(
    new SphereGeometry(e, 12, 8),
    new MeshBasicMaterial({
      visible: false,
    }),
  );
  i.position.y = t;
  return i;
}
export let SHAPE_EXTENTS = {
  sphere: [0.3, 0.3, 0.3],
  cube: [0.25, 0.25, 0.25],
  cylinder: [0.22, 0.25, 0.22],
  cone: [0.28, 0.275, 0.28],
  torus: [0.34, 0.09, 0.34],
  pill: [0.18, 0.29, 0.18],
  shard: [0.3, 0.3, 0.3],
};
export let partExtents = (e) => [
  SHAPE_EXTENTS[e.k][0] * e.sx,
  SHAPE_EXTENTS[e.k][1] * e.sy,
  SHAPE_EXTENTS[e.k][2] * e.sz,
];
export let applyPartScale = null;
export function makeSculpturePart(e, t = 0) {
  let i = new Mesh(
    (function (e) {
      switch (e) {
        case "sphere":
          return new SphereGeometry(0.3, 36, 24);
        case "cube":
          return new RoundedBoxGeometry(0.5, 0.5, 0.5, 5, 0.1);
        case "cylinder":
          return new CylinderGeometry(0.22, 0.22, 0.5, 36);
        case "cone":
          return new ConeGeometry(0.28, 0.55, 36);
        case "torus": {
          let e = new TorusGeometry(0.25, 0.09, 20, 48);
          e.rotateX(Math.PI / 2);
          return e;
        }
        case "pill":
          return new CapsuleGeometry(0.18, 0.4, 10, 24);
        default:
          return new TetrahedronGeometry(0.3);
      }
    })(e.k),
    (function (e) {
      var t;
      let i,
        n,
        r,
        a,
        s = {
          color: e.c,
          transparent: e.o < 1,
          opacity: e.o,
        };
      switch (e.m) {
        case "glass":
          i = new MeshPhysicalMaterial({
            ...s,
            roughness: 0.06,
            metalness: 0,
            transmission: 0.55,
            thickness: 0.5,
            clearcoat: 1,
            transparent: true,
            opacity: Math.min(e.o, 0.75),
          });
          break;
        case "stone":
          i = new MeshStandardMaterial({
            ...s,
            roughness: 0.95,
            flatShading: true,
          });
          break;
        case "metal":
          i = new MeshStandardMaterial({
            ...s,
            roughness: 0.3,
            metalness: 0.85,
            emissive: e.c,
            emissiveIntensity: 0.12,
          });
          break;
        case "fabric":
          i = new MeshStandardMaterial({
            ...s,
            roughness: 1,
            bumpMap: (function () {
              if (applyPartScale) return applyPartScale;
              let e = document.createElement("canvas");
              e.width = e.height = 64;
              let t = e.getContext("2d");
              t.fillStyle = "#808080";
              t.fillRect(0, 0, 64, 64);
              for (let e = 0; e < 64; e += 4) {
                t.fillStyle = e % 8 ? "#d0d0d0" : "#303030";
                t.fillRect(e, 0, 2, 64);
                t.fillStyle = e % 8 ? "#303030" : "#d0d0d0";
                t.fillRect(0, e, 64, 2);
              }
              (applyPartScale = new CanvasTexture(e)).wrapS =
                applyPartScale.wrapT = 1e3;
              applyPartScale.repeat.set(3, 3);
              return applyPartScale;
            })(),
            bumpScale: 1.5,
          });
          break;
        default:
          i = new MeshStandardMaterial({
            ...s,
            roughness: 0.88,
          });
      }
      e.t &&
        (i.map =
          ((t = e.t),
          ((n = document.createElement("canvas")).width = 512),
          (n.height = 256),
          ((r = n.getContext("2d")).fillStyle = "#fff"),
          r.fillRect(0, 0, 512, 256),
          (r.font = '600 96px "Google Sans", Arial, sans-serif'),
          (r.textAlign = "center"),
          (r.textBaseline = "middle"),
          (r.fillStyle = "rgba(255,255,255,0.9)"),
          r.fillText(t, 258, 134),
          (r.fillStyle = "#5a5a5a"),
          r.fillText(t, 256, 128),
          ((a = new CanvasTexture(n)).colorSpace = SRGBColorSpace),
          (a.anisotropy = 4),
          a));
      return i;
    })(e),
  );
  i.position.set(e.x, t + e.y, e.z);
  i.scale.set(e.sx, e.sy, e.sz);
  i.rotation.set(0, e.ry, e.rz);
  return i;
}
export let clampGeometry = (e, t, i) => Math.min(i, Math.max(t, e));
export let PEDESTAL_POSITIONS = [
  [-1.3, -3],
  [1.3, -3],
  [0, -5.4],
  [-1.3, -7.4],
  [1.3, -7.4],
  [0, -9.2],
  [0, -1.2],
  [-2.4, -1.2],
  [2.4, -1.2],
];
export function radialTexture(e, t, i = 128) {
  let n = document.createElement("canvas");
  n.width = n.height = i;
  let r = n.getContext("2d"),
    a = r.createRadialGradient(i / 2, i / 2, 0.1 * i, i / 2, i / 2, i / 2);
  a.addColorStop(0, e);
  a.addColorStop(1, t);
  r.fillStyle = a;
  r.fillRect(0, 0, i, i);
  return new CanvasTexture(n);
}
