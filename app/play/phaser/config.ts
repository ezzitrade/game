import Phaser from 'phaser';
import { MainScene } from './scenes/MainScene';

export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

export const phaserConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#020617',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [MainScene],
};
