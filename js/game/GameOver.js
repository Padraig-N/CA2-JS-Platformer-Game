import Game from "../engine/game.js"
import Button from "./Button.js"
import {Images} from "../engine/resources.js"

class GameOver extends Game
{
    constructor (canvasId)
    {
        super(canvasId);
        let restart = new Button(this.canvas.width/2-50,500,100,30,'blue',"Restart");
        this.addGameObject(restart);
        this.camera.target = restart;
        this.background=Images.menu;
        
        //Canvas width: 1315
        //Canvas height: 895


    }
    
    draw(ctx)
    {
        super.draw();
        //main heading
        this.ctx.fillStyle = "red";
        this.ctx.font = " 80px Courier New";
        this.ctx.textAlign = "center";
        
        this.ctx.fillText("Mission Failed",this.canvas.width/2,200);
        
        //text underneath
        this.ctx.fillStyle = "white";
        this.ctx.font = "40px Courier New";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Failed to initiate cyberpsychosis process on test subject",this.canvas.width/2,260);
    }
}

export default GameOver;
