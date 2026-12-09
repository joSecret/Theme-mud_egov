---
title: Search Result
group: Content
version: 1.0.0
---

# Search Result

Single search result item rendered on the search results page.

Brought over from the egov.md site theme (lab) in December 2026. Status `experimental`: the CSS still uses its own values and is not yet on the three-level variable standard.

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `searchResult_url` | `string\|null` | `null` | Link target for the result title. |
| `searchResult_title` | `string\|null` | `null` | Result title text. |
| `searchResult_snippet` | `string\|null` | `null` | Short preview of the result body (not used on user searches). |
| `searchResult_info` | `string\|null` | `null` | Pre-rendered meta string (type, author, date, comments). |
| `searchResult_plugin_id` | `string\|null` | `null` | Machine name of the search plugin (e.g. node_search, user_search). |
| `searchResult_icon_type` | `string\|null` | `null` | Content bundle machine name used to pick the icon tile color/shape (activitati \| default_page \| page \| document \| galerie_foto_video \| publication). |
| `searchResult_uc` | `array` | `[]` | Utility classes. |
| `searchResult_att` | `Attribute` | `null` | HTML attributes for the wrapper. |
| `searchResult_title_att` | `Attribute` | `null` | Title attributes. |
| `searchResult_content_att` | `Attribute` | `null` | Snippet attributes. |

## Slots

`title_prefix`, `title_suffix`

## Example

```twig
{% include 'mud_egov:search-result' with {
  searchResult_url: url,
  searchResult_title: title,
  searchResult_snippet: snippet,
  searchResult_info: info,
  searchResult_plugin_id: plugin_id,
} %}
```

## Accessibility

- The title is the only link of the item.
- The type icon is decorative.
