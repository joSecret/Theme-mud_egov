---
title: Teaser Compact
group: Content
version: 1.0.0
---

# Teaser Compact

Variantă minimală fără descriere. Afișează data și titlul pe stânga, cu o miniatură pe dreapta. Se folosește în liste secundare sau coloane laterale, unde spațiul vertical este limitat și contează scanarea rapidă.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `teaser_title` | `string\|null` | `null` | The title of the teaser. |
| `teaser_date` | `string\|null` | `null` | Date to display above the title. |
| `teaser_views` | `string\|integer\|null` | `null` | Number of times the node has been viewed. |
| `teaser_image` | `string\|array\|null` | `null` | Thumbnail render array or markup for the teaser. |
| `teaser_link` | `string\|null` | `null` | URL for the stretched link wrapping the teaser. |
| `teaser_uc` | `array` | `[]` | Extra classes to add to the teaser component. |
| `teaser_att` | `Attribute` | `null` | HTML attributes for the teaser wrapper. |

## Slots

`slot_date`, `slot_views`, `slot_title`, `slot_image`

## Example

```twig
{% include 'mud_egov:teaser-compact' with {
  teaser_title: label,
  teaser_link: url,
  teaser_date: date,
  teaser_image: content.field_image,
} %}
```

## Accessibility

- The title is a heading and the only link, stretched over the item: one focus stop, one accessible name.
- The thumbnail should have an empty `alt` when it only illustrates the title.
