import { COLORS } from '../constants.js';

export function generateTextures(scene) {
  // Player: pink circle (head) + dark nub (gun) pointing right
  const pg = scene.make.graphics({ x: 0, y: 0, add: false });
  pg.fillStyle(COLORS.player);
  pg.fillCircle(24, 24, 14);
  pg.fillStyle(COLORS.playerGun);
  pg.fillCircle(36, 24, 6);
  // Hair blobs
  pg.fillStyle(0xff55aa);
  pg.fillEllipse(18, 12, 10, 7);
  pg.fillEllipse(30, 12, 10, 7);
  pg.generateTexture('player', 48, 48);
  pg.destroy();

  // Enemy: tan body rect + head circle + orange helmet arc
  const eg = scene.make.graphics({ x: 0, y: 0, add: false });
  eg.fillStyle(COLORS.enemy);
  eg.fillRect(6, 16, 20, 22);
  eg.fillStyle(COLORS.enemyHead);
  eg.fillCircle(16, 14, 12);
  eg.fillStyle(COLORS.enemyHelmet);
  eg.slice(16, 14, 12, Math.PI, Math.PI * 2);
  eg.fillPath();
  eg.generateTexture('enemy', 32, 40);
  eg.destroy();

  // Bullet: small yellow circle
  const bg = scene.make.graphics({ x: 0, y: 0, add: false });
  bg.fillStyle(COLORS.bullet);
  bg.fillCircle(4, 4, 4);
  bg.generateTexture('bullet', 8, 8);
  bg.destroy();

  // Flame particle: orange circle
  const fg = scene.make.graphics({ x: 0, y: 0, add: false });
  fg.fillStyle(0xff6600);
  fg.fillCircle(6, 6, 6);
  fg.generateTexture('flame', 12, 12);
  fg.destroy();
}
