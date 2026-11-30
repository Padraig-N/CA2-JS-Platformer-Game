import Game from "../engine/game.js"
import Confiner from "../engine/confiner.js"
import Player from "./player.js"
import Platform from "./platform.js"
import Enemy from "./enemy.js"
import Enemy2 from "./enemy2.js"
import Collectible from "./collectible.js"
import PowerUp from "./PowerUp.js"
import HealthBar from "./healthBar.js"
import PlayerUI from "./PlayerUI.js"
import {Images} from "../engine/resources.js"
import Button from "./Button.js";
import Checkpoint from "./Checkpoint.js";
class Level extends Game
{
    constructor(canvas)
    {
        super(canvas);
          let canvasHeight = this.canvas.height;
      
        //this.player = new Player(10, canvasHeight-200, Images.player, canvasHeight);
        this.player = new Player(2400, canvasHeight-550, Images.player, canvasHeight);
        this.camera.target = this.player;
        this.camera.confiner= new Confiner(0, -650, 7000, canvasHeight+650);
        this.camera.minY=0;
        
        
        let platforms = [
            new Platform(0, canvasHeight-40, 500, 32, 'green', Images.tile),
            new Platform(600, canvasHeight-40, 200, 32, 'green', Images.tile),
            new Platform(0, canvasHeight-200, 300, 32, 'green', Images.tile),
            new Platform(900, canvasHeight-40, 300, 32, 'green', Images.tile),
            new Platform(1300, canvasHeight-40, 300, 32, 'green', Images.tile),
            new Platform(1700, canvasHeight-60, 150, 32, 'green', Images.platform,false),
            new Platform(1700, canvasHeight-300, 150, 32, 'green', Images.platform,false),
            new Platform(1700, canvasHeight-500, 150, 32, 'green', Images.platform,false),
            new Platform(1500, canvasHeight-170, 150, 32, 'green', Images.platform,false),
            new Platform(1500, canvasHeight-400, 150, 32, 'green', Images.platform,false),
            new Platform(1850, canvasHeight-550, 800, 32, 'green', Images.tile),
            new Platform(2720, canvasHeight-400, 25, 110, 'green', Images.pillar,false),
            new Platform(3000, canvasHeight-170, 25, 110, 'green', Images.pillar,false),
            new Platform(2800, canvasHeight-50, 25, 110, 'green', Images.pillar,false),
            new Platform(3300, canvasHeight-40, 300, 32, 'green', Images.tile),
            
        ];
        
        for(const p of platforms)
        {
            this.addGameObject(p);
        }
        
        let collectibles = [
            new Collectible(50, this.canvas.height-80, 30,30, 'yellow', Images.collectible),
            new Collectible(700, this.canvas.height-80, 30,30, 'yellow', Images.collectible)   
        ];
        for(const c of collectibles)
        {
          
            this.addGameObject(c);
        }
        
        let powerUps = [
            new PowerUp(600, this.canvas.height-80, 30,30, 'yellow', Images.powerUp)   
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
           
            
            
            
        ];
         for(const e of enemies)
        {
          
            this.addGameObject(e);
           
            e.healthBar = new HealthBar(0, -15, 35, 10, e.health, e, 'red');
            this.addGameObject(e.healthBar);
        }
        let playerHealthBar = new HealthBar(10,10, 250, 20, 100,this.camera, 'yellow');
        this.addGameObject(playerHealthBar);
        this.player.setHealthBar(playerHealthBar);
        this.addGameObject(this.player);
        this.playerUI = new PlayerUI(this.canvas.width-100,10);
        this.addGameObject(this.playerUI);
        this.addGameObject(new Button(this.canvas.width/2-50, 10, 100, 30,'blue','Pause'))
    }
}

export default Level