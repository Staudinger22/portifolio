// Muda a mensagem da página inicial de acordo com a hora do dia
function mostrarSaudacao() {
  const local = document.getElementById("saudacao");

  if (local === null) {
    return; // essa página não tem saudação
  }

  const horaAgora = new Date().getHours();
  let texto = "Boa noite, seja bem-vindo(a)!";

  if (horaAgora >= 5 && horaAgora < 12) {
    texto = "Bom dia, seja bem-vindo(a)!";
  } else if (horaAgora >= 12 && horaAgora < 18) {
    texto = "Boa tarde, seja bem-vindo(a)!";
  }

  local.textContent = texto;
}

mostrarSaudacao();