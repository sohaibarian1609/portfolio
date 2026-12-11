import GameControl from './engine/GameControl.js';
import GameEnvBackground from './engine/GameEnvBackground.js';
import ClickerGame from './engine/ClickerGame.js';

class ChristmasBakery extends ClickerGame {
  get perClick() { return super.perClick + (this.earned >= 6 ? 1 : 0); }
  get perSecond() { return super.perSecond + (this.earned >= 16 ? 2 : 0); }

  drawTargets(ctx) {
    const w = this.gameEnv.innerWidth, h = this.playHeight;
    ctx.save();
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#12394a'); sky.addColorStop(1, '#376c68');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff5d8';
    for (let i = 0; i < 56; i++) {
      const x = ((i * 137.7) % 997) * w / 997;
      const y = ((i * 53 + performance.now() / 95) % h);
      ctx.beginPath(); ctx.arc(x, y, 1 + i % 3, 0, 2 * Math.PI); ctx.fill();
    }
    ctx.textAlign = 'center'; ctx.font = '32px sans-serif';
    ctx.fillText('🎄', w * .1, h - 6); ctx.fillText('🚂', w * .88, h - 6);
    super.drawTargets(ctx); ctx.restore();
  }

  drawPanel(ctx) {
    const w = this.gameEnv.innerWidth;
    ctx.save(); ctx.fillStyle = '#602335'; ctx.fillRect(0, 0, w, 68);
    ctx.fillStyle = '#ffe6ac'; ctx.textAlign = 'left'; ctx.font = 'bold 18px Georgia';
    ctx.fillText('The Christmas Biscuit Shift', 12, 23, w - 24);
    ctx.fillStyle = '#fff'; ctx.font = '14px sans-serif';
    ctx.fillText(this.earned + ' baked · ' + this.points + ' to spend · +' + this.perClick + '/tap · +' + this.perSecond + '/sec', 12, 43, w - 24);
    const hint = this.earned < 6 ? 'Bake 6 to unwrap the candy-cane cutter' : this.earned < 16 ? 'Cutter unlocked! Bake 16 to light the elf oven' : 'Elf oven lit! Bake 30 to send the Christmas train';
    ctx.font = '13px sans-serif'; ctx.fillStyle = '#ffe6ac'; ctx.fillText(hint, 12, 61, w - 24);
    ctx.restore();
  }

  drawBanner(ctx) {
    const w = this.gameEnv.innerWidth, y = this.playHeight / 2;
    ctx.fillStyle = '#7c2235'; ctx.fillRect(0, y - 39, w, 78);
    ctx.textAlign = 'center'; ctx.fillStyle = '#ffe6ac'; ctx.font = 'bold 23px Georgia';
    ctx.fillText('★ Golden Conductor Badge ★', w / 2, y - 2, w - 20);
    ctx.fillStyle = 'white'; ctx.font = '15px sans-serif';
    ctx.fillText('30 Christmas biscuits boxed. All aboard!', w / 2, y + 23, w - 20);
  }
}

class GameLevelClicker {
  static displayName = "The Christmas Biscuit Shift";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#bbf7d0" }
      },
      {
        class: ChristmasBakery,
        data: {
          target: { name: "Cookie", src: path + "/../hacks/cookie-clicker/assets/baseCookie.png" },
          targetCount: 1,
          targetSpeed: 0,
          goalScore: 30,
          winMessage: "Thirty Christmas biscuits boxed! The last train carries a warm treat for every conductor.",
          powerUps: [
            {
              name: "Double biscuit cutter",
              src: path + "/../hacks/cookie-clicker/assets/baseCookie.png",
              cost: 4,
              effect: "per-click",
              amount: 1
            },
            {
              name: "Grandma’s oven",
              src: path + "/../hacks/cookie-clicker/assets/grandma.png",
              cost: 8,
              effect: "auto-click",
              amount: 2
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelClicker];
export { GameControl };
