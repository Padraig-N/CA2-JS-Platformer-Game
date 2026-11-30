let enemyWalk = [];
for(let i = 0; i < 6; i++)
{
    let img = new Image();
    img.src = "./resources/images/enemy/Walk/Walk ("+ (i+1)+").png";
    enemyWalk.push(img);
}

export {enemyWalk};
