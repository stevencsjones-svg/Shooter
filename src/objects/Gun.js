import Bullet from './Bullet.js';
import { GUN_FIRE_RATE } from '../constants.js';

export default class Gun {
  constructor(scene) {
    this.scene = scene;
    this.lastFired = 0;
    this.bullets = scene.physics.add.group({
      classType: Bullet,
      maxSize: 30,
      runChildUpdate: true,
    });
  }

  fire(x, y, angle, time) {
    if (time - this.lastFired < GUN_FIRE_RATE) return;
    const bullet = this.bullets.get();
    if (!bullet) return;
    bullet.fire(x, y, angle);
    this.lastFired = time;
  }

  getBullets() {
    return this.bullets;
  }
}
