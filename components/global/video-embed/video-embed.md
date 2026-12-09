---
title: Video Embed
group: Content
version: 1.0.0
---

# Video Embed

Responsive wrapper for embedded videos. Enforces an aspect ratio (default 16/9) so iframes/videos keep their proportions on every viewport.

## Usage

```twig
{% embed 'mud_egov:video-embed' with { videoEmbed_ratio: '16-9' } %}
  {% block slot_content %}
    <iframe src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>
  {% endblock %}
{% endembed %}
```

## Ratios

- `16-9` (default) — standard widescreen
- `4-3` — classic
- `1-1` — square
- `21-9` — ultrawide / cinematic
