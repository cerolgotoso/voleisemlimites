function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function enviarFormulario(event) {
  event.preventDefault();
  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const mensagem = document.getElementById('mensagemTexto').value;

  if (nome && email && mensagem) {
    document.getElementById('mensagem').innerText = "Mensagem enviada com sucesso!";
    document.getElementById('contato-form').reset();
  } else {
    document.getElementById('mensagem').innerText = "Por favor, preencha todos os campos.";
  }
}

document.getElementById('contato-form').addEventListener('submit', enviarFormulario);