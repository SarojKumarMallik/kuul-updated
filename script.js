// ============================================
// KÜUL ICE CREAM — site interactions
// Owl Carousel version
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Header scroll shadow ---------- */
  const header = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTop');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    scrollTopBtn.classList.toggle('is-visible', window.scrollY > 400);
  };
  window.addEventListener('scroll', onScroll);

  /* ---------- Mobile menu (hamburger + drawer) ---------- */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  let drawerOpen = false;

  menuToggle.addEventListener('click', () => {
    drawerOpen = !drawerOpen;
    menuToggle.classList.toggle('is-active', drawerOpen);
    if (drawerOpen) {
      mobileDrawer.style.display = 'block';
      requestAnimationFrame(() => mobileDrawer.classList.add('is-open'));
    } else {
      mobileDrawer.classList.remove('is-open');
      setTimeout(() => { mobileDrawer.style.display = 'none'; }, 300);
    }
  });

  // Close drawer when nav link clicked
  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      drawerOpen = false;
      menuToggle.classList.remove('is-active');
      mobileDrawer.classList.remove('is-open');
      setTimeout(() => { mobileDrawer.style.display = 'none'; }, 300);
    });
  });

  // Close drawer on outside click
  document.addEventListener('click', (e) => {
    if (drawerOpen && !header.contains(e.target)) {
      drawerOpen = false;
      menuToggle.classList.remove('is-active');
      mobileDrawer.classList.remove('is-open');
      setTimeout(() => { mobileDrawer.style.display = 'none'; }, 300);
    }
  });

  /* ---------- Owl Carousel Hero ---------- */
  if (typeof $ !== 'undefined' && $.fn.owlCarousel) {
    $('#heroCarousel').owlCarousel({
      loop: true,
      items: 1,
      autoplay: true,
      autoplayTimeout: 5500,
      autoplayHoverPause: true,
      smartSpeed: 900,
      animateIn: 'fadeIn',
      animateOut: 'fadeOut',
      nav: true,
      dots: true,
      touchDrag: true,
      mouseDrag: false,
      navText: ['', ''],  // CSS arrow icons
      responsive: {
        0: { items: 1, nav: false },
        600: { items: 1, nav: true },
        1000: { items: 1, nav: true }
      }
    });
  } else {
    // Fallback: vanilla JS slider if jQuery/Owl unavailable
    const slides = Array.from(document.querySelectorAll('.owl-slide'));
    let cur = 0;
    let timer;

    // Wrap slides in a minimal lightbox
    slides.forEach((s, i) => { s.style.display = i === 0 ? 'flex' : 'none'; });

    function goTo(n) {
      slides[cur].style.display = 'none';
      cur = (n + slides.length) % slides.length;
      slides[cur].style.display = 'flex';
    }
    function tick() { goTo(cur + 1); }
    timer = setInterval(tick, 5500);

    // Swipe
    const carousel = document.getElementById('heroCarousel');
    let tx = 0;
    carousel.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
      const d = e.changedTouches[0].clientX - tx;
      if (Math.abs(d) > 50) { d > 0 ? goTo(cur - 1) : goTo(cur + 1); clearInterval(timer); timer = setInterval(tick, 5500); }
    }, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  revealEls.forEach(el => observer.observe(el));

  /* ---------- Scroll to top ---------- */
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Active nav on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(sec => navObserver.observe(sec));

  /* ---------- Newsletter ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      const button = newsletterForm.querySelector('button');
      const orig = button.innerHTML;
      button.innerHTML = '✓';
      input.value = '';
      input.placeholder = 'Thanks! You\'re on the list 🎉';
      setTimeout(() => { button.innerHTML = orig; }, 2400);
    });
  }

});
