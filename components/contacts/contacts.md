---
title: Contacts
group: Content
version: 1.0.0
---

# Contacts

Two-column block of contact items, bordered (white) or on a grey background.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `contacts_title` | `string\|null` | `null` | Title. |
| `contacts_title_level` | `integer` | `2` | Heading level. One of: `2`, `3`, `4`, `5`, `6`. |
| `contacts_style` | `string` | `bordered` | Style. One of: `bordered`, `grey_background`. |
| `contacts_uc` | `array` | `[]` | Utility Classes. |
| `contacts_att` | `Attribute` | `null` | Attributes. |

## Slots

`slot_contacts_items`

## Example

```twig
{% embed 'mud_egov:contacts' with { contacts_title: 'Contacte', contacts_style: 'grey_background' } %}
  {% block slot_contacts_items %}{{ content.field_contacts }}{% endblock %}
{% endembed %}
```

## Accessibility

- The title is a real heading; set `contacts_title_level` to fit the page outline.
