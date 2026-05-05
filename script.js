/* ==========================================================================
   SABORES DE MÃE - SCRIPT.JS
   Animações de Scroll, Interações e Prova Social (Notificações)
   ========================================================================== */

'use strict'; // Ativa o modo estrito para evitar erros silenciosos no JS

document.addEventListener('DOMContentLoaded', () => {

  /* ========================================================================
     1. SCROLL REVEAL ANIMATIONS (Animações ao rolar a página)
     ======================================================================== */
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  // Só executa se existirem elementos com animação na tela
  if (revealElements.length > 0) {
    const revealOptions = {
      threshold: 0.15, // A animação dispara quando 15% do elemento aparece
      rootMargin: "0px 0px -50px 0px" // Dispara um pouco antes da borda inferior
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.getAttribute('data-delay');
          
          // Se tiver delay configurado no HTML, aplica nativamente no CSS para melhor performance
          if (delay) {
            el.style.transitionDelay = `${delay}ms`;
          }
          
          // Adiciona a classe que ativa a animação no CSS
          el.classList.add('visible');
          
          // Para de observar o elemento (anima apenas 1 vez, sem ficar piscando)
          observer.unobserve(el);
        }
      });
    }, revealOptions);

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }


  /* ========================================================================
     2. SISTEMA DE NOTIFICAÇÕES (Prova Social / Fake Sales Pop-ups)
     ======================================================================== */
  const notificationContainer = document.getElementById('notification-container');
  
  // Só inicia o sistema de vendas se o container existir no HTML
  if (notificationContainer) {
    
    // Banco de dados simulado (adicione quantos quiser)
    const compradores = [
      { nome: "Camila F.", acao: "acabou de comprar para sua mãe!" },
      { nome: "Ricardo A.", acao: "garantiu o seu exemplar!" },
      { nome: "Mariana S.", acao: "vai resgatar memórias deliciosas!" },
      { nome: "Helena C.", acao: "aproveitou a oferta de Dia das Mães!" },
      { nome: "Juliana T.", acao: "acabou de garantir o presente da mãe!" },
      { nome: "Carlos M.", acao: "comprou o E-book Sabores de Mãe." },
      { nome: "Patrícia L.", acao: "garantiu acesso a todas as receitas!" },
      { nome: "Roberto V.", acao: "vai surpreender no almoço de domingo!" }
    ];

    const tempos = ["Agora mesmo", "Há 1 min", "Há 2 min", "Agora mesmo", "Há alguns segundos"];
    
    let lastIndex = -1;

    // Função que escolhe um comprador sem repetir o mesmo da vez anterior
    function getRandomComprador() {
      let newIndex = Math.floor(Math.random() * compradores.length);
      while (newIndex === lastIndex) {
        newIndex = Math.floor(Math.random() * compradores.length);
      }
      lastIndex = newIndex;
      return compradores[newIndex];
    }

    // Função principal que constrói e exibe o pop-up na tela
    function showNotification() {
      const comprador = getRandomComprador();
      const tempoAletorio = tempos[Math.floor(Math.random() * tempos.length)];

      const toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.setAttribute('role', 'alert');
      toast.setAttribute('aria-live', 'assertive');

      // Injeta o HTML da notificação (Ícone + Textos)
      toast.innerHTML = `
        <div class="toast-icon">
          <i class="fa-solid fa-check"></i>
        </div>
        <div class="toast-content">
          <div class="toast-name">${comprador.nome}</div>
          <div class="toast-action">${comprador.acao}</div>
          <div class="toast-time"><i class="fa-regular fa-clock" style="margin-right: 4px;"></i>${tempoAletorio}</div>
        </div>
      `;

      notificationContainer.appendChild(toast);

      // Agendamento para remover a notificação após 4.5 segundos
      setTimeout(() => {
        toast.classList.add('hide'); // Dispara a animação de saída no CSS
        
        // Aguarda a transição CSS terminar (500ms) para remover do DOM de fato
        setTimeout(() => {
          if (notificationContainer.contains(toast)) {
            notificationContainer.removeChild(toast);
          }
        }, 500); 
      }, 4500);
    }

    // Função recursiva para criar um loop de vendas orgânico (tempo não exato)
    function scheduleNextNotification() {
      // Sorteia um intervalo de tempo entre 10 e 18 segundos
      const randomInterval = Math.floor(Math.random() * 8000) + 10000; 
      
      setTimeout(() => {
        showNotification();
        scheduleNextNotification(); // Chama a si mesma para continuar o loop
      }, randomInterval);
    }

    // Inicia o sistema: A primeira venda pipoca após 5 segundos da pessoa abrir o site
    setTimeout(() => {
      showNotification();
      scheduleNextNotification();
    }, 5000);
  }

});