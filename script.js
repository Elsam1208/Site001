// =======================
// LOGIN
// =======================

const formLogin = document.getElementById("formLogin");

if (formLogin) {

  formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    const usuario = document.getElementById("usuario").value;

    const senha = document.getElementById("senha").value;

    const mensagem = document.getElementById("mensagem");

    // Login correto
    if (usuario === "admin" && senha === "1234") {

      mensagem.style.color = "green";

      mensagem.innerText = "Login realizado com sucesso!";

      // Redireciona após 1 segundo
      setTimeout(() => {

        window.location.href = "conteudo.html";

      }, 1000);

    } else {

      mensagem.style.color = "red";

      mensagem.innerText = "Usuário ou senha inválidos!";
    }

  });

}


// =======================
// CADASTRO
// =======================

const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {

  formCadastro.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;

    const email = document.getElementById("email").value;

    const celular = document.getElementById("celular").value;

    const senha = document.getElementById("senhaCadastro").value;

    const confirmarSenha = document.getElementById("confirmarSenha").value;

    const mensagem = document.getElementById("mensagemCadastro");

    // Campos vazios
    if (
      nome === "" ||
      email === "" ||
      celular === "" ||
      senha === "" ||
      confirmarSenha === ""
    ) {

      mensagem.style.color = "red";

      mensagem.innerText = "Preencha todos os campos!";

      return;
    }

    // Senhas diferentes
    if (senha !== confirmarSenha) {

      mensagem.style.color = "red";

      mensagem.innerText = "As senhas não coincidem!";

      return;
    }

    // Sucesso
    mensagem.style.color = "green";

    mensagem.innerText = "Cadastro realizado com sucesso!";

  });

}


// =======================
// ESQUECEU SENHA
// =======================

const formEsqueceuSenha = document.getElementById("formEsqueceuSenha");

if (formEsqueceuSenha) {

  formEsqueceuSenha.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("emailRecuperacao").value;

    const mensagem = document.getElementById("mensagemRecuperacao");

    // Verifica campo vazio
    if (email === "") {

      mensagem.style.color = "red";

      mensagem.innerText = "Digite seu email!";

      return;
    }

    // Sucesso
    mensagem.style.color = "green";

    mensagem.innerText = "Link de recuperação enviado!";

  });

}