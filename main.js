/* Interações da Home. O conteúdo permanece disponível com HTML e CSS. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
  const limitar = (valor, min, max) => Math.max(min, Math.min(max, valor));

  function prepararCabecalho() {
    const topo = $('#topo');
    const botao = $('#hamb');
    const nav = $('#nav');
    const painelMovel = matchMedia('(max-width: 1040px)');
    const bloqueaveis = [$('#principal'), $('.rodape'), $('.whatsapp-flutuante')];
    let aberto = false;
    let ultimoY = window.scrollY;

    function definirMenu(estado, devolverFoco = false) {
      aberto = estado;
      topo.classList.toggle('menu', estado);
      nav.classList.toggle('aberto', estado);
      botao.setAttribute('aria-expanded', String(estado));
      botao.setAttribute('aria-label', estado ? 'Fechar menu' : 'Abrir menu');
      document.body.style.overflow = estado ? 'hidden' : '';
      bloqueaveis.forEach((parte) => { parte.inert = estado; });
      if (estado) $('a', nav).focus();
      if (devolverFoco) botao.focus();
    }

    function aoRolar() {
      const y = Math.max(0, window.scrollY);
      topo.classList.toggle('solido', y > 24);
      if (Math.abs(y - ultimoY) > 3 || y <= 500) {
        topo.classList.toggle('some', !aberto && y > ultimoY && y > 500);
        ultimoY = y;
      }
    }

    botao.addEventListener('click', () => definirMenu(!aberto));
    nav.addEventListener('click', (evento) => {
      const link = evento.target.closest('a');
      if (!aberto || !link) return;
      const destino = link.getAttribute('href');
      const secao = destino.startsWith('#') ? document.getElementById(destino.slice(1)) : null;
      definirMenu(false, !secao);
      if (secao) {
        secao.setAttribute('tabindex', '-1');
        secao.focus({ preventScroll: true });
      }
    });

    document.addEventListener('keydown', (evento) => {
      if (!aberto) return;
      if (evento.key === 'Escape') {
        evento.preventDefault();
        definirMenu(false, true);
      }
      if (evento.key !== 'Tab') return;
      const primeiro = $('.marca', topo);
      const ultimo = $$('a', nav).at(-1);
      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    });

    painelMovel.addEventListener('change', () => {
      if (aberto && !painelMovel.matches) definirMenu(false);
    });
    window.addEventListener('scroll', aoRolar, { passive: true });
    topo.classList.add('ativo');
    botao.hidden = false;
    aoRolar();
  }

  function prepararRevelacoes() {
    if (movimentoReduzido.matches || !('IntersectionObserver' in window) || !Element.prototype.animate) return;

    $$('.hero__t .linha > span').forEach((linha, indice) => {
      linha.animate(
        [{ transform: 'translateY(15px)', opacity: .42 }, { transform: 'translateY(0)', opacity: 1 }],
        { duration: 640, delay: indice * 80, easing: 'cubic-bezier(.22,.8,.2,1)', fill: 'backwards' }
      );
    });

    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        observador.unobserve(target);
        if (movimentoReduzido.matches || target.contains(document.activeElement)) return;
        target.animate(
          [{ transform: 'translateY(14px)', opacity: .58 }, { transform: 'translateY(0)', opacity: 1 }],
          { duration: 520, easing: 'cubic-bezier(.22,.8,.2,1)' }
        );
      });
    }, { threshold: .08 });
    $$('.rv').forEach((elemento) => observador.observe(elemento));
  }

  /* Fita 2D do template, com desenho estático quando o movimento está desativado. */
  function prepararFita() {
    const canvas = $('#fita');
    const faixa = $('.faixa');
    const botao = $('#movimento');
    const ctx = canvas.getContext('2d');
    let largura = 0;
    let altura = 0;
    let tempo = 0;
    let posicao = 0;
    let alvo = 0;
    let frame = 0;
    let ultimoFrame = 0;
    let emVista = !('IntersectionObserver' in window);
    let pausada = false;

    function desenhar() {
      if (!ctx || !largura || !altura) return;
      ctx.clearRect(0, 0, largura, altura);
      const movel = largura < 761;
      const linhas = movel ? 27 : 45;
      const passos = 78;
      const gradiente = ctx.createLinearGradient(0, 0, largura, 0);
      gradiente.addColorStop(0, 'rgba(185, 156, 118, .06)');
      gradiente.addColorStop(.44, 'rgba(185, 156, 118, .44)');
      gradiente.addColorStop(.71, 'rgba(219, 197, 167, .55)');
      gradiente.addColorStop(1, 'rgba(220, 229, 220, .08)');
      ctx.strokeStyle = gradiente;
      ctx.lineWidth = .75;

      for (let i = 0; i < linhas; i++) {
        const k = i / (linhas - 1);
        ctx.beginPath();
        for (let s = 0; s <= passos; s++) {
          const u = s / passos;
          const x = largura * (-.08 + u * 1.16);
          const base = altura * (movel ? .48 + u * .34 : .94 - u * .81);
          const torcao = Math.cos(u * 4.2 + tempo * .6 + posicao * .24);
          const abertura = (movel ? 62 : 125) * torcao;
          const onda = Math.sin(u * 3.1 + tempo * .4) * altura * .09 + Math.sin(u * 7 - tempo * .3 + k) * 8;
          const y = base + onda + (k - .5) * abertura * 2;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    function medir() {
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      desenhar();
    }

    function animar(instante) {
      if (ultimoFrame) tempo += Math.min(instante - ultimoFrame, 34) * .00038;
      ultimoFrame = instante;
      posicao += (alvo - posicao) * .035;
      desenhar();
      frame = requestAnimationFrame(animar);
    }

    function atualizarEstado() {
      const permitir = !movimentoReduzido.matches && !pausada;
      faixa.classList.toggle('animada', !movimentoReduzido.matches);
      faixa.classList.toggle('pausada', !permitir || document.hidden);
      botao.hidden = movimentoReduzido.matches;
      botao.setAttribute('aria-pressed', String(pausada));
      if (permitir && ctx && emVista && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(animar);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        ultimoFrame = 0;
      }
    }

    botao.addEventListener('click', () => {
      pausada = !pausada;
      atualizarEstado();
    });
    movimentoReduzido.addEventListener('change', atualizarEstado);
    document.addEventListener('visibilitychange', atualizarEstado);
    $('.hero').addEventListener('pointermove', (evento) => {
      if (evento.pointerType === 'mouse') alvo = evento.clientX / window.innerWidth - .5;
    }, { passive: true });

    if ('IntersectionObserver' in window) {
      const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(({ target, isIntersecting }) => {
          if (target === canvas) {
            emVista = isIntersecting;
            atualizarEstado();
          } else {
            faixa.classList.toggle('em-vista', isIntersecting);
          }
        });
      });
      observador.observe(canvas);
      observador.observe(faixa);
    } else {
      faixa.classList.add('em-vista');
    }

    if ('ResizeObserver' in window) new ResizeObserver(medir).observe(canvas);
    else window.addEventListener('resize', medir);
    medir();
    atualizarEstado();
  }

  function prepararAreas() {
    const itens = $$('#atuacao details');

    function sincronizar() {
      itens.forEach((item) => $('summary', item).setAttribute('aria-expanded', String(item.open)));
    }

    itens.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (item.open) {
          itens.forEach((outro) => { if (outro !== item && outro.open) outro.open = false; });
        }
        sincronizar();
      });
    });
    sincronizar();
  }

  function prepararLaco() {
    const laco = $('#laco');
    const fio = $('#lacoFio');
    const comprimento = fio.getTotalLength();

    function atualizar() {
      const caixa = laco.getBoundingClientRect();
      const altura = window.innerHeight;
      const progresso = limitar((altura - caixa.top) / (altura * .7 + caixa.height * .42), 0, 1);
      fio.style.strokeDasharray = String(comprimento);
      fio.style.strokeDashoffset = String(movimentoReduzido.matches ? 0 : comprimento * (1 - progresso));
    }

    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar, { passive: true });
    movimentoReduzido.addEventListener('change', atualizar);
    atualizar();
  }

  function prepararTrilho() {
    const secao = $('#informacoes');
    const painel = $('.cont__pin', secao);
    const trilho = $('#trilho');
    const barra = $('#barra');
    const anterior = $('#antes');
    const proximo = $('#depois');
    let trigger = null;

    function distancia() {
      if (!secao.classList.contains('pinada')) {
        return Math.max(0, trilho.scrollWidth - trilho.clientWidth);
      }

      const margem = parseFloat(getComputedStyle(trilho).paddingRight);
      const fim = trilho.lastElementChild.getBoundingClientRect().right - trilho.getBoundingClientRect().left;
      return Math.max(0, Math.ceil(fim + margem - trilho.clientWidth));
    }

    function progresso(valor, temRolagem = true) {
      barra.style.width = (18 + limitar(valor, 0, 1) * 82) + '%';
      anterior.setAttribute('aria-disabled', String(valor < .001));
      proximo.setAttribute('aria-disabled', String(valor > .999 || !temRolagem));
    }

    function progressoNativo() {
      const total = distancia();
      if (!trigger) progresso(total ? trilho.scrollLeft / total : 0, total > 0);
    }

    function rolarAte(deslocamento, behavior) {
      const total = distancia();
      if (!total || !trigger) return;
      const parte = limitar(deslocamento / total, 0, 1);
      const top = trigger.start + parte * (trigger.end - trigger.start);
      window.scrollTo({ top, behavior });
      if (behavior === 'instant') window.ScrollTrigger.update();
    }

    function mover(direcao) {
      const controle = direcao < 0 ? anterior : proximo;
      if (controle.getAttribute('aria-disabled') === 'true') return;
      const largura = $('.art', trilho).getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(trilho).columnGap);
      const passo = (largura + gap) * direcao;
      const behavior = movimentoReduzido.matches ? 'instant' : 'smooth';
      if (trigger) rolarAte(trigger.progress * distancia() + passo, behavior);
      else trilho.scrollBy({ left: passo, behavior });
    }

    anterior.addEventListener('click', () => mover(-1));
    proximo.addEventListener('click', () => mover(1));
    trilho.addEventListener('scroll', progressoNativo, { passive: true });
    window.addEventListener('resize', progressoNativo, { passive: true });
    trilho.addEventListener('focusin', (evento) => {
      if (!trigger) return;
      const t = trilho.getBoundingClientRect();
      const c = evento.target.getBoundingClientRect();
      const inicio = c.left - t.left;
      const margem = parseFloat(getComputedStyle(trilho).paddingLeft);
      if (c.left < margem - 2 || c.right > window.innerWidth - margem + 2) {
        rolarAte(inicio - margem, 'instant');
      }
    });
    $('.cont__pe', secao).hidden = false;
    progressoNativo();

    function iniciarGSAP() {
      const { gsap, ScrollTrigger } = window;
      if (!gsap || !ScrollTrigger) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add('(min-width: 1041px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)', () => {
        trilho.scrollLeft = 0;
        secao.classList.add('pinada');
        // O CSS mantém o painel dentro da seção. O ScrollTrigger só move o trilho.
        const medirPercurso = () => {
          const altura = painel.offsetHeight + distancia();
          secao.style.setProperty('--altura-secao', altura + 'px');
        };
        medirPercurso();
        const movimento = gsap.to(trilho, {
          x: () => -distancia(),
          ease: 'none',
          scrollTrigger: {
            trigger: secao,
            start: 'top top',
            end: () => '+=' + distancia(),
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: medirPercurso,
            onRefresh: (estado) => progresso(estado.progress),
            onUpdate: (estado) => progresso(estado.progress)
          }
        });
        trigger = movimento.scrollTrigger;
        progresso(trigger.progress);
        return () => {
          trigger = null;
          secao.classList.remove('pinada');
          secao.style.removeProperty('--altura-secao');
          progressoNativo();
        };
      });
    }

    if (document.readyState === 'complete') iniciarGSAP();
    else window.addEventListener('load', iniciarGSAP, { once: true });
  }

  function prepararFormulario() {
    const form = $('#form');
    const status = $('#status');
    const continuar = $('#form-continuar');
    const nome = form.elements.nome;
    const telefone = form.elements.telefone;
    const assunto = form.elements.assunto;
    const mensagem = form.elements.mensagem;

    function validarTelefone(valor) {
      if (!/^\+?[\d()\s-]+$/.test(valor)) return false;
      let numero = valor.replace(/\D/g, '');
      if (numero.startsWith('55') && numero.length >= 12) numero = numero.slice(2);
      return /^[1-9]\d(?:9\d{8}|[2-9]\d{7})$/.test(numero);
    }

    function aoEditar() {
      [nome, telefone, assunto].forEach((campo) => {
        campo.removeAttribute('aria-invalid');
        campo.removeAttribute('aria-errormessage');
      });
      continuar.hidden = true;
      status.textContent = '';
    }

    form.addEventListener('input', aoEditar);
    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      aoEditar();

      function erro(campo, aviso) {
        status.textContent = aviso;
        campo.setAttribute('aria-invalid', 'true');
        campo.setAttribute('aria-errormessage', 'status');
        campo.focus();
      }

      if (!nome.value.trim()) return erro(nome, 'Informe seu nome para continuar.');
      if (!validarTelefone(telefone.value)) return erro(telefone, 'Informe um número válido de WhatsApp com DDD.');
      if (!assunto.value) return erro(assunto, 'Selecione o assunto da conversa.');

      const linhas = [
        'Olá, Dra. Vanessa! Meu nome é ' + nome.value.trim() + '.',
        'Gostaria de conversar sobre: ' + assunto.value + '.',
        'Meu WhatsApp para contato é: ' + telefone.value.trim() + '.'
      ];
      if (mensagem.value.trim()) linhas.push('Mensagem: ' + mensagem.value.trim());

      continuar.href = window.siteVanessa.whatsappUrl(linhas.join('\n\n'));
      continuar.hidden = false;
      status.textContent = 'A mensagem está pronta. Revise o texto no WhatsApp antes de enviar.';
      continuar.click();
    });
    form.noValidate = true;
    form.hidden = false;
  }

  prepararCabecalho();
  prepararAreas();
  if (window.siteVanessa) prepararFormulario();
  prepararTrilho();
  prepararFita();
  prepararRevelacoes();
  prepararLaco();
})();
