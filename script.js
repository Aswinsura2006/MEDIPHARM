// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('done');
    // Start observing after loader fades
    setTimeout(startObservers, 200);
  }, 1800);
});

// ===== SCROLL REVEAL (Intersection Observer) =====
function startObservers() {
  // Reveal animations
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.anim-reveal, .anim-reveal-img').forEach(el => {
    revealObserver.observe(el);
  });

  // Word-by-word reveal for philosophy heading
  initWordReveal();

  // Counter animations
  animateCounters();
}

// ===== NAVIGATION SCROLL =====
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

menuBtn?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuBtn.classList.toggle('active', isOpen);

  // Animate hamburger → X
  const lines = menuBtn.querySelectorAll('.menu-line');
  if (isOpen) {
    lines[0].style.transform = 'rotate(45deg) translate(4px, 4px)';
    lines[1].style.transform = 'rotate(-45deg) translate(4px, -4px)';
    document.body.style.overflow = 'hidden';
  } else {
    lines[0].style.transform = '';
    lines[1].style.transform = '';
    document.body.style.overflow = '';
  }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu?.classList.remove('open');
    menuBtn?.classList.remove('active');
    const lines = menuBtn?.querySelectorAll('.menu-line');
    if (lines) {
      lines[0].style.transform = '';
      lines[1].style.transform = '';
    }
    document.body.style.overflow = '';
  });
});

// ===== WORD-BY-WORD REVEAL =====
function initWordReveal() {
  const heading = document.querySelector('.phil-heading');
  if (!heading) return;

  const wordObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const words = heading.querySelectorAll('.word-anim');
        words.forEach((word, i) => {
          setTimeout(() => word.classList.add('active'), i * 100);
        });
        wordObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  wordObserver.observe(heading);
}

// ===== COUNTER ANIMATION =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-val[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));
}

// ===== HORIZONTAL SCROLL PRODUCTS (drag) =====
const collScroll = document.getElementById('collScroll');
if (collScroll) {
  let isDown = false, startX, scrollLeft;

  collScroll.addEventListener('mousedown', (e) => {
    isDown = true;
    collScroll.style.cursor = 'grabbing';
    startX = e.pageX - collScroll.offsetLeft;
    scrollLeft = collScroll.scrollLeft;
  });
  collScroll.addEventListener('mouseleave', () => {
    isDown = false;
    collScroll.style.cursor = '';
  });
  collScroll.addEventListener('mouseup', () => {
    isDown = false;
    collScroll.style.cursor = '';
  });
  collScroll.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - collScroll.offsetLeft;
    collScroll.scrollLeft = scrollLeft - (x - startX) * 1.5;
  });
}

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return; // Skip bare "#" links
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== CTA FORM =====
const ctaForm = document.querySelector('.cta-form');
ctaForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('ctaEmail');
  const btn = document.getElementById('ctaSubmit');
  if (email && email.value && btn) {
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>✓ Subscribed!</span>';
    btn.style.background = 'var(--bronze)';
    email.value = '';
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
    }, 2500);
  }
});

// ===== ADD TO CART MICRO-INTERACTION =====
document.querySelectorAll('.prod-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.style.background = 'var(--bronze)';
    btn.style.borderColor = 'var(--bronze)';
    btn.style.color = 'var(--espresso)';
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 13l4 4L19 7"/></svg>';

    setTimeout(() => {
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.color = '';
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5v14m-7-7h14"/></svg>';
    }, 1500);
  });
});
