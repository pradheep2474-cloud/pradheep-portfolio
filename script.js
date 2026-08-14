/* =================================================================
   PRADHEEP M — PORTFOLIO SCRIPT
   ================================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------------------
     1. NAVBAR SCROLL STATE
     --------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 12) {
      navbar.classList.add('is-scrolled');
    } else {
      navbar.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ---------------------------------------------------------------
     2. MOBILE MENU (HAMBURGER)
     --------------------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu__link');

  function toggleMobileMenu(forceClose) {
    const shouldOpen = forceClose === true ? false : !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', shouldOpen);
    hamburger.classList.toggle('is-active', shouldOpen);
    hamburger.setAttribute('aria-expanded', String(shouldOpen));
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => toggleMobileMenu());
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobileMenu(true));
  });

  /* ---------------------------------------------------------------
     3. TYPING ANIMATION (HERO ROLE)
     --------------------------------------------------------------- */
  const typingEl = document.getElementById('typingText');
  const roles = [
    'AI & Data Science Student',
    'Aspiring Data Scientist',
    'Python Developer',
    'Machine Learning Enthusiast'
  ];

  const TYPE_SPEED = 90;      // ms per character while typing
  const DELETE_SPEED = 45;    // ms per character while deleting
  const HOLD_TIME = 1600;     // pause once a word is fully typed

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      charIndex++;
      typingEl.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, HOLD_TIME);
        return;
      }
      setTimeout(typeLoop, TYPE_SPEED);
    } else {
      charIndex--;
      typingEl.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeLoop, TYPE_SPEED);
        return;
      }
      setTimeout(typeLoop, DELETE_SPEED);
    }
  }

  if (typingEl) {
    setTimeout(typeLoop, 500);
  }

  /* ---------------------------------------------------------------
     4. SCROLL REVEAL
     --------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------------
     5. PROFILE IMAGE MODAL / LIGHTBOX
     --------------------------------------------------------------- */
  const profileImgBtn = document.getElementById('profileImgBtn');
  const imageModal = document.getElementById('imageModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');

  let lastFocusedEl = null;

  function openModal() {
    lastFocusedEl = document.activeElement;
    imageModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    imageModal.classList.remove('is-open');
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  profileImgBtn.addEventListener('click', openModal);
  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && imageModal.classList.contains('is-open')) {
      closeModal();
    }
  });

  /* ---------------------------------------------------------------
     6. CONTACT FORM (mailto — no backend)
     --------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);

    window.location.href = `mailto:pradheep2474@gmail.com?subject=${subject}&body=${body}`;

    formNote.textContent = 'Opening your email app to send this message…';
  });

  /* ---------------------------------------------------------------
     7. FOOTER YEAR
     --------------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});