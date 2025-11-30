const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

document.addEventListener('DOMContentLoaded', () => {
  const MOBILE_BREAKPOINT = 990;
  const root = document;
  const hamburger = qs('.hamburger');
  const mobileMenu = qs('.mobile-menu');
  const searchToggle = qs('.search-toggle');
  const mobileSearchWrap = qs('.mobile-search-wrap');
  const mobileSearchInput = qs('.mobile-search-input');

  // helpers
  function closeAllDesktopDropdowns() {
    qsa('.nav-item.show').forEach(it => {
      it.classList.remove('show');
      const btn = it.querySelector('.dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
  function closeMobileUI() {
    if (mobileMenu) mobileMenu.classList.remove('open');
    if (mobileSearchWrap) mobileSearchWrap.classList.remove('open');
    if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    if (searchToggle) searchToggle.setAttribute('aria-expanded', 'false');
    qsa('.mobile-submenu').forEach(s => s.style.maxHeight = null);
  }

  // --- Desktop hover: ensure only one .show at a time ---
  qsa('.nav-item').forEach(item => {
    // mouseenter -> add .show and remove from others
    item.addEventListener('mouseenter', () => {
      if (window.innerWidth <= MOBILE_BREAKPOINT) return;
      closeAllDesktopDropdowns();
      item.classList.add('show');
      const btn = item.querySelector('.dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    });

    // mouseleave -> remove .show (only on desktop)
    item.addEventListener('mouseleave', () => {
      if (window.innerWidth <= MOBILE_BREAKPOINT) return;
      item.classList.remove('show');
      const btn = item.querySelector('.dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });

    // keyboard support on dropdown-toggle
    const btn = item.querySelector('.dropdown-toggle');
    if (btn) {
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const wasOpen = item.classList.contains('show');
          closeAllDesktopDropdowns();
          if (!wasOpen) {
            item.classList.add('show');
            btn.setAttribute('aria-expanded', 'true');
          } else {
            item.classList.remove('show');
            btn.setAttribute('aria-expanded', 'false');
          }
        } else if (e.key === 'Escape') {
          item.classList.remove('show');
          btn.setAttribute('aria-expanded', 'false');
          btn.focus();
        }
      });
    }
  });

  // --- Mobile: hamburger toggle ---
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.classList.toggle('open', !expanded);
      if (!expanded && mobileSearchWrap) mobileSearchWrap.classList.remove('open');
    });
  }

  // --- Mobile: search toggle ---
  if (searchToggle && mobileSearchWrap) {
    searchToggle.addEventListener('click', () => {
      const expanded = searchToggle.getAttribute('aria-expanded') === 'true';
      searchToggle.setAttribute('aria-expanded', String(!expanded));
      mobileSearchWrap.classList.toggle('open', !expanded);
      if (!expanded && mobileMenu) mobileMenu.classList.remove('open');
      if (!expanded) setTimeout(() => mobileSearchInput && mobileSearchInput.focus(), 120);
    });
  }

  // --- Mobile: accordion toggles ---
  qsa('.mobile-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.mobile-item');
      if (!item) return;
      const submenu = item.querySelector('.mobile-submenu');
      if (!submenu) return;

      qsa('.mobile-submenu').forEach(s => {
        if (s !== submenu) s.style.maxHeight = null;
      });

      if (submenu.style.maxHeight && submenu.style.maxHeight !== '0px') {
        submenu.style.maxHeight = null;
      } else {
        submenu.style.maxHeight = submenu.scrollHeight + 'px';
      }
    });
  });

  // --- Delegated click handler for submenu links (mobile + desktop) ---
  document.body.addEventListener('click', (e) => {
    const clicked = e.target.closest('.mobile-sub-link, .dropdown-menu li a');
    if (!clicked) return;

    e.preventDefault();

    const isMobile = window.innerWidth <= MOBILE_BREAKPOINT;

    // Mobile: close mobile UI and redirect
    if (isMobile) {
      closeMobileUI();
      window.location.href = '#/home';
      return;
    }

    // Desktop: close desktop dropdowns and redirect
    closeAllDesktopDropdowns();
    closeMobileUI();
    window.location.href = '#/home';
  });

  // --- Close menus on resize if needed ---
  let rt;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        // ensure mobile UI closed
        closeMobileUI();
        // reset desktop dropdowns
        closeAllDesktopDropdowns();
      } else {
        // remove any leftover desktop .show
        qsa('.nav-item.show').forEach(i => i.classList.remove('show'));
      }
    }, 120);
  });


});


// Swiper js initialization
const swiper = new Swiper('.swiper', {

  direction: 'horizontal',
  loop: true,
  grabCursor: true,
  autoplay: true,
  slidesPerView: 1,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});

// /*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2500,
  delay: 300,
})

sr.reveal(`.main`)
sr.reveal(`#mainLogo`, { dealy: 700, distance: "100px", origin: "left" })
sr.reveal(`.nav-item`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.search-desktop`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.icon-link`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.icon-btn`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.product-card`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.detail-img`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.swiper-wrapper`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.led-jewellery-card`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.products__video`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.carousel__card`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.heading`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.editorial__card`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.promise__header`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.promise__feature`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.promise__img-wrapper`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.store-section`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.sfooter-container`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.footer-links`, { dealy: 700, distance: "100px", origin: "left", interval: 100 })
sr.reveal(`.footer-column`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.subscribe-btn`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.social-text`, { dealy: 700, distance: "100px", origin: "top" })
sr.reveal(`.social-link`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
sr.reveal(`.payment-icon`, { dealy: 700, distance: "100px", origin: "top", interval: 100 })
