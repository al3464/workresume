let canvas = document.querySelector('canvas');
let ctx = canvas.getContext('2d');
const selectElement = document.querySelector("#limit");
canvas.width = 840;
canvas.height = 500;
let targetPoint = 50;
let score = 0;
let level = 1;
let radius = 35;
let catchSound = new Howl({
    src: ['Audio/catchsound.mp3']
});

let bumpSound = new Howl({
    src: ['Audio/bumpSound.mp3']
});
const keys = [];
const player = {
    x: 0,
    y: 20,
    width: 160,
    height: 160,
    frameX: 0,
    frameY: 0,
    speed: 10,
    moving: false
};

const birds = {
    x: Math.floor((Math.random() * 75) + 2) * 10,
    y: Math.floor((Math.random() * 30) + 1) * 10,
    width: 32,
    height: 32,
    frameX: 0,
    frameY: 0,
    speedX: Math.floor(Math.random() * 20),
    speedY: Math.floor(Math.random() * 10),

}



const cat = new Image();
cat.src = "img/cat.png";
const house = new Image();
house.src = "img/House.png";
const bird = new Image();
bird.src = "img/Death.png";
let position = 0;

function drawSprite(img, sX, sY, sW, sH, dX, dY, dW, dH) {
    ctx.drawImage(img, sX, sY, sW, sH, dX, dY, dW, dH);
}

window.addEventListener("keydown", function (e) {
    keys[e.keyCode] = true;
    player.moving = true;
});

window.addEventListener("keyup", function (e) {
    delete keys[e.keyCode];
    player.moving = false;
});

function movePlayer() {
    if (keys[87] && player.y > -100) {
        player.y -= player.speed;
        player.frameX = 3;
        player.frameY = 2;
    }

    if (keys[65] && player.x > -100) {
        player.x -= player.speed;
        player.frameX = 3;
        player.frameY = 3;
    }

    if (keys[83] && player.y < 500) {
        player.y += player.speed;
        player.frameY = 0;
    }

    if (keys[68] && player.x < 750) {
        player.x += player.speed;
        player.frameX = 2;
        player.frameY = 1;
    }
}

function arrowPlayer() {
    if (keys[38] && player.y > -100) {
        player.y -= player.speed;
        player.frameX = 3;
        player.frameY = 2;
    }

    if (keys[37] && player.x > -100) {
        player.x -= player.speed;
        player.frameX = 3;
        player.frameY = 3;
    }

    if (keys[40] && player.y < 500) {
        player.y += player.speed;
        player.frameY = 0;
    }

    if (keys[39] && player.x < 750) {
        player.x += player.speed;
        player.frameX = 2;
        player.frameY = 1;
    }
}

function moveBird() {
    birds.x = birds.x + birds.speedX;
    birds.y = birds.y + birds.speedY;

    if (radius + birds.x > canvas.width) {
        birds.speedX = 0 - birds.speedX;
        birds.frameX = 2;
        birds.frameY = 1;
    }

    if (birds.x - radius < 0) {
        birds.speedX = 0 - birds.speedX;
        birds.frameX = 3;
        birds.frameY = 1;
    }


    if (birds.y + radius > canvas.height) {
        birds.speedY = 0 - birds.speedY;
        birds.frameX = 3;
        birds.frameY = 1;
    }

    if (birds.y - radius < 0) {
        birds.speedY = 0 - birds.speedY;
        birds.frameX = 2;
        birds.frameY = 1;
    }

}



function handlePlayerFrame() {
    if (player.frameX < 3 && player.moving) player.frameX++
    else player.frameX = 0;
}


setInterval(function () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(house, -10, 0, 250, 200);
    ctx.font = "30px Comic Sans MS";
    ctx.fillStyle = "red";
    ctx.textAlign = "center";
    ctx.fillText("TargetScore:" + targetPoint, 700, 30);
    ctx.fillText("Score:" + score, 750, 60);
    ctx.fillText("Level: " + level, 750, 90);
    if (Math.abs(birds.x - (player.x + 40)) < 20 && Math.abs(birds.y - (player.y + 70)) < 20) {
        birds.x = Math.floor((Math.random() * 75) + 2) * 10,
            birds.y = Math.floor((Math.random() * 30) + 1) * 10,
            score += 10;
        catchSound.play();
    }

    selectElement.addEventListener('change', (event) => {
        if (event.target.value == "wasd") {

            

        } else if (event.target.value == "arrow") {
          

        }
    });
    //console.log(birds.x, birds.y);
    //console.log(player.x, player.y);
    arrowPlayer();
    movePlayer();
    drawSprite(bird, birds.frameX * birds.width, birds.frameY, birds.width, birds.height, birds.x, birds.y, 70, 70);
    drawSprite(cat, player.width * player.frameX, player.height * player.frameY, player.width, player.height, player.x, player.y, player.width, player.height);

    if (score == targetPoint) {
        levels(1);
        targetPoint += 100;
    }

    moveBird();
    handlePlayerFrame();

}, 100)



function levels(value) {
    level += value;
}