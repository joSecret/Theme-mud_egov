---
title: Auth layout
group: Layout
slug: auth-layout
description: Layout for authentication pages (login, register, forgot password). Supports single-column and split variants.
version: 1.0.0
---

# Auth layout Component

## Overview

Shared layout used by all authentication pages (login, register, forgot password). Renders an optional centered title above a body that is either a single centered column (default) or two columns (main + aside) on desktop.

The `split` variant is intended for pages that pair the standard Drupal form with an alternative sign-in method (e.g. MPass, Evo) in the aside slot. On mobile the aside stacks under the main column.

## CSS Classes Generated

- Base: `auth-layout`
- Variants: `auth-layout-single`, `auth-layout-split`
- Internals: `auth-layout__title`, `auth-layout__body`, `auth-layout__main`, `auth-layout__aside`

## Usage

### Single column (default)

```twig
{% embed 'mud_egov:auth-layout' with {
  auth_layout_title: 'Autentificare'|t,
} %}
  {% block slot_main %}
    {{ form }}
  {% endblock %}
{% endembed %}
```

### Split (main + aside)

```twig
{% embed 'mud_egov:auth-layout' with {
  auth_layout_title: 'Autentificare'|t,
  auth_layout_variant: 'split',
} %}
  {% block slot_main %}
    {{ form }}
  {% endblock %}
  {% block slot_aside %}
    {# MPass / Evo login button, promo text, QR code, etc. #}
    {% include 'mud_egov:button' with { button_label: 'Login cu MPass'|t } %}
  {% endblock %}
{% endembed %}
```

The `split` variant falls back to `single` automatically when `slot_aside` is empty.

## Properties Reference

| Property | Type | Default | Description |
|---|---|---|---|
| `auth_layout_title` | `string\|null` | `null` | Centered H1 above the body. Omit to hide the title. |
| `auth_layout_variant` | `string` | `single` | `single` or `split`. |
| `auth_layout_uc` | `array` | `[]` | Utility classes merged onto the root element. |
| `auth_layout_att` | `Drupal\Core\Template\Attribute` | `null` | Extra HTML attributes. |

## Slots

### `slot_main`

Main authentication content, typically the Drupal form.

### `slot_aside`

Secondary content shown only when `auth_layout_variant` is `split`. Reserved for alternative login providers (MPass, Evo), promo text, or QR codes.

## CSS Variables

| Variable | Default | Description |
|---|---|---|
| `--auth-layout_max-width` | `400px` | Max width of the body in `single` variant. |
| `--auth-layout_split-max-width` | `880px` | Max width of the body in `split` variant. |
| `--auth-layout_padding-block` | `var(--spacing-80)` | Vertical padding of the section. |
| `--auth-layout_padding-inline` | `var(--spacing-24)` | Horizontal padding of the section. |
| `--auth-layout_gap` | `var(--spacing-32)` | Gap between stacked elements inside main/aside. |
| `--auth-layout_split-gap` | `var(--spacing-56)` | Gap between main and aside columns in `split`. |
| `--auth-layout_title-gap` | `var(--spacing-40)` | Space between title and body. |
| `--auth-layout_separator-color` | `var(--separator-color-subtle)` | Vertical divider color between main and aside. |
