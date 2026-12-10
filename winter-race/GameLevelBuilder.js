import GameControl from './engine/GameControl.js';
import GameEnvBackground from './engine/GameEnvBackground.js';
import PlayerDriver from './engine/PlayerDriver.js';
import LapRace from './engine/LapRace.js';
import SplineBarrier from './engine/SplineBarrier.js';

class GameLevelRacing {
  static displayName = "My Race";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter Track",
          src: path + "/images/projects/racing-game/Winter_Track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Red Car",
          src: path + "/images/projects/racing-game/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 3, acceleration: 0.3 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-1",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.1742, y: 0.7701 },
            { x: 0.2032, y: 0.7869 },
            { x: 0.2555, y: 0.7713 },
            { x: 0.2942, y: 0.778 },
            { x: 0.3473, y: 0.7713 },
            { x: 0.3867, y: 0.7735 },
            { x: 0.4342, y: 0.7757 },
            { x: 0.4785, y: 0.7735 },
            { x: 0.5195, y: 0.769 },
            { x: 0.563, y: 0.7802 },
            { x: 0.6064, y: 0.7668 },
            { x: 0.6547, y: 0.7757 },
            { x: 0.7046, y: 0.778 },
            { x: 0.7465, y: 0.7802 },
            { x: 0.7924, y: 0.7735 },
            { x: 0.8229, y: 0.7512 },
            { x: 0.8278, y: 0.7311 },
            { x: 0.8318, y: 0.6998 },
            { x: 0.8286, y: 0.6797 },
            { x: 0.8197, y: 0.6708 },
            { x: 0.806, y: 0.6663 },
            { x: 0.7867, y: 0.6597 },
            { x: 0.7674, y: 0.6552 },
            { x: 0.7513, y: 0.6262 },
            { x: 0.7384, y: 0.5882 },
            { x: 0.7433, y: 0.5436 },
            { x: 0.7642, y: 0.5079 },
            { x: 0.7875, y: 0.4922 },
            { x: 0.8036, y: 0.4833 },
            { x: 0.8334, y: 0.4744 },
            { x: 0.86, y: 0.4722 },
            { x: 0.897, y: 0.4811 },
            { x: 0.9292, y: 0.4588 },
            { x: 0.9308, y: 0.4052 },
            { x: 0.897, y: 0.3583 },
            { x: 0.8624, y: 0.298 },
            { x: 0.8262, y: 0.278 },
            { x: 0.7827, y: 0.2757 },
            { x: 0.7207, y: 0.2802 },
            { x: 0.6805, y: 0.2847 },
            { x: 0.6588, y: 0.3137 },
            { x: 0.6314, y: 0.2958 },
            { x: 0.6048, y: 0.2757 },
            { x: 0.5557, y: 0.2757 },
            { x: 0.5179, y: 0.2802 },
            { x: 0.464, y: 0.2869 },
            { x: 0.427, y: 0.2847 },
            { x: 0.3907, y: 0.298 },
            { x: 0.3634, y: 0.307 },
            { x: 0.3352, y: 0.3003 },
            { x: 0.3014, y: 0.2757 },
            { x: 0.2732, y: 0.2422 },
            { x: 0.2362, y: 0.2244 },
            { x: 0.2105, y: 0.2512 },
            { x: 0.1815, y: 0.2847 },
            { x: 0.1429, y: 0.3248 },
            { x: 0.1034, y: 0.3427 },
            { x: 0.0785, y: 0.3829 },
            { x: 0.0857, y: 0.4521 },
            { x: 0.13, y: 0.4454 },
            { x: 0.1646, y: 0.4498 },
            { x: 0.2064, y: 0.4588 },
            { x: 0.2547, y: 0.5079 },
            { x: 0.2692, y: 0.5793 },
            { x: 0.2724, y: 0.653 },
            { x: 0.2402, y: 0.6887 },
            { x: 0.2016, y: 0.7088 },
            { x: 0.1726, y: 0.7199 },
            { x: 0.1662, y: 0.7534 },
            { x: 0.1694, y: 0.7668 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-2",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.1082, y: 0.7735 },
            { x: 0.1147, y: 0.807 },
            { x: 0.1284, y: 0.836 },
            { x: 0.1429, y: 0.8427 },
            { x: 0.1598, y: 0.8516 },
            { x: 0.2129, y: 0.8628 },
            { x: 0.2539, y: 0.865 },
            { x: 0.3038, y: 0.8628 },
            { x: 0.3489, y: 0.8672 },
            { x: 0.3948, y: 0.865 },
            { x: 0.4431, y: 0.8561 },
            { x: 0.4954, y: 0.8583 },
            { x: 0.5469, y: 0.865 },
            { x: 0.5992, y: 0.8628 },
            { x: 0.6724, y: 0.8628 },
            { x: 0.7207, y: 0.865 },
            { x: 0.7714, y: 0.8605 },
            { x: 0.8205, y: 0.8628 },
            { x: 0.8551, y: 0.836 },
            { x: 0.8712, y: 0.7913 },
            { x: 0.8857, y: 0.74 },
            { x: 0.8873, y: 0.682 },
            { x: 0.8632, y: 0.6239 },
            { x: 0.8326, y: 0.6016 },
            { x: 0.8085, y: 0.5927 },
            { x: 0.802, y: 0.5681 },
            { x: 0.8101, y: 0.5614 },
            { x: 0.8423, y: 0.5436 },
            { x: 0.8801, y: 0.557 },
            { x: 0.9276, y: 0.5391 },
            { x: 0.9598, y: 0.5302 },
            { x: 0.9815, y: 0.4922 },
            { x: 0.9903, y: 0.4342 },
            { x: 0.9799, y: 0.3717 },
            { x: 0.9678, y: 0.3204 },
            { x: 0.9686, y: 0.2579 },
            { x: 0.9751, y: 0.2088 },
            { x: 0.9662, y: 0.1686 },
            { x: 0.9501, y: 0.1574 },
            { x: 0.9364, y: 0.1574 },
            { x: 0.93, y: 0.173 },
            { x: 0.9235, y: 0.1954 },
            { x: 0.9171, y: 0.2311 },
            { x: 0.9139, y: 0.2757 },
            { x: 0.8913, y: 0.2355 },
            { x: 0.8455, y: 0.1998 },
            { x: 0.8076, y: 0.1998 },
            { x: 0.7529, y: 0.2043 },
            { x: 0.6982, y: 0.2043 },
            { x: 0.6451, y: 0.211 },
            { x: 0.5984, y: 0.2088 },
            { x: 0.5388, y: 0.211 },
            { x: 0.493, y: 0.211 },
            { x: 0.4439, y: 0.211 },
            { x: 0.3932, y: 0.2222 },
            { x: 0.3449, y: 0.2311 },
            { x: 0.2958, y: 0.1909 },
            { x: 0.2483, y: 0.1619 },
            { x: 0.2056, y: 0.1708 },
            { x: 0.163, y: 0.2021 },
            { x: 0.1219, y: 0.2579 },
            { x: 0.0913, y: 0.2579 },
            { x: 0.0511, y: 0.3025 },
            { x: 0.031, y: 0.394 },
            { x: 0.0326, y: 0.4632 },
            { x: 0.0753, y: 0.5257 },
            { x: 0.1187, y: 0.5413 },
            { x: 0.1734, y: 0.5302 },
            { x: 0.2105, y: 0.5659 },
            { x: 0.2201, y: 0.5972 },
            { x: 0.2008, y: 0.644 },
            { x: 0.1509, y: 0.653 },
            { x: 0.1219, y: 0.6954 },
            { x: 0.1099, y: 0.74 },
            { x: 0.1082, y: 0.778 }
          ]
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 2,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 }
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelRacing];
export { GameControl };
