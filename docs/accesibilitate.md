# Accesibilitate (WCAG 2.1 AA)

Fiecare componentă trebuie să îndeplinească cerințele de mai jos înainte să fie `stable`.

## Focus

- Inelul de focus MUD (`--focus-ring-*`) apare pe `:focus-visible`. `reboot.css` îl aplică implicit ca `outline`.
- Pentru inelul în două culori, componenta folosește `box-shadow: var(--focus-ring)` (token din `effects.css`) cu `outline-color: transparent`.
- Text doar pentru cititoarele de ecran: clasa `visually-hidden` (din `css/utils/accessibility.css`).
- Conturul nu se elimină fără înlocuitor. (Stylelint: `mud/focus-ring`)

## Tastatură

- Totul funcționează din tastatură: Tab ajunge la orice element interactiv, Enter/Space îl activează, Escape închide ce s-a deschis.
- Ordinea de focus urmează ordinea vizuală.
- Elementele interactive sunt native (`<button>`, `<a href>`, `<input>`). Un `<div>` cu click nu e acceptat.

## Contrast

- Text: minimum 4,5:1. Text mare (≥ 24px, sau ≥ 18,66px bold) și elemente grafice (iconițe, borduri de câmp, inelul de focus): minimum 3:1.
- Culorile vin din tokenuri, care respectă deja contrastul pe perechile lor (`background-brand-default` + `text-base-default-on-color`). Când combini alte perechi, verifică.

## Mișcare

- Orice `transition` sau `animation` are alternativă în `@media (prefers-reduced-motion: reduce)` în fișierul componentei. (Stylelint: `mud/reduced-motion`)
- `reboot.css` are o plasă de siguranță globală, care nu înlocuiește regula componentei.

## ARIA și semantică

- Stările ARIA se actualizează din JS odată cu starea vizuală (vezi [javascript.md](javascript.md)).
- Elementele doar decorative au `aria-hidden="true"`; iconițele care poartă sens au text alternativ.
- Imaginile au `alt`; cele decorative au `alt=""`.
- Un element care se actualizează singur (contor, notificare) are `role="status"` sau `aria-live="polite"`.
- Titlurile păstrează ierarhia: nivelul titlului e un prop (de ex. `form_title_level`), nu e fixat în componentă.

## Verificare

- Navigare doar din tastatură prin componentă.
- Editoria11y sau axe în browser, pe pagina din showcase.
- Lighthouse Accessibility 100 pe paginile principale.
