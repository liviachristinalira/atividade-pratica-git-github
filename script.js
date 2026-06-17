document
  .getElementById("formCadastro")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const mensagemDiv = document.getElementById("mensagem");

    // DESENVOLVEDOR A: CAPTURE O VALOR DO INPUT DE EMAIL AQUI
    // (A captura já estava no topo, mas movi para cá para ficar na sua seção!)
    const email = document.getElementById("email").value;

    // DESENVOLVEDOR B: CAPTURE O VALOR DA SENHA E FAÇA A VALIDAÇÃO DE TAMANHO AQUI
    const senhaInput = document.getElementById("senha");
    const senhaValor = senhaInput.value;

    // Limpa a classe de erro toda vez que o botão for clicado (para resetar o visual)
    senhaInput.classList.remove("erro");

    // Validação de tamanho
    if (senhaValor.length < 6) {
      senhaInput.classList.add("erro");
      mensagemDiv.innerText = "A senha deve ter pelo menos 6 caracteres.";
      mensagemDiv.style.color = "red";

      // O 'return' faz o código parar aqui e não executar a mensagem de sucesso abaixo
      return;
    }

    // LÓGICA DE EXIBIÇÃO
    // Se passar na validação acima, o código chega aqui e exibe o sucesso.
    mensagemDiv.innerText = `Usuário ${nome} com o e-mail ${email} cadastrado com sucesso!`;
    mensagemDiv.style.color = "green";
  });
