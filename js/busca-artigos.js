/* Consullex — busca nos guias: filtra no próprio aparelho, sem enviar
   nada para servidor. Aceita busca sem acento e várias palavras. */
(function () {
  "use strict";

  function normalize(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function matches(haystack, query) {
    var words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return true;
    var text = normalize(haystack);
    return words.every(function (word) {
      return text.indexOf(word) !== -1;
    });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { normalize: normalize, matches: matches };
  }
  if (typeof document === "undefined") return;

  document.addEventListener("DOMContentLoaded", function () {
    var input = document.getElementById("busca-guias");
    var clear = document.getElementById("busca-limpar");
    var count = document.getElementById("busca-contagem");
    var empty = document.getElementById("busca-vazia");
    var cards = Array.prototype.slice.call(
      document.querySelectorAll(".card[data-guia]")
    );
    if (!input || !cards.length) return;

    function apply(query, updateUrl) {
      var visible = 0;
      cards.forEach(function (card) {
        var show = matches(card.textContent, query);
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (count) {
        count.textContent = query.trim()
          ? visible +
            (visible === 1 ? " guia encontrado" : " guias encontrados") +
            " para “" + query.trim() + "”"
          : cards.length + " guias gratuitos";
      }
      if (empty) empty.hidden = visible !== 0;
      if (clear) clear.hidden = !query.trim();
      if (updateUrl && window.history && window.history.replaceState) {
        var url = query.trim()
          ? "?q=" + encodeURIComponent(query.trim())
          : window.location.pathname;
        window.history.replaceState(null, "", url);
      }
    }

    input.addEventListener("input", function () {
      apply(input.value, true);
    });
    if (clear) {
      clear.addEventListener("click", function () {
        input.value = "";
        apply("", true);
        input.focus();
      });
    }
    var initial = new URLSearchParams(window.location.search).get("q") || "";
    if (initial) input.value = initial;
    apply(input.value, false);
  });
})();
