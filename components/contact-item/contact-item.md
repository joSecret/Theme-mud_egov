---
title: Contact item
group: Content
version: 1.0.0
---

# Contact item

One contact row: round icon, small label and a value (text, phone, e-mail or link).

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `item_type` | `string` | `address` | Selects the icon and how the value is linked. One of: `address`, `phone`, `email`, `hours`, `link`. |
| `item_label` | `string\|null` | `null` | Label. |
| `item_text` | `string\|null` | `null` | Visible text of the link (used with item_url). |
| `item_uc` | `array` | `[]` | Utility Classes. |
| `item_att` | `Attribute` | `null` | Attributes. |

## Slots

`slot_item_value`

## Example

```twig
{% embed 'mud_egov:contact-item' with { item_type: 'phone', item_label: 'Telefon', item_text: '+373 22 820 000' } %}{% endembed %}
```

## Accessibility

- The icon is decorative (`aria-hidden`); the label and value carry the meaning.
- The value comes from `slot_item_value`; the template that fills it should render phone and e-mail as `tel:` / `mailto:` links.
