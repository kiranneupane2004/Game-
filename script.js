let upPressed = false;
let downPressed = false;
let leftPressed = false;
let rightPressed = false;

const main = document.querySelector('main');

//Player = 2, Wall = 1, Enemy = 3, Point = 0
let maze = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 2, 0, 1, 0, 0, 0, 0, 3, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    [1, 0, 0, 1, 0, 3, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 3, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

//Populates the maze in the HTML
for (let y of maze) {
    for (let x of y) {
        let block = document.createElement('div');
        block.classList.add('block');

        switch (x) {
            case 1:
                block.classList.add('wall');
                break;
            case 2:
                block.id = 'player';
                let mouth = document.createElement('div');
                mouth.classList.add('mouth');
                block.appendChild(mouth);
                break;
            case 3:
                block.classList.add('enemy');
                break;
            default:
                block.classList.add('point');
                block.style.height = '1vh';
                block.style.width = '1vh';
        }

        main.appendChild(block);
    }
}

//Player movement
function keyUp(event) {
    if (event.key === 'ArrowUp') {
        upPressed = false;
    } else if (event.key === 'ArrowDown') {
        downPressed = false;
    } else if (event.key === 'ArrowLeft') {
        leftPressed = false;
    } else if (event.key === 'ArrowRight') {
        rightPressed = false;
    }
}

function keyDown(event) {
    if (event.key === 'ArrowUp') {
        upPressed = true;
    } else if (event.key === 'ArrowDown') {
        downPressed = true;
    } else if (event.key === 'ArrowLeft') {
        leftPressed = true;
    } else if (event.key === 'ArrowRight') {
        rightPressed = true;
    }
}

const player = document.querySelector('#player');
const playerMouth = player.querySelector('.mouth');
let playerTop = 0;
let playerLeft = 0;

setInterval(function() {
    if(downPressed) {
        playerTop++;
        player.style.top = playerTop + 'px';
        playerMouth.classList = 'down';
    }
    else if(upPressed) {
        playerTop--;
        player.style.top = playerTop + 'px';
        playerMouth.classList = 'up';
    }
    else if(leftPressed) {
        playerLeft--;
        player.style.left = playerLeft + 'px';
        playerMouth.classList = 'left';
    }
    else if(rightPressed) {
        playerLeft++;
        player.style.left = playerLeft + 'px';
        playerMouth.classList = 'right';
    } 
}, 10);

document.addEventListener('keydown', keyDown);
document.addEventListener('keyup', keyUp);

/*Global Game State*/

let gameStarted = false;
let gameOver = false;
let lives = 3;
let score = 0;
let level = 1;
let enemySpeed = 2;
let enemies = [];
let invincible = false;

setInterval(function(){
    if (!gameStarted || gameOver) return;
    checkPointCollision();
}, 50);


/*maze boundaries*/

const mazeWidth = main.clientWidth;
const mazeHeight = main.clientHeight;


/*It keeps player inside the maze */
setInterval(function() {
    if (!gameStarted || gameOver) return;

    const playerRect = player.getBoundingClientRect();
    const mazeRect = main.getBoundingClientReact();

    /*left boundary */
    if (player.offsetLeft < 0) {
        playerLeft = 0;
        player.style.left = "0px";
    }
     
    /*Top boundary*/
    if (player.offsetTop < 0){
        playerTop = 0;
        player.style.top = "0px";
    }

    /*Right boundary*/
    if (player.offsetLeft + playerRect.width > mazeRext.width) {
        playerLeft = mazeRect.width - playerRect.width;
        player.style.left = playerLeft + "px";
    }

    /*Bottom boundary*/

    if (player.offsetTop + playerRect.height > mazeRect.height){
        playerTop = mazeRect.height - playerRect.height;
        player.style.top = playerTop + "px";

    }
    

    
 }, 10);


/*Start Game */

const startBtn = document.querySelector(".start");
const startScreen = document.querySelector(".startDiv");

startBtn.addEventListener("click", startGame);
function startGame(){
    gameStarted = true;
    startScreen.style.display = "none";
    initialiseLives();

    document.querySelectorAll(".enemy").forEach(enemy => {
        enemy.style.position = "absolute";
        enemies.push(enemy);
    });

    createPowerUp();
}

/*Lives System controlled by JS */

function initialiseLives() {
    const livesContainer = document.querySelector(".lives ul");
    livesContainer.innerHTML = "";
    lives = 3;

    for (let i = 0; i < lives; i++){
        const life = document.createElement("li");
        livesContainer.appendChild(life);
    }
}

function  loseLife(){
    if (invincible || gameOver) return;

    lives--;
    player.classList.add("hit");

    setTimeout(() =>{
        player.classList.remove("hit");
    }, 1500);

 const livesContainer = document.querySelector(".lives ul");
 livesContainer.removeChild(livesContainer.lastElementChild);

 if (lives <= 0){
     endGame();
  }

 }


 /*Collision Detectiion*/

 function isColliding(a, b) {
    return !(
        a.offsetTop + a.offsetHeight < b.offsetTop ||
        a.offsetTop > b.offsetTop + b.offsetHeight ||
        a.offsetLeft + a.offsetWidth < b.offsetLeft ||
        a.offsetLeft > b.offsetLeft + b.offsetWidth
    );
 }

 /*Point Collecting*/
 
 function checkPointCollision(){
    const points = document.querySelectorAll(".point");

    points.forEach(point => {
        if (isColliding(player, point)) {
            point.remove();
            score += 10;
            updateScore();

            if (document.querySelectorAll(".point").length == 0){
                nextLevel();
            }
          }
 });
 }

  function updateScore(){
    document.querySelector(".score p").textContent = score;
  }


  /*Enemy System which is increasing difficulty */
  function addEnemy(){
    const enemy = document.createElement("div");
    enemy.classList.add("enemy");
    enemy.style.position = "absolute";
    enemy.style.width = "30px";
    enemy.style.height = "30px";
        
    const mazeRect = main.getBoundingClientRect();

    enemy.style.top = Math.random() * (mazeRect.height - 30) + "px";
    enemy.style.left = Math.random() * (mazeRect.width - 30) + "px";

    main.appendChild(enemy);
    enemies.push(enemy);
  }

  function moveEnemies() {
    if (!gameStarted || gameOver) return;
        
    const mazeRect = main.getBoundingClientRect();

    enemies.forEach(enemy => {

        let newTop = enemy.offsetTop + (Math.random() > 0.5 ? enemySpeed : -enemySpeed);
        let newLeft = enemy.offsetLeft + (Math.random() > 0.5? enemySpeed: -enemySpeed);

        if (newLeft < 0 || newLeft > mazeRect.width - enemy.offsetWidth){
            newLeft = enemy.ooffsetLeft;
        }

        enemy.style.top = newTop + "px";
        enemy.style.left = newLeft + "px";

        if (isColliding(player, enemy)){
            loseLife();
        }
    });

        }


  setInterval(moveEnemies, 100);


  /*Level System */

  function nextLevel() {
    level++;
    enemySpeed += 0.5;

    alert("level" + level);

    addEnemy(); 
    createPowerUp();

  }


  /*Unique Feature */

  function createPowerUp() {
    const power = document.createElement("div");
    power.style.background = "purple";
    power.style.width = "15px";
    power.style.height = "15px";
    power.style.position = "absolute";
    power.style.top = Math.random() * 400 + "px";
    power.style.left = Math.random() * 400 + "px";

    document.querySelector("main").appendChild(power);

    const powerCheck = setInterval(() => {
        if (isColliding(player, power)) {
           activatePowerUp();
           power.remove();
           clearInterval(powerCheck);
        }
        
    }, 100);
  }

  function activatePowerUp() {
    invincible = true;
    player.style.backgroundColor = "purple";

    setTimeout(() => {
        invincible = false;
        player.style.backgroundColor = "yellow";

    }, 5000);
  }

  /*Game Over*/

  function endGame(){
    gameOver = true;
    player.classList.add("dead");

    saveScore();

    setTimeout(() => {
        if (confirm("Restart?")) {
            location.reload();
        }
    }, 1500);
  } 

  /*Leaderboard*/

  function saveScore() {
    let name = prompt("Enter your name:");

    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    
    scores.push({ name: name, score: score });
    scores.sort((a, b) => b.score - a.score);
    scores = scores.slice(0, 5);

    localStorage.setItem("scores", JSON.stringify(scores));

  }

  