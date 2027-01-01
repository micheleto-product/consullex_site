/* Consullex PWA service worker */
const CACHE = "consullex-v23";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-maskable.svg", "./css/style.css", "./css/pwa.css", "./js/pwa.js", "./js/script.js", "./js/busca-artigos.js", "./js/triagem.js", "./css/artigos.css", "./artigos/", "./artigos/compliance-preventivo.html", "./artigos/lgpd-pequenas-empresas.html", "./artigos/passivo-trabalhista-home-office.html", "./artigos/revisao-de-contratos-comerciais.html", "./artigos/acordo-de-socios.html", "./artigos/registro-de-marca.html", "./para-empresas.html", "./para-voce.html", "./para-especialistas.html", "./artigos/cobranca-e-inadimplencia.html", "./artigos/clt-ou-pj.html", "./artigos/distrato-contratual.html", "./artigos/socio-minoritario-direitos.html", "./artigos/contrato-de-prestacao-de-servicos.html", "./artigos/protecao-de-dados-contrato-com-fornecedor.html", "./artigos/notificacao-extrajudicial.html", "./artigos/contrato-de-locacao-comercial.html", "./artigos/contrato-de-confidencialidade-nda.html", "./artigos/termos-de-uso-site-e-aplicativo.html", "./artigos/contrato-com-freelancer.html", "./artigos/politica-de-troca-e-devolucao-ecommerce.html", "./artigos/contrato-de-parceria-comercial.html", "./artigos/inadimplencia-mensalidade-escolar-academia.html", "./artigos/contrato-de-distribuicao-e-representacao-comercial.html", "./artigos/plano-de-saude-empresarial-reajuste.html", "./artigos/contrato-de-franquia.html", "./artigos/holding-patrimonial-familiar.html", "./artigos/rescisao-de-contrato-de-trabalho-e-verbas.html", "./artigos/responsabilidade-civil-do-socio.html", "./artigos/sucessao-empresarial-planejamento.html", "./artigos/compra-e-venda-de-empresa.html", "./artigos/sociedade-limitada-unipessoal.html", "./artigos/recuperacao-de-credito-tributario.html", "./artigos/alteracao-de-contrato-social.html", "./artigos/encerramento-de-empresa-baixa.html", "./artigos/dissolucao-parcial-de-sociedade.html", "./artigos/contrato-de-arrendamento-rural.html", "./artigos/contrato-de-comodato.html", "./artigos/usucapiao-extrajudicial.html", "./artigos/assinatura-eletronica-de-contratos.html", "./artigos/banco-de-horas-e-horas-extras.html", "./404.html", "./privacidade.html", "./termos.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (!response.ok) return response;
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }).then((hit) => hit || caches.match("./index.html")))
  );
});
