---
title: Profil
group: Content
version: 1.0.0
---

# Profil

Card de profil cu imagine, nume și funcție. Tot cardul e butonul care deschide un modal (componenta `modal`, mărimea `xl`) cu biografia.

Adusă din tema site-ului egov.md (lab) în decembrie 2026. Status `experimental`: CSS-ul folosește încă valori proprii și nu e pe standardul cu trei niveluri de variabile.

## Props

| Prop | Tip | Implicit | Descriere |
|---|---|---|---|
| `profil_name` | `string\|null` | `null` | Numele. |
| `profil_position` | `string\|null` | `null` | Funcția. |
| `profil_id` | `string\|null` | `null` | ID-ul modalului; se generează dacă lipsește. |
| `profil_uc` | `array` | `[]` | Clase utilitare. |
| `profil_att` | `Attribute` | `null` | Atribute. |

## Slots

| Slot | Descriere |
|---|---|
| `profil_image` | Imaginea randată (field_media). |
| `profil_bio` | Biografia randată (field_body), afișată în modal. |

## Exemplu

```twig
{% include 'mud_egov:profil' with {
  profil_name: 'Ion Popescu',
  profil_position: 'Director',
  profil_image: content.field_media,
  profil_bio: content.field_body,
} only %}
```

## Accesibilitate

- Butonul are `aria-label` „Vezi detalii despre <nume>”.
- Numele e un `span` cu clasa `h5`, nu un titlu: HTML nu permite titluri în interiorul unui `button`.
- De făcut la aliniere: textul „View more” din CSS (`::before`) nu se traduce și e în engleză; inelul de focus e propriu (outline 2px), nu cel MUD.
