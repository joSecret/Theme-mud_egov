# Twig

## Șablonul componentei (`<nume>.twig`)

Exemplu complet: `components/global/badge/badge.twig`.

```twig
{#-
/**
  * @file
  * Badge component.
  *
  * Props:
  * - badge_color (string|null)  Color: brand | positive | warning | danger.
  * - badge_size (string|null)   Size: xs | sm | lg | xl (default md).
  * - badge_uc (array)           Utility classes.
  * - badge_att (Attribute)      Extra HTML attributes.
  *
  * Slots:
  * - slot_content: Complex badge content.
  */
-#}

{% set badge_att = badge_att ?: create_attribute() %}

{%
  set badge_classes = [
    'badge',
    badge_color ? 'badge-' ~ badge_color,
    badge_size ? 'badge-' ~ badge_size,
  ]|merge(badge_uc ?: [])
%}

<span{{ badge_att.addClass(badge_classes) }}>
  {%- block slot_content -%}
    {{- slot_content -}}
  {%- endblock -%}
</span>
```

Reguli:

- Comentariul de la început listează props și slots.
- `<prefix>_att` se creează cu `create_attribute()` dacă lipsește și se pune pe elementul rădăcină, cu toate clasele prin `addClass()`.
- Clasele se construiesc într-o listă `<prefix>_classes`; o valoare `null` a unui prop nu adaugă nicio clasă (stilul implicit).
- `<prefix>_uc` se adaugă la final cu `merge`.
- Valorile implicite ale props-urilor se pun cu `|default(...)`, la fel ca în `.component.yml`.
- Fiecare slot are un `{% block %}` cu același nume.
- Atributele ARIA se pun prin `setAttribute()` pe `<prefix>_att` când aparțin rădăcinii. Când aparțin unui element interior (de ex. `<progress>`, `<input>`), creezi pentru el un al doilea obiect cu `create_attribute()`:

  ```twig
  {% set progress_bar_track_att = create_attribute({ class: ['progress-bar__track'], max: progress_bar_max }) %}
  <progress{{ progress_bar_track_att.setAttribute('aria-labelledby', label_id) }}></progress>
  ```
- Un ID unic (pentru `aria-labelledby`, `aria-controls`, `for`) se generează cu `|clean_unique_id`: `{% set label_id = 'progress-bar-label'|clean_unique_id %}`.
- HTML semantic: `<button>` pentru acțiuni, `<a>` pentru navigare, `<details>`/`<dialog>` unde se potrivesc.
- Textele vizibile se traduc cu `|t` (`{{ 'Close'|t }}`).

## Apelarea dintr-un șablon al temei

Componentele se apelează din `templates/` cu `include`, după numele `mud_egov:<nume>`:

```twig
{% include 'mud_egov:button' with {
  label: attributes.value,
  variant: 'primary',
  size: 'lg',
  button_att: attributes,
} only %}
```

- `only` oprește moștenirea variabilelor șablonului în componentă.
- Când trimiți `attributes` din Drupal, pune-le în `<prefix>_att`, ca modulele să-și păstreze clasele și atributele.
- Cu slots folosești `embed`:

```twig
{% embed 'mud_egov:badge' with { badge_color: 'brand' } only %}
  {% block slot_content %}{{ content.field_count }}{% endblock %}
{% endembed %}
```

## Șabloanele Drupal (`templates/`)

- Numele urmează sugestiile Drupal: `node--<tip>--<view-mode>.html.twig`, `field--<câmp>.html.twig`, `block--<id>.html.twig`.
- Un șablon Drupal pregătește datele și apelează o componentă. Markup-ul și stilul stau în componentă.
- Logica PHP (preprocess, sugestii noi) stă în `mud_egov.theme`, nu în Twig.
