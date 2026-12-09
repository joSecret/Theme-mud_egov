---
title: Map
group: Content
version: 1.0.0
---

# Map

Embedded map (iframe) with an optional heading. Full width, responsive.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `map_title` | `string\|null` | `null` | Title. |
| `map_title_level` | `integer` | `2` | Heading level. One of: `2`, `3`, `4`, `5`, `6`. |
| `map_uc` | `array` | `[]` | Utility Classes. |
| `map_att` | `Attribute` | `null` | Attributes. |

## Slots

`slot_map_embed`

## Example

```twig
{% embed 'mud_egov:map' with { map_title: 'Cum ne găsiți' } %}
  {% block slot_map_embed %}{{ content.field_embed }}{% endblock %}
{% endembed %}
```

## Accessibility

- The embedded iframe needs a `title` attribute describing the map.
- Known gap: `map_title` is printed in a `<div>`, so `map_title_level` has no effect yet; to fix when the component is aligned.
- Give an address in text next to the map; the map alone is not accessible.
