// Create an Images object to hold the Image instances for the player and the enemy.
const Images = {
  player: new Image(), // The Image instance for the player.
  enemy: new Image(),
  enemy2: new Image(),
  background: new Image(),
  menu: new Image(),
  window: new Image(),
  collectible: new Image(),
  powerUp: new Image(),
  //ground tiles
  tile: new Image(),
  tile2: new Image(),
  stair: new Image(),
  platform: new Image(),
  pillar: new Image(),
  cube: new Image(),
  
  enemyProjectile: new Image(),
  checkpoint: new Image()
  
};

//decorations
const Decorations = {
    chamber: new Image(),
    window1: new Image(),
    window2: new Image(),
    window3: new Image(),
    door: new Image(),
    pc: new Image(),
    chest: new Image(),
    locker: new Image(),
    
    
  };

// Create an AudioFiles object to hold the file paths of the audio resources.
const AudioFiles = {
  shoot: new Audio('./resources/Audio/laser.mp3'), // The file path of the jump sound.
  collect: new Audio('./resources/audio/pickup.mp3'), // The file path of the collect sound.
  music: new Audio('./resources/audio/lab.mp3'),
  powerup: new Audio('./resources/audio/powerup.mp3'),
  footstep: new Audio('./resources/audio/footstep.mp3'),
  denied: new Audio('./resources/audio/denied.mp3'),
};

// Set the source of the player image.
Images.player.src = './resources/images/player/player.png'; // Update the image path
//ground tiles
Images.tile.src = './resources/images/Ground/floor-1.png';
Images.tile2.src = './resources/images/Ground/floor-2.png';
Images.stair.src = './resources/images/Ground/stair.png';
Images.platform.src = './resources/images/Ground/platform-float.png';
Images.pillar.src = './resources/images/Ground/pillar.png';
Images.cube.src = './resources/images/Ground/cube.png';


Images.background.src = './resources/images/Background/background.png';
Images.window.src = './resources/images/Background/window.png';
// Set the source of the enemy image.
Images.enemy.src = './resources/images/enemy/robot.png'; // Update the image path
Images.enemy2.src = './resources/images/enemy/enemy2.png';
Images.enemyProjectile.src = './resources/images/enemy/laser.png';
Images.collectible.src = "./resources/images/collectible/keycard.png";
Images.powerUp.src = "./resources/images/powerUp/needle.png";
Images.checkpoint.src = "./resources/images/Checkpoint/caution.png";
Images.menu.src = "./resources/images/Menu/menu-background.png";

//decorations
Decorations.chamber.src = "./resources/images/Decorations/chamber.png";
Decorations.window1.src = "./resources/images/Decorations/window1.png";
Decorations.window2.src = "./resources/images/Decorations/window2.png";
Decorations.window3.src = "./resources/images/Decorations/window3.png";
Decorations.door.src = "./resources/images/Decorations/door.png";
Decorations.pc.src = "./resources/images/Decorations/pc.png";
Decorations.chest.src = "./resources/images/Decorations/chest.png";
Decorations.locker.src = "./resources/images/Decorations/locker.png";

// Export the Images and AudioFiles objects so they can be imported and used in other modules.
export { Images, AudioFiles, Decorations };
