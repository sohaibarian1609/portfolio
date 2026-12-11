import GameControl from './engine/GameControl.js';
import GameEnvBackground from './engine/GameEnvBackground.js';
import Barrier from './engine/Barrier.js';
import PlayerPlatformer from './engine/PlayerPlatformer.js';
import PlatformChallenge from './engine/PlatformChallenge.js';

// Snowfall Cookie Dash: jump through the snow shelves from below.
class Noel extends PlayerPlatformer {
  constructor(data,env){super(data,env);this.canvas.style.filter='brightness(1.8) drop-shadow(0 0 3px white)'}
  handleKeyDown(event){
    if(event.code==='KeyR' && !event.repeat && !event.target.closest('textarea,input,select,[contenteditable=true]')){
      const level=this.gameEnv.gameObjects.find(o=>o instanceof CookieDash);
      if(level && level.startPositions.has(this)){
        level.sendToStart(this);level.hasWon=false;level.hits=0;level.messageFrames=0;level.bursts=[];level.patrolPhase=0;
        level.coins.forEach(o=>o.collected=false);this.pressedKeys={};return;
      }
    }
    super.handleKeyDown(event);
  }
  updateVelocity(){
    if(this.gameEnv?.gameObjects?.some(o=>o.hasWon))this.pressedKeys={};
    this.xVelocity=this.gameEnv.innerWidth*.0043;
    this.jumpVelocity=this.gameEnv.innerHeight*.022;
    this.gravityAcceleration=this.gameEnv.innerHeight*.0008;
    super.updateVelocity();
  }
  collisionChecks(){
    let foot=this.position.y+this.height*.96, x=this.position.x+this.width/2;
    if(this.verticalVelocity>0)return;
    for(const b of this.gameEnv.gameObjects){
      if(b instanceof Barrier && x>b.x-this.width*.13 && x<b.x+b.width+this.width*.13 && foot>=b.y-.1 && foot+this.verticalVelocity<=b.y+1){
        this.position.y=b.y-this.height*.96;this.land();break;
      }
    }
  }
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function pill(c,x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
class CookieDash extends PlatformChallenge {
  constructor(data,env){
    super(data,env);this.bursts=[];
    this.coins.forEach((o,i)=>{o.image=null;o.size=.058;o.pixels={width:1,height:1};if(!i)o.x=.115});
    this.enemies.forEach((o,i)=>{if(i===1){o.size=.16;o.y=.85}o.patrol=[.042,.045,.090,.042][i];o.phase=i*2.1;o.speed=[1.3,.9,1.15,1][i]});
  }
  enemyX(o){return o.x+o.patrol*Math.sin(this.patrolPhase*o.speed+o.phase)}
  checkPlayers(){
    let old=this.coins.filter(o=>!o.collected);super.checkPlayers();
    for(const player of this.getPlayers())player.canvas.style.opacity=this.hasWon?0:1;
    for(let o of old)if(o.collected)this.bursts.push({x:o.x,y:o.y,t:this.patrolPhase});
  }
  sendToStart(p){super.sendToStart(p);this.showMessage('Snowed in! You kept your cookies.');this.messageFrames=55}
  draw(){
    let c=this.gameEnv.ctx;if(!c)return;
    let W=this.gameEnv.innerWidth,H=this.gameEnv.innerHeight,t=this.patrolPhase;
    c.save();c.scale(W/1243,H/448);
    for(let i=0;i<85;i++)dot(c,(i*149+13*Math.sin(t+i)+20)%1243,(i*71+t*(12+i%19))%448,1+i%3*.45,'#ffffffaa');
    for(let b of this.gameEnv.gameObjects){if(!(b instanceof Barrier))continue;
      let x=b.x/W*1243,y=b.y/H*448,w=b.width/W*1243,h=b.height/H*448;
      pill(c,x,y,w,h,6,'#0c3552');pill(c,x,y,w,h-4,5,'#2483a3');pill(c,x,y,w,9,5,'#b9efff');pill(c,x,y-2,w,7,4,'#fff');
      for(let i=12;i<w-4;i+=23)dot(c,x+i,y+12,3,['#ff7371','#ffe185','#64ffd5'][Math.floor(i/23)%3]);
    }
    for(let [i,o] of this.coins.entries())if(!o.collected){let x=o.x*1243,y=o.y*448+2*Math.sin(t*3+i);
      c.save();c.translate(x,y);c.rotate(.2*Math.sin(t+i));c.shadowBlur=15;c.shadowColor='#ffda56';dot(c,0,1,14,'#62321e');c.shadowBlur=0;dot(c,0,-1,13,'#d97d30');dot(c,0,-3,11.8,'#ffcf70');
      for(let [a,b] of [[-6,-7],[4,-9],[7,0],[-2,-1],[-7,4],[2,6]])dot(c,a,b,2.2,'#67351f');c.restore();
    }
    this.bursts=this.bursts.filter(v=>t-v.t<.6);for(let v of this.bursts){let d=t-v.t;c.globalAlpha=1-d/.6;for(let i=0;i<9;i++)dot(c,v.x*1243+60*d*Math.cos(i*7),v.y*448+60*d*Math.sin(i*7)-28*d,3,'#ffe489')}
    c.restore();super.draw();
  }
  drawPanel(c){let W=this.gameEnv.innerWidth,H=this.gameEnv.innerHeight;c.save();c.scale(W/1243,H/448);
    c.textAlign='center';c.font='bold 18px system-ui';
    for(let [x,w,s,col] of [[18,322,'COOKIES   '+this.coinsCollected+' / 10     •     HITS   '+this.hits,'#ffdf8a'],[462,319,'SNOWFALL COOKIE DASH','#fff'],[880,345,'A/D  Move    W  Jump    R  Retry','#c4fbff']]){pill(c,x,13,w,40,13,'#071e42ec');c.fillStyle=col;c.fillText(s,x+w/2,40)}
    c.restore();
  }
  drawBanner(c,msg){let W=this.gameEnv.innerWidth,H=this.gameEnv.innerHeight;c.save();c.scale(W/1243,H/448);c.textAlign='center';
    if(this.hasWon){pill(c,352,140,539,150,20,'#072343f7');c.fillStyle='#ffdc78';c.font='bold 33px system-ui';c.fillText('Christmas saved!',621,198);c.fillStyle='white';c.font='bold 18px system-ui';c.fillText('10 cookies for Santa   •   '+(this.hits?this.hits+' hits':'Perfect run!'),621,237);c.font='15px system-ui';c.fillText('Press R to play again',621,266)}
    else{pill(c,417,65,409,35,12,'#992f43');c.fillStyle='white';c.font='bold 16px system-ui';c.fillText(msg,621,88)}c.restore();
  }
}

class GameLevelPlatform {
  static displayName = "Snowfall Cookie Dash";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Winter", src: path + "/images/platformer/backgrounds/winter.png" }
      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, visible: false }
      },
      {
        class: Barrier,
        data: {
          id: "platform-1",
          x: 0.135,
          y: 0.69,
          width: 0.17,
          height: 0.043,
          color: "rgba(120, 72, 32, 0.9)",
          visible: false
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-2",
          x: 0.395,
          y: 0.57,
          width: 0.21,
          height: 0.043,
          color: "rgba(120, 72, 32, 0.9)",
          visible: false
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-3",
          x: 0.695,
          y: 0.69,
          width: 0.17,
          height: 0.043,
          color: "rgba(120, 72, 32, 0.9)",
          visible: false
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-4",
          x: 0.21,
          y: 0.435,
          width: 0.15,
          height: 0.043,
          color: "rgba(120, 72, 32, 0.9)",
          visible: false
        }
      },
      {
        class: Barrier,
        data: {
          id: "platform-5",
          x: 0.64,
          y: 0.435,
          width: 0.15,
          height: 0.043,
          color: "rgba(120, 72, 32, 0.9)",
          visible: false
        }
      },
      {
        class: Noel,
        data: {
          id: "player",
          name: "Noel",
          src: path + "/images/platformer/sprites/knight.png",
          SCALE_FACTOR: 6.8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 20,
          INIT_POSITION: { x: 0.018, y: 0.78 },
          pixels: { width: 3072, height: 1024 },
          orientation: { rows: 8, columns: 24 },
          down: { row: 0, start: 0, columns: 23 },
          left: { row: 7, start: 0, columns: 20 },
          right: { row: 6, start: 0, columns: 20 },
          hitbox: { widthPercentage: 0.56, heightPercentage: 0.35 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.32,
          jumpVelocity: 9
        }
      },
      {
        class: CookieDash,
        data: {
          coins: [
            {
              src: null,
              x: 0.095,
              y: 0.86,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: null,
              x: 0.2,
              y: 0.63,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: null,
              x: 0.33,
              y: 0.86,
              pixels: { width: 225, height: 225 },
              size: 0.06
            },
            {
              src: null,
              x: 0.285,
              y: 0.375,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.43,
              y: 0.51,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.57,
              y: 0.51,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.715,
              y: 0.375,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.67,
              y: 0.86,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.8,
              y: 0.63,
              pixels: { width: 400, height: 300 },
              size: 0.06
            },
            {
              src: null,
              x: 0.94,
              y: 0.86,
              pixels: { width: 400, height: 300 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/platformer/sprites/snowman.png",
              x: 0.235,
              y: 0.865,
              pixels: { width: 308, height: 327 },
              name: "Frostbite",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/platformer/sprites/penguin.png",
              x: 0.515,
              y: 0.865,
              pixels: { width: 308, height: 327 },
              name: "Pepper",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/platformer/sprites/owl.png",
              x: 0.52,
              y: 0.375,
              pixels: { width: 499, height: 500 },
              name: "Hoot",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/platformer/sprites/snowman.png",
              x: 0.815,
              y: 0.865,
              pixels: { width: 308, height: 327 },
              name: "Snowball",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}

export const gameLevelClasses = [GameLevelPlatform];
export { GameControl };
