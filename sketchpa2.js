function setup() {
    createCanvas(600, 600);
    background (220);
    x= 300;
    y = 250;
    vx = 3;
    vy = 4;
    r = 0;
    g = 0;
    b = 0;
  }
  
  function draw() {
    background(220);
    fill (r, g, b)
    circle(x, y, 50)
    x = x + vx;
    y = y + vy;
    
    if(x >= 575 || x <= 25){
      vx = vx*-1;
      r= random(255);
      g= random(255);
      b= random(255);
    }
    
    
    if(y >= 575 || y <= 25){
      vy = vy*-1;
      r= random(255);
      g= random(255);
      b= random(255);
    }
  }

  function mouseClicked(){
    if (x<=300)
        window.location.href = 'PA5.html'
    else
        window.location.href = 'PA6.html'
  }