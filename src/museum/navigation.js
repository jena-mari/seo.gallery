/** Shared floor collision and focus-camera rules, independent of Three.js. */
export const ROOM_BOUNDS = { minX: -5.8, maxX: 5.8, minZ: -9.9, maxZ: 7 };
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function isBlocked(point, obstacle, margin = 0) {
  if (obstacle.halfX != null) {
    return (
      Math.abs(point.x - obstacle.x) < obstacle.halfX + margin &&
      Math.abs(point.z - obstacle.z) < obstacle.halfZ + margin
    );
  }
  return (
    Math.hypot(point.x - obstacle.x, point.z - obstacle.z) < obstacle.r + margin
  );
}

export function clearFloorPosition(point, obstacles, margin = 0) {
  const result = { ...point };
  // A second pass handles overlapping obstacle margins at the edge of a bench.
  for (let pass = 0; pass < 3; pass++) {
    result.x = clamp(result.x, ROOM_BOUNDS.minX, ROOM_BOUNDS.maxX);
    result.z = clamp(result.z, ROOM_BOUNDS.minZ, ROOM_BOUNDS.maxZ);
    for (const obstacle of obstacles) {
      if (!isBlocked(result, obstacle, margin)) continue;
      const candidates = [];
      if (obstacle.halfX != null) {
        candidates.push(
          { x: obstacle.x - obstacle.halfX - margin - 0.001, z: result.z },
          { x: obstacle.x + obstacle.halfX + margin + 0.001, z: result.z },
          { x: result.x, z: obstacle.z - obstacle.halfZ - margin - 0.001 },
          { x: result.x, z: obstacle.z + obstacle.halfZ + margin + 0.001 },
        );
      } else {
        const dx = result.x - obstacle.x,
          dz = result.z - obstacle.z;
        const distance = Math.hypot(dx, dz);
        const radius = obstacle.r + margin + 0.001;
        candidates.push({
          x: obstacle.x + (distance ? dx / distance : 1) * radius,
          z: obstacle.z + (distance ? dz / distance : 0) * radius,
        });
        for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 4)
          candidates.push({
            x: obstacle.x + Math.cos(angle) * radius,
            z: obstacle.z + Math.sin(angle) * radius,
          });
      }
      const legal = candidates.filter(
        (candidate) =>
          candidate.x >= ROOM_BOUNDS.minX &&
          candidate.x <= ROOM_BOUNDS.maxX &&
          candidate.z >= ROOM_BOUNDS.minZ &&
          candidate.z <= ROOM_BOUNDS.maxZ,
      );
      const score = (candidate) =>
        Math.hypot(candidate.x - result.x, candidate.z - result.z) +
        100 *
          obstacles.filter(
            (other) =>
              other !== obstacle && isBlocked(candidate, other, margin),
          ).length;
      legal.sort((a, b) => score(a) - score(b));
      if (legal.length) {
        result.x = legal[0].x;
        result.z = legal[0].z;
      }
    }
  }
  result.x = clamp(result.x, ROOM_BOUNDS.minX, ROOM_BOUNDS.maxX);
  result.z = clamp(result.z, ROOM_BOUNDS.minZ, ROOM_BOUNDS.maxZ);
  return result;
}

function viewBlocked(camera, target, obstacles) {
  return obstacles.some((obstacle) => {
    // Low furniture can be walked into, but does not obscure an eye-level work.
    if (
      obstacle.height != null &&
      obstacle.height < Math.min(camera.y, target.y) - 0.15
    )
      return false;
    for (let step = 0; step < 24; step++) {
      const fraction = step / 24;
      if (
        isBlocked(
          {
            x: camera.x + (target.x - camera.x) * fraction,
            z: camera.z + (target.z - camera.z) * fraction,
          },
          obstacle,
          0.12,
        )
      )
        return true;
    }
    return false;
  });
}

/** Try closer and sideways viewpoints before accepting an obstructed view. */
export function clearFocusPosition(desired, target, obstacles, subjectId) {
  const others = obstacles.filter((obstacle) => obstacle.id !== subjectId);
  const dx = desired.x - target.x,
    dz = desired.z - target.z;
  const length = Math.hypot(dx, dz) || 1;
  const side = { x: -dz / length, z: dx / length };
  let best = null,
    bestScore = Infinity;
  for (const scale of [1, 0.78, 0.58, 0.4]) {
    for (const offset of [0, -0.85, 0.85, -1.65, 1.65, -2.4, 2.4]) {
      const candidate = {
        x: target.x + dx * scale + side.x * offset,
        y: desired.y,
        z: target.z + dz * scale + side.z * offset,
      };
      if (
        candidate.x < ROOM_BOUNDS.minX ||
        candidate.x > ROOM_BOUNDS.maxX ||
        candidate.z < ROOM_BOUNDS.minZ ||
        candidate.z > ROOM_BOUNDS.maxZ ||
        obstacles.some((obstacle) => isBlocked(candidate, obstacle, 0.16))
      )
        continue;
      const score =
        (viewBlocked(candidate, target, others) ? 100 : 0) +
        Math.hypot(candidate.x - desired.x, candidate.z - desired.z);
      if (score < bestScore) {
        best = candidate;
        bestScore = score;
      }
    }
  }
  return best ?? clearFloorPosition(desired, obstacles, 0.16);
}
