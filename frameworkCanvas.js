const body = document.getElementsByTagName("body")[0];
const canvas = document.createElement("canvas");
canvas.height = window.innerHeight - 50;
canvas.width = window.innerWidth - 50;
body.appendChild(canvas);
const ctx = canvas.getContext("2d");
const arco = document.getElementsByTagName("arco");


const objArco = {
    x: 100,
    y: 100,
    cor: "red",
    r: 50,

    desenhar: function ( raio, x, y, cor, rad) {
        ctx.beginPath();
        ctx.arc(x || this.x,
            y || this.y,
            raio || this.r,
            0,
            rad || 2 * Math.PI, true);
        ctx.fillStyle = cor || this.cor;
        ctx.fill();
        ctx.closePath();
    }
};
function desenharFormas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let velocidade = 2;
    if (arco) {

        for (let a of arco) {
            let raio = a.getAttribute("raio");
            let posX = a.getAttribute("posX");
            let posY = a.getAttribute("posY");
            let cor = a.getAttribute("cor");
            let mover = a.getAttribute("mover");
            let grau = parseInt(a.getAttribute("grau"));
            let rad = grau * (Math.PI / 180);
            objArco.desenhar(raio, posX, posY, cor, rad);
            if(mover){
                if(mover=== "acima") posY+=velocidade;
                if(mover=== "abaixo") posY-=velocidade;
                if(mover=== "esquerda") posX+=velocidade;
                if(mover=== "direita") posX-=velocidade;
                a.setAttribute("posX", posX);
                a.setAttribute("posY", posY);
            }
        }
    }
    requestAnimationFrame(desenharFormas);
}
desenharFormas();

