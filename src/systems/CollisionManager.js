export default class CollisionManager {
  constructor(scene, player, spawner) {
    this.scene = scene;
    this._setup(player, spawner);
  }

  _setup(player, spawner) {
    const ph = this.scene.physics;
    const bulletGroup = player.getBullets();
    const enemyGroup = spawner.getGroup();
    const playerSprite = player.getSprite();

    // Bullets hit enemies
    ph.add.overlap(bulletGroup, enemyGroup, (bullet, enemy) => {
      bullet.setActive(false);
      bullet.setVisible(false);
      enemy.takeDamage(1);
    });

    // Enemies touch player
    ph.add.overlap(playerSprite, enemyGroup, () => {
      if (player.alive) player.die();
    });
  }
}
