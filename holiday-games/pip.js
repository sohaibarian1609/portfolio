import GameControl from './engine/GameControl.js';
import GameEnvBackground from './engine/GameEnvBackground.js';
import Player from './engine/Player.js';
import Npc from './engine/Npc.js';


class GameLevelBuilder {
  static displayName = "Pip’s First Christmas • A Signal from Earth";

  constructor(gameEnv) {
    const path = gameEnv.path;
    const backgroundData = {
      name: "Alien Planet",
      src: path + "/images/projects/gamebuilder/bg/alien_planet.jpg"
    };
    const playerData = {
      id: "pip",
      src: path + "/images/projects/gamebuilder/sprites/slime.png",
      SCALE_FACTOR: 5,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.12, y: 0.74 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 1, start: 0, columns: 3, rotate: Math.PI / 16 },
      downLeft: { row: 2, start: 0, columns: 3, rotate: -Math.PI / 16 },
      right: { row: 1, start: 0, columns: 3 },
      left: { row: 2, start: 0, columns: 3 },
      up: { row: 3, start: 0, columns: 3 },
      upRight: { row: 1, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upLeft: { row: 2, start: 0, columns: 3, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-1_holly",
      greeting: "Pip: A tree on my moon? Holly: I’m Princess Holly from Earth. Christmas began as a celebration of the birth of Jesus. Our tree needs a star! Ask the pilot for one.",
      src: path + "/images/projects/gamebuilder/sprites/fidelitygirl.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.26, y: 0.74 },
      orientation: { rows: 1, columns: 1 },
      down: { row: 0, start: 0, columns: 1 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData2 = {
      id: "npc-2_pilot",
      greeting: "Pip: Is Santa a pilot? Pilot: He flies his sleigh! His story grew from legends of Saint Nicholas, a bishop who gave gifts in secret. Check the ship for a gift!",
      src: path + "/images/projects/gamebuilder/sprites/astro.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.51, y: 0.71 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };
    const npcData3 = {
      id: "npc-3_ship",
      greeting: "Ship: A gift for Pip. One star from Earth! Pip: I know who needs it! Pip slips the star onto Holly’s tree in secret. Holly: Merry Christmas, my little Santa!",
      src: path + "/images/projects/gamebuilder/sprites/ufos.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.79, y: 0.74 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };



    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 },
      { class: Npc, data: npcData3 }
    ];
  }
}

export const gameLevelClasses = [GameLevelBuilder];
export { GameControl };
