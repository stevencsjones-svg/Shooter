import Gun from './Gun.js';
import Flamethrower from './Flamethrower.js';
import { PLAYER_SPEED, ARENA_CENTER_X, ARENA_CENTER_Y } from '../constants.js';

export default class Player {
  constructor(scene, eventBus) {
    this.scene = scene;
    this.eventBus = eventBus;
    this.alive = true;
    this.facingAngle = 0;

    this.sprite = scene.physics.add.image(ARENA_CENTER_X, ARENA_CENTER_Y, 'player');
    this.sprite.setCollideWorldBounds(false);
    this.sprite.setDepth(10);
    this.sprite.setOrigin(0.5, 0.5);

    this.gun = new Gun(scene);
    this.flamethrower = new Flamethrower(scene, eventBus);

    this.cursors = scene.input.keyboard.addKeys({
      up:    Phaser.Input.Keyboard.KeyCodes.W,
      down:  Phaser.Input.Keyboard.KeyCodes.S,
      left:  Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });
    this.flameKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    this.flameKeyF = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
  }

  update(time, delta, pointer, enemyGroup) {
    if (!this.alive) return;

    const { up, down, left, right } = this.cursors;
    let vx = 0, vy = 0;
    if (left.isDown)  vx -= PLAYER_SPEED;
    if (right.isDown) vx += PLAYER_SPEED;
    if (up.isDown)    vy -= PLAYER_SPEED;
    if (down.isDown)  vy += PLAYER_SPEED;

    // Normalize diagonal movement
    if (vx !== 0 && vy !== 0) {
      vx *= 0.707;
      vy *= 0.707;
    }
    this.sprite.setVelocity(vx, vy);

    // Aim toward mouse
    const worldPt = pointer;
    this.facingAngle = Phaser.Math.Angle.Between(this.sprite.x, this.sprite.y, worldPt.worldX, worldPt.worldY);
    this.sprite.setRotation(this.facingAngle - Math.PI / 2);

    // Weapons
    const useFlame = this.flameKey.isDown || this.flameKeyF.isDown;
    if (useFlame) {
      this.flamethrower.activate();
    } else {
      this.flamethrower.deactivate();
    }
    this.flamethrower.update(delta, this.sprite.x, this.sprite.y, this.facingAngle, enemyGroup);

    if (!useFlame && pointer.isDown) {
      this.gun.fire(this.sprite.x, this.sprite.y, this.facingAngle, time);
    }

    this.eventBus.emit('weaponChanged', useFlame ? 'flamethrower' : 'gun');
  }

  die() {
    this.alive = false;
    this.sprite.setVelocity(0, 0);
    this.scene.tweens.add({
      targets: this.sprite,
      alpha: 0,
      duration: 400,
      onComplete: () => {
        this.eventBus.emit('playerDead');
      }
    });
  }

  reset() {
    this.alive = true;
    this.sprite.setPosition(ARENA_CENTER_X, ARENA_CENTER_Y);
    this.sprite.setAlpha(1);
    this.flamethrower.reset();
  }

  getSprite() { return this.sprite; }
  getBullets() { return this.gun.getBullets(); }
  getGun() { return this.gun; }
  getFlamethrower() { return this.flamethrower; }
}
