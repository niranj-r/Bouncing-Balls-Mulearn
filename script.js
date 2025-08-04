const gameArea = document.getElementById("gameArea");
const target = document.getElementById("target");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");
const scoreValue = document.getElementById("scoreValue");

let balls = [];
let score = 0;
let paused = false;

// create ball object
function spawnBall(x, y) {
  const size = Math.random() * 30 + 15;
  const div = document.createElement("div");
  div.classList.add("ball");
  div.style.width = size + "px";
  div.style.height = size + "px";

  gameArea.appendChild(div);
  balls.push({
    el: div,
    x,
    y,
    vx: Math.random() * 4 - 2,
    vy: Math.random() * 4 - 2,
    size,
  });
}

// start with 3 balls
spawnBall(100, 100);
spawnBall(300, 200);
spawnBall(500, 150);

// moving target
let tx = 200,
  ty = 150,
  tvx = 2,
  tvy = 2;

// make trails
function leaveTrail(ball) {
  const t = document.createElement("div");
  t.classList.add("trail");
  t.style.width = ball.size + "px";
  t.style.height = ball.size + "px";
  t.style.left = ball.x + "px";
  t.style.top = ball.y + "px";
  gameArea.appendChild(t);
  setTimeout(() => t.remove(), 600);
}

// run animation
function update() {
  if (!paused) {
    balls.forEach((ball, i) => {
      ball.x += ball.vx;
      ball.y += ball.vy;
      // bounce walls
      if (ball.x < 0 || ball.x > innerWidth - ball.size) ball.vx *= -1;
      if (ball.y < 0 || ball.y > innerHeight - ball.size) ball.vy *= -1;
      ball.el.style.left = ball.x + "px";
      ball.el.style.top = ball.y + "px";
      leaveTrail(ball);

      // collision with target?
      const dx = ball.x - tx;
      const dy = ball.y - ty;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < (ball.size + 50) / 2) {
        score++;
        scoreValue.innerText = score;
        // spark
        const s = document.createElement("div");
        s.classList.add("spark");
        s.style.left = tx + "px";
        s.style.top = ty + "px";
        gameArea.appendChild(s);
        setTimeout(() => s.remove(), 400);
      }
    });

    // move target
    tx += tvx;
    ty += tvy;
    if (tx < 0 || tx > innerWidth - 50) tvx *= -1;
    if (ty < 0 || ty > innerHeight - 50) tvy *= -1;
    target.style.left = tx + "px";
    target.style.top = ty + "px";
  }
  requestAnimationFrame(update);
}
update();

// click to add / remove balls
gameArea.addEventListener("click", (e) => {
  if (e.target.classList.contains("ball")) {
    // delete ball
    e.target.remove();
    balls = balls.filter((b) => b.el !== e.target);
  } else {
    spawnBall(e.clientX, e.clientY);
  }
});

// pause/resume/reset
pauseBtn.onclick = () => {
  paused = true;
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
};

resumeBtn.onclick = () => {
  paused = false;
  resumeBtn.disabled = true;
  pauseBtn.disabled = false;
};

resetBtn.onclick = () => {
  balls.forEach((b) => b.el.remove());
  balls = [];
  score = 0;
  scoreValue.innerText = 0;
};
