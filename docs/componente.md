# Componente

> Fișier generat de `npm run docs:componente` din fișierele `.component.yml`. Nu-l edita de mână.

122 componente. **Prefix CSS** apare doar la componentele aliniate (au `css_prefix` în `<nume>.md`); la ele regulile Stylelint sunt erori. Înainte să creezi o componentă nouă, caută aici una care face deja ce îți trebuie.

## Components

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:node_details` | stable | 1.0.1 | — | — | A details panel with a heading and a left-bordered list of field items (e.g. date, time, location, organiser). |
| `mud_egov:svg_animation` | stable | 1.0.0 | — | — | A component for animated SVG elements. |
| `mud_egov:timeline_item` | stable | 1.0.0 | — | — | A single timeline item component with optional year, title, description, and image. Can be displayed as highlighted. |

## Content

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:accordion` | stable | 1.1.0 | `accordion` | — | Wrapper for accordion-item elements (native details/summary), with optional outer border and size variants. |
| `mud_egov:accordion-item` | stable | 1.1.2 | `accordion-item` | — | Single accordion item using native details/summary, with optional icon, description and a plus/minus trigger. |
| `mud_egov:card` | stable | 1.1.0 | `card` | — | Flexible content container with optional header, footer, image, title, subtitle, text and link. Looks are set with CSS variables (--card_*); the defaults add no background or border. |
| `mud_egov:card-activity` | stable | 1.2.0 | `card-activity` | — | Card for an activity node — logo/cover image at the top, title below. Whole card is a stretched link. |
| `mud_egov:card-document` | stable | 1.2.0 | `card-document` | — | Card for a document node — single link/document makes the whole card clickable; multiple items are listed below the title. |
| `mud_egov:card-icon` | stable | 1.2.0 | `card-icon` | — | Card with an icon, title and description. |
| `mud_egov:card-link` | stable | 1.2.0 | `card-link` | — | A clickable card with an icon and a title. The entire card acts as a link. |
| `mud_egov:card-teaser` | stable | 1.1.0 | `card-teaser` | — | Teaser card with image, bundle and date. On hover the image expands over the whole card; video cards show a play icon over the image. |
| `mud_egov:carousel` | stable | 1.1.1 | `carousel` | da | Hero/banner carousel with text and image slides. Navigation via scroll-snap; autoplay via minimal JS. |
| `mud_egov:carousel-slide` | stable | 1.2.0 | `carousel-slide` | — | Individual slide for the Carousel component. Renders heading, description, image and optional CTA. |
| `mud_egov:conducerea` | experimental | 1.0.0 | — | — | Grid de profiluri pentru secțiunea Conducerea. Items centrate, max 330px. |
| `mud_egov:contact-item` | experimental | 1.0.0 | — | — | One contact row: round icon, small label and a value (text, phone, e-mail or link). |
| `mud_egov:contacts` | experimental | 1.0.0 | — | — | Two-column block of contact items, bordered (white) or on a grey background. |
| `mud_egov:faq` | stable | 1.1.0 | `faq` | — | FAQ section with optional heading, description, accordion items and CTA cards. |
| `mud_egov:gallery-carousel` | stable | 1.1.1 | `gallery` | da | Image gallery with main viewport, synced thumbnails strip and native <dialog> lightbox. Scroll-snap navigation, minimal JS, no external libraries. |
| `mud_egov:image` | stable | 1.1.0 | `image` | — | Plain <img> element with the standard component attributes; used where a template has an image URL and alt text but no Drupal image field, for example the cover image of a card. |
| `mud_egov:image-zoom` | experimental | 1.0.0 | — | da | Single image/SVG wrapper that shows a fullscreen icon on hover and opens the content in a native <dialog> lightbox on click. Works with <img>, inline SVG, or any field markup. |
| `mud_egov:map` | experimental | 1.0.0 | — | — | Embedded map (iframe) with an optional heading. Full width, responsive. |
| `mud_egov:media` | stable | 1.1.0 | `media` | da | Wrapper for a Drupal media item: holds the contextual links and the media content, and adds vertical and horizontal spacing around images according to their alignment. |
| `mud_egov:news-frontpage` | experimental | 1.0.0 | — | — | Layout 2-coloane pentru pagina de știri: un teaser evidențiat pe stânga și o listă verticală de teasers compacte pe dreapta. Pe mobil se stivuiește într-o singură coloană, cu evidențiatul deasupra. |
| `mud_egov:node-meta` | experimental | 1.0.0 | — | — | Rând de metadate pentru un nod — dată (iconiță calendar) și număr de vizualizări (iconiță ochi). |
| `mud_egov:plus-minus` | stable | 1.1.0 | `plus-minus` | — | Animated plus/minus icon. Rotates 90° and hides the horizontal bar on hover or when inside an open details element. |
| `mud_egov:profil` | experimental | 1.0.0 | — | — | Cartelă profil cu imagine, nume și poziție. Întregul card e trigger pentru un modal cu bio-ul. |
| `mud_egov:resources` | stable | 1.1.1 | `resources` | — | Resources section with optional eyebrow label, heading and a list of card-icon items. |
| `mud_egov:search-page-content` | experimental | 1.0.0 | — | — | Wrapper for the search results page content (h2, ol, pager) constrained to 816px. |
| `mud_egov:search-result` | experimental | 1.0.0 | — | — | Single search result item rendered on the search results page. |
| `mud_egov:statistics` | stable | 1.2.0 | `statistics` | — | Statistics section with a heading, optional link and a grid of statistic items. |
| `mud_egov:statistics-item` | stable | 1.2.0 | `statistics-item` | — | Single statistic — a large number, an optional digital badge and a label. |
| `mud_egov:teaser` | stable | 1.2.0 | `teaser` | — | Teaser component with side-by-side layout: image on the left, content on the right (date, title, description, categories). |
| `mud_egov:teaser-compact` | experimental | 1.0.0 | — | — | Variantă minimală fără descriere. Afișează data și titlul pe stânga, cu o miniatură pe dreapta. Se folosește în liste secundare sau coloane laterale, unde spațiul vertical este limitat și contează scanarea rapidă. |
| `mud_egov:teaser-featured` | experimental | 1.0.0 | — | — | Variantă extinsă pentru știrea principală. Include imagine, dată, titlu și descriere scurtă. Se folosește pentru a evidenția articolul cel mai recent sau cel mai important dintr-o listă. |
| `mud_egov:term-teaser` | stable | 1.1.0 | `term-teaser` | — | Simple taxonomy term teaser with image/svg on top and text below. |
| `mud_egov:video-embed` | experimental | 1.0.0 | — | — | Responsive wrapper for embedded videos (oEmbed iframes, HTML5 video) that enforces an aspect ratio. |

## Date and time

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:date_timezone` | stable | 1.0.1 | — | — | A date component that supports timezones. |

## Documentation

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:section_code` | stable | 1.0.0 | — | da | A documentation box component with heading, description, and content slot. |

## Drupal

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:block` | stable | 1.1.0 | `block` | — | Wrapper pentru un bloc Drupal: etichetă (vizibilă sau ascunsă), descriere opțională și conținut, cu tag HTML configurabil. |
| `mud_egov:error-page` | stable | 1.1.0 | `error-page` | — | Full-page error display with title, description, error code, and CTA actions. Supports 404, 403, 500 and other HTTP error states. |
| `mud_egov:paragraph` | stable | 1.1.0 | `paragraph` | — | Generic paragraph entity wrapper with bundle type and view mode class modifiers. |
| `mud_egov:section-main` | stable | 1.1.0 | `section-main` | — | Elementul <main> al paginii: hero, zonă evidențiată, conținut principal și zonă de jos, fără bare laterale. |
| `mud_egov:section-main-sidebar` | stable | 1.1.1 | `sms` | — | Elementul <main> al paginii cu bară laterală stângă și dreaptă opționale; coloanele apar de la 720px lățime a containerului. |

## Fields

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:field` | stable | 1.1.0 | `field` | — | mud_egov override for a Drupal field. Mirrors the logic of core field.html.twig. |
| `mud_egov:field-documents` | stable | 1.1.1 | `field-documents` | — | A documents field rendered as a stacked list of document items with an optional h3 label. |
| `mud_egov:field-icon` | stable | 1.2.0 | `field-icon` | — | A field row with an icon on the left and content on the right. |
| `mud_egov:field-link` | stable | 1.1.0 | `field-link` | — | A link field rendered as a stacked list of links, each prefixed with an external or internal icon. |
| `mud_egov:field-mail` | stable | 1.2.0 | `field-mail` | — | An email address rendered as a mailto: link with a leading envelope icon. |
| `mud_egov:field-phone` | stable | 1.2.0 | `field-phone` | — | A phone number rendered as a tel: link (Moldova country code 373 added when missing) with a leading phone icon. |
| `mud_egov:file-link` | stable | 1.1.0 | `file-link` | — | Downloadable file card: format SVG badge on the left (color-coded by extension), title + meta (extension, size, date) on the right. Whole card is clickable. |

## Forms

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:checkbox` | stable | 1.1.1 | `checkbox` | — | Boolean checkbox input aligned with the MUD design system, supporting label, error state, indeterminate mode, and two sizes. |
| `mud_egov:date-input` | stable | 1.1.0 | `date-input` | — | Date entry field using a native date input, aligned with the MUD design system. |
| `mud_egov:date-picker` | stable | 1.1.1 | `date-picker` | da | Single-date picker with a text input and a calendar popup (or inline calendar), locale-aware month and weekday labels, and min/max limits. |
| `mud_egov:description` | stable | 1.1.0 | `description` | — | A form field description/help text component for providing additional guidance to users. |
| `mud_egov:error` | stable | 1.1.0 | `error` | — | A form field error message component for displaying validation errors. |
| `mud_egov:fieldset` | stable | 1.1.0 | `fieldset` | — | A fieldset component for grouping related form elements with an optional legend and description. |
| `mud_egov:file-input` | stable | 1.1.1 | `file-input` | da | Drag-and-drop file upload field with validation and file list. |
| `mud_egov:file-item` | stable | 1.1.1 | `file-item` | — | Displays a single uploaded file row with filename, size, state indicator, and optional remove button. |
| `mud_egov:form` | stable | 1.2.0 | `form` | — | Wrapper component for HTML <form> element with configurable method, action, and encoding type. |
| `mud_egov:form-element` | stable | 1.1.0 | `form-element` | — | A complete form element wrapper component that orchestrates label, input field, description, and error message components. |
| `mud_egov:input` | stable | 1.1.1 | `input` | — | Single-line text input aligned with the MUD design system, supporting label, helper text, error state, icons, and multiple input types. |
| `mud_egov:label` | stable | 1.1.0 | `label` | — | A standalone form label component that can be used independently or included by other form components. |
| `mud_egov:numeric-input` | stable | 1.1.0 | `numeric-input` | — | Numeric entry field with optional increment and decrement stepper controls, aligned with the MUD design system. |
| `mud_egov:phone-input` | stable | 1.1.0 | `phone-input` | — | Phone number input (type=tel) with optional country code prefix, aligned with the MUD design system. |
| `mud_egov:radio` | stable | 1.1.1 | `radio` | — | Single radio button input aligned with the MUD design system, supporting label, error state, and two sizes. |
| `mud_egov:search-input-circular` | stable | 1.2.0 | `search-circular` | da | Câmp de căutare cu formă de pastilă, aliniat la MUD Search Input Circular, cu buton opțional de trimitere și buton de ștergere. |
| `mud_egov:search-input-rectangular` | stable | 1.1.1 | `search-rect` | — | Câmp de căutare dreptunghiular, aliniat la MUD Search Input Rectangular, cu buton opțional de trimitere integrat. |
| `mud_egov:select` | stable | 1.1.0 | `select` | — | A dropdown select field component with support for single and multiple selection, option groups, and help text. |
| `mud_egov:select-input` | stable | 1.1.1 | `select-input` | — | Native select/dropdown input aligned with the MUD design system, supporting label, helper text, error state, multiple selection, and two sizes. |
| `mud_egov:switch` | stable | 1.2.0 | `switch` | da | Binary on/off toggle switch form element. |
| `mud_egov:textarea` | stable | 1.1.1 | `textarea` | — | Multi-line text input aligned with the MUD design system, supporting label, helper text, error state, resize control, and two sizes. |

## Globals

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:avatar` | stable | 1.1.0 | `avatar` | — | Displays a user avatar as an image, initials, or icon fallback. |
| `mud_egov:badge` | stable | 1.1.0 | `badge` | — | Badge component for counters, indicators and notification markers. |
| `mud_egov:banner` | stable | 1.1.0 | `banner` | — | Full-width, top-of-page system message for announcements, outages, and important notices. |
| `mud_egov:button` | stable | 2.0.0 | — | da | Button component aligned with MUD design system. Supports multiple variants, appearances, sizes, shapes and states. |
| `mud_egov:button-close` | stable | 2.0.0 | `btn-close` | da | Icon-only dismiss button — inherits color from parent context. Composable across notification, info-box, banner, modal, drawer, chip. |
| `mud_egov:button-group` | stable | 1.1.1 | `btn-group` | — | Layout container for stacking multiple button elements with consistent spacing and shared orientation. |
| `mud_egov:chip` | stable | 1.1.0 | `chip` | da | Compact, pill-shaped control for filter selection or token display. |
| `mud_egov:cookie-banner` | stable | 2.0.0 | `cookie-banner` | da | GDPR cookie consent card with default and extended states, category toggles, Required badge and chevron toggle. |
| `mud_egov:header` | stable | 1.1.1 | `header` | — | Site header with an optional government pre-header band, logo, primary navigation, actions and mobile menu slots. |
| `mud_egov:heading` | stable | 1.1.1 | `heading` | — | Semantic heading element (h1–h6) with optional visual level override. |
| `mud_egov:icon` | stable | 1.1.0 | `icon` | — | Inline SVG icon from the MUD icon set, identified by name with optional size and color. |
| `mud_egov:info-box` | stable | 1.1.0 | `info-box` | — | Inline information callout with optional heading, body, actions, and close button — fills the content column width. |
| `mud_egov:inline-message` | stable | 1.1.0 | `inline-message` | — | Lightweight in-context feedback — coloured leading icon plus a short text line, no surface or border. |
| `mud_egov:input-chip` | stable | 1.1.1 | `input-chip` | da | Multi-value text-entry control where each confirmed value renders as a removable chip. Add values with Enter or comma, remove with Backspace or the remove button. |
| `mud_egov:link` | stable | 1.1.1 | `link` | — | Interactive navigational link atom rendered as an anchor tag with size, variant and underline options. |
| `mud_egov:links-list` | stable | 1.1.1 | `links-list` | — | Renders an unordered list of links. Each item can be a rendered link, text with attributes, or plain text. |
| `mud_egov:logo` | stable | 2.0.0 | `logo` | — | Brand logo image. Ships the MUD M-service logos (assets/, from MUD JS 1.2.1) or renders a custom image URL. |
| `mud_egov:modal` | stable | 1.1.0 | `modal` | da | Overlay dialog component using native <dialog> with backdrop, keyboard and focus trap support. |
| `mud_egov:notification` | stable | 1.1.0 | `notification` | — | Toast notification for transient status messages — info, success, warning, or error. |
| `mud_egov:pagination` | stable | 1.1.0 | `pagination` | — | Page navigation. Works in standalone mode (current + total + base_url) OR items mode (precomputed items — used by the Drupal pager). |
| `mud_egov:popover` | stable | 1.1.1 | `popover` | — | Panel anchored to a trigger element through the native popover API, holding free content or a list of menu items. |
| `mud_egov:progress-tracker` | stable | 1.1.0 | `progress-tracker` | — | Multi-step progress indicator aligned with MUD mud-progress-tracker. |
| `mud_egov:receipt` | stable | 1.1.0 | `receipt` | — | Transaction receipt card for e-Gov Moldova services (MPay, MPass, MSign, MDelivery). |
| `mud_egov:segmented-control` | stable | 1.2.0 | `segmented-control` | da | Single-select horizontal switcher with roving tabindex keyboard navigation and ARIA radiogroup semantics. |
| `mud_egov:separator` | stable | 1.1.0 | `separator` | — | Visual divider between groups of content with optional inline label, orientation, size and variant. |
| `mud_egov:service-button` | stable | 2.0.0 | `svc-btn` | — | Service portal button with an embedded logo badge, aligned with MUD mud-service-button. |
| `mud_egov:sidebar` | stable | 1.1.0 | `sidebar` | da | Slide-in side panel/drawer with overlay, focus trap, and Escape-to-close support. |
| `mud_egov:spinner` | stable | 1.1.0 | `spinner` | — | CSS-only animated circular loading indicator, in four sizes and four color treatments. |
| `mud_egov:story-section-button-types` | stable | 1.0.0 | — | — | A story section component that showcases different button style variations including solid, outline, ghost, and clear types. |
| `mud_egov:table` | stable | 1.1.1 | `table` | — | Data table with sortable-column indicators, header styles (default, inverted, white) and zebra, divided or borderless rows. |
| `mud_egov:tag` | stable | 1.1.0 | `tag` | — | Tag component for labeling and categorizing content with color and appearance variants. |
| `mud_egov:tooltip` | stable | 1.1.0 | `tooltip` | da | Accessible tooltip bubble with an arrow that appears on hover, focus or click, in eight placements and two sizes. |

## Layout

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:auth-layout` | experimental | 1.0.0 | — | — | Layout for authentication pages (login, register, forgot password). Supports single-column (default) and split (main + aside) variants. |
| `mud_egov:content` | stable | 1.1.0 | `content` | da | Content area on the page grid with an optional sidebar. On large screens the sidebar sits in the left columns; on small screens it becomes an off-canvas panel opened with a button. |
| `mud_egov:date_range` | stable | 1.0.0 | — | — | [component description] |
| `mud_egov:footer` | stable | 1.1.1 | `footer` | — | Site footer with navigation grid, logos section, and bottom bar including copyright and social links. |
| `mud_egov:footer-contact` | stable | 1.3.0 | `footer-contact` | — | Footer contact block with logo, phone, email, address, a rich text slot and a menu slot. |
| `mud_egov:footer-copyright` | stable | 1.1.0 | `footer-copyright` | — | Footer copyright notice: copyright sign, year and text. |
| `mud_egov:gov-branding` | stable | 1.1.0 | `gov-branding` | — | Government seal and name, linking to gov.md. |
| `mud_egov:grid` | stable | 1.2.0 | `grid` | — | A grid is a flexible layout system that allows you to create complex, responsive designs. It is based on the CSS Grid Layout Module, which provides a powerful and intuitive way to create grid-based layouts. The grid component provides a set of options for configuring the grid, including the number of columns, the minimum width of the grid cells, and the spacing between the grid cells. The grid component also includes support for responsive design, allowing you to create layouts that adapt to different screen sizes. |
| `mud_egov:layout_fn` | experimental | 1.0.1 | — | — | Full node layout component for displaying a node in full view mode. |
| `mud_egov:media_text_section` | stable | 1.0.0 | — | — | Media & Text Section component. |
| `mud_egov:page-layout` | stable | 1.1.1 | `page-layout` | — | Structura paginii pe toată înălțimea ferestrei: antet, zonă principală și subsol, plus regiunea fixă de jos pentru notificări. |

## Navigation

| Componentă | Status | Versiune | Prefix CSS | JS | Descriere |
|---|---|---|---|---|---|
| `mud_egov:breadcrumb` | stable | 1.1.0 | `breadcrumb` | — | Breadcrumb: traseul paginii curente în ierarhia site-ului, ca listă ordonată într-un element de navigare, cu separator între elemente și ultimul element evidențiat. |
| `mud_egov:menu` | stable | 1.4.0 | `menu` | — | Listă de legături de navigare, orizontală sau verticală, construită din arborele de meniu Drupal (items cu title, url, in_active_trail, below). |
| `mud_egov:menu-details` | stable | 1.2.0 | `menu-details` | da | Meniu principal cu sub-meniuri pe elementul nativ <details>: acordeon pe mobil, bară orizontală cu panouri derulante pe desktop și mega-meniuri Grid / Taburi alese prin clase pe elementul de nivel 0. |
| `mud_egov:menu-dropdown` | stable | 1.1.0 | `menu-dropdown` | — | Dropdown/context menu with keyboard navigation, ARIA roles, and outside-click dismiss. |
| `mud_egov:nav-scroll` | stable | 1.1.0 | `nav-scroll` | da | Listă de navigare cu derulare orizontală, butoane înainte/înapoi, snap la elemente și centrarea automată a elementului activ (clasa .active sau radio bifat). |
| `mud_egov:navbar` | stable | 1.1.1 | `navbar` | da | Bara de sus a paginii: branding, meniu principal, căutare și zona utilizatorului, cu panou pentru meniul principal pe mobil. |
| `mud_egov:table_of_contents_block` | stable | 1.0.0 | — | da | A block that automatically generates a Table of Contents based on h2 elements found on the page, with scrollspy functionality. |
| `mud_egov:tabs` | stable | 1.1.0 | `tabs` | da | Tabs accesibile (ARIA tablist) cu panouri, orientare orizontală sau verticală, navigare din tastatură și derulare orizontală cu butoane când taburile nu încap. |

## Props și slots

- `mud_egov:node_details` (`components/node_details`): props `nodeDetails_title_tag`, `nodeDetails_title`, `nodeDetails_uc`, `nodeDetails_title_uc`, `nodeDetails_body_uc`, `nodeDetails_att`, `nodeDetails_title_att`, `nodeDetails_body_att`; slots `slot_title`, `slot_items`
- `mud_egov:svg_animation` (`components/svg_animation`): props `svg_animation_uc`, `svg_animation_att`; slots `slot_icon`, `slot_icon_2`
- `mud_egov:timeline_item` (`components/timeline_item`): props `timelineItem_view_mode`, `timelineItem_highlighted`, `timelineItem_year`, `timelineItem_title`, `timelineItem_title_tag`, `timelineItem_description`, `timelineItem_media`, `timelineItem_uc`, `timelineItem_year_uc`, `timelineItem_title_uc`, `timelineItem_description_uc`, `timelineItem_image_uc`, `timelineItem_att`, `timelineItem_year_att`, `timelineItem_title_att`, `timelineItem_description_att`, `timelineItem_image_att`; slots `slot_year`, `slot_title`, `slot_description`, `slot_image`
- `mud_egov:accordion` (`components/accordion`): props `accordion_id`, `accordion_content`, `accordion_appearance`, `accordion_mode`, `accordion_open_item_id`, `accordion_icon_position`, `accordion_flush`, `accordion_size`, `accordion_uc`, `accordion_att`; slots `content`, `icon`
- `mud_egov:accordion-item` (`components/accordion-item`): props `accordion_item_title`, `accordion_item_icon`, `accordion_item_description`, `accordion_item_content`, `accordion_item_name`, `accordion_item_open`, `accordion_item_uc`, `accordion_item_att`; slots —
- `mud_egov:card` (`components/card`): props `card_tag`, `card_body`, `card_body_tag`, `card_title`, `card_title_tag`, `card_subtitle`, `card_subtitle_tag`, `card_text_tag`, `card_link_text`, `card_link_url`, `card_link_icon`, `card_link_icon_position`, `card_media`, `card_image_src`, `card_image_alt`, `card_image_cap`, `card_image_overlays`, `card_header`, `card_footer`, `card_border`, `card_uc`, `card_title_utility_classes`, `card_subtitle_utility_classes`, `card_header_utility_classes`, `card_body_utility_classes`, `card_text_utility_classes`, `card_link_utility_classes`, `card_footer_utility_classes`, `card_att`, `card_title_prefix`, `card_title_suffix`; slots `slot_card_image_top`, `slot_card_image_bottom`, `slot_card_body`, `slot_card_links`, `slot_card_footer`
- `mud_egov:card-activity` (`components/card-activity`): props `card_activity_title`, `card_activity_image`, `card_activity_url`, `card_activity_variant`, `card_activity_uc`, `card_activity_att`; slots `slot_image`, `slot_title`
- `mud_egov:card-document` (`components/card-document`): props `card_document_title`, `card_document_url`, `card_document_meta`, `card_document_date`, `card_document_type`, `card_document_items`, `card_document_uc`, `card_document_att`; slots —
- `mud_egov:card-icon` (`components/card-icon`): props `card_icon_title`, `card_icon_description`, `card_icon_url`, `card_icon_uc`, `card_icon_att`; slots `card_icon`
- `mud_egov:card-link` (`components/card-link`): props `card_link_url`, `card_link_icon`, `card_link_is_external`, `card_link_uc`, `card_link_att`; slots —
- `mud_egov:card-teaser` (`components/cards/card-teaser`): props `card_teaser_title_heading`, `card_teaser_title`, `card_teaser_description`, `card_teaser_img`, `card_teaser_bundle`, `card_teaser_date`, `card_teaser_link`, `card_teaser_link_text`, `card_teaser_link_icon`, `card_teaser_video_link`, `card_teaser_has_video`, `card_teaser_uc`, `card_teaser_att`; slots `slot_card_image_top`, `slot_details`, `slot_content`, `slot_title`, `slot_description`, `slot_link`
- `mud_egov:carousel` (`components/carousel`): props `carousel_id`, `carousel_slides`, `carousel_autoplay`, `carousel_interval`, `carousel_arrows`, `carousel_dots`, `carousel_uc`, `carousel_att`; slots —
- `mud_egov:carousel-slide` (`components/carousel-slide`): props `carousel_slide_show_content`, `carousel_slide_heading`, `carousel_slide_heading_tag`, `carousel_slide_description`, `carousel_slide_image`, `carousel_slide_image_alt`, `carousel_slide_image_loading`, `carousel_slide_cta`, `carousel_slide_cta_url`, `carousel_slide_uc`, `carousel_slide_att`; slots —
- `mud_egov:conducerea` (`components/conducerea`): props `conducerea_uc`, `conducerea_att`; slots `conducerea_content`
- `mud_egov:contact-item` (`components/contact-item`): props `item_type`, `item_label`, `item_text`, `item_uc`, `item_att`; slots `slot_item_value`
- `mud_egov:contacts` (`components/contacts`): props `contacts_title`, `contacts_title_level`, `contacts_style`, `contacts_uc`, `contacts_att`; slots `slot_contacts_items`
- `mud_egov:faq` (`components/faq`): props `faq_title`, `faq_title_level`, `faq_description`, `faq_uc`, `faq_att`; slots `faq_items`, `faq_cta`
- `mud_egov:gallery-carousel` (`components/gallery-carousel`): props `gallery_carousel_id`, `gallery_carousel_slides`, `gallery_carousel_lightbox`, `gallery_carousel_arrows`, `gallery_carousel_counter`, `gallery_carousel_uc`, `gallery_carousel_att`; slots —
- `mud_egov:image` (`components/image`): props `image_src`, `image_alt`, `image_uc`, `image_att`; slots —
- `mud_egov:image-zoom` (`components/image-zoom`): props `image_zoom_uc`, `image_zoom_att`; slots `slot_image`
- `mud_egov:map` (`components/map`): props `map_title`, `map_title_level`, `map_uc`, `map_att`; slots `slot_map_embed`
- `mud_egov:media` (`components/media`): props `media_uc`, `media_att`; slots `slot_addons`, `slot_content`
- `mud_egov:news-frontpage` (`components/node/news-frontpage`): props `news_uc`, `news_att`; slots `slot_featured`, `slot_list`
- `mud_egov:node-meta` (`components/node/node-meta`): props `meta_date`, `meta_views`, `meta_uc`, `meta_att`; slots `slot_date`, `slot_views`
- `mud_egov:plus-minus` (`components/plus-minus`): props `plus_minus_open`, `plus_minus_uc`, `plus_minus_att`; slots —
- `mud_egov:profil` (`components/profil`): props `profil_name`, `profil_position`, `profil_id`, `profil_uc`, `profil_att`; slots `profil_image`, `profil_bio`
- `mud_egov:resources` (`components/resources`): props `resources_label`, `resources_title`, `resources_title_level`, `resources_uc`, `resources_att`; slots `resources_items`
- `mud_egov:search-page-content` (`components/search-page-content`): props `searchPageContent_att`, `searchPageContent_uc`; slots `content`
- `mud_egov:search-result` (`components/search-result`): props `searchResult_url`, `searchResult_title`, `searchResult_snippet`, `searchResult_info`, `searchResult_plugin_id`, `searchResult_icon_type`, `searchResult_uc`, `searchResult_att`, `searchResult_title_att`, `searchResult_content_att`; slots `title_prefix`, `title_suffix`
- `mud_egov:statistics` (`components/statistics`): props `statistics_title`, `statistics_title_level`, `statistics_uc`, `statistics_att`; slots `statistics_logos`, `statistics_link`, `statistics_items`
- `mud_egov:statistics-item` (`components/statistics-item`): props `statistics_item_number`, `statistics_item_label`, `statistics_item_illustration`, `statistics_item_digital_badge`, `statistics_item_is_digital`, `statistics_item_uc`, `statistics_item_att`; slots —
- `mud_egov:teaser` (`components/node/teaser`): props `teaser_title`, `teaser_description`, `teaser_image`, `teaser_date`, `teaser_views`, `teaser_categories`, `teaser_link`, `teaser_uc`, `teaser_att`; slots `slot_image`, `slot_date`, `slot_title`, `slot_description`, `slot_categories`
- `mud_egov:teaser-compact` (`components/node/teaser-compact`): props `teaser_title`, `teaser_date`, `teaser_views`, `teaser_image`, `teaser_link`, `teaser_uc`, `teaser_att`; slots `slot_date`, `slot_views`, `slot_title`, `slot_image`
- `mud_egov:teaser-featured` (`components/node/teaser-featured`): props `teaser_title`, `teaser_description`, `teaser_image`, `teaser_date`, `teaser_views`, `teaser_categories`, `teaser_link`, `teaser_uc`, `teaser_att`; slots `slot_image`, `slot_date`, `slot_views`, `slot_title`, `slot_description`, `slot_categories`
- `mud_egov:term-teaser` (`components/term-teaser`): props `term_teaser_title`, `term_teaser_url`, `term_teaser_variant`, `term_teaser_uc`, `term_teaser_att`; slots `term_image`
- `mud_egov:video-embed` (`components/global/video-embed`): props `videoEmbed_ratio`, `videoEmbed_uc`, `videoEmbed_att`; slots `slot_content`
- `mud_egov:date_timezone` (`components/date_timezone`): props `date_timezone_date_start`, `date_timezone_date_end`, `date_timezone_timezone`, `date_timezone_uc`, `date_timezone_att`; slots `slot_main`, `slot_date`, `slot_timezone`
- `mud_egov:section_code` (`components/section_code`): props `sectionCode_heading`, `sectionCode_description`, `sectionCode_code`, `sectionCode_uc`, `sectionCode_att`; slots `slot_content`
- `mud_egov:block` (`components/drupal/block`): props `block_tag`, `block_label_tag`, `block_label_visible`, `block_label`, `block_description`, `block_content`, `block_label_uc`, `block_uc`, `block_label_att`, `block_att`; slots `slot_label`, `slot_description`, `slot_content`
- `mud_egov:error-page` (`components/drupal/error-page`): props `error_page_title`, `error_page_description`, `error_page_code`, `error_page_primary_label`, `error_page_secondary_label`, `error_page_illustration`, `error_page_uc`, `error_page_att`; slots `slot_ctas`, `slot_links`, `slot_illustration`
- `mud_egov:paragraph` (`components/drupal/paragraph`): props `paragraph_bundle`, `paragraph_view_mode`, `paragraph_published`, `paragraph_uc`, `paragraph_att`; slots `slot_content`
- `mud_egov:section-main` (`components/drupal/sections/section-main`): props `section_main_container`, `section_main_uc`, `section_main_main_uc`, `section_main_att`, `section_main_main_att`; slots `slot_highlighted`, `slot_content`, `slot_bottom`
- `mud_egov:section-main-sidebar` (`components/drupal/sections/section-main-sidebar`): props `section_main_sidebar_container`, `section_main_sidebar_uc`, `section_main_sidebar_main_uc`, `section_main_sidebar_left_uc`, `section_main_sidebar_right_uc`, `section_main_sidebar_att`, `section_main_sidebar_main_att`, `section_main_sidebar_content_att`, `section_main_sidebar_left_att`, `section_main_sidebar_right_att`; slots `slot_highlighted`, `slot_content`, `slot_sidebar_left`, `slot_sidebar_right`, `slot_bottom`
- `mud_egov:field` (`components/drupal/field`): props `field_label_display`, `field_label_hidden`, `field_multiple`, `field_default_wrap`, `field_label`, `field_items`, `field_uc`, `field_label_uc`, `field_items_uc`, `field_item_uc`, `field_att`, `field_title_att`; slots `slot_label`
- `mud_egov:field-documents` (`components/field-documents`): props `field_documents_items`, `field_documents_label`, `field_documents_label_hidden`, `field_documents_uc`, `field_documents_att`; slots —
- `mud_egov:field-icon` (`components/field-icon`): props `field_icon_icon`, `field_icon_value`, `field_icon_uc`, `field_icon_att`; slots `slot_icon`, `slot_content`
- `mud_egov:field-link` (`components/field-link`): props `field_link_items`, `field_link_label`, `field_link_label_hidden`, `field_link_uc`, `field_link_att`; slots —
- `mud_egov:field-mail` (`components/field-mail`): props `field_mail_value`, `field_mail_uc`, `field_mail_att`; slots —
- `mud_egov:field-phone` (`components/field-phone`): props `field_phone_value`, `field_phone_uc`, `field_phone_att`; slots —
- `mud_egov:file-link` (`components/file-link`): props `file_link_url`, `file_link_title`, `file_link_extension`, `file_link_size`, `file_link_date`, `file_link_uc`, `file_link_att`; slots —
- `mud_egov:checkbox` (`components/form/checkbox`): props `checkbox_label`, `checkbox_name`, `checkbox_value`, `checkbox_id`, `checkbox_checked`, `checkbox_disabled`, `checkbox_required`, `checkbox_indeterminate`, `checkbox_error`, `checkbox_size`, `checkbox_uc`, `checkbox_att`; slots —
- `mud_egov:date-input` (`components/form/date-input`): props `date_input_label`, `date_input_name`, `date_input_id`, `date_input_value`, `date_input_min`, `date_input_max`, `date_input_helper_text`, `date_input_error_message`, `date_input_type`, `date_input_size`, `date_input_disabled`, `date_input_required`, `date_input_readonly`, `date_input_error`, `date_input_uc`, `date_input_att`; slots —
- `mud_egov:date-picker` (`components/form/date-picker`): props `date_picker_label`, `date_picker_name`, `date_picker_id`, `date_picker_value`, `date_picker_min`, `date_picker_max`, `date_picker_placeholder`, `date_picker_helper_text`, `date_picker_error_message`, `date_picker_locale`, `date_picker_mode`, `date_picker_size`, `date_picker_disabled`, `date_picker_required`, `date_picker_error`, `date_picker_inline`, `date_picker_uc`, `date_picker_att`; slots —
- `mud_egov:description` (`components/form/description`): props `description_display`, `description_text`, `description_id`, `description_uc`, `description_att`; slots —
- `mud_egov:error` (`components/form/error`): props `error_message`, `error_id`, `error_uc`, `error_att`; slots —
- `mud_egov:fieldset` (`components/form/fieldset`): props `fieldset_legend`, `fieldset_description`, `fieldset_disabled`, `fieldset_uc`, `fieldset_legend_uc`, `fieldset_att`, `fieldset_legend_att`; slots `slot_content`
- `mud_egov:file-input` (`components/form/file-input`): props `file_input_label`, `file_input_name`, `file_input_id`, `file_input_accept`, `file_input_drag_label`, `file_input_browse_label`, `file_input_max_size_label`, `file_input_helper_text`, `file_input_error_text`, `file_input_variant`, `file_input_size`, `file_input_multiple`, `file_input_disabled`, `file_input_required`, `file_input_invalid`, `file_input_uc`, `file_input_att`; slots —
- `mud_egov:file-item` (`components/form/file-item`): props `file_item_name`, `file_item_size`, `file_item_type`, `file_item_error_message`, `file_item_status`, `file_item_progress`, `file_item_removable`, `file_item_disabled`, `file_item_uc`, `file_item_att`; slots —
- `mud_egov:form` (`components/form/form`): props `form_method`, `form_max_width`, `form_action`, `form_uc`, `form_title_level`, `form_att`; slots `slot_title`, `slot_tabs`, `slot_content`
- `mud_egov:form-element` (`components/form/form-element`): props `form_element_type`, `form_element_label`, `form_element_label_display`, `form_element_required`, `form_element_id`, `form_element_description`, `form_element_description_display`, `form_element_description_att`, `form_element_error`, `form_element_prefix`, `form_element_suffix`, `form_element_disabled`, `form_element_name`, `form_element_uc`, `form_element_att`; slots `form_element_field`
- `mud_egov:input` (`components/form/input`): props `input_label`, `input_placeholder`, `input_value`, `input_name`, `input_id`, `input_helper_text`, `input_error_message`, `input_prefix_icon`, `input_suffix_icon`, `input_type`, `input_size`, `input_disabled`, `input_readonly`, `input_required`, `input_error`, `input_uc`, `input_att`; slots —
- `mud_egov:label` (`components/form/label`): props `label_required`, `label_text`, `label_for`, `label_required_symbol`, `label_uc`, `label_att`; slots —
- `mud_egov:numeric-input` (`components/form/numeric-input`): props `numeric_input_label`, `numeric_input_name`, `numeric_input_id`, `numeric_input_value`, `numeric_input_min`, `numeric_input_max`, `numeric_input_step`, `numeric_input_placeholder`, `numeric_input_helper_text`, `numeric_input_error_message`, `numeric_input_size`, `numeric_input_disabled`, `numeric_input_readonly`, `numeric_input_required`, `numeric_input_error`, `numeric_input_show_steppers`, `numeric_input_uc`, `numeric_input_att`; slots —
- `mud_egov:phone-input` (`components/form/phone-input`): props `phone_input_label`, `phone_input_name`, `phone_input_id`, `phone_input_value`, `phone_input_placeholder`, `phone_input_country_code`, `phone_input_helper_text`, `phone_input_error_message`, `phone_input_size`, `phone_input_disabled`, `phone_input_required`, `phone_input_error`, `phone_input_uc`, `phone_input_att`; slots —
- `mud_egov:radio` (`components/form/radio`): props `radio_label`, `radio_name`, `radio_value`, `radio_id`, `radio_checked`, `radio_disabled`, `radio_required`, `radio_error`, `radio_size`, `radio_uc`, `radio_att`; slots —
- `mud_egov:search-input-circular` (`components/form/search-input-circular`): props `search_input_circular_label`, `search_input_circular_placeholder`, `search_input_circular_name`, `search_input_circular_id`, `search_input_circular_value`, `search_input_circular_button_label`, `search_input_circular_size`, `search_input_circular_disabled`, `search_input_circular_required`, `search_input_circular_with_button`, `search_input_circular_with_clear`, `search_input_circular_uc`, `search_input_circular_att`; slots —
- `mud_egov:search-input-rectangular` (`components/form/search-input-rectangular`): props `search_input_rectangular_label`, `search_input_rectangular_placeholder`, `search_input_rectangular_name`, `search_input_rectangular_id`, `search_input_rectangular_value`, `search_input_rectangular_button_label`, `search_input_rectangular_size`, `search_input_rectangular_disabled`, `search_input_rectangular_required`, `search_input_rectangular_show_button`, `search_input_rectangular_uc`, `search_input_rectangular_att`; slots —
- `mud_egov:select` (`components/form/select`): props `select_size`, `select_name`, `select_id`, `select_label`, `select_options`, `select_placeholder`, `select_description`, `select_required`, `select_disabled`, `select_multiple`, `select_rows`, `select_uc`, `select_field_uc`, `select_label_uc`, `select_att`, `select_field_att`, `select_label_att`; slots `slot_options`
- `mud_egov:select-input` (`components/form/select-input`): props `select_input_label`, `select_input_name`, `select_input_id`, `select_input_options`, `select_input_placeholder`, `select_input_helper_text`, `select_input_error_message`, `select_input_multiple`, `select_input_disabled`, `select_input_required`, `select_input_error`, `select_input_size`, `select_input_uc`, `select_input_att`; slots —
- `mud_egov:switch` (`components/form/switch`): props `switch_label`, `switch_name`, `switch_value`, `switch_id`, `switch_aria_label`, `switch_checked`, `switch_disabled`, `switch_required`, `switch_label_position`, `switch_uc`, `switch_input_uc`, `switch_input_att`, `switch_att`; slots —
- `mud_egov:textarea` (`components/form/textarea`): props `textarea_label`, `textarea_name`, `textarea_id`, `textarea_placeholder`, `textarea_value`, `textarea_rows`, `textarea_helper_text`, `textarea_error_message`, `textarea_disabled`, `textarea_readonly`, `textarea_required`, `textarea_error`, `textarea_size`, `textarea_resize`, `textarea_uc`, `textarea_att`; slots —
- `mud_egov:avatar` (`components/global/avatar`): props `avatar_src`, `avatar_alt`, `avatar_initials`, `avatar_name`, `avatar_icon`, `avatar_type`, `avatar_size`, `avatar_shape`, `avatar_color`, `avatar_uc`, `avatar_att`; slots —
- `mud_egov:badge` (`components/global/badge`): props `badge_content`, `badge_count`, `badge_max`, `badge_aria_label`, `badge_color`, `badge_size`, `badge_dot`, `badge_positioned`, `badge_uc`, `badge_att`; slots `slot_content`
- `mud_egov:banner` (`components/global/banner`): props `banner_title`, `banner_message`, `banner_icon`, `banner_link_text`, `banner_link_href`, `banner_close_label`, `banner_variant`, `banner_emphasis`, `banner_dismissible`, `banner_uc`, `banner_att`; slots `slot_content`
- `mud_egov:button` (`components/global/button`): props `label`, `url`, `id`, `target`, `rel`, `name`, `value`, `icon`, `icon_second`, `tag`, `variant`, `appearance`, `size`, `shape`, `icon_position`, `disabled`, `loading`, `full_width`, `aria_expanded`, `role`, `aria_label`, `button_uc`, `button_att`; slots `slot_icon_before`, `slot_content`, `slot_icon`, `slot_icon_second`
- `mud_egov:button-close` (`components/global/button-close`): props `button_close_label`, `button_close_icon`, `button_close_uc`, `button_close_att`; slots —
- `mud_egov:button-group` (`components/global/button-group`): props `button_group_label`, `button_group_orientation`, `button_group_attached`, `button_group_uc`, `button_group_att`; slots `slot_buttons`
- `mud_egov:chip` (`components/global/chip`): props `chip_label`, `chip_count`, `chip_icon`, `chip_type`, `chip_size`, `chip_selection_mode`, `chip_selected`, `chip_removable`, `chip_disabled`, `chip_uc`, `chip_att`; slots —
- `mud_egov:cookie-banner` (`components/global/cookie-banner`): props `cookie_banner_title`, `cookie_banner_description`, `cookie_banner_extended_title`, `cookie_banner_extended_description`, `cookie_banner_allow_all_label`, `cookie_banner_allow_necessary_label`, `cookie_banner_manage_label`, `cookie_banner_confirm_label`, `cookie_banner_required_label`, `cookie_banner_policy_url`, `cookie_banner_policy_label`, `cookie_banner_categories`, `cookie_banner_accept_uc`, `cookie_banner_necessary_uc`, `cookie_banner_manage_uc`, `cookie_banner_confirm_uc`, `cookie_banner_switch_input_uc`, `cookie_banner_category_input_name`, `cookie_banner_position`, `cookie_banner_state`, `cookie_banner_uc`, `cookie_banner_att`; slots —
- `mud_egov:header` (`components/global/header`): props `header_government_label`, `header_language`, `header_nav_label`, `header_sticky`, `header_bordered`, `header_uc`, `header_att`; slots `slot_logo`, `slot_nav`, `slot_actions`, `slot_mobile_menu`
- `mud_egov:heading` (`components/global/heading`): props `heading_text`, `heading_level`, `heading_display`, `heading_uc`, `heading_att`; slots `slot_content`
- `mud_egov:icon` (`components/global/icon`): props `icon_name`, `icon_color`, `icon_aria_label`, `icon_size`, `icon_interactive`, `icon_disabled`, `icon_uc`, `icon_att`; slots `slot_svg`
- `mud_egov:info-box` (`components/global/info-box`): props `info_box_title`, `info_box_icon`, `info_box_close_label`, `info_box_variant`, `info_box_emphasis`, `info_box_closable`, `info_box_hide_icon`, `info_box_uc`, `info_box_att`; slots `slot_content`, `slot_actions`
- `mud_egov:inline-message` (`components/global/inline-message`): props `inline_message_text`, `inline_message_icon`, `inline_message_variant`, `inline_message_size`, `inline_message_hide_icon`, `inline_message_uc`, `inline_message_att`; slots `slot_content`
- `mud_egov:input-chip` (`components/global/input-chip`): props `input_chip_label`, `input_chip_placeholder`, `input_chip_name`, `input_chip_chips`, `input_chip_helper_text`, `input_chip_error_text`, `input_chip_max`, `input_chip_size`, `input_chip_variant`, `input_chip_disabled`, `input_chip_required`, `input_chip_invalid`, `input_chip_uc`, `input_chip_att`; slots —
- `mud_egov:link` (`components/global/link`): props `link_label`, `link_url`, `link_target`, `link_rel`, `link_download`, `link_aria_label`, `link_variant`, `link_size`, `link_underline`, `link_standalone`, `link_disabled`, `link_external`, `link_uc`, `link_att`; slots `slot_icon_start`, `slot_icon_end`
- `mud_egov:links-list` (`components/global/links-list`): props `links_list_links`, `links_list_orientation`, `links_list_uc`, `links_list_att`; slots —
- `mud_egov:logo` (`components/global/logo`): props `logo_src`, `logo_alt`, `logo_url`, `logo_title`, `logo_name`, `logo_size`, `logo_variant`, `logo_uc`, `logo_att`; slots —
- `mud_egov:modal` (`components/global/modal`): props `modal_title`, `modal_id`, `modal_close_label`, `modal_open`, `modal_size`, `modal_variant`, `modal_actions_layout`, `modal_closable`, `modal_close_on_backdrop`, `modal_close_on_escape`, `modal_destructive`, `modal_uc`, `modal_att`; slots `slot_trigger`, `slot_header`, `slot_content`, `slot_footer`
- `mud_egov:notification` (`components/global/notification`): props `notification_title`, `notification_message`, `notification_sr_heading`, `notification_icon`, `notification_close_label`, `notification_variant`, `notification_emphasis`, `notification_dismissible`, `notification_uc`, `notification_att`; slots `slot_content`, `slot_actions`
- `mud_egov:pagination` (`components/global/pagination`): props `pagination_current`, `pagination_prev_label`, `pagination_next_label`, `pagination_nav_label`, `pagination_size`, `pagination_total`, `pagination_base_url`, `pagination_items`, `pagination_ellipses`, `pagination_uc`, `pagination_att`; slots —
- `mud_egov:popover` (`components/global/popover`): props `popover_id`, `popover_mobile_panel`, `popover_content`, `popover_menu_items`, `popover_uc`, `popover_att`; slots `slot_content`
- `mud_egov:progress-tracker` (`components/global/progress-tracker`): props `progress_tracker_steps`, `progress_tracker_aria_label`, `progress_tracker_orientation`, `progress_tracker_size`, `progress_tracker_compact`, `progress_tracker_uc`, `progress_tracker_att`; slots —
- `mud_egov:receipt` (`components/global/receipt`): props `receipt_title`, `receipt_status`, `receipt_reference`, `receipt_items`, `receipt_total_label`, `receipt_total_value`, `receipt_date`, `receipt_footer_text`, `receipt_service`, `receipt_uc`, `receipt_att`; slots —
- `mud_egov:segmented-control` (`components/global/segmented-control`): props `segmented_control_options`, `segmented_control_value`, `segmented_control_name`, `segmented_control_label`, `segmented_control_size`, `segmented_control_disabled`, `segmented_control_fluid`, `segmented_control_as_nav`, `segmented_control_uc`, `segmented_control_att`; slots —
- `mud_egov:separator` (`components/global/separator`): props `separator_label`, `separator_aria_label`, `separator_orientation`, `separator_size`, `separator_variant`, `separator_inset`, `separator_uc`, `separator_att`; slots `slot_label`
- `mud_egov:service-button` (`components/global/service-button`): props `service_button_label`, `service_button_description`, `service_button_url`, `service_button_icon`, `service_button_target`, `service_button_rel`, `service_button_aria_label`, `service_button_variant`, `service_button_external`, `service_button_disabled`, `service_button_full_width`, `service_button_uc`, `service_button_att`; slots —
- `mud_egov:sidebar` (`components/global/sidebar`): props `sidebar_title`, `sidebar_id`, `sidebar_close_label`, `sidebar_open`, `sidebar_overlay`, `sidebar_position`, `sidebar_size`, `sidebar_collapsed`, `sidebar_uc`, `sidebar_att`; slots `slot_header`, `slot_content`, `slot_footer`
- `mud_egov:spinner` (`components/global/spinner`): props `spinner_size`, `spinner_variant`, `spinner_label`, `spinner_uc`, `spinner_att`; slots —
- `mud_egov:story-section-button-types` (`components/other/story-section-button-types`): props `story_section_button_types_title`, `story_section_button_types_description`, `story_section_button_types_uc`, `story_section_button_types_att`; slots `slot_examples`
- `mud_egov:table` (`components/global/table`): props `table_caption`, `table_aria_label`, `table_headers`, `table_rows`, `table_sort_column`, `table_sort_direction`, `table_header_style`, `table_row_style`, `table_hoverable`, `table_sticky_header`, `table_uc`, `table_att`; slots —
- `mud_egov:tag` (`components/global/tag`): props `tag_content`, `tag_tag`, `tag_url`, `tag_type`, `tag_color`, `tag_size`, `tag_icon_position`, `tag_uc`, `tag_att`; slots `slot_content`, `slot_icon`
- `mud_egov:tooltip` (`components/global/tooltip`): props `tooltip_text`, `tooltip_trigger`, `tooltip_id`, `tooltip_position`, `tooltip_size`, `tooltip_trigger_event`, `tooltip_uc`, `tooltip_att`; slots —
- `mud_egov:auth-layout` (`components/layouts/auth-layout`): props `auth_layout_title`, `auth_layout_variant`, `auth_layout_uc`, `auth_layout_att`; slots `slot_main`, `slot_aside`
- `mud_egov:content` (`components/layouts/content`): props `content_layout_type`, `content_uc`, `content_sidebar_uc`, `content_main_uc`, `content_att`, `content_sidebar_att`, `content_main_att`; slots `cls_addons`, `sidebar`, `content`
- `mud_egov:date_range` (`components/date_range`): props `date_range_delimiter`, `date_range_remove_wrapper`, `date_range_start`, `date_range_end`, `date_range_uc`, `date_range_att`; slots `slot_content`
- `mud_egov:footer` (`components/footer`): props `footer_copyright_text`, `footer_uc`, `footer_att`; slots `slot_footer_left`, `slot_footer`, `slot_footer_right`, `slot_footer_middle`, `slot_footer_bottom`
- `mud_egov:footer-contact` (`components/footer-contact`): props `footer_contact_logo_src`, `footer_contact_logo_alt`, `footer_contact_logo_url`, `footer_contact_logo_label`, `footer_contact_phone`, `footer_contact_email`, `footer_contact_address`, `footer_contact_uc`, `footer_contact_att`; slots `text`, `menu`
- `mud_egov:footer-copyright` (`components/footer-copyright`): props `footer_copyright_year`, `footer_copyright_text`, `footer_copyright_uc`, `footer_copyright_att`; slots —
- `mud_egov:gov-branding` (`components/gov-branding`): props `gov_branding_uc`, `gov_branding_att`; slots —
- `mud_egov:grid` (`components/grid`): props `grid_col`, `grid_min_width`, `grid_gap`, `grid_content`, `grid_uc`, `grid_att`; slots `slot_content`
- `mud_egov:layout_fn` (`components/layouts/layout_fn`): props `layoutFn_tag`, `layoutFn_uc`, `layoutFn_banner_uc`, `layoutFn_content_uc`, `layoutFn_sidebar_uc`, `layoutFn_att`, `layoutFn_banner_att`, `layoutFn_content_att`, `layoutFn_sidebar_att`; slots `slot_banner`, `slot_content`, `slot_sidebar`
- `mud_egov:media_text_section` (`components/media_text_section`): props `mediaText_title_tag`, `mediaText_title`, `mediaText_media`, `mediaText_text`, `mediaText_uc`, `mediaText_title_uc`, `mediaText_media_uc`, `mediaText_text_uc`, `mediaText_att`, `mediaText_title_att`, `mediaText_media_att`, `mediaText_text_att`; slots `slot_title`, `slot_media`, `slot_text`
- `mud_egov:page-layout` (`components/layouts/page-layout`): props `page_layout_main_container`, `page_layout_padding_block`, `page_layout_uc`, `page_layout_att`; slots `slot_header`, `slot_main`, `slot_footer`
- `mud_egov:breadcrumb` (`components/breadcrumb`): props `breadcrumb_hide_icons`, `breadcrumb_tag`, `breadcrumb_title`, `breadcrumb_items`, `breadcrumb_uc`, `breadcrumb_list_uc`, `breadcrumb_item_uc`, `breadcrumb_att`, `breadcrumb_list_att`; slots `breadcrumb_content`
- `mud_egov:menu` (`components/menus/menu`): props `menu_variant`, `menu_tag_nav`, `menu_collapsible`, `menu_items`, `menu_uc`, `menu_att`; slots —
- `mud_egov:menu-details` (`components/menus/menu-details`): props `menu_details_items`, `menu_details_uc`, `menu_details_att`; slots —
- `mud_egov:menu-dropdown` (`components/menus/menu-dropdown`): props `menu_dropdown_items`, `menu_dropdown_trigger_label`, `menu_dropdown_type`, `menu_dropdown_position`, `menu_dropdown_open`, `menu_dropdown_uc`, `menu_dropdown_att`; slots `slot_trigger`
- `mud_egov:nav-scroll` (`components/nav-scroll`): props `nav_scroll_navigation`, `nav_scroll_uc`, `nav_scroll_att`; slots `slot_content`, `slot_btn_prev`, `slot_btn_next`
- `mud_egov:navbar` (`components/navbars/navbar`): props `navbar_att`, `navbar_branding_att`, `navbar_nav_att`, `navbar_search_att`, `navbar_uc`, `navbar_branding_uc`, `navbar_nav_uc`, `navbar_search_uc`; slots `slot_branding`, `slot_nav`, `slot_header`, `slot_search_dropdown`
- `mud_egov:table_of_contents_block` (`components/table_of_contents_block`): props `table_of_contents_block_label`, `table_of_contents_block_content`, `table_of_contents_block_uc`, `table_of_contents_block_att`, `table_of_contents_block_title_att`; slots `slot_content`
- `mud_egov:tabs` (`components/tabs`): props `tabs_direction`, `tabs_scrollable`, `tabs_id`, `tabs_tabs`, `tabs_uc`, `tabs_list_uc`, `tabs_button_uc`, `tabs_panel_uc`, `tabs_att`, `tabs_list_att`, `tabs_button_att`, `tabs_panel_att`; slots `slot_btn_prev`, `slot_btn_next`
