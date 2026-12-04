let playerRun = [];
for(let i = 0; i < 8; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Run/Run ("+ (i+1)+").png";
    playerRun.push(img);
}

let playerIdle = [];
for(let i = 0; i < 6; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Idle/Idle ("+ (i+1)+").png";
    playerIdle.push(img);
}

let playerKick = [];
for(let i = 0; i < 5; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Kick/Kick ("+ (i+1)+").png";
    playerKick.push(img);
}

let playerJump = [];
for(let i = 0; i < 6; i++)
{
    let img = new Image();
    img.src = "./resources/images/player/Jump/Jump ("+ (i+1)+").png";
    playerJump.push(img);
}

export {playerRun, playerIdle, playerKick, playerJump};
