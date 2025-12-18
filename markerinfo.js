const canvas = document.getElementById("drawCanvas");
const ctx = canvas.getContext("2d");

/* ---------- RESIZE TO DOCUMENT ---------- */
function resizeCanvas() {
  canvas.width = document.documentElement.scrollWidth;
  canvas.height = document.documentElement.scrollHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

/* ---------- BRUSH ---------- */
let brushColor = "black";
let brushSize = 4;
let drawing = false;
let lastX = 0;
let lastY = 0;
let drawingEnabled = false; // only enable after clicking an image

/* ---------- DRAWING ---------- */
canvas.addEventListener("mousedown", e => {
  if (!drawingEnabled) return;
  drawing = true;
  lastX = e.pageX;
  lastY = e.pageY;
});

canvas.addEventListener("mouseup", () => {
  drawing = false;
});

canvas.addEventListener("mouseleave", () => {
  drawing = false;
});

canvas.addEventListener("mousemove", e => {
  if (!drawing || !drawingEnabled) return;

  const dx = e.pageX - lastX;
  const dy = e.pageY - lastY;
  const distance = Math.hypot(dx, dy);
  const step = 2;

  for (let i = 0; i < distance; i += step) {
    const x = lastX + (dx * i) / distance;
    const y = lastY + (dy * i) / distance;

    ctx.beginPath();
    ctx.arc(x, y, brushSize, 0, Math.PI * 2);
    ctx.fillStyle = brushColor;
    ctx.fill();
  }

  lastX = e.pageX;
  lastY = e.pageY;
});

/* ---------- BUTTONS / IMAGE CLICKS ---------- */
document.getElementById("blackBtn").addEventListener("click", () => {
  brushColor = "black";
  brushSize = 4;
  drawingEnabled = true; // enable drawing
});

document.getElementById("whiteBtn").addEventListener("click", () => {
  brushColor = "white";
  brushSize = 15;
  drawingEnabled = true; // enable drawing
});