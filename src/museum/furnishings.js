import {
  Group,
  Mesh,
  BoxGeometry,
  CylinderGeometry,
  SphereGeometry,
  ConeGeometry,
  PlaneGeometry,
  MeshStandardMaterial,
  MeshBasicMaterial,
  CanvasTexture,
  SRGBColorSpace,
  DoubleSide,
  Points,
  BufferGeometry,
  Float32BufferAttribute,
  PointsMaterial,
} from "three";

export const BENCHES = [
  [-4.1, -4.4],
  [4.1, -4.4],
  [-4.1, 4.9],
  [4.1, 4.9],
];
export const PLANTS = [
  [-5.7, -9.4],
  [5.7, -9.4],
  [-5.8, 0],
  [5.8, 0],
  [-5.7, 6.6],
  [5.7, 6.6],
  [0, 6.7],
];
export const LAMPS = [
  [0, 3.8],
  [-3.7, 1],
  [3.7, 1],
  [-3.7, -4.3],
  [3.7, -4.3],
  [-3, -8.5],
  [3, -8.5],
];

/** Low-poly room details share materials; lamps use emissive shades, not seven extra lights. */
export function addFurnishings(scene, theme, reducedMotion) {
  const group = new Group();
  group.name = "Everyday furnishings";
  const obstacles = [];
  const material = (colour, extra = {}) =>
    new MeshStandardMaterial({ color: colour, roughness: 0.9, ...extra });
  const wood = material(theme === "dark" ? "#655143" : "#a68b70");
  const metal = material("#575b53");
  const leaf = material("#728367");
  const paleLeaf = material("#91a17d");
  const terra = material("#b88c73");
  const paper = material("#eee7d9");
  const mesh = (geometry, surface, x, y, z, parent = group) => {
    const result = new Mesh(geometry, surface);
    result.position.set(x, y, z);
    parent.add(result);
    return result;
  };
  for (const [index, [x, z]] of BENCHES.entries()) {
    mesh(new BoxGeometry(2.05, 0.13, 0.66), wood, x, 0.49, z);
    for (const offset of [-0.77, 0.77])
      mesh(new BoxGeometry(0.11, 0.43, 0.5), metal, x + offset, 0.215, z);
    obstacles.push({
      id: `bench-${index}`,
      x,
      z,
      halfX: 1.22,
      halfZ: 0.52,
      height: 0.56,
    });
  }
  for (const [index, [x, z]] of [
    [-5.15, -6.1],
    [5.15, 6.05],
  ].entries()) {
    mesh(new CylinderGeometry(0.44, 0.44, 0.06, 20), wood, x, 0.68, z);
    mesh(new CylinderGeometry(0.08, 0.12, 0.64, 12), metal, x, 0.32, z);
    mesh(new CylinderGeometry(0.3, 0.3, 0.035, 20), metal, x, 0.018, z);
    for (let book = 0; book < 3; book++) {
      const cover = material(["#ad7e72", "#8b9b89", "#d3bb8a"][book]);
      const item = mesh(
        new BoxGeometry(0.37, 0.055, 0.25),
        cover,
        x - 0.06,
        0.74 + book * 0.06,
        z,
      );
      item.rotation.y = book * 0.16 - 0.15;
    }
    mesh(
      new CylinderGeometry(0.065, 0.055, 0.12, 16),
      paper,
      x + 0.23,
      0.775,
      z + 0.12,
    );
    obstacles.push({ id: `table-${index}`, x, z, r: 0.62, height: 0.94 });
  }
  for (const [index, [x, z]] of PLANTS.entries()) {
    mesh(new CylinderGeometry(0.22, 0.15, 0.39, 16), terra, x, 0.195, z);
    mesh(
      new CylinderGeometry(0.19, 0.19, 0.015, 16),
      material("#5f5141"),
      x,
      0.395,
      z,
    );
    const type = index % 3;
    if (type === 0) {
      mesh(new CylinderGeometry(0.022, 0.028, 0.78, 7), wood, x, 0.79, z);
      for (let frond = 0; frond < 7; frond++) {
        const angle = frond * 2.4;
        const piece = mesh(
          new SphereGeometry(0.22, 8, 6),
          frond % 2 ? leaf : paleLeaf,
          x + 0.16 * Math.cos(angle),
          0.93 + (frond % 3) * 0.14,
          z + 0.16 * Math.sin(angle),
        );
        piece.scale.set(0.6, 1.5, 0.5);
        piece.rotation.z = Math.cos(angle) * 0.6;
      }
    } else if (type === 1) {
      for (let frond = 0; frond < 6; frond++) {
        const angle = frond * 2.4;
        const piece = mesh(
          new ConeGeometry(0.065, 0.65 + (frond % 3) * 0.12, 7),
          frond % 2 ? leaf : paleLeaf,
          x + 0.1 * Math.cos(angle),
          0.69,
          z + 0.1 * Math.sin(angle),
        );
        piece.rotation.z = 0.18 * Math.cos(angle);
      }
    } else {
      for (let frond = 0; frond < 5; frond++) {
        const angle = frond * 2.4;
        const piece = mesh(
          new SphereGeometry(0.18, 8, 6),
          leaf,
          x + 0.2 * Math.cos(angle),
          0.58 + (frond % 2) * 0.14,
          z + 0.2 * Math.sin(angle),
        );
        piece.scale.set(1, 1.4, 0.5);
        piece.rotation.y = angle;
      }
    }
    obstacles.push({ id: `plant-${index}`, x, z, r: 0.46, height: 1.45 });
  }
  // A woven canvas texture keeps each rug to one draw call.
  const rugCanvas = document.createElement("canvas");
  rugCanvas.width = rugCanvas.height = 128;
  const context = rugCanvas.getContext("2d");
  context.fillStyle = theme === "dark" ? "#665e55" : "#cfc2ae";
  context.fillRect(0, 0, 128, 128);
  for (let line = 0; line < 128; line += 4) {
    context.strokeStyle =
      line % 8 ? "rgba(255,255,255,.16)" : "rgba(90,73,55,.13)";
    context.beginPath();
    context.moveTo(line, 0);
    context.lineTo(line, 128);
    context.stroke();
  }
  context.strokeStyle = "rgba(83,68,51,.25)";
  context.lineWidth = 3;
  context.strokeRect(6, 6, 116, 116);
  const rugTexture = new CanvasTexture(rugCanvas);
  rugTexture.colorSpace = SRGBColorSpace;
  const rugMaterial = material("#ffffff", { map: rugTexture });
  for (const [x, z, width, depth] of [
    [0, 2.3, 4.8, 2.8],
    [0, -4.9, 4.8, 4.1],
    [0, -8.8, 3.1, 1.3],
  ]) {
    const rug = mesh(new PlaneGeometry(width, depth), rugMaterial, x, 0.008, z);
    rug.rotation.x = -Math.PI / 2;
  }
  const shade = material(theme === "dark" ? "#b7af9e" : "#ede7da", {
    side: DoubleSide,
  });
  const bulb = new MeshBasicMaterial({ color: "#fff1cd" });
  for (const [x, z] of LAMPS) {
    mesh(new CylinderGeometry(0.01, 0.01, 1.13, 6), metal, x, 5.84, z);
    mesh(new ConeGeometry(0.34, 0.3, 18, 1, true), shade, x, 5.16, z);
    mesh(new SphereGeometry(0.09, 8, 6), bulb, x, 5.1, z);
  }
  const count = reducedMotion ? 45 : 100;
  const dustPositions = new Float32Array(count * 3);
  for (let index = 0; index < count; index++) {
    dustPositions[index * 3] = Math.sin(index * 17.1) * 6;
    dustPositions[index * 3 + 1] = 0.7 + ((index % 17) / 17) * 4.2;
    dustPositions[index * 3 + 2] = -9 + ((index % 23) / 23) * 15;
  }
  const dustGeometry = new BufferGeometry();
  dustGeometry.setAttribute(
    "position",
    new Float32BufferAttribute(dustPositions, 3),
  );
  const dust = new Points(
    dustGeometry,
    new PointsMaterial({
      color: theme === "dark" ? "#cfc7b6" : "#aaa18f",
      size: 0.015,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }),
  );
  group.add(dust);
  scene.add(group);
  return {
    obstacles,
    update(time) {
      if (!reducedMotion) {
        dust.position.y = Math.sin(time * 0.09) * 0.09;
        dust.rotation.y = Math.sin(time * 0.025) * 0.025;
      }
    },
    dispose() {
      const geometries = new Set(),
        materials = new Set(),
        textures = new Set();
      group.traverse((object) => {
        if (object.geometry) geometries.add(object.geometry);
        for (const item of Array.isArray(object.material)
          ? object.material
          : [object.material])
          if (item) {
            materials.add(item);
            if (item.map) textures.add(item.map);
          }
      });
      geometries.forEach((item) => item.dispose());
      materials.forEach((item) => item.dispose());
      textures.forEach((item) => item.dispose());
      scene.remove(group);
    },
  };
}
