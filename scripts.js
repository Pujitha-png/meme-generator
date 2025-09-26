
const imageFileInput = document.querySelector("#imageFileInput");
const topTextInput = document.querySelector("#topTextInput");
const bottomTextInput = document.querySelector("#bottomTextInput");
const generateBtn = document.querySelector("#generateBtn");
const downloadBtn = document.querySelector("#downloadBtn");
const canvas = document.querySelector("#meme");
const ctx = canvas.getContext("2d");

let image = new Image();

// Load image
imageFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  image.src = URL.createObjectURL(file);
  image.onload = () => drawPlaceholder();
});

// Generate meme
generateBtn.addEventListener("click", () => {
  if (!image.src) return alert("Please select an image!");
  if (!image.complete) {
    image.onload = drawMeme;
  } else {
    drawMeme();
  }
});

function drawMeme() {
  const canvasWidth = canvas.width;
  const canvasHeight = canvas.height;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  // Scale image to fit canvas
  const scale = Math.min(canvasWidth / image.width, canvasHeight / image.height);
  const imgWidth = image.width * scale;
  const imgHeight = image.height * scale;
  const x = (canvasWidth - imgWidth) / 2;
  const y = (canvasHeight - imgHeight) / 2;

  // Draw image
  ctx.drawImage(image, x, y, imgWidth, imgHeight);

  const fontSize = Math.floor(canvasWidth / 10);
  ctx.font = `${fontSize}px 'Comic Sans MS', Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  ctx.lineWidth = fontSize / 4;
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#000";

  const padding = 10; // small space from image edge

  // Top text: relative to image
  ctx.textBaseline = "top";
  ctx.strokeText(topTextInput.value.toUpperCase(), x + imgWidth / 2, y + padding);
  ctx.fillText(topTextInput.value.toUpperCase(), x + imgWidth / 2, y + padding);

  // Bottom text: relative to image
  ctx.textBaseline = "bottom";
  ctx.strokeText(bottomTextInput.value.toUpperCase(), x + imgWidth / 2, y + imgHeight - padding);
  ctx.fillText(bottomTextInput.value.toUpperCase(), x + imgWidth / 2, y + imgHeight - padding);
}


// Download meme
downloadBtn.addEventListener("click", () => {
  if (!image.src) return;
  const link = document.createElement("a");
  link.download = "meme.png";
  link.href = canvas.toDataURL();
  link.click();
});

// Placeholder before image selected
function drawPlaceholder() {
  canvas.width = 500;
  canvas.height = 400;
  ctx.fillStyle = "#eee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#aaa";
  ctx.font = "20px 'Arial', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("Select an image and click Generate Meme", canvas.width / 2, canvas.height / 2);
}

// Initial placeholder
drawPlaceholder();
