# Structura temei

## Dosare

| Cale | Ce conține |
|---|---|
| `components/` | componentele SDC, câte un dosar pe componentă, grupate pe categorii (`global/`, `form/`, `cards/`, `node/`, `drupal/`…) |
| `templates/` | șabloanele Drupal ale temei (`node--*.html.twig`, `field--*`, `block--*`, `views-*`…); apelează componentele cu `include` |
| `layouts/` | layout-urile Layout Builder (`layout--onecol`), declarate în `mud_egov.layouts.yml` |
| `css/tokens/` | nivelul 1: tokenurile (`palette.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`) |
| `css/defaults/` | nivelul 2: default-urile componentelor, pe categorii (`actions`, `links`, `navigation`, `forms`, `feedback`, `content`, `data`) |
| `css/theme/vars.css` | variabilele proprii ale temei (`--h1_font-size`, `--gutter`, `--spacer`…), care nu vin din MUD |
| `css/utils/` | clase utilitare: `accessibility`, `wrapper`, `grid`, `flow`, `background`, `content`, `button` (CSS-ul componentei button), `temp` |
| `css/reboot.css` | resetarea elementelor HTML, inelul de focus implicit, plasa reduced-motion |
| `css/type.css` | titlurile h1–h6, `.lead` |
| `css/drupal.css` | ajustări pentru markup-ul generat de Drupal core (views, noduri) |
| `css/ckeditor5-*.css` | stilurile din editorul CKEditor 5 |
| `fonts/`, `images/` | fonturile (Onest) și imaginile temei |
| `tools/` | Stylelint, auditul și generatorul de documentație (nu ajung în pachet) |
| `docs/` | această documentație (nu ajunge în pachet) |

## Fișierele de la rădăcină

| Fișier | Rol |
|---|---|
| `mud_egov.info.yml` | numele temei, regiunile, bibliotecile globale, CSS-ul pentru CKEditor |
| `mud_egov.libraries.yml` | bibliotecile: `theme-fonts`, `global-styling` (tot CSS-ul global, în ordinea nivelurilor), `layout-onecol` |
| `mud_egov.theme` | hook-urile PHP (preprocess pentru page, node, block, menu, region, form; sugestii de șabloane; alter pentru formularele de căutare) |
| `mud_egov.breakpoints.yml` | punctele de întrerupere (xs < 576, sm ≥ 576, md ≥ 768, lg ≥ 992, xl ≥ 1200, xxl ≥ 1400) |
| `mud_egov.layouts.yml` | layout-urile proprii |
| `mud_egov.sdc_showcase_collections.yml` | colecțiile din showcase-ul componentelor (exemple pe variante) |
| `theme-settings.php` | setările temei din interfața de administrare |

## Ordinea CSS-ului global

`global-styling` încarcă, în ordine: `foundations.css`, `tokens.css`, `defaults.css`, `theme/vars.css`, `reboot.css`, `type.css`, `utils.css`, `drupal.css`. CSS-ul fiecărei componente îl atașează Drupal automat, din dosarul ei, doar pe paginile unde componenta e folosită.

## Dosarul unei componente

```
components/global/badge/
├── badge.component.yml   # schema: props, slots (obligatoriu)
├── badge.twig            # șablonul (obligatoriu)
├── badge.css             # stilurile (obligatoriu)
├── badge.md              # documentația, cu front-matter (obligatoriu)
└── badge.js              # doar dacă e nevoie
```

- Dosarul și fișierele au același nume, în kebab-case.
- Numele componentei pentru Drupal e `mud_egov:<nume>` (de ex. `mud_egov:badge`).
- Fără fișiere din Storybook (`.stories.*`, `.pcss.css`, `.scss`, `.mdx`, `thumbnail.*`).
- Excepție: `button` își ține CSS-ul în `css/utils/button.css`.

## `temp.css`

`css/utils/temp.css` ține ajustări aduse de pe site-ul egov.md care încă nu au loc într-o componentă. Va fi golit treptat, iar fișierul gol rămâne, ca o sub-temă să-l poată suprascrie. Nu adăuga reguli noi acolo.

## Module Drupal folosite

- **Config Pages** (`drupal/config_pages:^4.0`): pagini de configurare cu câmpuri (titlu, descriere, imagine, butoane) pentru paginile de eroare 4xx, în `/admin/structure/config-pages`. Valorile se exportă cu `drush cex`.
