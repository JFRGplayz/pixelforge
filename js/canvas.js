
const canvas = document.getElementById("pixel-canvas");
const ctx = canvas.getContext("2d");

let currentColour = "#e58b45";
let brushSize = 1;
let isDrawing = false;
let gridVisible = false;
let zoom = 512;

ctx.imageSmoothingEnabled = false;

function drawPixel(x, y) {
    ctx.fillStyle = currentColour;
    ctx.fillRect(x, y, brushSize, brushSize);
}

function getPixelPosition(event) {
    const rect = canvas.getBoundingClientRect();

    const x = Math.floor(
        (event.clientX - rect.left) / rect.width * canvas.width
    );

    const y = Math.floor(
        (event.clientY - rect.top) / rect.height * canvas.height
    );

    return { x, y };
}

function handleDraw(event) {
    if (!isDrawing) return;

    const position = getPixelPosition(event);

    if (
        position.x < 0 ||
        position.y < 0 ||
        position.x >= canvas.width ||
        position.y >= canvas.height
    ) return;

    drawPixel(position.x, position.y);

    document.getElementById("cursor-position").textContent =
        `X: ${position.x} Y: ${position.y}`;
}

canvas.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;

    isDrawing = true;
    canvas.setPointerCapture(event.pointerId);
    handleDraw(event);
});

canvas.addEventListener("pointermove", handleDraw);

canvas.addEventListener("pointerup", () => {
    isDrawing = false;
});

canvas.addEventListener("pointercancel", () => {
    isDrawing = false;
});

canvas.addEventListener("lostpointercapture", () => {
    isDrawing = false;
});

function resizeCanvas(width, height) {
    const image = document.createElement("canvas");
    image.width = canvas.width;
    image.height = canvas.height;

    image.getContext("2d").drawImage(canvas, 0, 0);

    canvas.width = width;
    canvas.height = height;

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(image, 0, 0, width, height);

    document.getElementById("canvas-dimensions").textContent =
        `${width} × ${height}`;
}

function setZoom(value) {
    zoom = Math.max(128, Math.min(1024, value));

    canvas.style.width = `${zoom}px`;
    canvas.style.height = `${zoom}px`;

    document.getElementById("zoom-level").textContent =
        `${Math.round(zoom / 512 * 100)}%`;
}

document.getElementById("zoom-in").addEventListener("click", () => {
    setZoom(zoom + 64);
});

document.getElementById("zoom-out").addEventListener("click", () => {
    setZoom(zoom - 64);
});

document.getElementById("grid-toggle").addEventListener("click", event => {
    gridVisible = !gridVisible;

    event.currentTarget.classList.toggle("active", gridVisible);

    canvas.style.backgroundImage = gridVisible
        ? "linear-gradient(to right, #0002 1px, transparent 1px), linear-gradient(to bottom, #0002 1px, transparent 1px)"
        : "none";

    canvas.style.backgroundSize = gridVisible
        ? `${zoom / canvas.width}px ${zoom / canvas.height}px`
        : "auto";
});

setZoom(512);
