import GameObject from "../engine/gameobject.js";
import Renderer from "../engine/renderer.js";
import Physics from "../engine/physics.js";
import Input from "../engine/input.js";
import GameOver from './GameOver.js';
import Win from './Win.js';
import ParticleSystem from "../engine/particleSystem.js"
import Projectile from "./projectile.js"
import {Images, AudioFiles} from "../engine/resources.js"
import Animator from "../engine/Animator.js"
import Animation from "../engine/Animation.js"
import {playerRun, playerIdle, playerKick, playerJump} from "./PlayerAnimations.js"
class Player extends GameObject
{
    constructor(x, y, img, gl)
    {
        super(x,y);

        this.animator = new Animator('blue', 35, 50);
        this.addComponent(this.animator);
      
        let walk = new Animation('blue', 35, 50, playerRun, 11);
        let idle = new Animation('blue', 35, 50, playerIdle, 16);
        let kick = new Animation('blue', 35, 50, playerKick, 16);
        let jump = new Animation('blue', 35, 50, playerJump, 8);
        this.animator.addAnimation("walk", walk);
        this.animator.addAnimation("idle", idle);
        this.animator.addAnimation("kick", kick);
        this.animator.addAnimation("jump", jump);
        this.animator.setAnimation("idle");
        this.renderer = this.animator;
        
        this.addComponent(new Physics({x:0, y:0}, {x:0, y:0}));
        this.addComponent(new Input());
        
        //player variables
        this.tag = "player";
        this.speed = 150;
        this.bulletDamage=0.4;
        this.direction=-1;
        this.isOnPlatform = false;
        this.isJumping = false;
        this.jumpForce = 270;
        this.jumpTime = 1;
        this.jumpTimer = 0;
        this.health = 30;
        this.healthbar = null;
        this.coolDownTimer = 0.5;
        this.coolDownValue = 0.5;
        this.score = 0;
        this.lastCheckpoint = {x:x, y:y};
        this.groundLevel = gl;
        this.isDead=false;

        //melee attack variables
        this.isAttacking=false;
        this.attackTime=0;
        this.attackDuration=0.5;
        this.facing='right';
        this.hasHit=false;
        this.attackCoolDown=0;
        this.attackCoolDownValue=1.5;
        
        //power up variables
        this.powerUpActive=false;
        this.powerUpTimer=0;
        this.powerUpDuration=17;
        

    }
    fire()
    {
        if(this.coolDownTimer > this.coolDownValue)
        {
            this.coolDownTimer = 0;
            let renderer = this.getComponent(Renderer);
            this.game.addGameObject( new Projectile(this.x + renderer.width/2,
            this.y + renderer.height/3, {x:150*-this.direction,y:0}, Images.enemyProjectile, this,this.bulletDamage));
            AudioFiles.shoot.play();
        }
    }
    // melee attack 
    attack()
    {
        if(this.isAttacking || this.attackCoolDown > 0)
        {
            return;
        }
        
        this.isAttacking=true;
        this.hasHit=false;
        this.attackTime=this.attackDuration;
        
        this.attackCoolDown=this.attackCoolDownValue;
        
        this.animator.setAnimation("kick");
       
    }
    
    setHealthBar(hb)
    {
        this.healthbar = hb;
    }
    updateHealthBar(newValue)
    {
        this.healthbar.setCurrentHealth(newValue);
    }
    hit()
    {
        this.health -=10;
        this.updateHealthBar(this.health);
        if(this.health <= 0)
        {
            this.die();
        }
        this.x = this.lastCheckpoint.x;
        this.y = this.lastCheckpoint.y;
    }
    die()
    {
        if(this.isDead) return;
        this.isDead=true;
        this.game.stop();
        new GameOver(this.game.canvas.id).start();   
        AudioFiles.music.pause();
    }
    update(deltaTime)
    {
        const physics = this.getComponent(Physics);
        const input = this.getComponent(Input);
        
        if(input.isKeyDown('ArrowLeft')||input.isKeyDown('KeyA'))
        {
            physics.velocity.x = -this.speed;
            this.direction=1;
            this.facing='left';
            
            if(!this.isAttacking && !this.isJumping)
            {
                this.animator.setAnimation("walk");
                if(this.isOnPlatform)
                {
                    AudioFiles.footstep.play();
                }
            }
            
        }
        else if(input.isKeyDown('ArrowRight')||input.isKeyDown('KeyD'))
        {
            physics.velocity.x = this.speed;
            this.direction=-1;
            this.facing='right';
            
            if(!this.isAttacking && !this.isJumping)
            {
                this.animator.setAnimation("walk");
                if(this.isOnPlatform)
                {
                    AudioFiles.footstep.play();
                }
                
            }
            
            
        }
        else
        {
            if(!this.isAttacking && !this.isJumping)
            {
                this.animator.setAnimation("idle");
            }
            
            physics.velocity.x = 0;
        }
        if(input.isKeyDown('Space') && this.isOnPlatform)
        {
            this.startJump();

            this.animator.setAnimation("jump");
 
            
        }
        if(input.isKeyDown('Enter'))
        {
            this.fire();
        }
        //plays melee animation
        if(input.isKeyDown('KeyF'))
        {
            this.attack();  
        }
        //decreases attack time from duration 0.5 to 0
        if(this.isAttacking)
        {
            this.attackTime -= deltaTime;
            
            if(this.attackTime <=0)
            {
                this.isAttacking=false;
            }
        }
        //decreases remaining time on cooldown timer until is 0
        if(this.attackCoolDown>0)
        {
            this.attackCoolDown-=deltaTime;
        }
        
        
        if(this.isJumping)
        {
            this.updateJump(deltaTime);
        }
        
        //controls how long powerup is active for
        if(this.powerUpActive)
        {
            this.powerUpTimer-=deltaTime;
            //once it exceeds its time limit all attributes are reset
            if(this.powerUpTimer<=0)
            {
                this.speed=150;
                this.bulletDamage=0.4;
                
                this.powerUpAcive=false;
            }
        }
        let platforms = this.game.gameObjects.filter((obj) => obj.tag == 'platform');
        for(const p of platforms)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                if(this.isJumping==false)
                {
                    physics.velocity.y = 0;
                    physics.acceleration.y = 0;
                    this.y = p.y - this.renderer.height;
                    this.isOnPlatform = true;
                }
            }
        }
        let collectibles = this.game.gameObjects.filter((obj) => obj.tag == "collectible");
        for(const c of collectibles)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                AudioFiles.collect.play();
                this.score +=1;
                this.emitParticles(c);
                this.game.removeGameObject(c);
            }
        }
        
        //power up effects
        let powerUps = this.game.gameObjects.filter((obj) => obj.tag == "powerup");
        for(const p of powerUps)
        {
            if(physics.isColliding(p.getComponent(Physics)))
            {
                AudioFiles.powerup.play();
                this.speed += 80;
                this.bulletDamage+=1;
                this.powerUpActive=true;
                this.powerUpTimer=this.powerUpDuration;
                this.game.removeGameObject(p);
            }
        }
        
        let checkpoints = this.game.gameObjects.filter((obj)=> obj.tag == "checkpoint");
        for(const c of checkpoints)
        {
            if(physics.isColliding(c.getComponent(Physics)))
            {
                this.lastCheckpoint = {x: c.x, y: c.y-this.getComponent(Renderer).height};
            }
        }
        
        let enemies = this.game.gameObjects.filter((obj)=> obj.tag == "enemy");
        for(const e of enemies)
        {
            if(physics.isColliding(e.getComponent(Physics)))
            {
                this.hit();
            }
            
            //checking for melee attack collision with enemy
            if(this.isAttacking && !this.hasHit)
            {
                if(physics.isMeleeColliding(e.getComponent(Physics),this.facing))
                {
                    this.hasHit = true;
                    e.hit(2);
                }
            }
        }
        
        this.coolDownTimer += deltaTime;
        super.update(deltaTime);
        if(this.y > this.groundLevel)
        {
            this.hit();
            this.y=this.lastCheckpoint.y;
            this.x=this.lastCheckpoint.x;
        }
        
        //win condition
        if(this.score ===6 && this.x >=4790)
        {
            this.game.stop();
            new Win(this.game.canvas.id).start();
            AudioFiles.music.pause();
        }
        //plays access denied sound effect if insufficient number of cards
        else if(this.score !==6 && this.x >=4790)
        {
            AudioFiles.denied.play();
        }
    }
    
    startJump()
    {
        if(this.isOnPlatform)
        {
            this.isJumping = true;
            this.jumpTimer = this.jumpTime;
            this.getComponent(Physics).velocity.y = -this.jumpForce;
            this.isOnPlatform = false;
        }
    }
    updateJump(deltaTime)
    {
        const physics = this.getComponent(Physics);
        this.jumpTimer -= deltaTime;
        if(this.jumpTimer <0 || physics.velocity.y >=0)
        {
            this.isJumping = false;
        }
    }
    
    emitParticles(collectible)
    {
        const particleSystem = new ParticleSystem
        (collectible.x,collectible.y, 'yellow', 20, 1, 0.5);
        this.game.addGameObject(particleSystem);
    }
}

export default Player