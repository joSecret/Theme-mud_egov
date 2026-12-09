---
title: Cookie Banner
group: Globals
version: 2.0.0
css_prefix: cookie-banner
---

# Cookie Banner

Card de consimțământ pentru cookie-uri, cu două stări:

- **implicită**: titlu, text, link spre politica de confidențialitate și butoanele „Permite toate”, „Doar necesare”, „Gestionează”;
- **extinsă**: lista de categorii, fiecare cu switch și, la cele obligatorii, badge-ul „Required”, plus butonul „Confirmă”.

Trecerea între stări o face butonul „Gestionează” și chevron-ul din antet. Componenta nu salvează singură alegerea: e făcută să lucreze cu modulul **EU Cookie Compliance**, ale cărui clase (`agree-button`, `eu-cookie-compliance-category-checkbox`, `eu-cookie-compliance-save-preferences-button`) se pun prin props-urile `*_uc`. Șablonul care o leagă de modul este `eu-cookie-compliance-popup-info.html.twig`.

Versiunea 2.0 înlocuiește versiunea 1.1 (accept, decline, settings): props-urile `cookie_banner_accept_label`, `cookie_banner_decline_label` și `cookie_banner_settings_label` nu mai există.

## Props

| Prop | Tip | Implicit | Descriere |
|---|---|---|---|
| `cookie_banner_title` | `string\|null` | `null` | Titlul în starea implicită |
| `cookie_banner_description` | `string\|null` | `null` | Textul în starea implicită |
| `cookie_banner_extended_title` | `string\|null` | `null` | Titlul în starea extinsă |
| `cookie_banner_extended_description` | `string\|null` | `null` | Textul în starea extinsă |
| `cookie_banner_allow_all_label` | `string\|null` | `null` | Butonul principal: acceptă toate cookie-urile |
| `cookie_banner_allow_necessary_label` | `string\|null` | `null` | Butonul secundar: doar cookie-urile necesare |
| `cookie_banner_manage_label` | `string\|null` | `null` | Butonul care deschide starea extinsă |
| `cookie_banner_confirm_label` | `string\|null` | `null` | Butonul principal în starea extinsă |
| `cookie_banner_required_label` | `string\|null` | `null` | Textul badge-ului de lângă categoriile obligatorii |
| `cookie_banner_policy_url` | `string\|null` | `null` | Adresa politicii de confidențialitate |
| `cookie_banner_policy_label` | `string\|null` | `null` | Textul linkului spre politică |
| `cookie_banner_categories` | `array` | `[]` | Categoriile din starea extinsă: `id`, `label`, `description`, `checked`, `required` |
| `cookie_banner_accept_uc` | `array` | `[]` | Clase pe butonul „Permite toate” (integrarea cu modulul) |
| `cookie_banner_necessary_uc` | `array` | `[]` | Clase pe butonul „Doar necesare” |
| `cookie_banner_manage_uc` | `array` | `[]` | Clase pe butonul „Gestionează” |
| `cookie_banner_confirm_uc` | `array` | `[]` | Clase pe butonul „Confirmă” |
| `cookie_banner_switch_input_uc` | `array` | `[]` | Clase pe câmpul input al fiecărei categorii |
| `cookie_banner_category_input_name` | `string\|null` | `null` | Atributul `name` al câmpurilor; implicit `cookie-category-{id}` |
| `cookie_banner_position` | `string\|null` | `null` | `bottom` (implicit) sau `top` |
| `cookie_banner_state` | `string\|null` | `null` | Starea de început: `default` (implicit) sau `extended` |
| `cookie_banner_uc` | `array` | `[]` | Clase utilitare pe container |
| `cookie_banner_att` | `Attribute` | `null` | Atribute HTML pe container |

## Sloturi

Niciunul.

## Exemplu

```twig
{% include 'mud_egov:cookie-banner' with {
  cookie_banner_title: 'Folosim cookie-uri'|t,
  cookie_banner_description: 'Site-ul folosește cookie-uri ca să funcționeze și ca să înțelegem cum este folosit.'|t,
  cookie_banner_extended_title: 'Setări cookie-uri'|t,
  cookie_banner_allow_all_label: 'Permite toate'|t,
  cookie_banner_allow_necessary_label: 'Doar necesare'|t,
  cookie_banner_manage_label: 'Gestionează'|t,
  cookie_banner_confirm_label: 'Confirmă'|t,
  cookie_banner_required_label: 'Obligatoriu'|t,
  cookie_banner_policy_url: '/politica-de-confidentialitate',
  cookie_banner_policy_label: 'Politica de confidențialitate'|t,
  cookie_banner_categories: [
    { id: 'necessary', label: 'Necesare'|t, description: 'Fără ele site-ul nu funcționează.'|t, checked: true, required: true },
    { id: 'analytics', label: 'Statistici'|t, description: 'Ne ajută să înțelegem cum e folosit site-ul.'|t },
  ],
  cookie_banner_accept_uc: ['agree-button'],
  cookie_banner_switch_input_uc: ['eu-cookie-compliance-category-checkbox'],
} %}
```

## Variabile CSS

Publice (goale implicit), câteva exemple: `--cookie-banner_card_bg`, `--cookie-banner_card_b-r`, `--cookie-banner_card_p-i`, `--cookie-banner_title_f-s`, `--cookie-banner_body_c`, `--cookie-banner_categories_bg`, `--cookie-banner_actions_gap`, `--cookie-banner_btn_m-w`. Pe ecrane mici (≤ 540px) se citesc variantele `_sm_`: `--cookie-banner_card_sm_p-i`, `--cookie-banner_title_sm_f-s` etc.

## JavaScript

`cookie-banner.js` pune ascultătorii de clic și de schimbare pe document, o singură dată (`once('cookie-banner', 'html')` din `Drupal.behaviors.cookieBanner`), pentru că modulul EU Cookie Compliance inserează bannerul cu `innerHTML`, fără să ruleze `Drupal.behaviors` pe el. Din același motiv, starea vizuală a switch-urilor se sincronizează și printr-un `MutationObserver`.

## Accesibilitate

- Toate acțiunile sunt butoane reale, accesibile din tastatură; chevron-ul are etichetă.
- Categoriile obligatorii au switch-ul dezactivat și badge-ul text, nu doar culoare.
- Tranziția chevron-ului se oprește la `prefers-reduced-motion: reduce`.
