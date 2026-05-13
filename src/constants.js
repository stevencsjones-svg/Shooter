export const GAME_WIDTH = 900;
export const GAME_HEIGHT = 700;

export const PLAYER_SPEED = 220;
export const PLAYER_HEALTH = 1;

export const BULLET_SPEED = 600;
export const BULLET_LIFESPAN = 800;
export const GUN_FIRE_RATE = 150;

export const FLAME_CONE_HALF_ANGLE = Math.PI / 4; // 45 degrees
export const FLAME_RANGE = 200;
export const FLAME_DPS = 80;
export const FUEL_DRAIN_RATE = 35;  // per second
export const FUEL_RECHARGE_RATE = 20; // per second

export const ENEMY_BASE_SPEED = 90;
export const ENEMY_SPEED_SCALE_PER_ROUND = 0.05;
export const ENEMY_MAX_SPEED_MULTIPLIER = 2.0;
export const ENEMY_HEALTH = 1;
export const ENEMY_SPAWN_INTERVAL_BASE = 1800; // ms
export const ENEMY_SPAWN_INTERVAL_DECREASE = 200; // ms per round
export const ENEMY_SPAWN_INTERVAL_MIN = 400; // ms
export const ENEMY_MAX_CONCURRENT = 15;

export const KILLS_REQUIRED_BASE = 20;

// Arena shapes per round (cycles after last entry)
export const ARENA_SHAPES = ['circle', 'square', 'hexagon', 'triangle', 'octagon', 'pentagon', 'diamond'];

export const ARENA_RADIUS = 300;
export const ARENA_CENTER_X = GAME_WIDTH / 2;
export const ARENA_CENTER_Y = GAME_HEIGHT / 2;

export const COLORS = {
  floor: 0x4a4040,
  floorStroke: 0x2a2020,
  wall: 0x888888,
  player: 0xff88cc,
  playerGun: 0x333333,
  enemy: 0xc8a060,
  enemyHead: 0xa07840,
  enemyHelmet: 0xcc4400,
  bullet: 0xffee44,
  fuelBarBg: 0x333333,
  fuelBarFg: 0xff6600,
  fuelBarLow: 0xff0000,
  hud: 0xffffff,
};
