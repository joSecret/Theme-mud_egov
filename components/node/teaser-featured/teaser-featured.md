---
title: Teaser Featured
group: Content
version: 1.0.0
---

# Teaser Featured

Variantă extinsă pentru știrea principală. Include imagine, dată, titlu și descriere scurtă. Se folosește pentru a evidenția articolul cel mai recent sau cel mai important dintr-o listă.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `teaser_title` | `string\|null` | `null` | The title of the teaser. |
| `teaser_description` | `string\|null` | `null` | The description text for the teaser. |
| `teaser_image` | `string\|array\|null` | `null` | Image render array or markup for the teaser. |
| `teaser_date` | `string\|null` | `null` | Date to display above the title. |
| `teaser_views` | `string\|integer\|null` | `null` | Number of times the node has been viewed. |
| `teaser_categories` | `string\|array\|null` | `null` | Categories list (render array or markup). |
| `teaser_link` | `string\|null` | `null` | URL for the stretched link wrapping the teaser. |
| `teaser_uc` | `array` | `[]` | Extra classes to add to the teaser component. |
| `teaser_att` | `Attribute` | `null` | HTML attributes for the teaser wrapper. |

## Slots

`slot_image`, `slot_date`, `slot_views`, `slot_title`, `slot_description`, `slot_categories`

## Example

```twig
{% include 'mud_egov:teaser-featured' with {
  teaser_title: label,
  teaser_link: url,
  teaser_date: date,
  teaser_description: summary,
  teaser_image: content.field_image,
} %}
```

## Accessibility

- The title is a heading and the only link, stretched over the card: one focus stop, one accessible name.
- The image should have an empty `alt` when it only illustrates the title.
