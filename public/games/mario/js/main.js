// We will use `strict mode`, which helps us by having the browser catch many common JS mistakes
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Strict_mode
"use strict";
PIXI.settings.SCALE_MODE = PIXI.SCALE_MODES.NEAREST;

const app = new PIXI.Application({
    width: 800,
    height: 575,
    backgroundColor: 0x42e3f5,
});

document.body.appendChild(app.view);
const sceneWidth = app.view.width;
const sceneHeight = app.view.height;
const tileSize = 16;
const SCALE = 2;

let charactersFrame = [];
let tileTexture = [];
let scroe = 0;
let scoreLabel, lifeLabel, textStyle, gameScene, levelLabel;
let stage;
let startScene;
let gameOverScene;
let direction = 0;
let score = 0;
let life = 100;
let level = 1;
let b = new Bump(PIXI);
let backgroundMusic, jumpSound, coinSound, background;
let potionCreated = false,
    potionCreated1 = false;
let marioMap = {
    width: 25,
    height: 18,
    tiles: [
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 13, 13, 13, 74, 74, 3, 1, 1, 5, 74, 74, 13, 13, 13, 74, 74, 3, 1, 5, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 13, 13, 13, 74, 74, 74, 13, 13, 13, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 13, 13, 13, 13, 74, 74, 3, 1, 5, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 13, 13, 13, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74, 74,
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    ],
    collison: [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1,
    ]

}

function testColllision(worldX, worldY) {
    let mapX = Math.floor(worldX / tileSize / SCALE);
    let mapY = Math.floor(worldY / tileSize / SCALE);
    return marioMap.collison[mapY * marioMap.width + mapX];
}

app.view.setAttribute('tabindex', 0);

// load the texture we need
app.loader.add('tileset', 'images/nature.png')
app.loader.add('character', 'images/characters.png')
app.loader.load((loader, resources) => {
    let kb = new Keyboard();
    kb.watch(app.view);

    backgroundMusic = new Howl({
        src: ['media/background.mp3']
    });

    jumpSound = new Howl({
        src: ['media/jumpsound.mp3']
    });

    coinSound = new Howl({
        src: ['media/coinsound.mp3']
    });

    //declare the tileTexture
    for (let i = 0; i < 7 * 11; i++) {
        let x = i % 7;
        let y = Math.floor(i / 7);
        tileTexture[i] = new PIXI.Texture(
            resources.tileset.texture,
            new PIXI.Rectangle(x * tileSize, y * tileSize, tileSize, tileSize)
        )

    }
    //declare the characterFrame
    for (let i = 0; i < 8; i++) {
        charactersFrame[i] = new PIXI.Texture(
            resources.character.texture,
            new PIXI.Rectangle(i * tileSize, 0, tileSize, tileSize * 2)
        )

    }
    const bunny = new PIXI.Sprite(tileTexture[54]);
    const blob = new PIXI.Sprite(charactersFrame[0]);
    const coin = new PIXI.Sprite(tileTexture[54]);
    let potions;
    startScene = new PIXI.Container();
    gameOverScene = new PIXI.Container();
    background = new PIXI.Container();
    let coin1 = {
        x: 400,
        y: 430,
    }

    let coin2 = {
        x: 315,
        y: 140,
    }

    let coin3 = {
        x: 520,
        y: 140,
    }

    let coin4 = {
        x: 240,
        y: 240,
    }

    let coin5 = {
        x: 430,
        y: 240,
    }

    let coin6 = {
        x: 690,
        y: 140,
    }

    let coin7 = {
        x: 350,
        y: 330,
    }

    let coin8 = {
        x: 530,
        y: 330,
    }

    let coin9 = {
        x: 150,
        y: 140,
    }

    let coins = [coin1, coin2, coin3, coin4, coin5, coin6, coin7, coin8, coin9]

    function showBackground() {

        for (let y = 0; y < marioMap.width; y++) {
            for (let x = 0; x < marioMap.width; x++) {
                let tile = marioMap.tiles[y * marioMap.width + x];
                let sprite = new PIXI.Sprite(tileTexture[tile]);
                sprite.x = x * tileSize;
                sprite.y = y * tileSize;
                background.addChild(sprite);
            }
        }
        background.scale.x = 2;
        background.scale.y = 2;
        app.stage.addChild(background);
        let textStyle = new PIXI.TextStyle({
            fill: 0xFFFFFF,
            fontSize: 7,
            stroke: 0x209D08,
            strokeThickness: 6,
            fontFamily: 'Press Start 2P'
        });
        // 2A - make score label
        scoreLabel = new PIXI.Text();
        scoreLabel.style = textStyle;
        scoreLabel.x = 2;
        scoreLabel.y = 5;
        background.addChild(scoreLabel);
        increaseScoreBy(0);

        // 2B - make life label
        lifeLabel = new PIXI.Text();
        lifeLabel.style = textStyle;
        lifeLabel.x = 1;
        lifeLabel.y = 20;
        background.addChild(lifeLabel);
        decreaseLifeBy(0);
        showPotion();
        potions.visible = true;

        levelLabel = new PIXI.Text();
        levelLabel.style = textStyle;
        levelLabel.x = 1;
        levelLabel.y = 35;
        background.addChild(levelLabel);
        levels(0);


    }

    function coinInScreen() {
        bunny.scale.x = 3;
        bunny.scale.y = 3;
        // Setup the position of the bunny
        bunny.x = app.renderer.width / 2;
        bunny.y = app.renderer.height / 2;
        bunny.anchor.x = 0.5;
        bunny.anchor.y = 0.5;
        app.stage.addChild(bunny);
    }



    // Add the bunny to the scene we are building

    // Listen for frame updates


    function startGame() {
        backgroundMusic.play();
        startScene.visible = false;
        bunny.visible = false;
        showBackground();
        background.visible = true;
        coin.visible = true;
    }

    stage = app.stage;

    function createLabelsAndButtons() {

        stage.addChild(startScene);
        let buttonStyle = new PIXI.TextStyle({
            fill: 0xFAFAFA,
            fontSize: 40,
            fontFamily: 'Press Start 2P'
        });

        let startLabel1 = new PIXI.Text("Collecting coins!");
        startLabel1.style = new PIXI.TextStyle({
            fill: 0xFFFFFF,
            fontSize: 30,
            stroke: 0xFF0000,
            strokeThickness: 6,
            fontFamily: 'Press Start 2P'
        });
        startLabel1.x = 140;
        startLabel1.y = 120;
        startScene.addChild(startLabel1);

        let startButton = new PIXI.Text("Play");
        startButton.style = buttonStyle;
        startButton.x = 320;
        startButton.y = sceneHeight - 100;
        startButton.interactive = true;
        startButton.buttonMode = true;
        startButton.on("pointerup", startGame); // startGame is a function reference 
        startButton.on('Pointerover', e => e.target.alpha = 0.7); //concise arrow function with no brackets 
        startButton.on('pointerout', e => e.currentTarget.alpha = 1.0); //ditto
        startScene.addChild(startButton);

        coin.visible = false;
        showPotion();
    }

    function coinPositionChanged() {
        let random = Math.floor(Math.random() * 9);

        coin.x = coins[random].x;
        coin.y = coins[random].y;
    }

    coinPositionChanged();

    function increaseScoreBy(value) {
        score += value;
        scoreLabel.text = `Score ${score}`;
        if (score == 100) {
            levels(1);
        } else if (score == 200) {
            levels(1);
        } else if (score == 300) {
            levels(1);
        }
    }

    function decreaseLifeBy(value) {
        life -= value;
        lifeLabel.text = `Life ${life}`;
        if (life == 0) {
            gameOver();
            gameOverScene.visible = true;
        }
    }

    //create level for this game
    function levels(value) {
        level += value;
        levelLabel.text = `Level ${level}`;
    }

    //show the coin on the screen 
    function showCoin() {

        coin.scale.x = 3;
        coin.scale.y = 3;
        coin.anchor.x = 0.5;
        coin.anchor.y = 0.5;
        app.stage.addChild(coin);

        //console.log(coins[Math.floor(Math.random() * 9)]);

    }

    //ajust the potion's position
    let potionX = Math.floor(Math.random() * 500) + 200;
    let potionLocation = {
        x: potionX,
        y: -100,
        vy: 1,
    }


    //the falling potion function  
    function showPotion() {
        potions = new PIXI.Sprite(tileTexture[63]);

        potions.scale.x = 3;
        potions.scale.y = 3;
        potions.anchor.x = 0.5;
        potions.anchor.y = 0.5;


        app.stage.addChild(potions);
        potionCreated = true;
        potions.x = potionLocation.x;
        potions.y = potionLocation.y;

        potions.visible = false;

    }


    //gameOver function for the end of the game
    function gameOver() {

        stage.addChild(gameOverScene);
        background.visible = false;
        coin.visible = false;
        blob.visible = false;
        let gameOver = new PIXI.Text("GameOver!");
        gameOver.style = new PIXI.TextStyle({
            fill: 0xFFFFFF,
            fontSize: 30,
            stroke: 0xFF0000,
            strokeThickness: 6,
            fontFamily: 'Press Start 2P'
        });
        gameOver.x = 240;
        gameOver.y = 120;

        let finalScore = new PIXI.Text("Your score is " + score + " !");
        finalScore.style = new PIXI.TextStyle({
            fill: 0xFFFFFF,
            fontSize: 30,
            stroke: 0xFF0000,
            strokeThickness: 6,
            fontFamily: 'Press Start 2P'
        });
        finalScore.x = 140;
        finalScore.y = 240;

        let buttonStyle = new PIXI.TextStyle({
            fill: 0xFAFAFA,
            fontSize: 40,
            fontFamily: 'Press Start 2P'
        });
        showPotion();
        let overButton = new PIXI.Text("Play again?");
        overButton.style = buttonStyle;
        overButton.x = 160;
        overButton.y = sceneHeight - 100;
        overButton.interactive = true;
        overButton.buttonMode = true;
        overButton.on("pointerup", gameLoop); // startGame is a function reference 
        overButton.on('Pointerover', e => e.target.alpha = 0.7); //concise arrow function with no brackets 
        overButton.on('pointerout', e => e.currentTarget.alpha = 1.0); //ditto
        gameOverScene.addChild(overButton);
        gameOverScene.addChild(gameOver);
        gameOverScene.addChild(finalScore);
    }


    let character = {
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        direction: 0
    };

    createLabelsAndButtons();

    function gameLoop() {
        increaseScoreBy(-score);
        levels(-level + 1);
        decreaseLifeBy(-100);
        gameOverScene.visible = false;
        background.visible = true;

        blob.visible = true;
        character.x = 0;
        character.y = 0;
        coin.visible = true;
    }

    app.ticker.add(() => {


        coinInScreen();
        app.stage.addChild(blob);
        bunny.rotation += 0.01;
        coin.rotation += 0.01;

        showCoin();
        blob.x = character.x;
        blob.y = character.y;
        blob.scale.x = SCALE;
        blob.scale.y = SCALE;

        if (b.hit(coin, blob)) {
            coinPositionChanged();
            increaseScoreBy(10);
            coinSound.play();
        }
        if (potionCreated) {

            if (potions.y >= -100 && potions.y < 550) {
                potions.y += 1;
            }

            if (level == 2) {
                potions.y += 1.5;
            } else if (level == 3) {
                potions.y += 2;
            } else if (level == 4) {
                potions.y += 2.5;
            }

            if (potions.y >= 550) {
                potions.x = Math.floor(Math.random() * 500) + 200;
                potions.y = potionLocation.y;
            }

            potions.rotation += 0.05;

            if (b.hit(potions, blob)) {
                potions.destroy();
                potionCreated = false;
                decreaseLifeBy(20);
            }
        } else {
            showPotion();
            potions.x = Math.floor(Math.random() * 500) + 200;
            potions.y = potionLocation.y;
            potions.visible = true;
        }


        character.vy = character.vy + 1;
        character.x += character.vx;
        if (character.vy > 0) {
            for (let i = 0; i < character.vy; i++) {
                let testX1 = character.x;
                let testX2 = character.x + tileSize * SCALE - 1;
                let testY = character.y + tileSize * SCALE * 2;
                if (testColllision(testX1, testY) || testColllision(testX2, testY)) {
                    character.vy = 0;
                    break;
                }
                character.y = character.y + 1;
            }
        }

        let touchingGroud = testColllision(
            character.x,
            character.y + tileSize * SCALE * 2 + 1
        ) || testColllision(
            character.x + tileSize * SCALE - 1,
            character.y + tileSize * SCALE * 2 + 1
        )
        if (character.vy < 0) {
            character.y += character.vy;
        }

        if (kb.pressed.ArrowUp && touchingGroud) {
            character.vy -= 0.5;
            character.vy = -14.5;
            kb.pressed.ArrowUp = false;
            jumpSound.play();
        }

        if (kb.pressed.ArrowRight) {
            character.vx = Math.min(3, character.vx + 1);

        }

        if (kb.pressed.ArrowLeft) {
            character.vx = Math.max(-3, character.vx - 1);
        }


        if (character.vx > 0) {
            character.direction = 0;
            character.vx -= 0.25;
        }

        if (character.vx < 0) {
            character.direction = 4;
            character.vx += 0.25;
        }

        if (!touchingGroud) {

            blob.texture = charactersFrame[character.direction + 1]
        } else {
            if (character.vx !== 0) {
                blob.texture = charactersFrame[(Math.floor(Date.now() / 100) % 3) + character.direction];

            } else {
                blob.texture = charactersFrame[character.direction];
            }

        }


    });


});