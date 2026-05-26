function setup() {
    //fundo
    createCanvas(600, 600);
    background (220);
    
    //Primeiro Retangulo
    fill(255);
    strokeWeight(10);
    rect(5, 5, 200, 400);
    
    //segundo Retangulo
    fill(255);
    strokeWeight(10);
    rect(195, 395, 400, 200);
    
    //terceiro Retangulo
    fill(255);
    strokeWeight(10);
    rect(495, 395, 100, 100);
    
    //quarto Retangulo
    fill(255, 255, 0);
    strokeWeight(10);
    rect(495, 495, 100, 100);
    
    //Primeiro Quadrado
    fill(255, 0, 0);
    strokeWeight(10);
    rect(195, 5, 400, 400);
    
    //Segundo Quadrado
    fill(0, 0, 255);
    strokeWeight(10);
    rect(5, 405, 190, 190);
    
    //Terceiro Quadrado
    fill(255);
    strokeWeight(10);
    rect(5, 5, 190, 200);
    


    // --- CONFIGURAÇÃO DOS TÍTULOS DAS SALAS ---
  strokeWeight(1);            
  textFont('Helvetica');      
  textStyle(BOLD);            
  
  textAlign(LEFT, BOTTOM);
  fill(0);                    
  textSize(22);
  text("SALA 1", 210, 40); 

  
  textAlign(LEFT, BOTTOM);
  fill(0);                    
  textSize(18);
  text("SALA 2", 15, 500);
  }
  
  function draw() {
  }

  function mouseClicked(){
    if (mouseY <= 400 && mouseX >= 200)
        window.location.href = 'PA1.html'

    if(mouseY > 400 && mouseX < 200)
        window.location.href = 'PA2.html'
  }