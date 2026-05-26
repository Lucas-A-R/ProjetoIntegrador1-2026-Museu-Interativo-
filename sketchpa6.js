let x = 0;
function setup() {
  createCanvas(600, 400);
  background(220);
  colorMode(HSB);
}

function draw() {
  let cor = map(x, 0, width, 0, 360);
  fill(cor, 100, 100);
  circle(x, 200, 40)
  x+=4;
}