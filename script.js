const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Logical game screen dimensions (16:9)
const GAME_WIDTH = 960;
const GAME_HEIGHT = 540;
canvas.width = GAME_WIDTH;
canvas.height = GAME_HEIGHT;

// Basic game state
const state = {
  time: 0,
  lastTimestamp: 0,
};

function drawGrid() {
  const step = 48;
  ctx.strokeStyle = "rgba(76, 224, 210, 0.06)";
  ctx.lineWidth = 1;

  for (let x = 0; x <= GAME_WIDTH; x += step) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, GAME_HEIGHT);
    ctx.stroke();
  }

  for (let y = 0; y <= GAME_HEIGHT; y += step) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(GAME_WIDTH, y);
    ctx.stroke();
  }
}

function drawArena() {
  // Background fill
  const bg = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  bg.addColorStop(0, "#121826");
  bg.addColorStop(1, "#0b101b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  drawGrid();

  // Soft pulsing center ring to confirm the render loop is running
  const pulse = Math.sin(state.time * 2.5) * 6;
  ctx.save();
  ctx.beginPath();
  ctx.arc(GAME_WIDTH / 2, GAME_HEIGHT / 2, 110 + pulse, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(76, 224, 210, 0.25)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

function drawTitleOverlay() {
  ctx.save();
  ctx.textAlign = "center";

  ctx.fillStyle = "#4ce0d2";
  ctx.font = "bold 56px 'Segoe UI', Tahoma, sans-serif";
  ctx.fillText("DASH HUNTER", GAME_WIDTH / 2, GAME_HEIGHT / 2 - 10);

  ctx.fillStyle = "#b7c4d8";
  ctx.font = "20px 'Segoe UI', Tahoma, sans-serif";
  ctx.fillText(
    "Canvas Ready — 960 × 540",
    GAME_WIDTH / 2,
    GAME_HEIGHT / 2 + 34
  );

  ctx.restore();
}

function update(dt) {
  state.time += dt;
}

function render() {
  drawArena();
  drawTitleOverlay();
}

function gameLoop(timestamp) {
  if (!state.lastTimestamp) {
    state.lastTimestamp = timestamp;
  }

  const dt = Math.min((timestamp - state.lastTimestamp) / 1000, 0.05);
  state.lastTimestamp = timestamp;

  update(dt);
  render();

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
