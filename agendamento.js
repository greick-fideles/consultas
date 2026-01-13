const servico = localStorage.getItem("servicoSelecionado");

if (servico) {
  document.getElementById("especialidade").value = servico;
}
