/* Consullex — modal de acesso e contato honesto.
   Sem depoimentos simulados e sem envio fingido: o contato abre o
   aplicativo de e-mail da própria pessoa, com a mensagem pronta. */
(function () {
  "use strict";

  function initModal() {
    var loginBtn = document.querySelector(".btn-login");
    var modal = document.getElementById("loginModal");
    var closeBtn = document.getElementById("closeModal");
    if (!loginBtn || !modal || !closeBtn) return;
    var lastFocus = null;

    function open(event) {
      event.preventDefault();
      lastFocus = document.activeElement;
      modal.classList.add("active");
      closeBtn.focus();
    }
    function close() {
      modal.classList.remove("active");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    loginBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) close();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("active")) close();
    });
  }

  function initLeadForm() {
    var form = document.querySelector(".lead-form-box form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      var input = form.querySelector('input[type="email"]');
      if (!input || !input.value) return; // validação nativa cuida do resto
      event.preventDefault();
      var subject = encodeURIComponent("Quero uma conversa com a Consullex");
      var body = encodeURIComponent(
        "Olá, Consullex.\n\nQuero agendar uma conversa. Meu e-mail é " +
          input.value.trim() +
          ".\n\nObrigado(a)."
      );
      var note = document.getElementById("lead-note");
      if (note) {
        note.textContent =
          "Seu aplicativo de e-mail vai abrir com a mensagem pronta. É só revisar e enviar: nada é enviado sem você confirmar.";
      }
      window.location.href =
        "mailto:contato@consullex.com.br?subject=" + subject + "&body=" + body;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initModal();
    initLeadForm();
  });
})();
