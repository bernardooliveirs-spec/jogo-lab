/*  =================================================================
    --------------------- JS: DO ZERO AO JOGO! ----------------------
    =================================================================
*/

//Bernardo

Game.createGame();




//  ==================================================  CREATE THINGS
//  DECLARE VARIABLES  ----------------------------------------------

let player;
let speed = 5
let enemy;
let enemy2;
let coins = newList();
let bigCoin;



//  START FUNCTION  -------------------------------------------------
Game.createBackground("stars")
let start = function () {
  player = Draw.image("sprites/characters/animals/bird/blue/left", { position: "center", width: 40 });
  player.x = 150
  player.y = 150
  player.lives = 3;
  player.move = function (x, y) {
    if (player.staysOnScreenX(player.x + x)) {
      player.x = player.x + x

    }
    if (player.staysOnScreenY(player.y + y)) {
      player.y = player.y + y

    }

  }


  loop(5, function () {
    coins.add(Draw.image("sprites/items/fruits/pineapple", { position: "random" }));

  });

  bigCoin = Draw.image("sprites/items/strawberry.png", { position: "random" });
  bigCoin.hide();



  enemy = Draw.image("sprites/characters/animals/bat/left", { x: 500, y: 50, color: "red" })
  enemy.speedX = 5;
  enemy.speedY = 5;

  if (luck()) {
    enemy.speedX = -enemy.speedX;
  }
  if (luck()) {
    enemy.speedY = -enemy.speedY;
  }



  enemy2 = Draw.image("sprites/characters/animals/bat/left", { x: 100, y: 10, color: "red" })
  enemy2.speedX = 5;
  enemy2.speedY = 5;
  if (luck()) {
    enemy2.speedX = -enemy2.speedX;
  }
  if (luck()) {
    enemy2.speedY = -enemy2.speedY;
  }
};




//  ==================================================  WRITE RECIPES
//  YOUR FUNCTIONS  -------------------------------------------------

let catchCoin = function () {
  if (player.isTouching(coins)) {
    player.addScore(1);
    player.getTouching(coins).getNewPosition();

    enemy.speedX = enemy.speedX * 1.1;
    enemy.speedY = enemy.speedY * 1.1;

    enemy2.speedX = enemy2.speedX * 1.1;
    enemy2.speedY = enemy2.speedY * 1.1;

    if (luck()) {
      bigCoin.getNewPosition();
      bigCoin.show(3000);
    }
  }


  if (player.score >= 20) {
    Game.gameOver("GANHASTE!");
  }
};

let bounceEnemy = function () {
  if (enemy.isOnWallX(enemy.x + enemy.speedX)) {
    enemy.speedX = -enemy.speedX;
  }
  if (enemy.isOnWallY(enemy.y + enemy.speedY)) {
    enemy.speedY = -enemy.speedY;
  }
};

let bounceEnemy2 = function () {
  if (enemy2.isOnWallX(enemy2.x + enemy2.speedX)) {
    enemy2.speedX = -enemy2.speedX;
  }
  if (enemy2.isOnWallY(enemy2.y + enemy2.speedY)) {
    enemy2.speedY = -enemy2.speedY;
  }
};


let touchEnemy = function () {



  if (!player.isBlinking()) {
    if (player.isTouching(enemy)) {
      player.loseLife();
      player.blink(1000);
    }

  } if (player.lives < 1) {
    Game.gameOver("GAME OVER");
  }
}



let touchEnemy2 = function () {


  if (!player.isBlinking()) {
    if (player.isTouching(enemy2)) {
      player.loseLife();
      player.blink(1000);
    }

    if (player.lives < 1) {
      Game.gameOver("GAME OVER");
    }
  }
}
let catchbigCoin = function () {
  if (player.isTouching(bigCoin)) {
    player.addScore(5);
    bigCoin.hide();
  }
};



//  ====================================================  USE RECIPES
//  RUN FUNCTION  ---------------------------------------------------
let run = function () {
  bounceEnemy();
  bounceEnemy2();
  catchCoin();
  touchEnemy();
  touchEnemy2();
  catchbigCoin();
};
//  KEYBOARD FUNCTION  ----------------------------------------------

Keyboard.onHold({
  left: function () {
    player.animate("sprites/characters/animals/bird/blue/left");
    player.flipX = false;
    player.move(-speed, 0)
  },
  right: function () {
    player.animate("sprites/characters/animals/bird/blue/left");
    player.flipX = true;
    player.move(speed, 0)
  },
  up: function () {
    player.animate("sprites/characters/animals/bird/blue/up");
    player.move(0, -speed)
  },
  down: function () {
    player.animate("sprites/characters/animals/bird/blue/down");
    player.move(0, speed)
  },
  enter: function () {
    if (Game.isGameOver) {
      Game.restart();
    }
  }
});
Keyboard.onUp({
  up: function () { player.stopAnimation(); },
  down: function () { player.stopAnimation(); },
  left: function () { player.stopAnimation(); },
  right: function () { player.stopAnimation(); }
});


//  ------------------------ DONT CHANGE THIS -----------------------
Game.startGame(start);
Game.onUpdate(run);
