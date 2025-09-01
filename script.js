document.getElementById("meuFormulario").addEventListener("submit", function(event) {
    event.preventDefault();
  
    const form = event.target;
    const dados = {
      nome: form.nome.value,
      email: form.email.value,
      senha: form.senha.value,
      idade: form.idade.value,
      dataNascimento: form.dataNascimento.value,
      genero: form.genero.value,
      interesses: Array.from(form.querySelectorAll('input[name="interesses"]:checked')).map(i => i.value),
      estado: form.estado.value
    };
  
    console.log(dados); // Mostra no console
    document.getElementById("resultado").textContent = JSON.stringify(dados, null, 2); // Mostra na página
  });