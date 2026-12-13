# Variabilele CSS

Tema are trei niveluri de variabile. Fiecare nivel citește doar din cel de dedesubt.

```
1. Token            css/tokens/     --color-background-brand-default, --spacing-16
2. Default          css/defaults/   --badge-background-brand: var(--color-…)
3. Componentă       <nume>.css      --_badge_bg: var(--badge_bg, var(--badge-background-default))
                                    └ intern ┘    └ public ┘   └ default (nivelul 2) ┘
```

## Nivelul 1: tokenuri (`css/tokens/`)

- Schimbarea unui token schimbă toate componentele.
- Doar paleta (`--palette-*` în `palette.css`) și umbrele (`--drop-shadow-*`) au valori brute. Celelalte tokenuri citesc din paletă: `--color-background-brand-default: var(--palette-blue-sky-600);`.
- Lista completă, cu valori: [tokeni.md](tokeni.md) (generată). Folosește numai tokenuri de acolo; dacă îți lipsește unul, întreabă.
- Familii: `--palette-*`, `--color-*` (background, text, icon, border, pe roluri: base, brand, positive, warning, danger, disabled), `--font-family-*`, `--font-weight-*`, `--font-size-*`, `--line-height-*`, `--spacing-*`, `--border-radius-*`, `--border-width-*`, `--screen-width-*`, `--focus-ring-*`, `--drop-shadow-*`.
- O componentă nu citește direct paleta.

## Nivelul 2: default-uri (`css/defaults/<categorie>.css`)

- Numele vin din MUD și nu se schimbă: `--<componentă>-<parte>-<proprietate>-<variantă/mărime>`, de ex. `--badge-background-brand`, `--badge-size-lg`.
- Valorile vin din tokenuri. Când există un token cu aceeași valoare, se folosește tokenul (`mud/defaults-use-tokens` verifică).
- Stau pe `:root`, grupate pe categorii (`actions`, `links`, `navigation`, `forms`, `feedback`, `content`, `data`).
- **Componentă nouă:** dacă are nevoie de default-uri, le adaugi în fișierul de categorie potrivit din `css/defaults/`, cu aceeași logică de nume ca cele din MUD (cuvinte întregi, despărțite cu `-`): `--progress-bar-track-height-sm`, `--progress-bar-fill-background-brand`. Starea se adaugă la final, ca la tokenuri: `-hover`, `-active`, `-disabled` (`--star-rating-fill-color-brand-hover`). La nivelul 2 mărimea implicită se scrie `-md` (`--badge-size-md`), iar varianta de bază `-default` (`--badge-background-default`). Doar în numele interne (nivelul 3) `md` nu se scrie.
- Variabilele pe care nu le folosește nicio componentă sunt marcate `/* nefolosit */` (`npm run audit -- --mark`).

## Nivelul 3: variabilele componentei (`<nume>.css`)

Fiecare valoare de design a componentei are două nume:

```css
--_badge_bg: var(--badge_bg, var(--badge-background-default));
```

- **Intern** `--_badge_bg` (cu `_` la început): singurul pe care îl citesc proprietățile. Îl declară numai componenta.
- **Public** `--badge_bg` (fără `_` la început): gol, nedeclarat nicăieri în temă. E „priza” prin care un site sau o sub-temă schimbă valoarea într-un context anume.
- **Default**: variabila de nivel 2 (sau un token, dacă nivelul 2 nu are una potrivită).

Override dintr-un site, fără să atingi fișierele temei:

```css
.sidebar .badge {
  --badge_bg: var(--color-background-brand-secondary);
}
```

## Numele

```
--_<prefix>_<element>_<variantă>_<mărime>_<proprietate>_<stare>
```

| Segment | Ce e | Exemple |
|---|---|---|
| `<prefix>` | numele componentei sau o prescurtare, unică în temă, declarată ca `css_prefix` în `<nume>.md` | `badge`, `btn`, `svc-btn`, `progress-bar` |
| `<element>` | opțional: elementul intern căruia îi aparține valoarea, ca segment separat cu `_` (nu cu cratimă lipit de prefix) | `fill`, `track`, `label`, `badge` |
| `<variantă>` | opțional: culoarea sau aspectul | `brand`, `danger`, `outline` |
| `<mărime>` | opțional: `xs`, `sm`, `lg`, `xl` (`md` e implicit și nu se scrie) | `lg` |
| `<proprietate>` | prescurtarea proprietății CSS, din `tools/stylelint/abbreviations.json` | `bg`, `c`, `f-s`, `b-r`, `p-i` |
| `<stare>` | opțional: `h` hover, `a` active, `f` focus-visible, `d` disabled, `s` selected/checked | `h` |

- Segmentele se despart cu `_`; `-` apare doar în interiorul unui segment.
- Numele intern e mereu complet: prefix + proprietate. Greșit: `--_bg`, `--_derived_c`, `--_h-fs`. Un nume scurt se moștenește în copii și se amestecă cu variabilele altei componente (`mud/internal-name` verifică).
- Numele public e același, fără `_` la început: `--_badge_lg_f-s` ↔ `--badge_lg_f-s`. Într-o clasă de variantă sau mărime, variabila internă rămâne cea de bază, iar numele public primește segmentul variantei: în `.badge-brand`, `--_badge_bg: var(--badge_brand_bg, …)`.
- O prescurtare nouă se adaugă întâi în `abbreviations.json`.

Exemple: `--_badge_bg`, `--_badge_lg_f-s`, `--_btn_brand_bg_h`, `--_svc-btn_badge_o`, `--_progress-bar_fill_brand_bg`.

Greșit: `--_progress-bar-fill_bg` (elementul lipit de prefix cu cratimă). Corect: `--_progress-bar_fill_bg`. Stylelint (`mud/private-vars`) cere ca numele să înceapă exact cu `--_<prefix>_`.

## Prescurtări uzuale

| Prescurtare | Proprietate | Prescurtare | Proprietate |
|---|---|---|---|
| `bg` | background | `c` | color |
| `b` | border | `b-c` | border-color |
| `b-w` | border-width | `b-r` | border-radius |
| `p` / `p-b` / `p-i` | padding / -block / -inline | `m` / `m-b` / `m-i` | margin / -block / -inline |
| `p-i-s` | padding-inline-start | `m-b-e` | margin-block-end |
| `gap` | gap | | |
| `f-f` / `f-s` / `f-w` | font-family / -size / -weight | `l-h` | line-height |
| `w` / `h` | width / height | `m-w` / `mx-w` | min-width / max-width |
| `bs` | box-shadow | `o` | opacity |
| `ol` / `ol-c` / `ol-o` | outline / -color / -offset | `trn` | transition |
| `tr` | transform | `cur` | cursor |

Lista completă e în `tools/stylelint/abbreviations.json`.

## Variabilele proprii ale temei

`css/theme/vars.css` ține variabile care nu vin din MUD (`--h1_font-size`, `--font-family_base`, `--gutter`, `--spacer`). Rămân separate până se decide unde merg; nu adăuga altele fără să întrebi.
