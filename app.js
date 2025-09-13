(function () {
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('toggleSidebar');
  const overlay = document.getElementById('overlay');

  const MOBILE_QUERY = '(max-width: 768px)';
  const media = window.matchMedia(MOBILE_QUERY);

  // Persist collapsed state for desktop
  const STORAGE_KEY = 'sidebar-collapsed';
  const getStored = () => localStorage.getItem(STORAGE_KEY) === '1';
  const setStored = (val) => localStorage.setItem(STORAGE_KEY, val ? '1' : '0');

  // Initialize
  function init() {
    if (!media.matches) {
      // Desktop: restore collapsed state
      if (getStored()) {
        document.body.classList.add('is-collapsed');
        toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
    } else {
      // Mobile: sidebar closed by default
      closeMobile();
    }
  }

  function openMobile() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    document.body.classList.add('lock-scroll');
    toggleBtn.setAttribute('aria-expanded', 'true');
    sidebar.setAttribute('aria-hidden', 'false');
  }

  function closeMobile() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    document.body.classList.remove('lock-scroll');
    toggleBtn.setAttribute('aria-expanded', 'false');
    sidebar.setAttribute('aria-hidden', 'true');
  }

  function toggleDesktop() {
    const collapsed = document.body.classList.toggle('is-collapsed');
    setStored(collapsed);
    toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  }

  // Handle button click
  toggleBtn.addEventListener('click', function () {
    if (media.matches) {
      // Mobile behavior
      const isOpen = sidebar.classList.contains('open');
      isOpen ? closeMobile() : openMobile();
    } else {
      // Desktop behavior
      toggleDesktop();
    }
  });

  // Close when clicking overlay (mobile)
  overlay.addEventListener('click', closeMobile);

  // Close on Escape (mobile)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && media.matches && sidebar.classList.contains('open')) {
      closeMobile();
      // move focus to main content for accessibility
      const main = document.getElementById('content');
      if (main) main.focus();
    }
  });

  // Respond to viewport changes
  media.addEventListener('change', () => {
    if (media.matches) {
      // switched to mobile
      closeMobile();
    } else {
      // switched to desktop
      overlay.classList.remove('show');
      document.body.classList.remove('lock-scroll');
      sidebar.setAttribute('aria-hidden', 'false');
      // restore persisted collapsed state
      if (getStored()) {
        document.body.classList.add('is-collapsed');
        toggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        document.body.classList.remove('is-collapsed');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
    }
  });

  init();
})();
