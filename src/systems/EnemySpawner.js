import Enemy from '../objects/Enemy.js';
import { ENEMY_SPAWN_INTERVAL_BASE, ENEMY_SPAWN_INTERVAL_DECREASE, ENEMY_SPAWN_INTERVAL_MIN, ENEMY_MAX_CONCURRENT } from '../constants.js';

export default class EnemySpawner {
  constructor(scene, roundManager, arena) {
    this.scene = scene;
    this.roundManager = roundManager;
    this.arena = arena;
    this.lastSpawn = 0;
    this.spawnInterval = ENEMY_SPAWN_INTERVAL_BASE;
    this.round = 1;

    this.enemyGroup = scene.physics.add.group({
      classType: Enemy,
      maxSize: 40,
      runChildUpdate: true,
    });
  }

  setRound(round) {
    this.round = round;
    this.spawnInterval = Math.max(
      ENEMY_SPAWN_INTERVAL_MIN,
      ENEMY_SPAWN_INTERVAL_BASE - ENEMY_SPAWN_INTERVAL_DECREASE * (round - 1)
    );
  }

  update(time) {
    const active = this.enemyGroup.countActive(true);
    if (active >= ENEMY_MAX_CONCURRENT) return;
    if (time - this.lastSpawn < this.spawnInterval) return;

    const pt = this.arena.getRandomSpawnPoint();
    const enemy = this.enemyGroup.get(pt.x, pt.y);
    if (!enemy) return;

    enemy.init(this.round, this.roundManager, () => {});
    this.lastSpawn = time;
  }

  killAll() {
    this.enemyGroup.getChildren().forEach(e => {
      if (e.active) {
        e.setActive(false);
        e.setVisible(false);
        if (e.body) e.body.reset(e.x, e.y);
      }
    });
  }

  getGroup() {
    return this.enemyGroup;
  }
}
