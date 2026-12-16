(function () {
  const EMAIL = 'newthread_geek@outlook.com';

  /* 直接带锚点打开时立即定位，避免平滑滚动造成短暂跳动 */
  if (location.hash) {
    const target = document.querySelector(location.hash);
    if (target) {
      document.documentElement.style.scrollBehavior = 'auto';
      requestAnimationFrame(() => target.scrollIntoView());
    }
  }

  /* ---------- 提示条 ---------- */
  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  /* ---------- 浮动二维码 ---------- */
  const qrFloat = document.getElementById('qrFloat');
  setTimeout(() => qrFloat.classList.add('hidden'), 5000);

  const qrModal = document.getElementById('qrModal');
  const qrClose = document.getElementById('qrClose');
  const qqBtn = document.getElementById('qqBtn');

  function openQr() {
    qrModal.hidden = false;
    qrFloat.classList.remove('hidden');
  }
  function closeQr() {
    qrModal.hidden = true;
  }
  qqBtn.addEventListener('click', openQr);
  qqBtn.addEventListener('mouseenter', () => qrFloat.classList.remove('hidden'));
  qqBtn.addEventListener('mouseleave', () => {
    if (qrModal.hidden) qrFloat.classList.add('hidden');
  });
  qrClose.addEventListener('click', closeQr);
  qrModal.addEventListener('click', (event) => {
    if (event.target === qrModal) closeQr();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeQr();
  });

  /* ---------- 复制邮箱 ---------- */
  function copyEmail() {
    const fallback = () => {
      const input = document.createElement('textarea');
      input.value = EMAIL;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.appendChild(input);
      input.select();
      try { document.execCommand('copy'); } catch (e) { /* 浏览器可能阻止 */ }
      document.body.removeChild(input);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).catch(fallback);
    } else {
      fallback();
    }
    showToast('Geek的邮箱已经复制到剪贴板啦！' + EMAIL);
  }
  document.getElementById('emailBtn').addEventListener('click', copyEmail);

  /* ---------- 问答折叠 ---------- */
  document.querySelectorAll('.qa-question').forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.qa-item.open').forEach((openItem) => openItem.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- 回到顶部 ---------- */
  const toTop = document.getElementById('toTop');
  function updateTopButton() {
    toTop.classList.toggle('show', window.scrollY > 500);
  }
  window.addEventListener('scroll', updateTopButton, { passive: true });
  updateTopButton();
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- 导航高亮 ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  /* ---------- 移动端下拉菜单 ---------- */
  const dropdown = document.querySelector('.has-dropdown');
  dropdown.querySelector('.nav-link').addEventListener('click', (event) => {
    if (window.innerWidth <= 600) {
      event.preventDefault();
      dropdown.classList.toggle('open');
    }
  });
  dropdown.querySelectorAll('.dropdown a').forEach((link) => {
    link.addEventListener('click', () => dropdown.classList.remove('open'));
  });
})();
