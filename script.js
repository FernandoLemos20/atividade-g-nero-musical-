function selecionarGenero() {
  let opcao = parseInt(document.getElementById("opcao").value);
  let resultado = document.getElementById("resultado");
  let genero = "";

  switch (opcao) {
    case 1:
      genero = "Rock";
      break;
    case 2:
      genero = "Pop";
      break;
    case 3:
      genero = "Hip Hop";
      break;
    case 4:
      genero = "Eletrônica";
      break;
    case 5:
      genero = "Jazz";
      break;
    case 6:
      genero = "Clássica";
      break;
    default:
      resultado.innerHTML = "Opção inválida! Por favor, escolha um número de 1 a 6.";
      return;
  }

  resultado.innerHTML = "Seu gênero musical preferido é: <strong>" + genero + "</strong>";
}
