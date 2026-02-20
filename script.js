
   // COMMON FUNCTIONS


function showAlert(message) {
  alert(message);
}

function showValue(text) {
  document.getElementById("chartInfo").textContent = text;
}


 // CANVAS DRAWING


const drawingCanvas = document.getElementById("canvasDrawing");
const drawCtx = drawingCanvas.getContext("2d");

// Draw sun
drawCtx.beginPath();
drawCtx.arc(300, 200, 60, 0, Math.PI * 2);
drawCtx.fillStyle = "orange";
drawCtx.fill();

// Draw sun rays
for (let i = 0; i < 12; i++) {
  drawCtx.beginPath();
  drawCtx.moveTo(300, 200);
  drawCtx.lineTo(
    300 + Math.cos(i * Math.PI / 6) * 100,
    200 + Math.sin(i * Math.PI / 6) * 100
  );
  drawCtx.stroke();
}


  //SPEAKER BADGE


const badgeCanvas = document.getElementById("badgeCanvas");
const badgeCtx = badgeCanvas.getContext("2d");

const speakerName = "Jane Doe";
const speakerRole = "Keynote Speaker";

// Background
badgeCtx.fillStyle = "#003366";
badgeCtx.fillRect(0, 0, 400, 200);

// Logo
badgeCtx.beginPath();
badgeCtx.arc(50, 50, 30, 0, Math.PI * 2);
badgeCtx.fillStyle = "#ffcc00";
badgeCtx.fill();

// Text
badgeCtx.fillStyle = "white";
badgeCtx.font = "20px Arial";
badgeCtx.fillText(speakerName, 100, 80);
badgeCtx.font = "16px Arial";
badgeCtx.fillText(speakerRole, 100, 110);


//CANVAS ANIMATION


const animationCanvas = document.getElementById("animationCanvas");
const animCtx = animationCanvas.getContext("2d");

let xPosition = 50;
let circleColor = "red";

function animate() {
  animCtx.clearRect(0, 0, 600, 300);

  animCtx.beginPath();
  animCtx.arc(xPosition, 150, 20, 0, Math.PI * 2);
  animCtx.fillStyle = circleColor;
  animCtx.fill();

  xPosition += 2;
  if (xPosition > 600) {
    xPosition = 0;
  }

  requestAnimationFrame(animate);
}

animationCanvas.addEventListener("click", () => {
  circleColor = circleColor === "red" ? "blue" : "red";
});

animate();
