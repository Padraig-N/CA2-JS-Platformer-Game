import Game from "../engine/game.js"
import Button from "./Button.js"
import {Images} from "../engine/resources.js"

class Menu extends Game
{
    constructor (canvasId)
    {
        super(canvasId);
        let start = new Button(this.canvas.width/2-50,400,100,30,'blue',"Start");
        this.addGameObject(start);
        this.camera.target = start;
        this.background=Images.menu;
    }
    
    draw(ctx)
    {
        super.draw();
        //main heading
        this.ctx.fillStyle = "#89CFF0";
        this.ctx.font = "bold 100px Arial";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Cyber/:",this.canvas.width/2-20,190);
        this.ctx.fillText("Refactor",this.canvas.width/2+60,300);
    }
}

export default Menu;