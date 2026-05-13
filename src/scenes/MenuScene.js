import { GAME_WIDTH, GAME_HEIGHT } from '../constants.js';

export default class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
    this.add.rectangle(GAME_WIDTH / 2, GAME_HEIGHT / 2, GAME_WIDTH, GAME_HEIGHT, 0x1a1010);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 100, 'ARENA BLITZ', {
      fontFamily: 'Fredoka One',
      fontSize: '72px',
      color: '#ff88cc',
      stroke: '#660033',
      strokeThickness: 6,
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20, 'Survive the gladiators!', {
      fontFamily: 'Fredoka One',
      fontSize: '28px',
      color: '#ffcc88',
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 40, 'WASD to move  •  Mouse to aim & shoot\nHold SHIFT/F for Flamethrower', {
      fontFamily: 'Fredoka One',
      fontSize: '20px',
      color: '#aaaaaa',
      align: 'center',
    }).setOrigin(0.5);

    const btn = this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 + 140, '▶  START GAME', {
      fontFamily: 'Fredoka One',
      fontSize: '38px',
      color: '#ffffff',
      backgroundColor: '#cc3366',
      padding: { x: 24, y: 12 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btn.on('pointerover', () => btn.setStyle({ color: '#ffeecc' }));
    btn.on('pointerout',  () => btn.setStyle({ color: '#ffffff' }));
    btn.on('pointerdown', () => {
      this.scene.stop('UIScene');
      this.scene.start('GameScene');
      this.scene.launch('UIScene');
    });
  }
}
