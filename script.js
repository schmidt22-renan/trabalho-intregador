const gojo = document.getElementById("lampada");

function azul() {
    if (gojo) {
        gojo.src = "vermelho.png"; 
        document.body.style.background = "#ff0000ff";
    }
}

function vermelho() {
    if (gojo) {
        gojo.src = "azul.png"; 
        document.body.style.background = "#001affff";
    }
}