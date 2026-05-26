let x = 0, y=0;
let slider;
let slider2;
function setup() {
  createCanvas(400, 400);
  slider = createSlider(10, 200);
  slider2 = createSlider(10, 200);
  noStroke();
  colorMode(HSB);
}

function draw() {
  background(220);
  
  lamb = slider2;
  for(let x=0; x<width; x += 0.3){
    let cor = map(x, 0, width, 0, 360);
    y = slider.value() * sin(x/slider2.value()) + 200
    fill(cor, 100, 100);
    circle(x, y, 10);
  }
}