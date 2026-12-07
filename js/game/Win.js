import Game from "../engine/game.js"
import Button from "./Button.js"
import {Images} from "../engine/resources.js"

class Win extends Game
{
    constructor (canvasId)
    {
        super(canvasId);
        let restart = new Button(this.canvas.width/2-50,500,100,30,'blue',"Restart");
        this.addGameObject(restart);
        this.camera.target = restart;
        this.background=Images.menu;
    }
    
    draw(ctx)
    {
        super.draw();
        //main heading
        this.ctx.fillStyle = "#89CFF0";
        this.ctx.font = " 80px Courier New";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Mission Successful",this.canvas.width/2,200);
        
        //text underneath
        this.ctx.fillStyle = "white";
        this.ctx.font = "40px Courier New";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Test subject has now been turned cyberpsycho",this.canvas.width/2,260);
    }
}

export default Win;