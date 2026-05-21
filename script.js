/* ========== MENÚ HAMBURGUESA MÓVIL ========== */

// ===== FUNCIÓN GLOBAL PARA MOSTRAR SECCIONES =====
function showSection(sectionId) {
  const sections = document.querySelectorAll('.content-section');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.nav-link-mobile');

  sections.forEach(sec => sec.classList.remove('active-section'));
  navLinks.forEach(link => link.classList.remove('active'));
  mobileLinks.forEach(link => link.classList.remove('active'));

  const target = document.getElementById(sectionId);
  if (target) target.classList.add('active-section');

  navLinks.forEach(link => {
    if (link.dataset.section === sectionId) link.classList.add('active');
  });
  
  mobileLinks.forEach(link => {
    if (link.dataset.section === sectionId) link.classList.add('active');
  });

  window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', () => {

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const mobileMenuClose = document.getElementById('mobileMenuClose');
  const mobileLinks = document.querySelectorAll('.nav-link-mobile');

  // Abrir/cerrar menú
  function openMobileMenu() {
    hamburgerBtn?.classList.add('active');
    mobileMenu?.classList.add('active');
    mobileOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    hamburgerBtn?.classList.remove('active');
    mobileMenu?.classList.remove('active');
    mobileOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn?.addEventListener('click', () => {
    mobileMenu?.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
  });

  mobileMenuClose?.addEventListener('click', closeMobileMenu);
  mobileOverlay?.addEventListener('click', closeMobileMenu);

  // Navegación desde menú móvil
  mobileLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sectionId = link.dataset.section;
      showSection(sectionId);
      closeMobileMenu();
    });
  });

  // Cerrar con Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('active')) {
      closeMobileMenu();
    }
  });

}); // Fin DOMContentLoaded

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVEGACIÓN ENTRE SECCIONES PRINCIPALES (PC) =====
  const navLinks = document.querySelectorAll('.nav-link');
  const footerNavs = document.querySelectorAll('.footer-nav');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  footerNavs.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });

  // ===== TOGGLE SIDEBAR CON FLECHAS =====
  document.querySelectorAll('.menu-header').forEach(header => {
    header.addEventListener('click', () => {
      const toggleId = header.dataset.toggle;
      const submenu = document.getElementById('submenu-' + toggleId);

      // Cerrar otros
      document.querySelectorAll('.menu-header').forEach(other => {
        if (other !== header) {
          other.classList.remove('active');
          const otherId = other.dataset.toggle;
          const otherSub = document.getElementById('submenu-' + otherId);
          if (otherSub) otherSub.classList.remove('open');
        }
      });

      // Toggle actual
      header.classList.toggle('active');
      if (submenu) submenu.classList.toggle('open');
    });
  });

  // Abrir General por defecto
  const generalHeader = document.querySelector('[data-toggle="general"]');
  if (generalHeader) generalHeader.click();

  // ===== CAMBIAR ENTRE SECCIONES DE NORMATIVA =====
  document.querySelectorAll('.norma-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.target;

      // Ocultar todas las secciones de normativa
      document.querySelectorAll('.norma-content-section').forEach(sec => {
        sec.classList.remove('active-content');
      });

      // Mostrar la sección seleccionada
      const target = document.getElementById(targetId);
      if (target) {
        target.classList.add('active-content');
      }

      // Actualizar active-link en el sidebar
      document.querySelectorAll('.norma-link').forEach(l => l.classList.remove('active-link'));
      link.classList.add('active-link');

      // Scroll arriba
      const main = document.querySelector('.normativa-main');
      if (main) main.scrollTop = 0;
    });
  });

  // ===== PARTICULAS =====
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 25;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.glow = Math.random() * 15 + 5;
        this.pulse = Math.random() * Math.PI * 2;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.pulse += this.pulseSpeed;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        const pulseOpacity = this.opacity + Math.sin(this.pulse) * 0.15;
        const currentOpacity = Math.max(0.1, Math.min(0.8, pulseOpacity));
        const gradient = ctx.createRadialGradient(
          this.x, this.y, 0,
          this.x, this.y, this.size + this.glow
        );
        gradient.addColorStop(0, `rgba(255, 193, 7, ${currentOpacity})`);
        gradient.addColorStop(0.3, `rgba(255, 193, 7, ${currentOpacity * 0.4})`);
        gradient.addColorStop(1, 'rgba(255, 193, 7, 0)');
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size + this.glow, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 50, ${currentOpacity + 0.2})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ===== ANIMACIÓN FEATURE CARDS =====
  const featureCards = document.querySelectorAll('.feature-card');
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 100);
      }
    });
  }, { threshold: 0.1 });

  featureCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    cardObserver.observe(card);
  });
});

/* ========== FAQ FUNCTIONALITY ========== */
document.addEventListener('DOMContentLoaded', () => {

  // Acordeón FAQ
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Cerrar todos los demás
      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
        }
      });

      // Toggle el actual
      item.classList.toggle('active', !isActive);
    });
  });

  // Filtros de categoría
  const filterBtns = document.querySelectorAll('.filter-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Actualizar botones activos
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Filtrar items
      faqItems.forEach(item => {
        const category = item.dataset.category;
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.remove('active');
          item.classList.add('hidden');
        }
      });
    });
  });

  // Buscador FAQ
  const faqSearch = document.getElementById('faqSearch');

  if (faqSearch) {
    faqSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();

      faqItems.forEach(item => {
        const questionText = item.querySelector('.faq-question span').textContent.toLowerCase();
        const answerText = item.querySelector('.faq-answer').textContent.toLowerCase();

        if (questionText.includes(query) || answerText.includes(query)) {
          item.classList.remove('hidden');
        } else {
          item.classList.remove('active');
          item.classList.add('hidden');
        }
      });

      // Resetear filtros si se busca
      if (query.length > 0) {
        filterBtns.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-filter="all"]').classList.add('active');
      }
    });
  }

});

/* ========== GUÍA - TOOLTIP DENTRO DEL TECLADO ========== */
document.addEventListener('DOMContentLoaded', () => {

  const keys = document.querySelectorAll('.key[data-tooltip]');
  const keyboard = document.querySelector('.keyboard');
  let activeTooltip = null;

  keys.forEach(key => {
    const rawTooltip = key.getAttribute('data-tooltip');

    // Crear tooltip DENTRO del teclado
    const tooltip = document.createElement('div');
    tooltip.className = 'key-tooltip';
    tooltip.innerHTML = rawTooltip;
    keyboard.appendChild(tooltip);

    // Guardar referencia
    key._tooltip = tooltip;

    key.addEventListener('mouseenter', (e) => {
      // Ocultar tooltip anterior
      if (activeTooltip && activeTooltip !== tooltip) {
        activeTooltip.classList.remove('show');
      }

      activeTooltip = tooltip;

      // Calcular posición centrada sobre la tecla
      const keyOffsetLeft = key.offsetLeft;
      const keyOffsetTop = key.offsetTop;
      const keyWidth = key.offsetWidth;
      const keyHeight = key.offsetHeight;

      // Primero, hacemos visible temporalmente para medir
      tooltip.style.visibility = 'hidden';
      tooltip.style.opacity = '0';
      tooltip.classList.add('show');
      const tooltipWidth = tooltip.offsetWidth;
      const tooltipHeight = tooltip.offsetHeight;
      tooltip.classList.remove('show');
      tooltip.style.visibility = '';
      tooltip.style.opacity = '';

      // Centrar horizontalmente sobre la tecla
      const left = keyOffsetLeft + (keyWidth / 2);
      const top = keyOffsetTop - tooltipHeight - 15;

      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
      tooltip.classList.add('show');
    });

    key.addEventListener('mouseleave', () => {
      tooltip.classList.remove('show');
      activeTooltip = null;
    });
  });

});