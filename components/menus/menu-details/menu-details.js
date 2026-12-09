/**
 * @file
 * Menu details: închide sub-meniurile la click în afară și la Escape,
 * întoarce panoul spre inline-start când ar ieși din ecran și comută
 * taburile din mega-meniul .mega-tabs.
 */

((Drupal, once) => {
  const desktop = () => window.matchMedia('(min-width: 769px)').matches;

  /**
   * Deschide sau închide panoul unui tab.
   */
  const setTab = (tab, open) => {
    tab.setAttribute('aria-expanded', open ? 'true' : 'false');
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    if (panel) {
      panel.hidden = !open;
    }
  };

  /**
   * Pe desktop e deschis mereu un singur tab: cel ales, celelalte se închid.
   */
  const activateTab = (tab) => {
    const tabs = tab.closest('.menu-details_tabs');
    if (!tabs) return;
    tabs.querySelectorAll('[data-menu-details-tab]').forEach((other) => {
      setTab(other, other === tab);
    });
  };

  /**
   * La deschiderea panoului pe desktop: tabul din traseul activ sau primul.
   */
  const ensureTab = (details) => {
    const tabs = details.querySelector(':scope > .menu-details_panel > .menu-details_tabs');
    if (!tabs || tabs.querySelector('[data-menu-details-tab][aria-expanded="true"]')) return;
    const tab = tabs.querySelector('.is-link_active-trail > [data-menu-details-tab]')
      || tabs.querySelector('[data-menu-details-tab]');
    if (tab) activateTab(tab);
  };

  Drupal.behaviors.menuDetails = {
    attach(context) {
      once('menu-details', '.c--menu-details', context).forEach((nav) => {
        document.addEventListener('click', (e) => {
          if (!desktop()) return;
          nav.querySelectorAll('details[open]').forEach((details) => {
            if (!details.contains(e.target)) {
              details.removeAttribute('open');
            }
          });
        });

        document.addEventListener('keydown', (e) => {
          if (e.key !== 'Escape') return;
          nav.querySelectorAll('details[open]').forEach((details) => {
            details.removeAttribute('open');
          });
        });

        nav.addEventListener('click', (e) => {
          const tab = e.target.closest('[data-menu-details-tab]');
          if (!tab || !nav.contains(tab)) return;
          if (desktop()) {
            activateTab(tab);
          }
          else {
            setTab(tab, tab.getAttribute('aria-expanded') !== 'true');
          }
        });

        nav.addEventListener('pointerover', (e) => {
          if (e.pointerType !== 'mouse' || !desktop()) return;
          const tab = e.target.closest('[data-menu-details-tab]');
          if (tab && tab.getAttribute('aria-expanded') !== 'true') {
            activateTab(tab);
          }
        });

        nav.addEventListener('toggle', (e) => {
          const details = e.target;
          if (!(details instanceof HTMLDetailsElement)) return;
          if (!desktop()) return;

          const li = details.closest('li');
          if (!li) return;

          if (li.classList.contains('menu-details_level_0')) {
            if (details.open && li.classList.contains('is-mega')) {
              ensureTab(details);
            }
            return;
          }

          details.classList.remove('opens-inline-start');
          if (!details.open) return;

          const panel = details.querySelector(':scope > ul');
          if (!panel) return;

          const rect = panel.getBoundingClientRect();
          if (rect.right > window.innerWidth) {
            details.classList.add('opens-inline-start');
          }
        }, true);
      });
    },
  };
})(Drupal, once);
