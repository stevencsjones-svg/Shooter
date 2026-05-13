import { BULLET_SPEED, BULLET_LIFESPAN } from '../constants.js';

export default class Bullet extends Phaser.Physics.Arcade.Image {
  constructor(scene, x, y) {
    super(scene, x, y, 'bullet');
    this.born = 0;
  }

  fire(x, y, angle) {
    this.body.reset(x, y);
    this.setActive(true);
    this.setVisible(true);
    this.setRotation(angle);
    this.born = 0;
    const vx = Math.cos(angle) * BULLET_SPEED;
    const vy = Math.sin(angle) * BULLET_SPEED;
    this.setVelocity(vx, vy);
  }

  preUpdate(time, delta) {
    super.preUpdate(time, delta);
    this.born += delta;
    if (this.born > BULLET_LIFESPAN) {
      this.setActive(false);
      this.setVisible(false);
    }
  }
}
