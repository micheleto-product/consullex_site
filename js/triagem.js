/* Consullex — triagem rápida: recomendação no aparelho, nenhum dado sai da página. */
(function () {
  "use strict";
  var GUIAS = {
    contratos: ["Comece pela revisão antes de assinar", [
      ["artigos/revisao-de-contratos-comerciais.html", "Revisão de contratos comerciais"],
      ["artigos/contrato-de-prestacao-de-servicos.html", "Contrato de prestação de serviços"]]],
    socios: ["Sociedade clara evita briga cara depois", [
      ["artigos/acordo-de-socios.html", "Acordo de sócios"],
      ["artigos/dissolucao-parcial-de-sociedade.html", "Dissolução parcial de sociedade"]]],
    trabalhista: ["Contratação e desligamento sem passivo escondido", [
      ["artigos/clt-ou-pj.html", "CLT ou PJ: como escolher"],
      ["artigos/rescisao-de-contrato-de-trabalho-e-verbas.html", "Rescisão de contrato de trabalho e verbas"]]],
    dados: ["Dados pessoais com base legal e responsável definido", [
      ["artigos/lgpd-pequenas-empresas.html", "LGPD para pequenas empresas"],
      ["artigos/termos-de-uso-site-e-aplicativo.html", "Termos de uso de site e aplicativo"]]],
    cobranca: ["Cobrar com prova e sem romper a relação à toa", [
      ["artigos/cobranca-e-inadimplencia.html", "Cobrança e inadimplência"],
      ["artigos/notificacao-extrajudicial.html", "Notificação extrajudicial"]]],
    marca: ["Nome protegido antes de investir na divulgação", [
      ["artigos/registro-de-marca.html", "Registro de marca"],
      ["artigos/contrato-de-confidencialidade-nda.html", "Contrato de confidencialidade (NDA)"]]],
    imovel: ["Posse e uso de bem com papel, não só com confiança", [
      ["artigos/usucapiao-extrajudicial.html", "Usucapião extrajudicial"],
      ["artigos/contrato-de-comodato.html", "Contrato de comodato"]]],
    empresa: ["Empresa organizada do começo ao encerramento", [
      ["artigos/sociedade-limitada-unipessoal.html", "Sociedade limitada unipessoal"],
      ["artigos/encerramento-de-empresa-baixa.html", "Encerramento de empresa e baixa"]]]
  };
  var select = document.getElementById("triagem-tema");
  var box = document.getElementById("triagem-resultado");
  var clear = document.getElementById("triagem-limpar");
  if (!select || !box) return;
  function render(tema) {
    box.textContent = "";
    if (clear) clear.hidden = !tema;
    if (!tema || !GUIAS[tema]) return;
    var h = document.createElement("h3");
    h.textContent = GUIAS[tema][0];
    box.appendChild(h);
    var ul = document.createElement("ul");
    GUIAS[tema][1].forEach(function (g) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = g[0]; a.textContent = g[1] + " →";
      li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul);
    var p = document.createElement("p");
    var cta = document.createElement("a");
    cta.href = "#contato";
    cta.textContent = "Prefere falar com um especialista? Agende uma conversa →";
    p.appendChild(cta);
    box.appendChild(p);
  }
  function syncUrl(tema) {
    try {
      var url = new URL(window.location.href);
      if (tema) url.searchParams.set("tema", tema); else url.searchParams.delete("tema");
      window.history.replaceState(null, "", url);
    } catch (e) { /* recomendação continua valendo sem URL */ }
  }
  select.addEventListener("change", function () { render(select.value); syncUrl(select.value); });
  if (clear) clear.addEventListener("click", function () {
    select.value = ""; render(""); syncUrl(""); select.focus();
  });
  var inicial = new URLSearchParams(window.location.search).get("tema");
  if (inicial && GUIAS[inicial]) { select.value = inicial; render(inicial); }
})();
