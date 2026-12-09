// Interruptor do site publicado (Vercel).
// true  = mostra a tela "404 · Página não encontrada" para todos, exceto o administrador
//         (que entra pelo endereço com ?adm no final, ex.: https://.../?adm).
// false = site funcionando normalmente.
// Ligar/desligar: pedir no chat do Claude (o Claude altera este arquivo e publica).
window.SITE_FORA_DO_AR = false;

// Desligamento programado: a partir deste momento (horário de Brasília) o site mostra a tela 404,
// sem data para voltar. Só é liberado pelo Claude, a pedido do administrador no chat.
// Deixe '' para não ter nada programado.
window.SITE_FORA_DO_AR_DESDE = '2026-12-10T08:30:00-03:00';
// true = bloqueio total: nem o link com ?adm entra (nem quem já entrou como administrador neste aparelho).
window.SITE_BLOQUEIO_TOTAL = true;

(function () {
  var t = Date.parse(window.SITE_FORA_DO_AR_DESDE || '');
  if (!t) return;
  if (Date.now() >= t) { window.SITE_FORA_DO_AR = true; return; }
  // Quem estiver com o sistema aberto na hora marcada também cai na tela 404
  // (a inspeção em andamento fica guardada como "não finalizada").
  // Confere pelo relógio do aparelho e, quando possível, pela hora do servidor.
  function conferir() {
    if (Date.now() >= t) { location.reload(); return; }
    try {
      fetch('site-status.js?h=' + Date.now(), { method: 'HEAD', cache: 'no-store' }).then(function (r) {
        var d = Date.parse(r.headers.get('date') || '');
        if (d && d >= t) location.reload();
      }).catch(function () {});
    } catch (e) {}
  }
  setInterval(conferir, 60000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') conferir(); });
})();
