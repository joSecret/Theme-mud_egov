---
title: Conducerea
group: Content
version: 1.0.0
---

# Conducerea

Grilă de profiluri pentru secțiunea Conducerea. Itemii (componenta `profil`) sunt centrați, fiecare are cel mult 260px lățime.

Adusă din tema site-ului egov.md (lab) în decembrie 2026. Status `experimental`: CSS-ul folosește încă valori proprii și nu e pe standardul cu trei niveluri de variabile.

## Props

| Prop | Tip | Implicit | Descriere |
|---|---|---|---|
| `conducerea_uc` | `array` | `[]` | Clase utilitare. |
| `conducerea_att` | `Attribute` | `null` | Atribute. |

## Slots

| Slot | Descriere |
|---|---|
| `conducerea_content` | Paragrafele `profil` randate. |

## Exemplu

```twig
{% embed 'mud_egov:conducerea' %}
  {% block conducerea_content %}
    {{ content.field_paragraphs }}
  {% endblock %}
{% endembed %}
```

## Accesibilitate

Componenta e doar o grilă; ordinea din DOM e ordinea vizuală.
