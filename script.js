// Interactive behaviors for Lê Ngọc Diệp's Digital Portfolio

document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.getElementById('readingProgress');
  const themeToggle = document.getElementById('themeToggle');
  const printBtn = document.getElementById('printPdfBtn');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const taskCards = document.querySelectorAll('.task-card');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('main > section[id]');

  // 1. Reading progress bar & active nav highlight
  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct}%`;

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 120;
      if (scrollTop >= top) currentId = sec.getAttribute('id');
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Dark / Light theme toggle
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggle) themeToggle.textContent = '☀️ Sáng';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('portfolio-theme', 'light');
        themeToggle.textContent = '🌙 Tối';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('portfolio-theme', 'dark');
        themeToggle.textContent = '☀️ Sáng';
      }
    });
  }

  // 3. Project category filter
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      taskCards.forEach((card) => {
        if (target === 'all' || card.dataset.category === target) {
          card.classList.remove('hidden-by-filter');
        } else {
          card.classList.add('hidden-by-filter');
        }
      });
    });
  });

  // 4. Print / Export PDF
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  // 5. Image Lightbox Modal
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const modalCaption = document.getElementById('modalCaption');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('[data-zoom]').forEach((img) => {
    img.addEventListener('click', () => {
      if (!modal || !modalImg) return;
      modalImg.src = img.src;
      modalCaption.textContent = img.alt || 'Xem chi tiết minh họa';
      modal.classList.add('open');
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }
});
