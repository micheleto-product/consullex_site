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

  /* Ações do guia: salvar neste aparelho (mesma chave da lista de guias),
     compartilhar e imprimir/PDF. Só em páginas de guia, sem servidor. */
  document.addEventListener("DOMContentLoaded", function () {
    var m = window.location.pathname.match(/\/artigos\/([^/]+\.html)$/);
    if (!m || m[1] === "index.html") return;
    var arquivo = m[1];
    /* Continuar lendo: histórico só neste aparelho, sem servidor. */
    try {
      var HK = "consullex-historico-leitura";
      var hist = JSON.parse(window.localStorage.getItem(HK) || "[]") || [];
      var titulo = (document.querySelector("h1") || {}).textContent || document.title;
      hist = hist.filter(function (h) { return h && h.a !== arquivo; });
      hist.unshift({ a: arquivo, t: titulo.trim().slice(0, 120), q: Date.now() });
      window.localStorage.setItem(HK, JSON.stringify(hist.slice(0, 6)));
    } catch (e) {}
    var ancora = document.querySelector(".meta") || document.querySelector("h1");
    if (!ancora || document.querySelector(".guia-acoes")) return;
    var CHAVE = "consullex-guias-salvos";
    function ler() {
      try { return JSON.parse(window.localStorage.getItem(CHAVE) || "[]") || []; }
      catch (e) { return []; }
    }
    function gravar(lista) {
      try { window.localStorage.setItem(CHAVE, JSON.stringify(lista)); } catch (e) {}
    }
    var bar = document.createElement("div");
    bar.className = "guia-acoes";
    bar.setAttribute("aria-label", "Ações deste guia");
    var btnSalvar = document.createElement("button");
    btnSalvar.type = "button";
    btnSalvar.className = "guia-acao";
    function pintarSalvar() {
      var ativo = ler().indexOf(arquivo) !== -1;
      btnSalvar.setAttribute("aria-pressed", ativo ? "true" : "false");
      btnSalvar.textContent = ativo ? "\u2605 Salvo neste aparelho" : "\u2606 Salvar guia";
    }
    btnSalvar.addEventListener("click", function () {
      var lista = ler();
      var i = lista.indexOf(arquivo);
      if (i === -1) lista.push(arquivo); else lista.splice(i, 1);
      gravar(lista); pintarSalvar();
    });
    pintarSalvar();
    var btnCompartilhar = document.createElement("button");
    btnCompartilhar.type = "button";
    btnCompartilhar.className = "guia-acao";
    btnCompartilhar.textContent = "Compartilhar";
    var aviso = document.createElement("span");
    aviso.className = "guia-acoes-aviso";
    aviso.setAttribute("role", "status");
    btnCompartilhar.addEventListener("click", function () {
      var dados = { title: document.title, url: window.location.href };
      if (navigator.share) {
        navigator.share(dados).catch(function () {});
      } else if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(dados.url).then(function () {
          aviso.textContent = "Link copiado.";
        }).catch(function () { aviso.textContent = dados.url; });
      } else {
        aviso.textContent = dados.url;
      }
    });
    var btnImprimir = document.createElement("button");
    btnImprimir.type = "button";
    btnImprimir.className = "guia-acao";
    btnImprimir.textContent = "Imprimir / PDF";
    btnImprimir.addEventListener("click", function () { window.print(); });
    var linkSalvos = document.createElement("a");
    linkSalvos.className = "guia-acao guia-acao-link";
    linkSalvos.href = "./?salvos=1";
    linkSalvos.textContent = "Meus guias salvos";
    bar.appendChild(btnSalvar);
    bar.appendChild(btnCompartilhar);
    bar.appendChild(btnImprimir);
    bar.appendChild(linkSalvos);
    bar.appendChild(aviso);
    ancora.parentNode.insertBefore(bar, ancora.nextSibling);
  });

  /* Continuar lendo na home: mostra os últimos guias abertos neste
     aparelho, com opção de limpar. Nada sai do navegador. */
  document.addEventListener("DOMContentLoaded", function () {
    var caixa = document.getElementById("continuar-lendo");
    if (!caixa) return;
    var HK = "consullex-historico-leitura";
    var hist = [];
    try { hist = JSON.parse(window.localStorage.getItem(HK) || "[]") || []; } catch (e) {}
    hist = hist.filter(function (h) { return h && /^[a-z0-9-]+\.html$/.test(h.a || ""); });
    if (!hist.length) return;
    var titulo = document.createElement("h2");
    titulo.textContent = "Continuar lendo";
    caixa.appendChild(titulo);
    var lista = document.createElement("ul");
    lista.className = "continuar-lista";
    hist.slice(0, 4).forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "artigos/" + h.a;
      a.textContent = h.t || h.a;
      li.appendChild(a);
      lista.appendChild(li);
    });
    caixa.appendChild(lista);
    var limpar = document.createElement("button");
    limpar.type = "button";
    limpar.className = "continuar-limpar";
    limpar.textContent = "Limpar histórico neste aparelho";
    limpar.addEventListener("click", function () {
      try { window.localStorage.removeItem(HK); } catch (e) {}
      caixa.hidden = true;
      caixa.textContent = "";
    });
    caixa.appendChild(limpar);
    caixa.hidden = false;
  });
})();
