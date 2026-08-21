/* =========================================================
   SCROLL REVEAL
   Any element with class="reveal" fades/slides in once it
   enters the viewport. Supports an optional stagger via
   data-reveal-delay="ms".
   ========================================================= */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.revealDelay || 0;

          setTimeout(() => {
            el.classList.add('is-visible');
          }, delay);

          obs.unobserve(el);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* =========================================================
   HERO CAROUSEL — WHEEL-DRIVEN REVEAL
   Default state (--reveal: 0) shows the first 5 images,
   with the 6th sitting just off the right edge.

   While the page is scrolled to the very top (i.e. the hero
   is in view):
     - scrolling DOWN nudges the carousel forward, revealing
       the 6th image (--reveal moves toward 1). Once fully
       revealed, further down-scrolling proceeds to scroll
       the page normally.
     - scrolling UP nudges it back toward default. Once it
       reaches default (--reveal: 0), the hero is back to
       its starting state.
   ========================================================= */
function initHeroCarousel() {
  const track = document.getElementById('carouselTrack');
  if (!track) return;

  const STEP = 0.16;
  const TOP_THRESHOLD = 2; // px — treat this as "at the top of the hero"

  let reveal = 0;

  function applyReveal() {
    track.style.setProperty('--reveal', reveal.toFixed(3));
  }

  window.addEventListener(
    'wheel',
    (e) => {
      const atTop = window.scrollY <= TOP_THRESHOLD;

      if (!atTop) return; // let the browser handle normal scrolling

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if (scrollingDown && reveal < 1) {
        e.preventDefault();
        reveal = Math.min(1, reveal + STEP);
        applyReveal();
      } else if (scrollingUp && reveal > 0) {
        e.preventDefault();
        reveal = Math.max(0, reveal - STEP);
        applyReveal();
      }
      // If scrollingDown and reveal is already at 1, do nothing —
      // the event falls through and the page scrolls normally.
    },
    { passive: false }
  );
}

/* =========================================================
   HIRE ME MODAL
   ========================================================= */
function initHireModal() {
  const modal = document.getElementById('hireModal');
  const openBtn = document.getElementById('hireCtaBtn');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!modal || !openBtn || !closeBtn) return;

  function openModal() {
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // lock background scroll
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);

  modal.querySelectorAll('[data-modal-close]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initHeroCarousel();
  initHireModal();
});