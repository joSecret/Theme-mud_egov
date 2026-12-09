---
title: Search page content
group: Content
version: 1.0.0
---

# Search page content

Wrapper for the search results page content (h2, ol, pager) constrained to 816px.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `searchPageContent_att` | `Attribute` | `null` | Attributes for the wrapper element. |
| `searchPageContent_uc` | `array` | `null` | Extra utility classes merged onto the wrapper. |

## Slots

`content`

## Example

```twig
{% embed 'mud_egov:search-page-content' %}
  {% block content %}{{ content }}{% endblock %}
{% endembed %}
```

## Accessibility

- Only a layout wrapper; the heading and list semantics come from Drupal's search page.
