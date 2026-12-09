# JavaScript

## Când

Doar unde HTML nativ nu ajunge. Întâi verifică: `<details>`/`<summary>`, `<dialog>`, atributul `popover`, `:has()`, `:focus-within`, formulare native. JS se adaugă pentru stări ARIA care se schimbă, evenimente proprii sau comportamente fără echivalent nativ.

## Cum

- Fișierul `<nume>.js` în dosarul componentei; Drupal îl atașează automat.
- În `.component.yml`, `core/drupal` și `core/once` ca dependențe (vezi [component-yml.md](component-yml.md)).
- Un singur tipar: `Drupal.behaviors.<nume>` + `once()`.
- Fără jQuery, fără biblioteci externe.
- Elementele se aleg după atribute `data-*` sau clase de componentă, în `context`.

```js
(function (Drupal, once) {
  Drupal.behaviors.chip = {
    attach(context) {
      once('chip', '[data-chip]', context).forEach((el) => {
        const control = el.querySelector('.chip__control');
        if (!control) return;

        control.addEventListener('click', () => {
          const isSelected = el.classList.toggle('is-selected');
          control.setAttribute('aria-pressed', isSelected ? 'true' : 'false');

          el.dispatchEvent(new CustomEvent('chip:select', {
            bubbles: true,
            detail: { selected: isSelected, chip: el },
          }));
        });
      });
    },
  };
})(Drupal, once);
```

## Reguli

- `once('<nume>', selector, context)` previne atașarea dublă după AJAX. Nu folosi atribute proprii de tip `data-initialized`.
- Orice stare vizuală schimbată din JS actualizează și atributul ARIA corespunzător (`aria-expanded`, `aria-pressed`, `aria-selected`, `aria-busy`).
- Stilul stărilor stă în CSS, pe atributul ARIA sau pe o clasă `is-*`; JS nu scrie stiluri inline.
- Evenimentele proprii au forma `<componentă>:<acțiune>` (`chip:select`, `chip:remove`) și `bubbles: true`.
