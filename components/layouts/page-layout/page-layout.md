---
title: Page layout
group: Layout
version: 1.2.0
css_prefix: page-layout
---


# Page layout

Structura paginii pe toată înălțimea ferestrei (`min-height: 100dvh`): regiunea de sus, antet (`mud_egov:navbar`), zonă principală (`mud_egov:section-main-sidebar`), subsol (`mud_egov:footer`) și regiunea fixă de jos (`.region--bottom-fixed`, folosită pentru notificări).

## Props

| Prop | Tip | Implicit | Descriere |
|---|---|---|---|
| `page_layout_main_container` | `boolean\|null` | `true` | Transmis zonei principale ca `section_main_container`. |
| `page_layout_top_bg` | `white\|light\|dark\|brand` | `light` | Fundalul benzii de sus, devine clasa `bg-<valoare>`. |
| `page_layout_padding_block` | `number\|null` | `null` | Scrie inline `--_pl_main_p-b` (în px); nu este consumată de CSS-ul actual. |
| `page_layout_uc` | `array` | `[]` | Clase utilitare. |
| `page_layout_top_uc` | `array` | `[]` | Clase în plus pentru banda de sus, adăugate după `page-layout__top` și clasa de fundal. |
| `page_layout_att` | `Attribute` | `null` | Atribute HTML. |

Sloturi: `slot_header`, `slot_main`, `slot_footer`.

## Banda de sus

Dacă regiunea `top_region` are blocuri, componenta îi adaugă direct clasele prin filtrul Twig `add_class`: `{{ page.top_region|add_class(page_layout_top_classes) }}`, unde lista e `page-layout__top`, `bg-<page_layout_top_bg>` (implicit `bg-light`) plus ce vine în `page_layout_top_uc`. Nu apare niciun div în plus. Lățimea e aceeași ca la `.wrapper`, printr-un padding lateral calculat din `--wrapper_w`. Blocurile stau pe un rând: primul la stânga, ultimul la dreapta (ex. Government Branding și selectorul de limbă). Banda se ascunde sub 768px. În setările temei, „wrapper” pentru Top Region rămâne oprit.

În biblioteca de componente (`/admin/appearance/ui/components`) componenta se vede prin `page-layout.default.story.yml`. Story-ul trimite în prop-ul `page` regiunile `top_region` (două blocuri) și `bottom_fixed`, iar prin sloturi indicii pentru `navbar`, `section-main-sidebar` și `footer`. Fiecare indiciu e un div cu chenar punctat, stilat inline doar în story. Componenta nu conține nimic pentru bibliotecă.

## Variabile CSS publice

Goale implicit. Prefix: `--page-layout_`.

| Variabilă | Implicit | Descriere |
|---|---|---|
| `--page-layout_m-h` | `100dvh` | Înălțimea minimă a paginii. |
| `--page-layout_top_m-h` | `--spacing-32` | Înălțimea minimă a benzii de sus. |
| `--page-layout_top_f-s` | `--font-size-14` | Mărimea fontului în banda de sus. |
| `--page-layout_top_gap` | `--spacing-16` | Spațiul dintre blocurile din banda de sus. |
| `--page-layout_bottom-fixed_gap` | `--spacing-16` | Distanța față de colțul ecranului și spațiul dintre notificări. |
| `--page-layout_bottom-fixed_p-b`, `--page-layout_bottom-fixed_p-i` | `--page-layout_bottom-fixed_gap` | Padding-ul regiunii fixe. |
| `--page-layout_bottom-fixed_w` | `400px` | Lățimea regiunii fixe (cel mult ecranul minus distanțele). |

## Exemplu

```twig
{% embed 'mud_egov:page-layout' %}
  {% block slot_main %}
    {% include 'mud_egov:section-main' %}
  {% endblock %}
{% endembed %}
```

## Accessibility

- Zona principală este singurul `<main>` al paginii; antetul și subsolul rămân repere separate.
- Regiunea fixă de jos acoperă conținutul din colțul din dreapta; notificările din ea trebuie să poată fi închise din tastatură.
