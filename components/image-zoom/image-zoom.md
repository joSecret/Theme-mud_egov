---
title: Image Zoom
group: Content
version: 1.0.0
---

# Image Zoom

Single image/SVG wrapper that shows a fullscreen icon on hover and opens the content in a native <dialog> lightbox on click. Works with <img>, inline SVG, or any field markup.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `image_zoom_uc` | `array` | `[]` | Utility Classes. |
| `image_zoom_att` | `Attribute` | `null` | Attributes. |

## Slots

`slot_image`

## Example

```twig
{% embed 'mud_egov:image-zoom' %}
  {% block slot_image %}{{ content.field_media }}{% endblock %}
{% endembed %}
```

## Accessibility

- The zoom trigger is a `<button>` with an accessible name; the lightbox is a native `<dialog>` opened with `showModal()` (focus trap and Esc come from the browser), with a labelled close button.
- The image markup is cloned into the dialog, so its `alt` text is kept.
