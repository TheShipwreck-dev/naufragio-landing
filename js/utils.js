/**
 * El Naufragio - Utilities & Animations
 * ─────────────────────────────────────
 * Additional utilities for animations and UI interactions
 */

// ── INTERSECTION OBSERVER FOR ANIMATIONS ──
const RevealOnScroll = {
  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          
          // Animate counters if present
          const counters = entry.target.querySelectorAll('[data-target]');
          counters.forEach(counter => {
            if (!counter.hasAttribute('data-animated')) {
              this.animateCounter(counter);
              counter.setAttribute('data-animated', 'true');
            }
          });
        }
      });
    }, options);

    document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach(el => {
      observer.observe(el);
    });
  },

  animateCounter(el) {
    const target = +el.dataset.target;
    let current = 0;
    const step = target / 45;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      if (target === 5) {
        el.textContent = '5★';
      } else {
        el.textContent = Math.round(current) + '+';
      }
      if (current >= target) clearInterval(interval);
    }, 38);
  }
};

// ── ENHANCED TOAST NOTIFICATIONS ──
const Toast = {
  container: null,

  init() {
    if (!document.getElementById('toast-container')) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      document.body.appendChild(this.container);
    } else {
      this.container = document.getElementById('toast-container');
    }
  },

  show(message, type = 'success', duration = 4000) {
    if (!this.container) this.init();

    const toast = document.createElement('div');
    const classes = ['toast'];
    
    if (type === 'error') classes.push('toast-error');
    else if (type === 'warning') classes.push('toast-warning');
    else if (type === 'info') classes.push('toast-info');

    toast.className = classes.join(' ');
    toast.innerHTML = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    this.container.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Remove after duration
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, duration);
  },

  success(message, duration = 4000) {
    this.show(message, 'success', duration);
  },

  error(message, duration = 4000) {
    this.show(message, 'error', duration);
  },

  warning(message, duration = 4000) {
    this.show(message, 'warning', duration);
  },

  info(message, duration = 4000) {
    this.show(message, 'info', duration);
  }
};

// ── FORM VALIDATION ──
const FormValidator = {
  init() {
    const forms = document.querySelectorAll('form, .form-box');
    forms.forEach(form => {
      const submitBtn = form.querySelector('button[type="submit"], .btn-submit');
      if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
          if (!this.validateForm(form)) {
            e.preventDefault();
          }
        });
      }
    });
  },

  validateForm(form) {
    const requiredFields = form.querySelectorAll('[required], input[type="text"]:not([data-optional]), input[type="tel"]:not([data-optional])');
    let isValid = true;

    requiredFields.forEach(field => {
      if (!field.value.trim()) {
        field.style.borderColor = 'var(--burnt)';
        field.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        field.style.borderColor = '';
        field.removeAttribute('aria-invalid');
      }
    });

    return isValid;
  },

  clearForm(form) {
    form.querySelectorAll('input, select, textarea').forEach(field => {
      field.value = '';
      field.style.borderColor = '';
      field.removeAttribute('aria-invalid');
    });
  }
};

// ── SCROLL EFFECTS ──
const ScrollEffects = {
  init() {
    // Navigation scroll effect
    const nav = document.getElementById('nav');
    if (nav) {
      window.addEventListener('scroll', () => {
        const scrolled = scrollY > 60;
        nav.classList.toggle('scrolled', scrolled);
      }, { passive: true });
    }

    // Smooth scroll hint
    const scrollHint = document.querySelector('.scroll-hint');
    if (scrollHint) {
      scrollHint.addEventListener('click', () => {
        const target = document.getElementById('numeros');
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }
};

// ── CUSTOM CURSOR ──
const CustomCursor = {
  init() {
    // Only enable for devices with fine pointer (desktop)
    if (!window.matchMedia('(pointer:fine)').matches) return;

    const cursor = document.getElementById('cur');
    const cursorRing = document.getElementById('curRing');

    if (!cursor || !cursorRing) return;

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });

    // Animate ring with delay
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();

    // Enlarge ring on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .m-card, .g-item, input, select, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.width = '56px';
        cursorRing.style.height = '56px';
        cursorRing.style.opacity = '0.5';
      });

      el.addEventListener('mouseleave', () => {
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.opacity = '1';
      });
    });
  }
};

// ── PARTICLE ANIMATION ──
const ParticleAnimation = {
  init() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 22;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'p';

      const left = Math.random() * 100;
      const size = Math.random() * 3 + 1;
      const duration = Math.random() * 14 + 10;
      const delay = Math.random() * 10;
      const color = Math.random() > 0.5 ? 'var(--cyan)' : 'var(--burnt)';

      particle.style.cssText = `
        left: ${left}%;
        width: ${size}px;
        height: ${size}px;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        background: ${color};
      `;

      container.appendChild(particle);
    }
  }
};

// ── PREVENT LAYOUT SHIFT ON SCROLL ──
const PreventLayoutShift = {
  init() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
    }
  }
};

// ── GLOBAL INITIALIZATION ──
document.addEventListener('DOMContentLoaded', () => {
  RevealOnScroll.init();
  Toast.init();
  FormValidator.init();
  ScrollEffects.init();
  CustomCursor.init();
  ParticleAnimation.init();
  PreventLayoutShift.init();
});

// Export for backward compatibility
window.showToast = (message, isError = false) => {
  if (isError) {
    Toast.error(message);
  } else {
    Toast.success(message);
  }
};

window.Toast = Toast;
