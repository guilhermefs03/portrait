function salvar() {
  const dados = {
    vidaAtual: document.getElementById("vidaAtual").value,
    vidaMax: document.getElementById("vidaMax").value,
    detAtual: document.getElementById("detAtual").value,
    detMax: document.getElementById("detMax").value
  };

  localStorage.setItem("rpgData", JSON.stringify(dados));
}

function atualizarOverlay() {
  const dados = JSON.parse(localStorage.getItem("rpgData"));

  if (!dados) return;

  const vidaPercent = (dados.vidaAtual / dados.vidaMax) * 100;
  const detPercent = (dados.detAtual / dados.detMax) * 100;

  const vidaBarra = document.getElementById("vida-barra");
  const detBarra = document.getElementById("det-barra");

  if (vidaBarra) {
    vidaBarra.style.width = vidaPercent + "%";
    document.getElementById("vida-texto").innerText =
      dados.vidaAtual + "/" + dados.vidaMax;
  }

  if (detBarra) {
    detBarra.style.width = detPercent + "%";
    document.getElementById("det-texto").innerText =
      dados.detAtual + "/" + dados.detMax;
  }
}

setInterval(atualizarOverlay, 200);