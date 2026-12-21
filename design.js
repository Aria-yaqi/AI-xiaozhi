/* Shared interaction feedback. Business behavior stays in its existing page. */
(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const running = new WeakMap();
  function animate(element, frames, durationToken = '--duration-normal') {
    if (!element || !element.animate || reducedMotion.matches) return;
    running.get(element)?.cancel();
    const theme = getComputedStyle(document.documentElement);
    const timing = theme.getPropertyValue(durationToken).trim();
    const duration = parseFloat(timing) * (timing.endsWith('ms') ? 1 : 1000);
    const animation = element.animate(frames, {
      duration, easing: theme.getPropertyValue('--ease-in-out').trim()
    });
    running.set(element, animation);
    animation.finished.catch(() => {});
  }
  window.xiaozhiDesign = {
    enhanceSelect,
    acknowledgeTemplate(textarea) {
      const composer = textarea.closest('.input-bar');
      if (!composer) return;
      animate(composer, [
        { borderColor: 'var(--color-accent)', backgroundColor: 'var(--color-accent-subtle)' },
        { borderColor: 'var(--color-accent)', backgroundColor: 'var(--color-bg-surface)' }
      ], '--duration-slow');
      const status = document.getElementById('templateStatus');
      if (status) status.textContent = '模板已带入，可编辑后发送';
    }
  };

  // Keep the shell stable; only the changing content receives a brief transition.
  document.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest('.prompt-category, .tab-btn, .st-tab, .tab[data-tab]');
    if (tab) requestAnimationFrame(() => {
      const panel = document.querySelector('#promptGrid, .tab-panel.active, .st-panel, .page.active');
      animate(panel, [{ opacity: .65 }, { opacity: 1 }]);
    });
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) document.getAnimations().forEach(animation => animation.cancel());
  });

  // Accessible custom selects for the administration page, using native selects
  // only as state carriers so existing filtering and form validation stay intact.
  let currentSelect = null;
  let sequence = 0;
  function enhanceSelect(select) {
    if (select.dataset.enhanced) return;
    select.dataset.enhanced = 'true';
    const wrapper = document.createElement('div');
    wrapper.className = 'ui-select';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'ui-select-trigger';
    const popup = document.createElement('div');
    popup.className = 'ui-select-options';
    popup.hidden = true;
    popup.id = `ui-select-${++sequence}`;
    popup.setAttribute('role', 'listbox');
    const label = select.getAttribute('aria-label') || select.labels?.[0]?.textContent.trim() || select.options[0]?.textContent || '选择条件';
    trigger.setAttribute('aria-label', label);
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', popup.id);
    select.before(wrapper);
    wrapper.append(select, trigger, popup);
    select.classList.add('ui-select-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    const close = (returnFocus = false) => {
      popup.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (currentSelect?.wrapper === wrapper) currentSelect = null;
      if (returnFocus) trigger.focus();
    };
    function sync() {
      trigger.textContent = select.selectedOptions[0]?.textContent || label;
      trigger.disabled = select.disabled;
      popup.replaceChildren();
      [...select.options].forEach((option, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('role', 'option');
        button.setAttribute('aria-selected', String(option.selected));
        button.textContent = option.textContent;
        button.disabled = option.disabled;
        button.tabIndex = -1;
        button.addEventListener('click', () => {
          select.selectedIndex = index;
          select.dispatchEvent(new Event('input', { bubbles: true }));
          select.dispatchEvent(new Event('change', { bubbles: true }));
          sync(); close(true);
        });
        popup.append(button);
      });
    }
    function open() {
      currentSelect?.close();
      sync(); popup.hidden = false;
      trigger.setAttribute('aria-expanded', 'true');
      currentSelect = { wrapper, close };
      (popup.querySelector('[aria-selected="true"]:not(:disabled)') || popup.querySelector('button:not(:disabled)'))?.focus();
    }
    trigger.addEventListener('click', () => popup.hidden ? open() : close());
    wrapper.addEventListener('keydown', event => {
      if (event.key === 'Escape') { close(true); event.stopPropagation(); }
      if (event.key === 'Tab') close();
      const keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;
      event.preventDefault();
      if (popup.hidden) { open(); return; }
      const options = [...popup.querySelectorAll('button:not(:disabled)')];
      const index = options.indexOf(document.activeElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 :
        (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
      options[next]?.focus();
    });
    select.addEventListener('change', sync);
    select.addEventListener('input', sync);
    new MutationObserver(sync).observe(select, { childList: true, subtree: true, attributes: true });
    sync();
  }
  const init = () => {
    document.querySelectorAll('select[data-ui-select]').forEach(enhanceSelect);
    if (document.body.classList.contains('admin-layout')) {
      new MutationObserver(records => {
        if (records.some(record => [...record.addedNodes].some(node => node.nodeType === 1))) {
          document.querySelectorAll('select[data-ui-select]:not([data-enhanced])').forEach(enhanceSelect);
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  };
  document.addEventListener('pointerdown', event => {
    if (currentSelect && !currentSelect.wrapper.contains(event.target)) currentSelect.close();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
