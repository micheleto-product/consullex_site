/* Consullex — instalação do aplicativo (PWA) */
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(new URL("../sw.js", document.currentScript.src)).catch(function () {});
    });
  }

  var deferredPrompt = null;
  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
  });

  var installed =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  function showHelp() {
    var old = document.getElementById("pwa-help");
    if (old) old.remove();
    var box = document.createElement("div");
    box.id = "pwa-help";
    box.className = "pwa-help";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Como baixar o aplicativo Consullex");
    var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    box.innerHTML =
      '<button class="pwa-help-close" aria-label="Fechar">&times;</button>' +
      "<strong>Baixar o aplicativo Consullex</strong>" +
      (isIOS
        ? "<p>No iPhone ou iPad: toque em <b>Compartilhar</b> no Safari e depois em <b>Adicionar à Tela de Início</b>.</p>"
        : "<p>No Android ou computador: abra o menu do navegador (⋮) e toque em <b>Instalar aplicativo</b> ou <b>Adicionar à tela inicial</b>.</p>") +
      "<p>É gratuito, sem loja de aplicativos, e abre direto da tela inicial com o ícone da Consullex.</p>";
    document.body.appendChild(box);
    box.querySelector(".pwa-help-close").addEventListener("click", function () {
      box.remove();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-install-app]");
    buttons.forEach(function (button) {
      if (installed) {
        button.textContent = "Aplicativo instalado";
        button.disabled = true;
        return;
      }
      button.addEventListener("click", function () {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function () {
            deferredPrompt = null;
          });
        } else {
          showHelp();
        }
      });
    });
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    document.querySelectorAll("[data-install-app]").forEach(function (button) {
      button.textContent = "Aplicativo instalado";
      button.disabled = true;
    });
  });
})();
