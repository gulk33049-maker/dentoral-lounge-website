/* ==========================================================================
   Dent'oral Lounge — Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 400);
  });

  /* ---------- AOS ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 80, easing: 'ease-out-cubic' });
  }

  /* ---------- Sticky Nav shadow + active link ---------- */
  const nav = document.getElementById('mainNav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    scrollTopBtn.classList.toggle('hidden-btn', window.scrollY < 400);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn?.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = menuBtn.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-xmark');
  });
  document.querySelectorAll('#mobileMenu a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuBtn.querySelector('i').classList.add('fa-bars');
      menuBtn.querySelector('i').classList.remove('fa-xmark');
    });
  });

  /* ---------- Dark mode toggle ---------- */
  const darkToggles = document.querySelectorAll('.dark-toggle');
  const root = document.documentElement;
  const setDark = (on) => {
    root.classList.toggle('dark', on);
    localStorage.setItem('dol-theme', on ? 'dark' : 'light');
  };
  const savedTheme = localStorage.getItem('dol-theme');
  if (savedTheme === 'dark') setDark(true);
  darkToggles.forEach(t => t.addEventListener('click', () => setDark(!root.classList.contains('dark'))));

  /* ---------- Smooth scroll for nav links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const offset = 90;
          window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
        }
      }
    });
  });

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.counter-num');
  const animateCounter = (el) => {
    const target = +el.dataset.target;
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString() + (el.dataset.suffix || '');
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.done) {
        entry.target.dataset.done = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ---------- Scroll to top ---------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Gallery filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Testimonials Swiper ---------- */
  if (window.Swiper) {
    new Swiper('.testimonial-swiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 }
      }
    });
    new Swiper('.gallery-swiper', {
      slidesPerView: 1.15,
      spaceBetween: 16,
      loop: true,
      breakpoints: {
        640: { slidesPerView: 2.2 },
        1024: { slidesPerView: 3.2 }
      }
    });
  }

  /* ---------- Appointment form -> WhatsApp ---------- */
  const form = document.getElementById('appointmentForm');
  const CLINIC_WHATSAPP = '923285261122';

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const required = ['name', 'phone', 'date', 'time', 'treatment'];
    let valid = true;
    required.forEach(field => {
      const input = form.querySelector(`[name="${field}"]`);
      if (!data[field]) {
        valid = false;
        input.classList.add('ring-2', 'ring-red-400');
      } else {
        input.classList.remove('ring-2', 'ring-red-400');
      }
    });
    if (!valid) return;

    const successBox = document.getElementById('formSuccess');
    successBox.classList.remove('hidden');
    form.reset();
    setTimeout(() => successBox.classList.add('hidden'), 6000);
  });

  document.getElementById('whatsappBookBtn')?.addEventListener('click', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    const msg = `Hello Dent'oral Lounge! I'd like to book an appointment.%0A%0AName: ${data.name || '-'}%0APhone: ${data.phone || '-'}%0APreferred Date: ${data.date || '-'}%0APreferred Time: ${data.time || '-'}%0ATreatment: ${data.treatment || '-'}%0AMessage: ${data.message || '-'}`;
    window.open(`https://wa.me/${CLINIC_WHATSAPP}?text=${msg}`, '_blank');
  });

  /* ---------- Newsletter ---------- */
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const box = document.getElementById('newsletterSuccess');
    box.classList.remove('hidden');
    newsletterForm.reset();
    setTimeout(() => box.classList.add('hidden'), 5000);
  });

  /* ---------- Parallax hero shapes ---------- */
  const shapes = document.querySelectorAll('.hero-shape');
  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5);
    const y = (e.clientY / window.innerHeight - 0.5);
    shapes.forEach((s, i) => {
      const depth = (i + 1) * 12;
      s.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
    });
  });

  /* ---------- Current year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
