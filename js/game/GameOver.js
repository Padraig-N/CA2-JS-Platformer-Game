import Game from "../engine/game.js"
import Button from "./Button.js"

class GameOver extends Game
{
    constructor (canvasId)
    {
        super(canvasId);
        let restart = new Button(this.canvas.width/2-50,100,100,30,'blue',"Restart");
        this.addGameObject(restart);
        this.camera.target = restart;
    }
}

export default GameOver;