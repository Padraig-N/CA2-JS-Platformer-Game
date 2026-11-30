import GameObject from "../engine/gameObject.js";
import Renderer from "../engine/renderer.js"


class Decorations extends GameObject
{
    constructor(x,y,w,h,img)
    {
        super(x,y);
        
        this.addComponent(new Renderer("white",w,h,img));
    }
}

export default Decorations;