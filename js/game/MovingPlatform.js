import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";

class MovingPlatform extends GameObject
{
    constructor(x,y,w,h,color,img)
    {
        super(x,y);
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Renderer(color, w, h, img));
        
        this.start=y;
        this.end=y-170;
        this.direction =-1;
        this.speed=100;
        this.tag = "platform";

    }
    
    update(deltaTime)
    {
        this.y += this.direction*this.speed*deltaTime;
        
        if(this.y <= this.end)
        {
            this.y = this.end;
            this.direction=1;
        }
        else if(this.y>= this.start)
        {
            this.y=this.start;
            this.direction=-1;
        }
        
    }
}

export default MovingPlatform