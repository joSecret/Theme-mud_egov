(function (Drupal, once) {
  const setState = (el, state) => {
    el.classList.toggle('cookie-banner--default', state === 'default');
    el.classList.toggle('cookie-banner--extended', state === 'extended');
    el.setAttribute('data-cookie-banner-state', state);
  };

  const syncSwitch = (sw) => {
    const input = sw.querySelector('[data-switch-input]');
    if (!input) return;
    sw.classList.toggle('is-checked', input.checked);
  };

  // Ascultătorii stau pe document, o singură dată (once pe <html>): modulul
  // EU Cookie Compliance inserează bannerul cu innerHTML, fără Drupal.behaviors.
  const onClick = (ev) => {
    const btn = ev.target.closest('[data-cookie-banner-action]');
    if (!btn) return;
    const el = btn.closest('[data-cookie-banner]');
    if (!el) return;

    const action = btn.getAttribute('data-cookie-banner-action');

    if (action === 'manage') {
      ev.preventDefault();
      setState(el, 'extended');
      return;
    }

    if (action === 'collapse') {
      ev.preventDefault();
      setState(el, 'default');
      return;
    }

    if (action === 'necessary') {
      ev.preventDefault();
      el.querySelectorAll('.eu-cookie-compliance-category-checkbox').forEach(cb => {
        if (!cb.disabled) {
          cb.checked = false;
          cb.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
      const save = el.querySelector('.eu-cookie-compliance-save-preferences-button');
      if (save) {
        save.click();
      } else {
        el.querySelector('.agree-button')?.click();
      }
      return;
    }
  };

  // Keep switch wrappers visually in sync with their checkbox state.
  const onChange = (ev) => {
    const input = ev.target.closest('[data-switch-input]');
    if (!input) return;
    const sw = input.closest('.switch');
    if (sw) syncSwitch(sw);
  };

  // Initial sync + state hook — re-run via MutationObserver because the module
  // replaces innerHTML without touching Drupal behaviors.
  const init = (root) => {
    root.querySelectorAll('[data-cookie-banner] .switch').forEach(syncSwitch);
  };

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node.nodeType === 1) init(node);
      });
    }
  });

  Drupal.behaviors.cookieBanner = {
    attach(context) {
      once('cookie-banner', 'html').forEach(() => {
        document.addEventListener('click', onClick, true);
        document.addEventListener('change', onChange);
        observer.observe(document.body, { childList: true, subtree: true });
      });
      init(context);
    },
  };
})(Drupal, once);
