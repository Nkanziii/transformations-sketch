
let colors = ["#E89C5D", "#0E05F2", "#AA05F2", "#5C05F2", "#0547F2", "#0547F2", "#E8C45D", "#E8845D", "#E8D45D"];

let angle = 0;

let count = 20;

let t = 0.01;

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
  rectMode(CENTER);
}

function draw() {
  background(0);

  let scl = map(sin(t), -1, 1, 0.5, 1);

  translate(width / 2, height / 2);
  rotate(angle);
  scale(scl);
  tiles();

  angle += 1;
  t += 1;
}

function tiles() {
  let sz = 50;

  for (let i = -count / 2; i < count / 2; i++) {
    for (let j = -count / 2; j < count / 2; j++) {
      let x = j * sz;
      let y = i * sz;
      
         
      let selectedColorIndex = round(i+j + frameCount/2.5) % colors.length
      let selectedColor = colors[selectedColorIndex];
      if (selectedColor) {
      stroke(selectedColor);
      }

      noFill();
      square(x, y, sz * 2);
      circle(x, y, sz * 2);
      triangle(-x, -y, x, -y, x, y);
      rotate(180);
    }
  }
}
