function selecionarTema() {
  const tema = parseInt(document.getElementById("tema").value);
  const resultado = document.getElementById("resultado");
  let mensagem = "";

  switch (tema) {
    case 1:
      mensagem = " Seu tema escolhido é: Desenvolvimento Web. Explore HTML, CSS e JavaScript para criar sites incríveis!";
      break;
    case 2:
      mensagem = " Seu tema escolhido é: Inteligência Artificial. Aprenda sobre algoritmos, redes neurais e machine learning!";
      break;
    case 3:
      mensagem = " Seu tema escolhido é: Jogos Digitais. Desenvolva habilidades em design, lógica e engines como Unity ou Unreal!";
      break;
    case 4:
      mensagem = " Seu tema escolhido é: Aplicativos Mobile. Crie apps para Android e iOS usando Flutter, React Native ou Kotlin!";
      break;
    case 5:
      mensagem = " Seu tema escolhido é: Robótica. Mergulhe em sensores, motores e programação embarcada para dar vida a máquinas!";
      break;
    case 6:
      mensagem = " Seu tema escolhido é: Segurança da Informação. Proteja sistemas, aprenda sobre criptografia e práticas de cibersegurança!";
      break;
    default:
      mensagem = "❌ Opção inválida. Por favor, digite um número de 1 a 6.";
  }

  resultado.innerHTML = mensagem;
}
