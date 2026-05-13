import { ARENA_SHAPES, ARENA_RADIUS, ARENA_CENTER_X, ARENA_CENTER_Y, COLORS } from '../constants.js';
import { polygonVertices, perimeterPoints } from '../utils/GeometryUtils.js';

const SHAPE_CONFIG = {
  circle:   { sides: 24, radius: ARENA_RADIUS, offsetAngle: 0 },
  square:   { sides: 4,  radius: ARENA_RADIUS, offsetAngle: Math.PI / 4 },
  hexagon:  { sides: 6,  radius: ARENA_RADIUS, offsetAngle: 0 },
  triangle: { sides: 3,  radius: ARENA_RADIUS, offsetAngle: -Math.PI / 2 },
  octagon:  { sides: 8,  radius: ARENA_RADIUS, offsetAngle: Math.PI / 8 },
  pentagon: { sides: 5,  radius: ARENA_RADIUS, offsetAngle: -Math.PI / 2 },
  diamond:  { sides: 4,  radius: ARENA_RADIUS, offsetAngle: 0 },
};

export default class Arena {
  constructor(scene) {
    this.scene = scene;
    this.graphics = scene.add.graphics();
    this.vertices = [];
    this.spawnPoints = [];
    this.currentShape = null;
  }

  build(round) {
    const shapeIdx = (round - 1) % ARENA_SHAPES.length;
    const shapeName = ARENA_SHAPES[shapeIdx];
    this.currentShape = shapeName;
    const cfg = SHAPE_CONFIG[shapeName];

    this.graphics.clear();

    const cx = ARENA_CENTER_X;
    const cy = ARENA_CENTER_Y;
    this.vertices = polygonVertices(cx, cy, cfg.radius, cfg.sides, cfg.offsetAngle);

    // Draw floor fill
    this.graphics.fillStyle(COLORS.floor, 1);
    this.graphics.fillPoints(this.vertices, true, true);

    // Draw border
    this.graphics.lineStyle(8, COLORS.floorStroke, 1);
    this.graphics.strokePoints(this.vertices, true, true);

    // 24 evenly spaced spawn points on perimeter (pulled slightly inward so enemies start inside)
    const innerVerts = polygonVertices(cx, cy, cfg.radius - 30, cfg.sides, cfg.offsetAngle);
    this.spawnPoints = perimeterPoints(innerVerts, 24);

    return shapeName;
  }

  // Enforce boundary: push object back inside if outside polygon.
  // Shrinks the effective boundary by `margin` pixels.
  enforceBoundary(obj, margin = 18) {
    const cx = ARENA_CENTER_X, cy = ARENA_CENTER_Y;
    const cfg = SHAPE_CONFIG[this.currentShape];
    const innerVerts = polygonVertices(cx, cy, cfg.radius - margin, cfg.sides, cfg.offsetAngle);

    if (!this._containsPoint(innerVerts, obj.x, obj.y)) {
      const cp = this._closestBoundaryPoint(innerVerts, obj.x, obj.y);
      obj.setPosition(cp.x, cp.y);
      if (obj.body) obj.body.reset(cp.x, cp.y);
    }
  }

  _containsPoint(verts, px, py) {
    let inside = false;
    const n = verts.length;
    for (let i = 0, j = n - 1; i < n; j = i++) {
      const xi = verts[i].x, yi = verts[i].y;
      const xj = verts[j].x, yj = verts[j].y;
      if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  _closestBoundaryPoint(verts, px, py) {
    let best = null, bestDist = Infinity;
    const n = verts.length;
    for (let i = 0; i < n; i++) {
      const a = verts[i], b = verts[(i + 1) % n];
      const dx = b.x - a.x, dy = b.y - a.y;
      const lenSq = dx * dx + dy * dy;
      const t = lenSq === 0 ? 0 : Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / lenSq));
      const cp = { x: a.x + t * dx, y: a.y + t * dy };
      const d = Math.hypot(cp.x - px, cp.y - py);
      if (d < bestDist) { bestDist = d; best = cp; }
    }
    return best;
  }

  getRandomSpawnPoint() {
    return Phaser.Utils.Array.GetRandom(this.spawnPoints);
  }

  getShapeName() { return this.currentShape; }

  getNextShapeName(round) {
    return ARENA_SHAPES[round % ARENA_SHAPES.length];
  }
}
