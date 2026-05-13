import { generateTextures } from '../utils/DrawUtils.js';

export default class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  create() {
    generateTextures(this);
    this.scene.start('MenuScene');
  }
}
