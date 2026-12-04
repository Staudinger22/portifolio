// Mostra a explicação de cada tecnologia quando o botão é clicado
const explicacoes = {
  arduino: {
    titulo: "Arduino",
    texto: "É uma placa eletrônica que liga os botões do totem ao sistema. Quando alguém aperta um botão, o Arduino percebe e avisa o programa para mudar o que aparece na tela."
  },
  python: {
    titulo: "Python",
    texto: "É a linguagem de programação que usamos na parte lógica do projeto, cuidando do funcionamento por trás da tela."
  },
  html: {
    titulo: "HTML",
    texto: "Monta o layout que aparece na tela da TV. Não é um site aberto na internet, é só a interface do totem."
  },
  mdf: {
    titulo: "MDF",
    texto: "É a madeira prensada que usamos para construir a estrutura externa do totem. Nós mesmos montamos e pintamos."
  }
};

const botoes = document.querySelectorAll(".botao-tec");
const tituloTec = document.getElementById("titulo-tec");
const textoTec = document.getElementById("texto-tec");

botoes.forEach(function (botao) {
  botao.addEventListener("click", function () {
    const escolhida = explicacoes[botao.dataset.tec];

    tituloTec.textContent = escolhida.titulo;
    textoTec.textContent = escolhida.texto;

    // marca só o botão clicado
    botoes.forEach(function (outro) {
      outro.classList.remove("selecionado");
    });
    botao.classList.add("selecionado");
  });
});