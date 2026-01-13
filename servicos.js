document.querySelectorAll(".service-card").forEach(card => {
  card.addEventListener("click", () => {
    const servico = card.getAttribute("data-servico");

    // salva a especialidade
    localStorage.setItem("servicoSelecionado", servico);

    // vai para agendamento
    window.location.href = "agendamento.html";
  });
});
