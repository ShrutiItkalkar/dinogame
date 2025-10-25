const dino = document.getElementById("dino");
const obstacle = document.getElementById("obstacle");
const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");
const gameOverText = document.getElementById("game-over");

let isJumping = false;
let score = 0;
let gameInterval;
let obstacleSpeed = 5;

// Jump function
function jump() {
  if (isJumping) return;
  isJumping = true;
  let position = 0;
  let upInterval = setInterval(() => {
    if (position >= 100) {
      clearInterval(upInterval);
      let downInterval = setInterval(() => {
        if (position <= 0) {
          clearInterval(downInterval);
          isJumping = false;
        }
        position -= 5;
        dino.style.bottom = position + "px";
      }, 20);
    }
    position += 5;
    dino.style.bottom = position + "px";
  }, 20);
}

// Handle key press
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    jump();
  }
});

// Start game
function startGame() {
  score = 0;
  scoreDisplay.textContent = score;
  gameOverText.style.display = "none";
  restartBtn.style.display = "none";
  obstacle.style.left = "600px";
  obstacleSpeed = 5;

  gameInterval = setInterval(() => {
    let obstaclePos = parseInt(window.getComputedStyle(obstacle).getPropertyValue("left"));
    obstaclePos -= obstacleSpeed;
    obstacle.style.left = obstaclePos + "px";

    // Collision detection
    const dinoBottom = parseInt(window.getComputedStyle(dino).getPropertyValue("bottom"));
    if (obstaclePos <= 100 && obstaclePos >= 50 && dinoBottom < 50) {
      gameOver();
    }

    // Reset obstacle
    if (obstaclePos <= -20) {
      obstacle.style.left = "600px";
      score++;
      scoreDisplay.textContent = score;
      // Increase speed
      if (score % 5 === 0) obstacleSpeed += 1;
    }
  }, 20);
}

// Game over
function gameOver() {
  clearInterval(gameInterval);
  gameOverText.style.display = "block";
  restartBtn.style.display = "inline-block";
}

// Restart button
restartBtn.addEventListener("click", () => {
  startGame();
});

// Start initially
startGame();
