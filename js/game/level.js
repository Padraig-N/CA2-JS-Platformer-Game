import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Background from "./background.js"
import Enemy from "./enemy.js"
import Enemy2 from "./enemy2.js"
import Collectible from "./collectible.js"
import PowerUp from "./PowerUp.js"
import HealthBar from "./healthBar.js"
import PlayerUI from "./PlayerUI.js"
import {Images,Decorations} from "../engine/resources.js"
import Decoration from "./Decorations.js";
import Button from "./Button.js";
import Checkpoint from "./Checkpoint.js";

class Level extends Game
{
    constructor(canvas)
    {
        
        super(canvas);
          let canvasHeight = this.canvas.height;
          
        let backgrounds = [
            new Background(0,0,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(0,canvasHeight-1787,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(1202, canvasHeight-894,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(1202, canvasHeight-1787,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(2405, canvasHeight-1787,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(2405, canvasHeight-894,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(3720, canvasHeight-894,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(3720, canvasHeight-1787,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(5035, canvasHeight-894,this.canvas.width,this.canvas.height,'black',Images.background,false),
            new Background(5035, canvasHeight-1787,this.canvas.width,this.canvas.height,'black',Images.background,false),
            
              
              
              
              
        ];
          
          for(const b of backgrounds)
        {
            this.addGameObject(b);
        }
        
        this.player = new Player(10, canvasHeight-200, Images.player, canvasHeight);
        //this.player = new Player(3200, canvasHeight-400, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner= new Confiner(0, -650, 7000, canvasHeight+650);
        this.camera.minY=0;
        
        
        let platforms = [
            new Platform(0, canvasHeight-40, 500, 32, 'green', Images.tile),
            new Platform(600, canvasHeight-40, 200, 32, 'green', Images.tile),
            new Platform(0, canvasHeight-200, 300, 32, 'green', Images.tile),
            new Platform(900, canvasHeight-40, 300, 32, 'green', Images.tile),
            new Platform(1300, canvasHeight-40, 300, 32, 'green', Images.tile),
            //floating platforms
            new Platform(1700, canvasHeight-60, 150, 32, 'green', Images.platform,false),
            new Platform(1700, canvasHeight-300, 150, 32, 'green', Images.platform,false),
            new Platform(1700, canvasHeight-500, 150, 32, 'green', Images.platform,false),
            new Platform(1500, canvasHeight-170, 150, 32, 'green', Images.platform,false),
            new Platform(1500, canvasHeight-400, 150, 32, 'green', Images.platform,false),
            new Platform(2300, canvasHeight-700, 150, 32, 'green', Images.platform,false),
            //
            new Platform(1850, canvasHeight-550, 800, 32, 'green', Images.tile),
            //pillars
            new Platform(2660, canvasHeight-480, 25, 110, 'green', Images.pillar,false),
            new Platform(2745, canvasHeight-400, 25, 110, 'green', Images.pillar,false),
            new Platform(2850, canvasHeight-300, 25, 110, 'green', Images.pillar,false),
            new Platform(3000, canvasHeight-170, 25, 110, 'green', Images.pillar,false),
            new Platform(2800, canvasHeight-50, 25, 110, 'green', Images.pillar,false),
            //
            new Platform(2700, canvasHeight-750, 700, 32, 'green', Images.tile),
            new Platform(750, canvasHeight-400, 500, 32, 'green', Images.tile2),
            new Platform(3300, canvasHeight-170, 500, 32, 'green', Images.tile2),
            new Platform(3950, canvasHeight-160, 80, 80, 'green', Images.cube),
            new Platform(4150, canvasHeight-220, 80, 80, 'green', Images.cube),
            new Platform(4350, canvasHeight-280, 80, 80, 'green', Images.cube),
            new Platform(4600, canvasHeight-290, 500, 32, 'green', Images.tile2),
        ];
        
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        
        let decorations = [
            //new Decoration(4450, this.canvas.height-510, 200, 290, Decorations.chamber),
           //new Decoration(4390, this.canvas.height-300, 50, 70, Decorations.pc),
            new Decoration(4850, this.canvas.height-580, 200, 290, Decorations.chamber),
            new Decoration(3700, this.canvas.height-800, 400, 90, Decorations.window2),
            new Decoration(4790, this.canvas.height-360, 50, 70, Decorations.pc),
            new Decoration(90, this.canvas.height-600, 300, 90, Decorations.window1),
            new Decoration(760, this.canvas.height-520, 150, 120, Decorations.door),
            new Decoration(900, this.canvas.height-800, 400, 90, Decorations.window2),
            new Decoration(1100, this.canvas.height-470, 40, 70, Decorations.locker),
            new Decoration(1140, this.canvas.height-470, 40, 70, Decorations.locker),
            new Decoration(2150, this.canvas.height-900, 400, 90, Decorations.window2),
            new Decoration(1890, this.canvas.height-590, 40, 40, Decorations.chest),
            new Decoration(1945, this.canvas.height-590, 40, 40, Decorations.chest),
            new Decoration(2000, this.canvas.height-590, 40, 40, Decorations.chest),
            new Decoration(1920, this.canvas.height-630, 40, 40, Decorations.chest),
            new Decoration(1980, this.canvas.height-630, 40, 40, Decorations.chest),
            new Decoration(2500, this.canvas.height-620, 40, 70, Decorations.locker),
            new Decoration(2540, this.canvas.height-620, 40, 70, Decorations.locker),
            new Decoration(2580, this.canvas.height-620, 40, 70, Decorations.locker),
            
            new Decoration(2750, this.canvas.height-870, 150, 120, Decorations.door),
            new Decoration(3200, this.canvas.height-870, 150, 120, Decorations.door),
        ];
        for(const d of decorations)
        {
          
            this.addGameObject(d);
        }
        
        let collectibles = [
            new Collectible(50, this.canvas.height-80, 60,60, 'yellow', Images.collectible),
            new Collectible(2100, this.canvas.height-590, 60,60, 'yellow', Images.collectible),
            new Collectible(950, this.canvas.height-440, 60,60, 'yellow', Images.collectible),
            new Collectible(2785, this.canvas.height-95, 60,60, 'yellow', Images.collectible),   
            new Collectible(3050, this.canvas.height-790, 60,60, 'yellow', Images.collectible),
            new Collectible(3960, this.canvas.height-200, 60,60, 'yellow', Images.collectible),   
            
            
        ];
        for(const c of collectibles)
        {
          
            this.addGameObject(c);
        }
        
        let powerUps = [
            new PowerUp(1750, this.canvas.height-100, 30,30, 'yellow', Images.powerUp)   
        ];
        for(const p of powerUps)
        {
          
            this.addGameObject(p);
        }
        
        
        
         let checkpoints = [
            new Checkpoint(1315, this.canvas.height-90, 40,50, 'gold', Images.checkpoint)   
        ];
        for(const c of checkpoints)
        {
          
            this.addGameObject(c);
        }
        
        let enemies = [
            //new Enemy(300, canvasHeight-120, 48, 64, 'red', Images.enemy, 100),
            //new Enemy(660, canvasHeight-90, 48, 64, 'red', Images.enemy, 100),
            //new Enemy2(1880, canvasHeight-660, 48, 64, 'red', Images.enemy2, 100),
            new Enemy2(760, canvasHeight-400, 48, 64, 'red', Images.enemy2, 100),
            new Enemy2(2750, canvasHeight-820, 48, 64, 'red', Images.enemy2, 100),
            new Enemy(3200, canvasHeight-820, 48, 64, 'red', Images.enemy, 100),
            new Enemy2(3500, canvasHeight-300, 48, 64, 'red', Images.enemy2, 100),
            
           
            
            
            
        ];
         for(const e of enemies)
        {
          
            this.addGameObject(e);
           
            e.healthBar = new HealthBar(0, -15, 35, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
        }
        let playerHealthBar = new HealthBar(10,10, 250, 20, 30,this.camera, 'red');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        this.playerUI = new PlayerUI(this.canvas.width-250,10);
        this.addGameObject(this.playerUI);
        this.addGameObject(new Button(this.canvas.width/2-50, 10, 100, 30,'blue','Pause'))
    }
}

export default Level