let a = 0;
function setup() {
  createCanvas(400, 400);
  background(220);
  strokeWeight(3);
}

function draw() {
  translate(width/2, height/2)
  let x = 100 * cos(a/3);
  let y = 100 * sin(a);
  stroke(255, 0, 0);
  point (x, y);
  a += 0.02;
}


/*
x = 10*(16*pow(sin(a), 3));
y = 10*(13*cos(a)) - 5*cos(2*a) - 2*cos(3*a) - cos(4*x));
*/