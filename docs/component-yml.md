# `<nume>.component.yml`

Schema componentei, citită de Drupal (SDC). Exemplu complet: `components/global/badge/badge.component.yml`.

## Câmpuri obligatorii

```yaml
$schema: https://git.drupalcode.org/project/drupal/-/raw/10.1.x/core/modules/sdc/src/metadata.schema.json
name: Badge
status: stable          # stable sau experimental
group: Globals
version: 1.1.0          # semver, crește la fiecare schimbare a componentei
description: 'Badge component for counters, indicators and notification markers.'
```

- `group` ∈ `Globals`, `Feedback`, `Navigation`, `Forms`, `Content`, `Layout`, `Fields`, `Drupal`.
- `description` spune ce face componenta, nu doar numele ei.

## Props

```yaml
props:
  type: object
  properties:
    badge_color:
      type: ['string', 'null']
      title: Color
      description: Color variant of the badge.
      default: null
      enum:
        - null
        - brand
        - positive
        - warning
        - danger
```

- Numele în snake_case, cu prefixul componentei: `badge_color`, `badge_size`. Fără camelCase.
- Fiecare prop are `title`, `type`, `default` și, de preferat, `description`.
- Un prop cu valori fixe are `enum`, iar `null` din `enum` (și `default: null`) înseamnă stilul implicit. `md` nu apare în `enum` la mărimi: e implicit.
- `boolean` pentru comutatoare (`badge_dot`), cu `default: false`.

## Props obligatorii în fiecare componentă

```yaml
    badge_uc:
      type: array
      items:
        type: string
      title: Utility Classes
      default: []
      description: An array of utility classes to add to the component.

    badge_att:
      type: Drupal\Core\Template\Attribute
      title: Attributes
      description: A list of HTML attributes for the badge component.
      default: null
```

- `<prefix>_uc`: clase utilitare adăugate pe elementul rădăcină.
- `<prefix>_att`: atributele HTML (obiect `Attribute`) puse pe elementul rădăcină.

## Slots

```yaml
slots:
  slot_content:
    title: Content
    description: Badge content, for complex content instead of badge_content.
```

Un slot primește markup (alte componente, câmpuri randate). Un prop primește valori simple.

## JS

Dacă există `<nume>.js`:

```yaml
libraryOverrides:
  dependencies:
    - core/drupal
    - core/once
```

## Front-matter din `<nume>.md`

```yaml
---
title: Badge
group: Globals
version: 1.1.0
css_prefix: badge
---
```

`version` și `group` sunt aceleași ca în `.component.yml`. `css_prefix` marchează componenta ca aliniată. Restul fișierului `.md` conține scopul, tabelul de props și slots, un exemplu Twig și notele de accesibilitate.

## Când schimbi schema

- Prop nou sau valoare nouă în `enum`: versiune minor a componentei.
- Prop redenumit sau șters: versiune major; în același PR se actualizează toate șabloanele care apelează componenta (`grep -rn "mud_egov:<nume>" templates components`).
- După orice schimbare: `npm run docs:componente`.
