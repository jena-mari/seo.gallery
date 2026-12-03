import { test } from "node:test";
import assert from "node:assert/strict";
import {
  clearFloorPosition,
  clearFocusPosition,
  isBlocked,
  ROOM_BOUNDS,
} from "../../src/museum/navigation.js";

test("walking resolves a pedestal centre and bench edges without invalid positions", () => {
  const pedestal = { id: "pedestal", x: 0, z: 0, r: 0.82 };
  const bench = { id: "bench", x: 3, z: 2, halfX: 1.22, halfZ: 0.52 };
  for (const point of [
    { x: 0, z: 0 },
    { x: 0.2, z: 0.1 },
    { x: 3, z: 2 },
    { x: 2, z: 2.1 },
  ]) {
    const clear = clearFloorPosition(point, [pedestal, bench]);
    assert.equal(isBlocked(clear, pedestal), false);
    assert.equal(isBlocked(clear, bench), false);
    assert.ok(Number.isFinite(clear.x) && Number.isFinite(clear.z));
  }
});

test("walking remains within the room walls", () => {
  const clear = clearFloorPosition({ x: 20, z: -30 }, []);
  assert.equal(clear.x, ROOM_BOUNDS.maxX);
  assert.equal(clear.z, ROOM_BOUNDS.minZ);
});

test("wall-side plants push the camera back into the room instead of through the wall", () => {
  for (const obstacle of [
    { x: 5.8, z: 0, r: 0.46 },
    { x: -5.7, z: 6.6, r: 0.46 },
  ]) {
    const point = clearFloorPosition({ x: obstacle.x, z: obstacle.z }, [
      obstacle,
    ]);
    assert.equal(isBlocked(point, obstacle), false);
    assert.ok(point.x >= ROOM_BOUNDS.minX && point.x <= ROOM_BOUNDS.maxX);
    assert.ok(point.z >= ROOM_BOUNDS.minZ && point.z <= ROOM_BOUNDS.maxZ);
  }
});

test("focused views step aside when a neighbouring pedestal blocks the sightline", () => {
  const obstacle = { id: "neighbour", x: 0, z: 2.25, r: 0.8, height: 2.7 };
  const target = { x: 0, y: 1.65, z: 0 };
  const camera = clearFocusPosition(
    { x: 0, y: 1.65, z: 4 },
    target,
    [obstacle],
    "subject",
  );
  assert.equal(isBlocked(camera, obstacle, 0.16), false);
  for (let fraction = 0; fraction < 1; fraction += 0.025) {
    assert.equal(
      isBlocked(
        { x: camera.x * (1 - fraction), z: camera.z * (1 - fraction) },
        obstacle,
        0.1,
      ),
      false,
    );
  }
});

test("focus fallback stays finite when viewpoints are crowded", () => {
  const obstacles = [
    { id: "subject", x: 0, z: 0, r: 0.8, height: 2 },
    { id: "bench", x: 1, z: 3, halfX: 1.22, halfZ: 0.52, height: 0.56 },
  ];
  const camera = clearFocusPosition(
    { x: 1, y: 1.8, z: 3 },
    { x: 0, y: 1.65, z: 0 },
    obstacles,
    "subject",
  );
  assert.equal(isBlocked(camera, obstacles[0], 0.12), false);
  assert.equal(isBlocked(camera, obstacles[1], 0.12), false);
});
