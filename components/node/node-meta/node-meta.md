---
title: Node Meta
group: Content
version: 1.0.0
---

# Node Meta

Rând de metadate pentru un nod — dată (iconiță calendar) și număr de vizualizări (iconiță ochi).

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `meta_date` | `string\|null` | `null` | Date text displayed next to the calendar icon. |
| `meta_views` | `string\|integer\|null` | `null` | Views count displayed next to the eye icon. |
| `meta_uc` | `array` | `[]` | Extra classes applied to the wrapper. |
| `meta_att` | `Attribute` | `null` | HTML attributes for the wrapper element. |

## Slots

`slot_date`, `slot_views`

## Example

```twig
{% include 'mud_egov:node-meta' with { meta_date: date, meta_views: views } %}
```

## Accessibility

- Icons are decorative (`aria-hidden`); date and views are plain text.
