# Reguli pentru CSS-ul unei componente

Citește întâi [css-variabile.md](css-variabile.md). Regulile marcate „(Stylelint)” sunt verificate automat.

## 1. Proprietățile citesc doar variabile interne

```css
.badge {
  --_badge_bg: var(--badge_bg, var(--badge-background-default));

  background-color: var(--_badge_bg);
}
```

- Fiecare variabilă internă leagă override-ul public de default: `var(--<prefix>_..., <default>)`. (Stylelint: `mud/private-vars`)
- O proprietate nu citește direct un token, un default sau o variabilă publică. Excepție: `--focus-ring-*`.
- Componenta nu declară niciodată variabila publică (`--badge_bg: …`).
- Fără culori hex, `rgb()` sau nume de culori. (Stylelint: `mud/no-raw-color`)
- Fără variabile din vechiul sistem (`--c_*`, `--size_*`, `--b-*`, `--f-s_*`). (Stylelint: `mud/no-unknown-var`)
- Resetările și structura rămân fixe, fără variabilă: `margin: 0`, `border: 0`, `display`, `box-sizing`, `position`, `overflow`.
- Valori brute permise (nu sunt valori de design): procente și fracții de layout (`100%`, `40%`, `1fr`), pozițiile din `@keyframes`, duratele animațiilor (`1.5s`), `0`, `auto`, `transparent`, `currentColor`, `inherit`.

## 2. Unde se declară variabilele

- **Clasa principală** declară numai variabilele stilului ei de bază, pe care le folosește direct.
- **O stare** (`:hover`, `:active`, `:focus-visible`, `:disabled`, `[aria-*]`) își declară variabila internă în blocul ei, cu valoarea de bază ca fallback.
- **O clasă care modifică** (variantă, aspect, mărime) rescrie în blocul ei doar variabilele interne pe care le schimbă. Proprietățile rămân în clasa principală.

```css
.badge {
  --_badge_bg: var(--badge_bg, var(--badge-background-default));
  --_badge_c: var(--badge_c, var(--badge-text-default));

  background-color: var(--_badge_bg);
  color: var(--_badge_c);

  &:hover {
    --_badge_c_h: var(--badge_c_h, var(--_badge_c));

    color: var(--_badge_c_h);
  }
}

.badge-brand {
  --_badge_bg: var(--badge_brand_bg, var(--badge-background-brand));
  --_badge_c: var(--badge_brand_c, var(--badge-text-brand));
}

.badge-lg {
  --_badge_f-s: var(--badge_lg_f-s, var(--badge-font-size-lg));
}
```

Greșit: toate variabilele (hover, variante, mărimi) declarate dinainte în `.badge`.

**Starea într-o variantă.** Fallback-ul stării e valoarea de bază sau un default de nivel 2 propriu stării (`--…-hover`). O variantă care schimbă și culoarea de hover rescrie variabila stării în blocul ei:

```css
.badge-brand {
  --_badge_bg: var(--badge_brand_bg, var(--badge-background-brand));
  --_badge_bg_h: var(--badge_brand_bg_h, var(--badge-background-brand-hover));
}
```

**Ordinea regulilor.** Regulile simple ale elementelor (`.x__label`) vin înaintea celor cu stări sau variante care le țintesc (`.x:disabled .x__label`), altfel Stylelint dă `no-descending-specificity`.

**Elementele copil.** Variabilele unui element intern (`__track`, `__fill`) se declară tot pe clasa principală, ca o variantă pusă pe rădăcină să le poată rescrie prin moștenire. Elementul doar le citește:

```css
.progress-bar {
  --_progress-bar_track_h: var(--progress-bar_track_h, var(--progress-bar-track-height-md));
  --_progress-bar_fill_bg: var(--progress-bar_fill_bg, var(--progress-bar-fill-background-default));

  display: flex;
}

.progress-bar__track {
  block-size: var(--_progress-bar_track_h);
}

.progress-bar-brand {
  --_progress-bar_fill_bg: var(--progress-bar_fill_brand_bg, var(--progress-bar-fill-background-brand));
}
```

## 3. Nume complete (Stylelint: `mud/internal-name`)

`--_<prefix>_<proprietate>`, niciodată `--_bg` sau `--_derived_c`. Detalii în [css-variabile.md](css-variabile.md).

## 4. Format (Stylelint: `mud/css-format`)

- Nicio regulă pe un singur rând: fiecare declarație stă pe rândul ei.
- În fiecare regulă: întâi variabilele, un rând gol, apoi proprietățile. Dacă regula are doar variabile sau doar proprietăți, fără rând gol.
- Indentare de 2 spații; un rând gol între regulile vecine.

Corect:

```css
.flow--sm {
  --flow-space: 0.75rem;
}
```

Greșit:

```css
.flow--sm { --flow-space: 0.75rem; }
```

## 5. Fără `!important` (Stylelint: `declaration-no-important`)

Când o regulă trebuie să câștige, crește specificitatea sau suprascrie o variabilă din lanț. Exemplu din `css/drupal.css`: Drupal pune numărul de coloane al grilei inline, așa că tema suprascrie lățimea calculată din el, care nu e inline.

## 6. Clase

- Doar minuscule, fără camelCase. (Stylelint: `selector-class-pattern`)
- Clasa de bază e numele componentei sau prefixul ei (`badge`, `progress-bar`).
- Prefixul de tip cu `--` se pune **doar pe clasa principală** (rădăcina) și spune ce este: `c--` = componentă (`c--page-layout`, `c--header`), `s--` = stil (`s--card`, vezi secțiunea 8).
- Elementele interne și clasele care modifică nu mai repetă prefixul: `page-layout__top`, nu `c--page-layout__top`.
- Elementele interne: `<bază>__<element>` (`progress-bar__track`, `progress-bar__label`), fără să copieze adâncimea DOM-ului (`menu__link`, nu `menu__item__link`).
- Clasele de variantă și mărime se construiesc din props în Twig: `<bază>-<valoare>` (`badge-brand`, `badge-lg`).
- Stările vin din HTML nativ și ARIA (`:disabled`, `[aria-expanded='true']`, `[open]`) sau din clase `is-*` (`is-selected`, `is-loading`).
- Fără ID-uri în selectori.

## 7. Selectori și unități

- CSS nesting nativ (`&:hover`, `&.badge-dot`), fără preprocesor.
- Proprietăți logice: `inline-size`, `block-size`, `padding-inline`, `margin-block-end`.
- Focus doar pe `:focus-visible`, nu pe `:focus`. (Stylelint: `mud/focus-ring`)
- Orice `transition` sau `animation` are alternativă în `@media (prefers-reduced-motion: reduce)` în același fișier. (Stylelint: `mud/reduced-motion`)

## 8. Stiluri (`s--`)

Un stil e un aspect care se obține **doar cu o clasă** pe HTML: fără Twig, fără props. Îl poate folosi orice componentă (pune clasa pe rădăcina ei) și îl poate pune editorul în CKEditor.

- Stau în folderul `styles/` din rădăcina temei, câte un fișier pe stil: `styles/card.css` → `s--card`.
- Un fișier poate ține și un **grup de stiluri înrudite**, cu aceeași formă și alte valori: `styles/bg.css` → `bg-white`, `bg-light`, `bg-dark`, `bg-brand`. Fiecare bloc e complet de sine stătător, ca un stil nou din grup să se facă prin copierea unui bloc. Prefixul variabilelor e al grupului: `s-bg`.
- **Excepții fără `s--`:** unele stiluri păstrează numele vechi, fără prefix, pentru că sunt deja folosite în tot site-ul: fundalurile `bg-*`. Excepția se scrie într-un comentariu la începutul fișierului și se trece aici.
- Fiecare fișier (stil sau grup) are librăria lui (`mud_egov/s-card`). Excepție: `styles/bg.css` se încarcă global, în `global-styling` și în CKEditor, pentru că fundalurile se folosesc peste tot.
- Se încarcă prin librării, nu din componente.
- Clasa de bază e `s--<nume>`. Prefixul variabilelor e `s-<nume>` (`--_s-card_bg`, public `--s-card_bg`), ca să nu se ciocnească cu o componentă cu același nume.
- Clasele care modifică sunt **generale**, refolosibile pe mai multe stiluri, fără prefix:
  - `has-*` = trăsătură fixă: `has-shadow` (umbră), `has-hover` (reacționează la hover).
  - `is-*` rămâne pentru stări care se schimbă (`is-active`, `is-open`).
- Fiecare stil citește modificatorii în fișierul lui: `.s--card { &.has-shadow { … } }`.
- **Stilurile de context** (fundalurile `bg-*`) schimbă aspectul componentelor dinăuntru doar prin variabilele lor publice, toate scrise în fișierul stilului. Componentele nu știu nimic de fundal. Valoarea vine dintr-o priză goală `--bg-<nume>--<variabila>`, ca un site s-o poată schimba:

  ```css
  .bg-dark {
    --breadcrumb_c: var(--bg-dark--breadcrumb_c, var(--color-text-base-inverse-default));
  }
  ```
- Ce e înăuntru (titlu, imagine, link) nu ține de stil, ci de componenta sau conținutul care îl folosește. Cardul, de exemplu, e doar suprafața: fundal, padding, margin, colțuri, plus umbră și hover prin `has-shadow` / `has-hover`.

```html
<div class="s--card has-shadow has-hover">…</div>
```

## Verificare

```bash
npm run lint:css
npm run audit:check
```

O componentă e „aliniată” când își declară `css_prefix` în front-matter-ul din `<nume>.md`. De atunci, pentru ea toate regulile Stylelint sunt erori; până atunci, cele mai multe sunt avertismente. Regulile 3, 4 și 5 sunt erori în toate fișierele.
