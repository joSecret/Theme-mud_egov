---
title: Menu Details
group: Navigation
version: 1.3.0
css_prefix: menu-details
---

# Menu Details

Meniul principal al site-ului, cu sub-meniuri construite pe elementul nativ `<details>`/`<summary>`. Pe mobil (container `body` de cel mult 768px) este un acordeon cu înălțime animată. Pe desktop este o bară orizontală: sub-meniurile se deschid în panouri derulante (nivelul 1 în jos, nivelurile următoare lateral), iar elementul activ are un indicator subliniat.

Pe desktop, un element de nivel 0 poate deschide în locul panoului mic un **mega-meniu** pe toată lățimea barei: **Grid** sau **Taburi**.

## Props

| Prop | Tip | Implicit | Descriere |
|---|---|---|---|
| `menu_details_items` | `array` | | Obligatoriu. Arborele de meniu Drupal: `title`, `url`, `attributes`, `in_active_trail`, `below`. |
| `menu_details_uc` | `array` | `[]` | Clase utilitare suplimentare. |
| `menu_details_att` | `Attribute` | `null` | Atribute HTML pentru containerul `<div>`. |

Fiecare `<li>` primește clasa `menu-details_level_<n>` (nivelul de imbricare) și, după caz, `is-link_active-trail` și `is-link_has-children`.

## Exemplu Twig

```twig
{% include "mud_egov:menu-details" with {
  menu_details_items: items,
  menu_details_att: attributes,
} %}
```

## Mega-meniuri

Tipul se alege cu clase puse pe `<li>`-ul elementului de meniu (`item.attributes`). În Drupal, clasa se poate seta pe fiecare link cu modulul [menu_link_attributes](https://www.drupal.org/project/menu_link_attributes), ca atribut de container (`container_class`) cu o listă fixă de valori. Fără clasă, elementul rămâne cu panoul mic de acum.

| Clasă | Unde | Ce face |
|---|---|---|
| `mega-grid-3`, `mega-grid-4` | nivel 0 | **Grid** cu 3 sau 4 coloane. |
| `mega-tabs` | nivel 0 | **Taburi**: elementele de nivel 1 în stânga, link-urile tabului activ în dreapta. |
| `span-2`, `span-3`, `span-full` | nivel 1, în Grid | Grupul ocupă 2, 3 coloane sau tot rândul. Fără clasă: 1 coloană. |

Configurarea modulului (`/admin/config/menu_link_attributes/config`): în locul câmpului liber `container_class` se pune o listă fixă. Pe nivelul 0 se alege tipul, pe nivelul 1 lățimea grupului.

```yaml
attributes:
  container_class:
    label: 'Mega-meniu'
    description: 'Nivelul 1 din meniu (Despre, Cancelaria…): tipul panoului. Nivelul 2, doar în Grid: câte coloane ocupă grupul. Gol = implicit.'
    options:
      mega-grid-3: 'Nivel 1: Grid, 3 coloane'
      mega-grid-4: 'Nivel 1: Grid, 4 coloane'
      mega-tabs: 'Nivel 1: Taburi în stânga'
      span-2: 'Nivel 2 (Grid): grup pe 2 coloane'
      span-3: 'Nivel 2 (Grid): grup pe 3 coloane'
      span-full: 'Nivel 2 (Grid): grup pe tot rândul'
    default_value: ''
```

În interfața Drupal, „nivel 1” e elementul din bara de meniu (nivelul 0 din tabelul de mai sus).

### Grid

- Un element de nivel 1 **cu copii** devine un grup: titlu (link) cu linie dedesubt și link-urile de nivel 2 sub el. Un element **fără copii** e un singur link, într-o celulă.
- Grupurile se așază pe rând, în ordinea din meniu. Link-urile unui grup lat se așază pe rând, pe coloanele panoului (`subgrid`), deci se aliniază cu grupurile de dedesubt.
- Doar două niveluri sub elementul de nivel 0 (grup și link-uri); nivelurile mai adânci nu se afișează.
- Exemple: „Secțiuni” cu `span-full` în `mega-grid-4` (patru coloane de link-uri pe tot rândul, grupurile înguste dedesubt); „Secțiuni” cu `span-2` lângă două grupuri înguste; un meniu doar cu link-uri, fără grupuri, devine o listă pe 3 sau 4 coloane.

### Taburi

- În stânga, fiecare element de nivel 1 cu copii e un buton (`aria-expanded`, `aria-controls`); în dreapta, panoul lui: titlul (link spre secțiune) și link-urile pe 3 coloane.
- Pe desktop e deschis mereu un tab: la deschiderea meniului, cel din traseul activ sau primul. Tabul se schimbă la click, la Enter/Space și la trecerea cu mouse-ul.
- Un element de nivel 1 fără copii e un link simplu în coloana din stânga.

### Pe mobil

Pe mobil, un element cu mega-meniu arată exact ca unul fără: acordeonul obișnuit, în care grupurile (nivelul 1) se deschid și se închid, iar link-urile lor stau dedesubt, indentate. Pentru asta, componenta randează sub `<summary>` atât panoul (`.menu-details_panel`, vizibil doar pe desktop), cât și lista obișnuită (vizibilă doar pe mobil). CSS-ul ascunde cu `display: none` varianta care nu se folosește, deci cititoarele de ecran văd o singură listă.

### Exemplu de date

```twig
{% include "mud_egov:menu-details" with {
  menu_details_items: items,
} %}
```

`items` vine din meniul Drupal; clasele `mega-*` și `span-*` sunt deja în `item.attributes` (puse din interfață).

## Variabile CSS publice

Goale implicit; se setează într-un context anume (nivelul 3 de suprascriere). Valoarea implicită depinde de contextul de ecran (de ex. `--menu-details_item_p-b` este 12px pe mobil și 24px pe desktop).

| Variabilă | Ce controlează |
|---|---|
| `--menu-details_m`, `--menu-details_p`, `--menu-details_trn` | margine, padding și tranziția componentei |
| `--menu-details_ul_d`, `_ul_f-d`, `_ul_gap`, `_ul_m`, `_ul_p`, `_ul_o`, `_ul_o_s` | listele: afișare, direcție, spațiu, margine, padding, opacitate (închis / deschis) |
| `--menu-details_item_p-b`, `_item_p-i`, `_item_gap`, `_item_j-c`, `_item_a-i`, `_item_w`, `_item_w-s` | elementele: padding, spațiu, aliniere, lățime, white-space |
| `--menu-details_item_c` (`_h`, `_s`) | culoarea elementului: normal, hover, selectat / activ |
| `--menu-details_item_bg` (`_h`, `_s`), `--menu-details_item_trail_bg` | fundalul elementului; `trail_bg` e fundalul traseului activ și al elementului deschis pe mobil |
| `--menu-details_sub_item_p-i` | padding inline al elementelor din sub-meniu, pe mobil |
| `--menu-details_item_icon_w`, `--menu-details_item_icon_tr`, `--menu-details_item_icon_tr_s` | săgeata de pe primul nivel: mărime și rotire (0° / -180°) |
| `--menu-details_sub_item_icon_tr`, `--menu-details_sub_item_icon_tr_s` | săgeata din submeniuri, spre panoul lateral (-90° / -270°) |
| `--menu-details_panel_bg`, `_panel_b-r`, `_panel_bs`, `_panel_m-w`, `_panel_mx-w` | panoul derulant (desktop): fundal, rotunjire, umbră, lățime minimă și maximă |
| `--menu-details_indicator_c`, `_indicator_h`, `_indicator_w`, `_indicator_w_s` | indicatorul elementului activ (desktop) |
| `--menu-details_mega_bg`, `_mega_b-c`, `_mega_p-b`, `_mega_gap`, `_mega_z` | mega-meniu: fundalul și linia de jos (pe toată lățimea ecranului), padding vertical, spațiul dintre coloane, z-index |
| `--menu-details_mega_item_p-b`, `_mega_item_p-i`, `_mega_item_c`, `_mega_item_c_h`, `_mega_item_bg_h`, `_mega_item_l-h` | link-urile din mega-meniu |
| `--menu-details_heading_f-f`, `_heading_f-s`, `_heading_l-h`, `_heading_f-w`, `_heading_c`, `_heading_c_h`, `_heading_p-b`, `_heading_p-i`, `_heading_b-c` | titlul grupului / panoului și linia lui |
| `--menu-details_links_r-g` | distanța dintre link-uri |
| `--menu-details_grid_g-t-c`, `_grid_4_g-t-c`, `_grid_r-g`, `_grid_list_r-g` | Grid: coloanele (3 / 4), distanța dintre rândurile de grupuri și dintre rândurile listei simple |
| `--menu-details_group_g-c`, `_group_r-g`, `--menu-details_span-2_g-c`, `_span-3_g-c`, `_span-full_g-c` | Grid: lățimea grupului și spațiul dintre titlu și link-uri |
| `--menu-details_tabs_g-t-c`, `_tabs_gap` | Taburi: lățimea coloanei din stânga față de panou și spațiul dintre ele |
| `--menu-details_tab_p-b`, `_tab_p-i`, `_tab_c`, `_tab_bg_h`, `_tab_icon_tr`, `_tab_icon_tr_s` | Taburi: butoanele din stânga |
| `--menu-details_tabpanel_g-t-c`, `_tabpanel_p-i`, `_tabpanel_r-g` | Taburi: coloanele de link-uri, padding-ul de la linia verticală, spațiul dintre titlu și link-uri |

## Accessibility

- Folosește `<details>`/`<summary>` native: se deschid cu Enter sau Space și sunt accesibile din tastatură fără ARIA suplimentar.
- Mega-meniul Taburi folosește modelul „disclosure”: butoane cu `aria-expanded` și `aria-controls`, iar panourile închise au `hidden`, deci nu sunt citite și nu primesc focus. Ordinea în DOM e buton → panoul lui → butonul următor.
- Escape închide toate sub-meniurile deschise; pe desktop, un click în afara meniului le închide (`menu-details.js`).
- Un panou care ar ieși din ecran se întoarce spre inline-start (clasa `opens-inline-start`), ca să rămână complet vizibil.
- Elementul curent se vede și fără culoare: pe mobil prin fundal, pe desktop prin indicatorul subliniat.
- Animațiile (săgeată, înălțimea acordeonului, opacitatea panoului, indicatorul) sunt dezactivate la `prefers-reduced-motion: reduce`.
