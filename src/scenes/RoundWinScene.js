import { GAME_WIDTH, GAME_HEIGHT } from '../constants.js';

export default class RoundWinScene extends Phaser.Scene {
  constructor() { super('RoundWinScene'); }

  init(data) {
    this.completedRound = data.round;
    this.nextShape = data.nextShape;
    this.kills = data.kills;
  }

  create() {
    // Dark overlay
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x000000, 0.7);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 130, `Round ${this.completedRound} Complete!`, {
      fontFamily: 'Fredoka One', fontSize: '54px', color: '#ffcc44',
      stroke: '#884400', strokeThickness: 6,
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 60, `You eliminated ${this.kills} gladiators!`, {
      fontFamily: 'Fredoka One', fontSize: '28px', color: '#ffffff',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2, `Next arena: ${this.nextShape.toUpperCase()}`, {
      fontFamily: 'Fredoka One', fontSize: '24px', color: '#88ccff',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 40, `Kill target: ${20 + this.completedRound}`, {
      fontFamily: 'Fredoka One', fontSize: '22px', color: '#ffaa88',
    }).setOrigin(0.5);

    const btn = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 120, '▶  NEXT ROUND', {
      fontFamily: 'Fredoka One', fontSize: '36px', color: '#ffffff',
      backgroundColor: '#226622', padding: { x: 24, y: 12 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btn.on('pointerover', () => btn.setStyle({ color: '#aaffaa' }));
    btn.on('pointerout',  () => btn.setStyle({ color: '#ffffff' }));
    btn.on('pointerdown', () => {
      this.scene.stop();
      this.scene.get('GameScene').startNextRound();
    });
  }
}
