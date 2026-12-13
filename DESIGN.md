---
name: ClimateWeb
description: Project page for the ClimateWeb dataset, drawn in the paper's own figure language.
colors:
  ink: "#111111"
  ink-secondary: "#3a3a3a"
  ink-tertiary: "#5c5c5c"
  rule: "#d9d9d9"
  paper: "#ffffff"
  wash: "#f6f6f4"
  tweet-amber: "#ffb101"
  user-sky: "#89d4fd"
  reply-teal: "#66c1a5"
  user-sky-wash: "#e7f6fe"
  reply-teal-wash: "#e3f4ee"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(3rem, 2rem + 4vw, 4.75rem)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.4rem + 1.2vw, 2.35rem)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1rem + 1vw, 1.65rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "14.5px"
    fontWeight: 800
    lineHeight: 1
  edge-label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "13px"
    fontWeight: 500
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "6px"
  record: "12px"
  frame: "18px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "18px"
  lg: "28px"
  xl: "48px"
  section: "96px"
components:
  pill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "42px"
    padding: "0 18px"
  pill-hover:
    backgroundColor: "{colors.user-sky-wash}"
  pill-primary:
    backgroundColor: "{colors.user-sky}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "42px"
    padding: "0 18px"
  pill-pending:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    height: "42px"
    padding: "0 18px"
  venue-pill:
    backgroundColor: "{colors.tweet-amber}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  frame:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.frame}"
    padding: "16px"
  record:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.record}"
  record-head-post:
    backgroundColor: "{colors.tweet-amber}"
    textColor: "{colors.ink}"
    padding: "10px 16px"
  record-head-user:
    backgroundColor: "{colors.user-sky}"
    textColor: "{colors.ink}"
    padding: "10px 16px"
  node-dot:
    size: "16px"
    rounded: "{rounded.pill}"
  opener-node:
    backgroundColor: "{colors.paper}"
    size: "26px"
    rounded: "{rounded.pill}"
  code-block:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.mono}"
    rounded: "{rounded.frame}"
    padding: "22px 24px"
---

# Design System: ClimateWeb

## Overview

**Creative North Star: "Figure Legend"**

The page is drawn in the paper's own figure language, so the reader learns the graph's legend while reading the page. Figures 1 and 2 of the ClimateWeb paper supply everything: a white ground, near-black ink, three node colors (Tweet, User, Reply), thick black outlines, rounded frames, and black arrows carrying lowercase labels in the schema's own wording. Page furniture is built from the same parts as the figures. Controls are outlined like nodes, section openers are edges running into a node, and the attribute tables are set like Fig. 1's tables.

Density is calm and academic: one wide column (1080px) of stacked sections, generous 96px section spacing, and body text at reading size (17px, 68ch measure) under heavy Figtree headings. The only confirmed rejection is the stock academic-project shell this replaced: Bulma/Nerfies grey bands, dark pills and default type.

**Key Characteristics:**
- White paper, #111 ink, everything outlined in a 2.5px black stroke.
- Three node hues used as fills only inside that outline, and each hue keeps its node meaning.
- Figtree at 900 for display and headings, 800 for labels and controls, 400 for body.
- Rounded geometry: 18px frames, 12px records, fully round pills and nodes.
- Flat. No shadows anywhere; depth comes from strokes and fills.
- Edges are drawn, not described: a black line, a chevron arrowhead, a lowercase label.

## Colors

A monochrome ink-on-paper page carrying three saturated node fills borrowed directly from the paper's figures.

### Primary
- **Tweet Amber** (tweet-amber): the Tweet node. Fills Tweet dots, Tweet circles in the SVG graphs, the Post record head, and the venue pill in the hero. Also the text-selection color.
- **User Sky** (user-sky): the User node. Fills User dots and circles, the User record head, and the one primary pill (BibTeX). Also the underline color of every link at rest.
- **Reply Teal** (reply-teal): the Reply node. Fills Reply dots and circles only.

### Secondary
- **Sky Wash** (user-sky-wash): hover tint for outlined pills.
- **Teal Wash** (reply-teal-wash): background of the Privacy callout. This is a single use that borrows Reply's hue without Reply meaning, so do not extend it to other surfaces.

### Neutral
- **Figure Ink** (ink): all text, every outline, every edge and arrowhead, the focus ring.
- **Graphite** (ink-secondary): secondary text, such as captions, edge labels, authors line, notes and the code block (11:1 on white).
- **Pencil** (ink-tertiary): tertiary text, such as method notes under attributes, score captions, footer and pending-pill state (6.7:1 on white).
- **Hairline** (rule): 1px dividers inside records and edge lists, the scrolled top-bar border, the footer rule.
- **Paper** (paper): the ground of the page and of every frame.
- **Plate Wash** (wash): the BibTeX code block background.

### Named Rules
**The Node Color Rule.** A full-strength node hue appears only as a fill inside a 2.5px #111 outline, and it means its node type: amber is Tweet/Post, sky is User, teal is Reply. Two hero controls borrow a fill without a node meaning, the amber venue pill and the sky primary pill. Ambient uses carry no outline: the sky link underline, the amber selection, and the pale wash on pill hover.

**The Legend Match Rule.** When a node hue appears, its label says the matching type. Never put the amber fill beside a User label, or the sky fill beside a Tweet.

## Typography

**Display Font:** Figtree (self-hosted variable, 300–900, with system-ui, sans-serif)
**Body Font:** Figtree
**Label/Mono Font:** ui-monospace, SF Mono, Menlo, Consolas (BibTeX only)

**Character:** A single geometric-humanist sans used at two extremes, black (900) for titles and headings and regular (400) for reading, matching the bold node labels and plain annotations of the paper's figures.

### Hierarchy
- **Display** (900, clamp 3rem–4.75rem, 1): the one page title only.
- **Headline** (900, clamp 1.75rem–2.35rem, 1.1): section headings, always inside a section opener.
- **Subtitle** (600, clamp 1.25rem–1.65rem, 1.3): the paper title under the hero title, balanced, max 30ch.
- **Title** (800, 1.25rem, 1.25): sub-headings inside sections and cards.
- **Lede** (400, 19px, 1.55): the first abstract paragraph.
- **Body** (400, 17px, 1.6; 16.5px under 640px): prose, held to a 68ch measure.
- **Caption** (400, 15px, 1.5): figure captions in Graphite, with "Figure N." set in bold Ink.
- **Label** (800, 14.5px, 1): pill controls; record heads use 900 at 16px.
- **Edge label** (500, 12.5–13px, lowercase): the words on edges, in Graphite.

### Named Rules
**The Two Weights Rule.** Headings and node labels are 800–900, and reading text is 400. Mid weights (500–700) are only for edge labels, attribute names and small state text.

**The Tabular Count Rule.** Every dataset count and score is set with tabular lining figures and given the bold weight, so numbers line up and read as data.

## Layout

A single centered column. Content sections are 1080px wide with 24px gutters. The top bar and hero run wider (1344px, 48px gutters) so the floating hero nodes have margin room. Sections stack with 96px top spacing (72px under 900px), and the last one closes with 96px. Prose holds a 68ch measure, even inside the wide column. Two-up grids use uneven fractions: schema 5:6, release 6:5, analyses 1:1. Internal gaps are 48px between columns and 28px between cards.

The first viewport puts the centered title block, the venue pill, the authors line and the link pills above the top of Fig. 1, which sits in a frame directly below. The legend strip follows the figure.

Responsive behavior is a set of retreats rather than reflows:
- **Below 1340px**, the section-opener edge stops hanging in the left margin and moves inline before the heading, shortened from 122px to 104px (92px under 640px). The label stays.
- **Below 1180px**, the floating hero nodes hide.
- **Below 900px**, the top-bar nav hides, and every two-up grid becomes one column.
- **Below 640px**, frames tighten to 10px padding and a 14px radius. A "full size" link appears under the scrollable figure. Long venue and dataset text is dropped. Each record row reflows into a two-row grid (attribute name above, value and score below).

## Elevation & Depth

Flat. The system has no shadows. Depth and grouping come from the 2.5px ink outline, from fills, and from the hairline dividers. The sticky top bar is near-opaque white and gains a 1px hairline only once the page scrolls. The only motion is a lift on link pills: a 1px upward translate on hover, eased with a long-tail curve over 0.2s.

### Named Rules
**The Stroke Not Shadow Rule.** To set something apart, outline it in 2.5px ink or fill it. Never lift it with a shadow.

## Shapes

Everything is either a circle, a stadium or a rounded rectangle, drawn with the same 2.5px ink stroke that the figures use. Circles are nodes: 16px legend dots, 26px opener nodes, 10px filled ink edge sources, 30px numbered release steps, 20–42px SVG nodes. Stadiums (999px) are controls: link pills, the venue pill, top-nav hover outlines. Rounded rectangles hold content: 18px for frames, cards and code blocks, 12px for the denser attribute records. Edges are straight 2.5px lines that end in an open chevron, drawn as a 45°-rotated corner or an SVG polyline with round caps. The release list is a vertical edge running between numbered circles.

## Components

### Pills (link buttons)
Outlined like graph nodes; confident and plain.
- **Shape:** full stadium (999px), 42px tall (40px under 640px), 2.5px ink outline.
- **Default:** paper fill, ink 800 label, 17px inline line icon in currentColor.
- **Primary:** sky fill. Exactly one per page (BibTeX).
- **Hover / Focus:** sky-wash fill and a 1px lift (primary hover lightens the sky). Focus is a 2.5px ink outline offset 3px.
- **Pending:** dashed outline, Graphite label, no hover, `aria-disabled`. A trailing state word ("coming") sits after a 1.5px hairline divider. Every link that does not exist yet uses this state.

### Venue Pill
- **Style:** amber fill, 2.5px ink outline, 800 14px, stadium. The single amber control in the hero.

### Frames (figure plates and cards)
- **Corner Style:** 18px (14px under 640px).
- **Background:** paper. The BibTeX block uses Plate Wash.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 2.5px ink.
- **Internal Padding:** 16px for figure plates, 26–30px for the schema plate and analysis cards, 20px/18px under 640px. Wide figures scroll horizontally inside the frame with an ink scrollbar.

### Legend Strip
The figure's key, set as a centered row of items. Each item is a node dot or an edge key (a short 2.5px line with a chevron), then a bold 19px tabular count, then a Graphite noun.

### Section Opener (signature)
A drawn edge runs into a white node, followed by the h2. The edge starts at a 10px filled ink source dot and runs as a 2.5px ink line to a chevron that touches a 26px white outlined node. A lowercase label in the schema's wording ("describes", "contains", "demonstrates", "ships", "cites") is centered above the line in 12.5px Graphite. On wide screens the 122px edge hangs into the left margin, so the node and heading stay aligned with the content column. Below 1340px the edge sits inline and shortens (104px, then 92px with an 11.5px label under 640px), and it is never removed.

### Attribute Records (signature)
Set like the tables in Fig. 1.
- **Shape:** 12px radius, 2.5px ink outline, clipped, at most 860px wide.
- **Head:** filled with the node hue of the record type (amber for Post, sky for User), 900 16px centered, with a 2.5px ink rule beneath it.
- **Rows:** attribute name in 700 on the left. The value is in body text with the method beneath it in Pencil 13.5px. The score is right-aligned, 800 tabular, with its metric in small Pencil text. Rows are separated by 1px hairlines.

### Edge List
Schema edges written as rows: node tag (dot plus bold type name), a stretching 2.5px arrow with its lowercase label, then the target node tag. Rows are separated by hairlines.

### Analysis Cards
An 18px frame holding a small inline SVG graph built from the same nodes and labelled edges. Then a title, prose, and a result line that opens with a 2.5px ink rule above a 900 headline figure. A Graphite note closes the card.

### Navigation
A sticky top bar with the node-trio logo mark and a 900 wordmark on the left, and section links on the right. The links are 600 14px with an invisible stadium outline that inks in on hover. Hidden under 900px.

## Do's and Don'ts

### Do:
- **Do** outline every node, frame, pill and record in a 2.5px #111 stroke.
- **Do** use a node hue only for its node type (amber Tweet/Post, sky User, teal Reply) and always inside the ink outline. The amber venue pill and sky primary pill are the two hero exceptions.
- **Do** draw relationships as black edges with a chevron and a lowercase label in the schema's own wording (tweeted, mentions, in_response_to).
- **Do** set counts and scores in bold tabular figures, and take every number from the paper.
- **Do** give links that don't exist yet the dashed pending pill with a "coming" state.
- **Do** keep reading text at 17px/1.6 within a 68ch measure, and headings at Figtree 900.

### Don't:
- **Don't** use shadows; separate with strokes, fills and hairlines.
- **Don't** fill a surface with a node hue that does not stand for that node type.
- **Don't** return to the Bulma/Nerfies shell: grey section bands, dark filled pills, default type.
- **Don't** add a second primary (sky-filled) pill.
- **Don't** add new hues or tints beyond the tokens; ink tones stay on the Ink, Graphite and Pencil scale.

## Camera-ready components (2026-12-13)

Figures beyond Fig. 1–2 are drawn natively (inline SVG/HTML, `static/js/climateweb.js`) from the paper's tables, never traced from images, and always cite the table they come from.

- **Segmented control** (`.seg__btn`): node-outlined pills; pressed state is solid ink. Used for authored/received view, confidence threshold (Table 14) and label budget (Table 27).
- **Dot-and-CI plot** (polarization, Table 24): cluster level filled teal, user level hollow; significant points (BH q < 0.05) solid ink with an amber halo. No colour-only encoding: level is also fill vs hollow.
- **Line chart** (engagement, Table 27): foundation models solid ink, tree models dashed grey; each series also has its own marker shape filled with a node colour. Means only, no invented error bars. Series names sit at the right end with collision spacing.
- **Stacked bars**: behavioral user types (tweet amber = authored, reply teal = received, stripes = both); community sizes (user sky, top 4 solid, rest wash).
- **Comparison table** (Table 3): ours row in user-sky wash with an ink rule, horizontally scrollable in its frame on phones.
- Motion: bars grow in once on scroll; hero edges draw in. All of it is disabled under `prefers-reduced-motion`.

### Review pass 2 (2026-12-13)
- Charts render at the host's real width; below 520px they switch to a narrow layout (labels above rows, no in-chart series names) instead of scrolling. They redraw via ResizeObserver.
- Engagement chart: hover previews a budget, click or keys commit it; the readout ranks models by RMSLE and shows no derived deltas.
- Segmented controls and field tabs accept arrow keys. All transitions sit inside `prefers-reduced-motion: no-preference`.
- New components: subset funnel (user populations), field explorer (tabs, Tables 5/8), author-regime table (Table 34), population pills (`.pop`) on user attributes. Community types are one bordered definition table, not cards.
