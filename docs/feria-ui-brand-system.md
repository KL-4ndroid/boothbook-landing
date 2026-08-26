# Féria Landing Brand System

Updated: 2026-08-26 (embedded-demo slice)

## Position

Féria is an operating tool made for market brands, not a generic bookkeeping app.
The landing page should feel calm, useful, and trustworthy while showing real product
screens and one continuous interactive demo.

The page rhythm may learn from restrained editorial references, but Féria keeps its
own palette, product truth, copy, screenshots, and interaction patterns.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#1D2925` | Primary text |
| Forest | `#274B40` | Brand and primary actions |
| Teal | `#547883` | Product status and flow support |
| Mint | `#DCECE5` | Data and workflow backgrounds |
| Sun | `#EDC66F` | Focus and small highlights |
| Canvas | `#F4F6F3` | Main neutral background |
| White | `#FFFFFF` | Editorial bands and product frames |

The visual balance is approximately 70% Canvas/White, 20% ink and forest, and 10%
Mint, Teal, and Sun accents. Do not add large pink gradients or decorative light
orbs. Empty space should carry more of the composition than decoration.

## Information Rhythm

The homepage follows one fixed story:

1. Brand impression and product position.
2. The operator's problem.
3. The prepare-to-review market-day loop.
4. Fit across three operating stages.
5. Three real-screen product proofs.
6. One shared-state interactive demo theatre.
7. Short supporting features and plan direction.
8. A final official-product CTA, after the visitor has had an opportunity to try the demo.

Do not restore parallel, full-height feature demos. Supporting capabilities must not
compete with the main interactive theatre.

## First Viewport

- The `h1` combines an English display line with the Chinese brand promise in a
  natural reading order. The Chinese copy still explains what the product is for.
- A real responsive Féria home screenshot supports the copy; it is not a fabricated
  dashboard and does not sit behind the text.
- The primary CTA opens the interactive theatre, and the secondary CTA moves to the
  market-day flow.
- At 1440×900, 1024×768, 390×844, and 360×800, the identifiable `WHY FÉRIA`
  eyebrow begins within the first viewport; an empty band alone is not a transition.
- Header height is 70px on desktop and 64px on mobile.
- There is exactly one `main` landmark and one `h1`.

## Typography

Typography uses fixed desktop, tablet, and mobile sizes rather than viewport-width
scaling.

| Element | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Hero English display | 108px | 88px | 58px (52px at narrow mobile) |
| Hero Chinese promise | 36px | 31px | 28px |
| Section heading | 64px | 52px | 40px |
| Body lead | 17px | 16–17px | 15–16px |
| Body | 14–16px | 14–16px | 14–15px |

English display and interface copy use the sans stack. Chinese brand promises and
editorial headings use the existing serif stack. Avoid forcing isolated Chinese
characters onto their own line for scale alone.

## Layout and Spacing

- Main shell: up to 1220px.
- Desktop section spacing: about 140–144px.
- Mobile section spacing: about 88px.
- Text columns generally stay below 680px.
- Full-width color bands establish rhythm; editorial content should not all become
  floating cards.
- Product proof rows alternate image and copy on desktop and become a single column
  on mobile.
- Product proof media uses a focused editorial frame: 760px high on desktop and
  620px on mobile. The verified full source is contained inside that frame so the
  key metrics and surrounding workflow remain readable without a presentation crop.
- A focused presentation crop is only valid after the full source image is verified.
  It must never conceal a zoomed, truncated, or compositionally incorrect source.

## Corners and Shadows

- Editorial product frames: 10–14px.
- Supporting content: 16px.
- Plan cards: 20px, consistent across all three plans.
- Pills and status labels may use full rounding.
- The interactive work area uses a restrained 24–32px desktop frame, with a lighter
  18–24px mobile frame and natural page scrolling on small screens.
- Shadows are low contrast and reserved for real product media and device shells.

## Interactive Demo

- The page contains one main demo theatre with `安排`, `現場`, `成交`, and `回顧`
  tabs.
- `InteractiveDemoTheatre` owns one reducer and context, scoped to that theatre.
- Only one main phone is mounted at a time; changing stage must not reset shared
  market, interaction, or sale data.
- Tabs support click, Tab focus, arrow keys, Home, and End. Visible focus and
  `aria-selected` are required.
- Phone navigation changes theatre state through React context. It does not scroll
  to removed feature anchors or dispatch global events.
- Reset returns the sample data and selected stage to their initial state.
- Success announcements remain available through `aria-live`.

## Motion and Accessibility

Only small transitions, button feedback, and demo state changes are used. Content
must never depend on animation to become visible. Under `prefers-reduced-motion:
reduce`, smooth scrolling and nonessential motion stop. All anchors account for the
sticky header, all controls have visible focus, and mobile targets remain usable.

## Product Truth

- Use sample data and either existing public-demo screenshots or explicitly authorized
  formal test-account captures. Never use customer/account identifiers. Unresolved
  photo rights and product-photo mismatches remain blocked for public use.
- Féria covers market planning, live operations, quick sales, market notes, sale
  photos, and operational review.
- Free, Pro, and Team are product directions, not currently purchasable plans.
- Team supports shared on-site recording; it does not split individual partner
  sales performance.
- Analysis must say when there is not enough data to draw a conclusion.
- Header and Hero lead to the native `#demo`. After the demo and in the final CTA,
  use the known official product root, labeled `前往正式版開始使用`. Do not label it
  a direct signup link until the guest registration flow is verified. No `/signup`
  route, waitlist, payment, demo-data migration, or tracking service is invented.
- Product `@3x` images must preserve the same CSS composition as their 382×826 1x
  counterparts. Higher DPR may add pixels, but must not enlarge the interface.

## Public Sharing Lines

The homepage Hero line, `每一次出攤，都值得留下來。`, is the current campaign promise.
The existing Open Graph artwork uses `把每一次出攤，收進日常裡。` as the evergreen sharing
line. Both describe the same approved product position, so the OG artwork remains
unchanged until a separately approved, production-quality replacement is available.
