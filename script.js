/* ==========================================================================
   SABORES DE MÃE — SCRIPT.JS  v3.0
   Scroll Reveal · Header State · Social Proof Toasts
   ========================================================================== */

'use strict';

/* ── 1. Header — adiciona classe .scrolled ao rolar ─────────── */
(function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 48);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // estado inicial
})();


/* ── 2. Scroll Reveal com stagger orquestrado ───────────────── */
(function initScrollReveal() {
  const elements = document.querySelectorAll('[data-reveal]');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const delay = el.dataset.delay ? parseInt(el.dataset.delay, 10) : 0;

        // Aplica delay individual por elemento
        el.style.transitionDelay = delay + 'ms';
        el.classList.add('visible');

        // Para de observar após revelar
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -48px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
})();


/* ── 3. Stagger automático dos benefit-cards ────────────────── */
(function staggerBenefitCards() {
  const cards = document.querySelectorAll('.benefit-card');
  cards.forEach((card, i) => {
    // Garante que o data-delay respeite o grid (stagger de 120ms)
    if (!card.dataset.delay) {
      card.dataset.delay = i * 120;
    }
  });
})();


/* ── 4. Toast Notifications (Prova Social) ──────────────────── */
(function initToasts() {
  const container = document.getElementById('notification-container');
  if (!container) return;

  // Base de dados de prova social
  const notifications = [
    { name: 'Camila F.',    action: 'acabou de comprar para a mãe dela!',     time: 'agora mesmo' },
    { name: 'Ricardo A.',   action: 'garantiu o seu exemplar!',                time: 'há 1 minuto'  },
    { name: 'Patrícia S.',  action: 'presenteou a mãe com este livro.',        time: 'há 2 minutos' },
    { name: 'Fernanda L.',  action: 'comprou e já está adorando as receitas!', time: 'agora mesmo' },
    { name: 'João M.',      action: 'surpreendeu a mãe com o presente perfeito.', time: 'há 3 minutos' },
    { name: 'Ana Clara B.', action: 'garantiu o livro para o Dia das Mães!',   time: 'há 1 minuto'  },
    { name: 'Marcos T.',    action: 'escolheu este e-book como presente.',     time: 'agora mesmo' },
    { name: 'Larissa V.',   action: 'disse que a mãe vai amar!',               time: 'há 2 minutos' },
    { name: 'Rodrigo P.',   action: 'acabou de adquirir o exemplar.',          time: 'há 4 minutos' },
    { name: 'Isabela C.',   action: 'garantiu com muito amor para a mamãe.',   time: 'agora mesmo' },
    { name: 'Bruno H.',     action: 'presenteou com Sabores de Mãe!',          time: 'há 1 minuto'  },
    { name: 'Juliana R.',   action: 'comprou e disse: presente perfeito!',     time: 'há 3 minutos' },
  ];

  let index = 0;

  function showToast() {
    const data = notifications[index % notifications.length];
    index++;

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    toast.innerHTML = `
      <div class="toast-icon" aria-hidden="true">
        <i class="fa-solid fa-circle-check"></i>
      </div>
      <div class="toast-content">
        <p class="toast-name">${data.name}</p>
        <p class="toast-action">${data.action}</p>
        <p class="toast-time"><i class="fa-regular fa-clock" aria-hidden="true"></i> ${data.time}</p>
      </div>
    `;

    container.appendChild(toast);

    // Remove após 4 segundos (fade-out em 0.45s)
    const SHOW_DURATION = 4000;
    const FADE_DURATION = 500;

    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => {
        toast.remove();
      }, FADE_DURATION);
    }, SHOW_DURATION);
  }

  // Primeira notificação após 3s para não assustar
  setTimeout(() => {
    showToast();

    // Intervalo aleatório entre 10s e 16s
    function scheduleNext() {
      const delay = 10000 + Math.random() * 6000; // 10–16s
      setTimeout(() => {
        showToast();
        scheduleNext();
      }, delay);
    }

    scheduleNext();
  }, 3000);
})();


/* ── 5. Efeito magnético leve no hover dos botões (opcional) ── */
(function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn-primary');

  btns.forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width  / 2;
      const y = e.clientY - rect.top  - rect.height / 2;

      // Movimento magnético suave (máximo 6px)
      const maxShift = 6;
      const shiftX = (x / rect.width)  * maxShift;
      const shiftY = (y / rect.height) * maxShift;

      btn.style.transform = `translateY(-5px) translate(${shiftX}px, ${shiftY}px) scale(1.015)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();