export function isInCone(origin, facingAngle, halfConeAngle, range, targetPos) {
  const dx = targetPos.x - origin.x;
  const dy = targetPos.y - origin.y;
  const distSq = dx * dx + dy * dy;
  if (distSq > range * range) return false;
  const angleToTarget = Math.atan2(dy, dx);
  const diff = Phaser.Math.Angle.Wrap(angleToTarget - facingAngle);
  return Math.abs(diff) <= halfConeAngle;
}

export function polygonVertices(cx, cy, radius, sides, offsetAngle = 0) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = offsetAngle + (i / sides) * Math.PI * 2;
    pts.push({ x: cx + Math.cos(a) * radius, y: cy + Math.sin(a) * radius });
  }
  return pts;
}

export function perimeterPoints(vertices, count) {
  const n = vertices.length;
  const edges = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % n];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    edges.push({ a, b, len });
    total += len;
  }
  const step = total / count;
  const points = [];
  let edgeIdx = 0;
  let accumulated = 0;
  for (let i = 0; i < count; i++) {
    const target = i * step;
    while (edgeIdx < edges.length - 1 && accumulated + edges[edgeIdx].len < target) {
      accumulated += edges[edgeIdx].len;
      edgeIdx++;
    }
    const { a, b, len } = edges[edgeIdx];
    const distInEdge = target - accumulated;
    const t = len > 0 ? Math.min(distInEdge / len, 1) : 0;
    points.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  }
  return points;
}

// Ray-cast polygon containment test
export function containsPoint(vertices, px, py) {
  let inside = false;
  const n = vertices.length;
  for (let i = 0, j = n - 1; i < n; j = i++) {
    const xi = vertices[i].x, yi = vertices[i].y;
    const xj = vertices[j].x, yj = vertices[j].y;
    if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) {
      inside = !inside;
    }
  }
  return inside;
}

// Closest point on a line segment to point p
function closestPointOnSegment(ax, ay, bx, by, px, py) {
  const dx = bx - ax, dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { x: ax, y: ay };
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return { x: ax + t * dx, y: ay + t * dy };
}

// Returns the closest point on the polygon boundary to (px, py)
export function closestBoundaryPoint(vertices, px, py) {
  let best = null;
  let bestDist = Infinity;
  const n = vertices.length;
  for (let i = 0; i < n; i++) {
    const a = vertices[i];
    const b = vertices[(i + 1) % n];
    const cp = closestPointOnSegment(a.x, a.y, b.x, b.y, px, py);
    const d = Math.hypot(cp.x - px, cp.y - py);
    if (d < bestDist) { bestDist = d; best = cp; }
  }
  return best;
}
