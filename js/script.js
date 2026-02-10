const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    confirm("Parabéns, você clicou no botão!");
});

function alterarFundo(){

    const fundo = document.body;

    fundo.style.backgroundColor = fundo.style.backgroundColor === "black" ? "white" : "black";
}

let valor = 0;
let valor2 = 0;
document.addEventListener("keydown", (e) => {
    console.log(e.key);


    const quad = document.getElementById("quad");

    if (e.key === "ArrowRight") {

        valor += 10;
        quad.style.left = valor + "px";
    }
    if (e.key === "ArrowLeft") {

        valor -= 10;
        quad.style.left = valor + "px";
    }

    if (e.key === "ArrowUp") {

        valor2 -= 10;
        quad.style.top = valor2 + "px";
    }
    if (e.key === "ArrowDown") {

        valor2 += 10;
        quad.style.top = valor2 + "px";
    }

    alterarFundo();
});

//ArrowUp
//ArrowDown
//ArrowRight
//ArrowLeft