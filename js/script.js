function cadastrarPet() {
  const nome = document.getElementById("nome").value;
  const especie = document.getElementById("especie").value;

  const sexoSelecionado = document.querySelector('input[name="sexo"]:checked');
  const sexo = sexoSelecionado ? sexoSelecionado.value : "Não informado";

  const servicos = Array.from(document.querySelectorAll(".serv:checked"))
    .map(el => el.value)
    .join(", ");

  // salvar (opcional)
  localStorage.setItem("nomePet", nome);

  // preencher modal
  document.getElementById("mNome").textContent = nome;
  document.getElementById("mEspecie").textContent = especie;
  document.getElementById("mSexo").textContent = sexo;
  document.getElementById("mServicos").textContent = servicos;

  // mostrar modal
  document.getElementById("modalComprovante").style.display = "block";

  return false;
}



function fecharModal() {
  document.getElementById("modalComprovante").style.display = "none";
}
