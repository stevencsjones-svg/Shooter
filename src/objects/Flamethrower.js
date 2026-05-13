import { FLAME_CONE_HALF_ANGLE, FLAME_RANGE, FLAME_DPS, FUEL_DRAIN_RATE, FUEL_RECHARGE_RATE } from '../constants.js';
import { isInCone } from '../utils/GeometryUtils.js';

export default class Flamethrower {
  constructor(scene, eventBus) {
    this.scene = scene;
    this.eventBus = eventBus;
    this.fuel = 100;
    this.active = false;
    this.emitter = null;
    this.flameGraphics = null;
    this._initVisuals();
  }

  _initVisuals() {
    // Particle emitter for flame effect
    this.emitter = this.scene.add.particles(0, 0, 'flame', {
      speed: { min: 150, max: 320 },
      lifespan: 260,
      scale: { start: 1.0, end: 0 },
      alpha: { start: 0.85, end: 0 },
      frequency: 18,
      quantity: 3,
      angle: { min: -22, max: 22 },
      emitting: false,
    });
    this.emitter.setDepth(5);

    // Graphics overlay for cone visual tint
    this.flameGraphics = this.scene.add.graphics();
    this.flameGraphics.setDepth(4);
  }

  activate() {
    if (this.fuel > 0) this.active = true;
  }

  deactivate() {
    this.active = false;
    this._stopVisuals();
  }

  _stopVisuals() {
    if (this.emitter) this.emitter.stop();
    if (this.flameGraphics) this.flameGraphics.clear();
  }

  update(delta, playerX, playerY, facingAngle, enemyGroup) {
    const dt = delta / 1000;

    if (this.active && this.fuel > 0) {
      this.fuel = Math.max(0, this.fuel - FUEL_DRAIN_RATE * dt);

      const facingDeg = Phaser.Math.RadToDeg(facingAngle);

      // Update particle emitter position and aim direction
      this.emitter.setPosition(playerX, playerY);
      this.emitter.angle = { min: facingDeg - 25, max: facingDeg + 25 };
      if (!this.emitter.emitting) this.emitter.start();

      // Draw cone overlay
      this._drawCone(playerX, playerY, facingAngle);

      // Damage enemies in cone
      enemyGroup.getChildren().forEach(enemy => {
        if (!enemy.active) return;
        if (isInCone(
          { x: playerX, y: playerY },
          facingAngle,
          FLAME_CONE_HALF_ANGLE,
          FLAME_RANGE,
          { x: enemy.x, y: enemy.y }
        )) {
          enemy.takeDamage(FLAME_DPS * dt);
        }
      });

      if (this.fuel <= 0) {
        this.active = false;
        this._stopVisuals();
      }
    } else {
      this.active = false;
      this._stopVisuals();
      this.fuel = Math.min(100, this.fuel + FUEL_RECHARGE_RATE * dt);
    }

    this.eventBus.emit('fuelUpdated', this.fuel);
  }

  _drawCone(x, y, angle) {
    this.flameGraphics.clear();
    this.flameGraphics.fillStyle(0xff6600, 0.18);
    this.flameGraphics.beginPath();
    this.flameGraphics.moveTo(x, y);
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const a = angle - FLAME_CONE_HALF_ANGLE + (i / steps) * FLAME_CONE_HALF_ANGLE * 2;
      this.flameGraphics.lineTo(x + Math.cos(a) * FLAME_RANGE, y + Math.sin(a) * FLAME_RANGE);
    }
    this.flameGraphics.closePath();
    this.flameGraphics.fillPath();
  }

  isActive() { return this.active; }

  reset() {
    this.fuel = 100;
    this.active = false;
    this._stopVisuals();
  }
}
