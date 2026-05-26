function setup() {
    createCanvas(600, 600);
   background (220);
   raio = 10;
   crescimento = 5;
   g = 0
 }
 
 function draw() {
   background(220);
   background(220);
   fill (0, g, 0)
   circle(300, 300, raio)
   raio = raio + crescimento;
   g = g + (crescimento/2);
   
   if(raio>= 600 || raio <= 10){
     crescimento = crescimento * -1;
   }
 }

 function mouseClicked(){
    if (g<=150)
        window.location.href = 'PA3.html'
    else
        window.location.href = 'PA4.html'
  }