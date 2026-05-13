import { GAME_WIDTH, GAME_HEIGHT } from '../constants.js';

export default class UIScene extends Phaser.Scene {
  constructor() { super({ key: 'UIScene', active: false }); }

  create() {
    this.cameras.main.setBackgroundColor('rgba(0,0,0,0)');

    // Kill counter
    this.killText = this.add.text(20, 20, 'Kills: 0 / 20', {
      fontFamily: 'Fredoka One', fontSize: '26px', color: '#ffffff',
      stroke: '#000000', strokeThickness: 4,
    });

    // Round indicator
    this.roundText = this.add.text(GAME_WIDTH / 2, 20, 'Round 1', {
      fontFamily: 'Fredoka One', fontSize: '26px', color: '#ffcc88',
      stroke: '#000000', strokeThickness: 4,
    }).setOrigin(0.5, 0);

    // Fuel bar label
    this.add.text(GAME_WIDTH - 170, 18, 'FUEL', {
      fontFamily: 'Fredoka One', fontSize: '18px', color: '#ff9900',
      stroke: '#000000', strokeThickness: 3,
    });

    // Fuel bar background
    this.add.rectangle(GAME_WIDTH - 85, 46, 152, 18, 0x333333).setOrigin(0.5, 0.5);
    // Fuel bar foreground (anchor at left edge)
    this.fuelBar = this.add.rectangle(GAME_WIDTH - 160, 46, 150, 14, 0xff6600).setOrigin(0, 0.5);

    // Weapon mode indicator
    this.weaponText = this.add.text(20, GAME_HEIGHT - 50, 'GUN', {
      fontFamily: 'Fredoka One', fontSize: '22px', color: '#ffff88',
      stroke: '#000000', strokeThickness: 3,
    });

    this._bindWhenReady();
  }

  _bindWhenReady() {
    const gameScene = this.scene.get('GameScene');
    const tryBind = () => {
      if (gameScene.eventBus) {
        this._bindEvents(gameScene.eventBus);
      } else {
        gameScene.events.once('create', () => this._bindEvents(gameScene.eventBus));
      }
    };
    tryBind();
  }

  _bindEvents(bus) {
    bus.on('killCountUpdated', (kills, required) => {
      this.killText.setText(`Kills: ${kills} / ${required}`);
    });
    bus.on('roundChanged', (round) => {
      this.roundText.setText(`Round ${round}`);
    });
    bus.on('fuelUpdated', (fuel) => {
      const w = Math.max(0, (fuel / 100) * 150);
      this.fuelBar.setSize(w, 14);
      this.fuelBar.setFillStyle(fuel < 20 ? 0xff0000 : 0xff6600);
    });
    bus.on('weaponChanged', (weapon) => {
      this.weaponText.setText(weapon === 'flamethrower' ? 'FLAME' : 'GUN');
      this.weaponText.setColor(weapon === 'flamethrower' ? '#ff6600' : '#ffff88');
    });
  }
}
