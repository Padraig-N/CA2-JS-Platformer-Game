import GameObject from "../engine/gameobject.js"
import Renderer from "../engine/renderer.js"
import Physics from "../engine/physics.js"
import HorizontalTileRenderer from "../engine/horizontalTileRenderer.js"
class Background extends GameObject
{
    constructor(x,y, w, h, colour, img, repeat = true)
    {
        super(x,y);
        this.renderer = new HorizontalTileRenderer(colour, w, h, img,repeat);
        this.addComponent(this.renderer);
        this.addComponent(new Physics({x:0, y:0},{x:0, y:0},{x:0, y:0}));
        this.tag = "background";
    }
}

export default Background

