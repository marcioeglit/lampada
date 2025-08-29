let estado = "apagada";
const botao = document.getElementById("botao");
const lampada = document.getElementById("lampada");

botao.addEventListener("click", function trocar() {
  if (estado == "apagada") {
    lampada.src = "imagens/acesa.png";
    document.getElementById("botao").textContent = "Apagar";
    estado = "acesa";
  } else if (estado == "acesa") {
    lampada.src = "imagens/apagada.png";
    document.getElementById("botao").textContent = "Acender";
    estado = "apagada";
  }
});

lampada.addEventListener("mouseover", function alterarover() {
  if (estado == "quebrada") {
  } else {
    document.getElementById("botao").textContent = "Apagar";
    lampada.src = "imagens/acesa.png";
    estado = "acesa";
  }
});

lampada.addEventListener("mouseout", function alterarout() {
  if (estado == "quebrada") {
  } else {
    document.getElementById("botao").textContent="Acender"
    lampada.src = "imagens/apagada.png";
    estado = "apagada";
  }
});

lampada.addEventListener("dblclick", function quebrar() {
  lampada.src = "imagens/quebrada.png";
  estado = "quebrada";
  document.getElementById("botao").textContent = "VOCÊ QUEBROU A LAMPADA 😡";
});
