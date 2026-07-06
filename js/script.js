/* =========================================================
   ARENA DEV — Portfólio Pessoal
   Arquivo: script.js
   Descrição: Comportamentos dinâmicos do site:
   1. Menu de navegação mobile (hambúrguer)
   2. Alternância de tema claro/escuro (persistido)
   3. Revelação de elementos ao rolar a página (scroll reveal)
   4. Botão "voltar ao topo"
   5. Animação das barras de habilidade (página Sobre)
   6. Filtro de projetos (página Projetos)
   7. Validação do formulário de contato (página Contato)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* -----------------------------------------------------
     1. MENU DE NAVEGAÇÃO MOBILE
  ------------------------------------------------------ */
  const navToggle = document.querySelector('.nav__toggle');
  const navLista = document.querySelector('.nav__lista');

  if (navToggle && navLista) {
    navToggle.addEventListener('click', function () {
      navToggle.classList.toggle('ativo');
      navLista.classList.toggle('aberta');
    });

    // Fecha o menu ao clicar em um link (útil em telas pequenas)
    navLista.querySelectorAll('.nav__link').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('ativo');
        navLista.classList.remove('aberta');
      });
    });
  }

  /* -----------------------------------------------------
     2. ALTERNÂNCIA DE TEMA (CLARO / ESCURO)
     Efeito interativo #1 — usa localStorage para lembrar
     a preferência do visitante entre visitas/páginas.
  ------------------------------------------------------ */
  const temaToggle = document.querySelector('.tema-toggle');
  const htmlEl = document.documentElement;
  const TEMA_KEY = 'arenadev-tema';

  function aplicarTema(tema) {
    htmlEl.setAttribute('data-theme', tema);
    if (temaToggle) {
      temaToggle.textContent = tema === 'dark' ? '☀️' : '🌙';
    }
  }

  const temaSalvo = localStorage.getItem(TEMA_KEY);
  if (temaSalvo) {
    aplicarTema(temaSalvo);
  } else {
    // Respeita a preferência do sistema operacional do usuário
    const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;
    aplicarTema(prefereEscuro ? 'dark' : 'light');
  }

  if (temaToggle) {
    temaToggle.addEventListener('click', function () {
      const temaAtual = htmlEl.getAttribute('data-theme');
      const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
      aplicarTema(novoTema);
      localStorage.setItem(TEMA_KEY, novoTema);
    });
  }

  /* -----------------------------------------------------
     3. SCROLL REVEAL (IntersectionObserver)
     Efeito interativo #2 — elementos com a classe
     ".revelar" aparecem suavemente ao entrarem na tela.
  ------------------------------------------------------ */
  const elementosRevelar = document.querySelectorAll('.revelar');

  if ('IntersectionObserver' in window && elementosRevelar.length) {
    const observer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          observer.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.15 });

    elementosRevelar.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: navegadores sem suporte mostram tudo direto
    elementosRevelar.forEach(function (el) {
      el.classList.add('visivel');
    });
  }

  /* -----------------------------------------------------
     4. BOTÃO VOLTAR AO TOPO
  ------------------------------------------------------ */
  const topoBtn = document.querySelector('.topo-btn');

  if (topoBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        topoBtn.classList.add('visivel');
      } else {
        topoBtn.classList.remove('visivel');
      }
    });

    topoBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------------
     5. BARRAS DE HABILIDADE ANIMADAS (página Sobre)
     Anima a largura da barra até o valor definido em
     "data-nivel" quando a barra entra na viewport.
  ------------------------------------------------------ */
  const barras = document.querySelectorAll('.habilidade__progresso');

  if (barras.length) {
    const barraObserver = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          const nivel = entrada.target.getAttribute('data-nivel');
          entrada.target.style.width = nivel + '%';
          barraObserver.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.4 });

    barras.forEach(function (barra) {
      barraObserver.observe(barra);
    });
  }

  /* -----------------------------------------------------
     6. FILTRO DE PROJETOS (página Projetos)
     Efeito interativo #3 — filtra os cards por categoria
     sem recarregar a página.
  ------------------------------------------------------ */
  const filtroBotoes = document.querySelectorAll('.filtro-btn');
  const projetoCards = document.querySelectorAll('.projeto-card');

  if (filtroBotoes.length && projetoCards.length) {
    filtroBotoes.forEach(function (botao) {
      botao.addEventListener('click', function () {
        filtroBotoes.forEach(function (b) { b.classList.remove('ativo'); });
        botao.classList.add('ativo');

        const categoria = botao.getAttribute('data-categoria');

        projetoCards.forEach(function (card) {
          const categoriasCard = card.getAttribute('data-categoria');
          if (categoria === 'todos' || categoriasCard.includes(categoria)) {
            card.classList.remove('escondido');
          } else {
            card.classList.add('escondido');
          }
        });
      });
    });
  }

  /* -----------------------------------------------------
     7. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
     Validação em JavaScript puro, sem recarregar a página,
     com mensagens de erro específicas por campo.
  ------------------------------------------------------ */
  const formContato = document.querySelector('#form-contato');

  if (formContato) {
    const campoNome = formContato.querySelector('#nome');
    const campoEmail = formContato.querySelector('#email');
    const campoAssunto = formContato.querySelector('#assunto');
    const campoMensagem = formContato.querySelector('#mensagem');
    const statusForm = formContato.querySelector('.form__status');

    function mostrarErro(campo, mensagem) {
      campo.classList.add('erro');
      const spanErro = document.querySelector('#erro-' + campo.id);
      if (spanErro) spanErro.textContent = mensagem;
    }

    function limparErro(campo) {
      campo.classList.remove('erro');
      const spanErro = document.querySelector('#erro-' + campo.id);
      if (spanErro) spanErro.textContent = '';
    }

    function validarEmail(valor) {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return regex.test(valor);
    }

    function validarCampos() {
      let valido = true;

      // Nome: obrigatório, mínimo 3 caracteres
      if (campoNome.value.trim().length < 3) {
        mostrarErro(campoNome, 'Informe seu nome completo (mínimo 3 caracteres).');
        valido = false;
      } else {
        limparErro(campoNome);
      }

      // E-mail: obrigatório e formato válido
      if (!validarEmail(campoEmail.value.trim())) {
        mostrarErro(campoEmail, 'Informe um e-mail válido. Ex: nome@dominio.com');
        valido = false;
      } else {
        limparErro(campoEmail);
      }

      // Assunto: obrigatório
      if (campoAssunto.value.trim().length < 3) {
        mostrarErro(campoAssunto, 'Informe o assunto da mensagem.');
        valido = false;
      } else {
        limparErro(campoAssunto);
      }

      // Mensagem: obrigatória, mínimo 10 caracteres
      if (campoMensagem.value.trim().length < 10) {
        mostrarErro(campoMensagem, 'Sua mensagem deve ter pelo menos 10 caracteres.');
        valido = false;
      } else {
        limparErro(campoMensagem);
      }

      return valido;
    }

    // Validação em tempo real ao sair do campo (evento blur)
    [campoNome, campoEmail, campoAssunto, campoMensagem].forEach(function (campo) {
      campo.addEventListener('blur', validarCampos);
    });

    formContato.addEventListener('submit', function (evento) {
      evento.preventDefault();

      if (validarCampos()) {
        // Como este é um site estático de demonstração, a mensagem
        // não é realmente enviada a um servidor. Em produção, aqui
        // entraria uma chamada fetch() para uma API de back-end.
        statusForm.textContent = 'Mensagem enviada com sucesso! Retornarei o contato em breve.';
        statusForm.classList.remove('falha');
        statusForm.classList.add('sucesso');
        formContato.reset();
      } else {
        statusForm.textContent = 'Por favor, corrija os campos destacados antes de enviar.';
        statusForm.classList.remove('sucesso');
        statusForm.classList.add('falha');
      }
    });
  }

  /* -----------------------------------------------------
     8. ANO ATUAL NO RODAPÉ
  ------------------------------------------------------ */
  const anoSpan = document.querySelector('#ano-atual');
  if (anoSpan) {
    anoSpan.textContent = new Date().getFullYear();
  }

});
