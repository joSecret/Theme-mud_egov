# Documentația temei mud_egov

Tema de bază Drupal 11 (Single Directory Components) pentru site-urile Guvernului Republicii Moldova. Documentația e scrisă pentru developeri și pentru agenți AI: cine citește doar aceste fișiere trebuie să poată crea sau modifica o componentă corect, fără să ghicească.

## Ordinea de citire

1. [structura.md](structura.md): unde stă fiecare fișier și ce face
2. [css-variabile.md](css-variabile.md): cele trei niveluri de variabile și numele lor
3. [css-reguli.md](css-reguli.md): cum se scrie CSS-ul unei componente
4. [component-yml.md](component-yml.md): schema componentei (props, slots)
5. [twig.md](twig.md): șablonul componentei și apelarea din alte șabloane
6. [javascript.md](javascript.md): când și cum se scrie JS
7. [accesibilitate.md](accesibilitate.md): cerințele WCAG 2.1 AA
8. [versiuni.md](versiuni.md): versiuni, PR-uri, lint și audit
9. [componente.md](componente.md): lista componentelor existente (generată)
10. [tokeni.md](tokeni.md): lista tokenurilor, cu valori (generată)

## Reguli de bază

1. Acest repo e singura sursă a temei. Nu se editează copiile din site-uri.
2. Nicio valoare brută (culoare, dimensiune, umbră) în componente: totul vine din tokenuri, prin cele trei niveluri descrise în [css-variabile.md](css-variabile.md): token → default de componentă → override public.
3. Numele variabilei interne e mereu complet, cu prefixul componentei (`--_badge_bg`, niciodată `--_bg` sau `--_derived_c`), ca să nu se amestece prin moștenire cu variabilele altei componente.
4. Clasa principală declară doar variabilele stilului ei de bază. Stările și clasele care modifică își declară valorile în blocul lor.
5. Format CSS: nicio regulă pe un singur rând; în fiecare regulă întâi variabilele, un rând gol, apoi proprietățile.
6. Fără `!important`.
7. Props în snake_case, cu prefixul componentei; `enum` include `null` pentru stilul implicit.
8. JS doar unde HTML nativ nu ajunge, cu `Drupal.behaviors` + `once()`, fără jQuery.
9. Orice componentă respectă WCAG 2.1 AA (focus vizibil, tastatură, contrast, reduced motion).
10. Înainte de commit: `npm run lint:css` și `npm run audit:check` trec.
11. Redenumirea unui prop sau a unei clase e versiune major și actualizează în același PR toate șabloanele care o folosesc.

## Când regula lipsește

Dacă documentația nu acoperă un caz, nu inventa o regulă nouă: întreabă și semnalează lipsa, ca să fie adăugată aici.

## Unde e documentația

`docs/` există doar în repo: nu ajunge în pachetul Composer (`export-ignore` în `.gitattributes`). `CLAUDE.md` trimite aici. `componente.md` și `tokeni.md` se regenerează cu `npm run docs:componente` și `npm run docs:tokeni`; celelalte fișiere se scriu de mână.
