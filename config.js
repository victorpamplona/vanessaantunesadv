/* Dados profissionais e destino dos CTAs. Veja CONFIGURACAO-ANTES-PUBLICAR.md. */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5591992145086';
  const INSTAGRAM_HANDLE = 'vanessaantunesadv';

  function whatsappUrl(mensagem = '') {
    const destino = 'https://wa.me/' + WHATSAPP_NUMBER;
    return mensagem ? destino + '?text=' + encodeURIComponent(mensagem) : destino;
  }

  const instagram = 'https://www.instagram.com/' + INSTAGRAM_HANDLE + '/';

  const perfil = Object.freeze({
    nome: 'Dra. Vanessa Antunes',
    atuacao: 'Advocacia Previdenciária',
    oab: 'OAB/PA 19.899',
    cidade: 'Belém/PA',
    instagram,
    whatsappUrl
  });
  window.siteVanessa = perfil;

  document.querySelectorAll('[data-perfil]').forEach((elemento) => {
    elemento.textContent = perfil[elemento.dataset.perfil];
  });
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = whatsappUrl(link.dataset.mensagem);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.hidden = false;
  });
  document.querySelectorAll('[data-instagram]').forEach((link) => {
    link.href = instagram;
  });
})();
