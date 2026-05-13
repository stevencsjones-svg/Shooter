import Arena from '../systems/Arena.js';
import RoundManager from '../systems/RoundManager.js';
import EnemySpawner from '../systems/EnemySpawner.js';
import CollisionManager from '../systems/CollisionManager.js';
import Player from '../objects/Player.js';

export default class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  create() {
    this.eventBus = new Phaser.Events.EventEmitter();
    this.roundManager = new RoundManager(this.eventBus);

    this.arena = new Arena(this);
    this.arena.build(1);

    this.player = new Player(this, this.eventBus);

    this.spawner = new EnemySpawner(this, this.roundManager, this.arena);
    this.spawner.setRound(1);

    this.collisions = new CollisionManager(this, this.player, this.spawner);

    this._bindEvents();

    // Signal UIScene that we're ready
    this.events.emit('create');
    this.eventBus.emit('roundChanged', 1);
    this.eventBus.emit('killCountUpdated', 0, 20);
    this.eventBus.emit('fuelUpdated', 100);
  }

  _bindEvents() {
    this.eventBus.on('roundWin', (round) => {
      this.spawner.killAll();
      const nextShape = this.arena.getNextShapeName(round);
      this.scene.launch('RoundWinScene', {
        round,
        nextShape,
        kills: this.roundManager.killsRequired,
      });
    });

    this.eventBus.on('playerDead', () => {
      this.scene.launch('GameOverScene', { round: this.roundManager.round });
    });
  }

  startNextRound() {
    this.roundManager.nextRound();
    const round = this.roundManager.round;
    this.arena.build(round);
    this.player.reset();
    this.spawner.setRound(round);
    this.spawner.lastSpawn = 0;
  }

  update(time, delta) {
    const pointer = this.input.activePointer;
    this.player.update(time, delta, pointer, this.spawner.getGroup());


    this.spawner.update(time);

    // Enforce arena boundary for player
    if (this.player.alive) {
      this.arena.enforceBoundary(this.player.getSprite(), 18);
    }

    // Enforce arena boundary for enemies
    this.spawner.getGroup().getChildren().forEach(enemy => {
      if (enemy.active) this.arena.enforceBoundary(enemy, 16);
    });
  }
}
