// const SCREEN_HEIGHT = Math.floor(window.innerHeight * 0.98);
// const SCREEN_WIDTH = Math.floor(window.innerWidth * 0.99);
const SCREEN_HEIGHT = 900;
const SCREEN_WIDTH = 900;

const BACKGROUND_COLOR = "#000000";
const FOREGROUND_COLOR = "#39FF14";

const BLOCK_SIZE = 16;

const FPS = 60;
const CAMERA_DISTANCE = 1;

const canvas = document.getElementById("screen");
const ctx = canvas.getContext("2d");
let noFrames = 1;

setScreenProperties();

function setScreenProperties() {
  canvas.style.height = `${SCREEN_HEIGHT}px`;
  canvas.style.width = `${SCREEN_WIDTH}px`;
  canvas.height = SCREEN_HEIGHT;
  canvas.width = SCREEN_WIDTH;
  canvas.style.backgroundColor = BACKGROUND_COLOR;
}

function clear() {
  ctx.fillStyle = BACKGROUND_COLOR;
  ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}

function drawLine(p1, p2) {
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = FOREGROUND_COLOR;
  ctx.stroke();
}

function fillQuad(p1, p2, p3, p4) {
  ctx.fillStyle = FOREGROUND_COLOR;
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.lineTo(p4.x, p4.y);
  ctx.closePath();
  ctx.fill();
}

function toScreenCoords({ x, y }) {
  return {
    x: ((x + 1) / 2) * SCREEN_WIDTH,
    y: (1 - (y + 1) / 2) * SCREEN_HEIGHT,
  };
}

function projectToZ({ x, y, z }) {
  return {
    x: x / z,
    y: y / z,
  };
}

function translateZ({ x, y, z }, dz) {
  return { x, y, z: z + dz };
}

function rotateXz({ x, y, z }, angle) {
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  return {
    x: x * cos - z * sin,
    y,
    z: x * sin + z * cos,
  };
}

function drawPoint(p) {
  const x = p.x - BLOCK_SIZE / 2;
  const y = p.y - BLOCK_SIZE / 2;
  //   if (x > SCREEN_WIDTH || y > SCREEN_HEIGHT) {
  //     throw Error(`(${x}, ${y}) is outside the screen`);
  //   }
  ctx.fillStyle = FOREGROUND_COLOR;
  ctx.fillRect(x, y, BLOCK_SIZE, BLOCK_SIZE);
}

const points = [
  { x: -0.25, y: 0.25, z: 0.25 },
  { x: 0.25, y: 0.25, z: 0.25 },
  { x: 0.25, y: -0.25, z: 0.25 },
  { x: -0.25, y: -0.25, z: 0.25 },

  { x: -0.25, y: 0.25, z: -0.25 },
  { x: 0.25, y: 0.25, z: -0.25 },
  { x: 0.25, y: -0.25, z: -0.25 },
  { x: -0.25, y: -0.25, z: -0.25 },
];

const lines = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],

  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],

  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

const intervalId = setInterval(() => {
  clear();
  const angleRadian = (Math.PI * noFrames) / FPS;

  for (const p of points) {
    drawPoint(
      toScreenCoords(
        projectToZ(translateZ(rotateXz(p, angleRadian), CAMERA_DISTANCE)),
      ),
    );
  }

  for (const indices of lines) {
    const ps = indices.map((i) =>
      toScreenCoords(
        projectToZ(
          translateZ(rotateXz(points[i], angleRadian), CAMERA_DISTANCE),
        ),
      ),
    );
    drawLine(...ps);
  }

  noFrames += 1;
  // clearInterval(intervalId);
}, 1000 / FPS);
