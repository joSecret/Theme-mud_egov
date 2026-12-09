---
title: News Frontpage
group: Content
version: 1.0.0
---

# News Frontpage

Layout 2-coloane pentru pagina de știri: un teaser evidențiat pe stânga și o listă verticală de teasers compacte pe dreapta. Pe mobil se stivuiește într-o singură coloană, cu evidențiatul deasupra.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `news_uc` | `array` | `[]` | Extra classes to add to the wrapper. |
| `news_att` | `Attribute` | `null` | HTML attributes for the wrapper. |

## Slots

`slot_featured`, `slot_list`

## Example

```twig
{% embed 'mud_egov:news-frontpage' %}
  {% block slot_featured %}{{ rows|first }}{% endblock %}
  {% block slot_list %}{{ rows|slice(1) }}{% endblock %}
{% endembed %}
```

## Accessibility

- Only a layout wrapper; reading order is the featured teaser, then the list, on every screen size.
