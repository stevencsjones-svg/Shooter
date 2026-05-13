import { ENEMY_BASE_SPEED, ENEMY_SPEED_SCALE_PER_ROUND, ENEMY_MAX_SPEED_MULTIPLIER, ENEMY_HEALTH } from '../constants.js';

export default class Enemy extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y) {
    super(scene, x, y, 'enemy');
    this.hp = ENEMY_HEALTH;
    this.baseSpeed = ENEMY_BASE_SPEED;
    this.roundManager = null;
    this.onDieCallback = null;
  }

  init(round, roundManager, onDie) {
    this.hp = ENEMY_HEALTH;
    this.roundManager = roundManager;
    this.onDieCallback = onDie;
    const mult = Math.min(1 + ENEMY_SPEED_SCALE_PER_ROUND * (round - 1), ENEMY_MAX_SPEED_MULTIPLIER);
    this.speed = this.baseSpeed * mult;
    this.setActive(true);
    this.setVisible(true);
    this.setAlpha(1);
    this.setScale(1);
    this.clearTint();
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    if (!this.active) return;

    const target = this.scene.player;
    if (!target || !target.alive) return;

    const dx = target.sprite.x - this.x;
    const dy = target.sprite.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist > 0) {
      this.setVelocity((dx / dist) * this.speed, (dy / dist) * this.speed);
      this.setRotation(Math.atan2(dy, dx) - Math.PI / 2);
    }
  }

  takeDamage(amount) {
    if (!this.active) return;
    this.hp -= amount;
    this.setTint(0xff4444);
    this.scene.time.delayedCall(80, () => { if (this.active) this.clearTint(); });
    if (this.hp <= 0) this._die();
  }

  _die() {
    this.setActive(false);
    this.setVelocity(0, 0);
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      scaleX: 1.5,
      scaleY: 1.5,
      duration: 200,
      onComplete: () => {
        this.setVisible(false);
        if (this.roundManager) this.roundManager.registerKill();
        if (this.onDieCallback) this.onDieCallback(this);
      }
    });
  }
}
