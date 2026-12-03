(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('js');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: .12});
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
  document.getElementById('year').textContent = new Date().getFullYear();
})();

(() => {
  const tooltip = document.getElementById('task-tooltip');
  const buttons = [...document.querySelectorAll('.task-help')];
  let active = null;
  let hideTimer;
  const hide = () => {
    clearTimeout(hideTimer);
    if (active) {
      active.setAttribute('aria-expanded', 'false');
      active.removeAttribute('aria-describedby');
    }
    active = null;
    tooltip.hidden = true;
  };
  const show = button => {
    hide();
    active = button;
    tooltip.textContent = button.dataset.description;
    tooltip.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-describedby', 'task-tooltip');
    const rect = button.getBoundingClientRect();
    const box = tooltip.getBoundingClientRect();
    const left = Math.max(16, Math.min(rect.left, innerWidth - box.width - 16));
    const top = rect.top > box.height + 24 ? rect.top - box.height - 10 : rect.bottom + 10;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${Math.max(16, Math.min(top, innerHeight - box.height - 16))}px`;
  };
  const deferHide = () => { clearTimeout(hideTimer); hideTimer = setTimeout(hide, 180); };
  buttons.forEach(button => {
    button.addEventListener('pointerenter', e => { if (e.pointerType !== 'touch') show(button); });
    button.addEventListener('pointerleave', deferHide);
    button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(button); });
    button.addEventListener('blur', deferHide);
    button.addEventListener('click', () => { show(button); });
  });
  tooltip.addEventListener('pointerenter', () => clearTimeout(hideTimer));
  tooltip.addEventListener('pointerleave', deferHide);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
  document.addEventListener('pointerdown', e => { if (!tooltip.contains(e.target) && !e.target.closest('.task-help')) hide(); });
  window.addEventListener('scroll', hide, {passive: true});
  window.addEventListener('resize', hide);
})();
