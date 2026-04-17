# Libre CSV Design System Master

> Source chain: `DESIGN.md` → this master system → page-specific overrides such as `design-system/libre-csv/pages/showcase.md`

This master file translates the warm, PostHog-inspired guidance in `DESIGN.md` into a **component-ready system** for Libre CSV. The goal is not to clone a marketing site. The goal is to preserve the same warm, anti-corporate, editorial tone while tightening it for a **dense, trustworthy glucose analysis interface**.

---

## 1. System intent

### Product posture
- **Product type:** local-first CSV analysis tool
- **Domain:** glucose / health data
- **Tone:** warm, human, serious, non-clinical, non-corporate
- **Visual metaphor:** “an internal lab notebook with excellent filters”

### What this system must achieve
1. Make time-based glucose analysis feel **precise**, not sterile.
2. Support **dense data surfaces** without reverting to generic blue enterprise UI.
3. Preserve the warm sage / parchment feel from `DESIGN.md`.
4. Use orange as a **delight + intent** accent, not as a constant background color.
5. Keep component density high enough for dashboards, tables, and filter toolbars.

### What this system must avoid
- generic fintech/admin chrome
- glossy gradients or glassmorphism
- oversized radius on every surface
- heavy multi-layer shadow systems
- purple/blue dashboard themes that contradict `DESIGN.md`
- hidden-data interactions where exact values only appear on hover

---

## 2. Visual principles

### Principle A — Warm data surfaces
Primary surfaces should feel like paper, not plastic:
- page backgrounds stay parchment-toned
- borders use sage-gray rather than neutral gray
- muted surfaces use soft green-cream fills

### Principle B — Tight, useful geometry
Most control geometry stays compact:
- **4px radius** for fields and tabs
- **6px radius** for buttons and cards
- larger radii reserved for hero/showcase/editorial containers

### Principle C — Orange is eventful
`#F54E00` is a high-signal accent:
- hover text
- event markers
- active emphasis
- important inline highlights

It should **not** become the default fill for major page sections.

### Principle D — Borders do the work
Depth comes primarily from:
- containment borders
- slight surface changes
- one deep shadow for floating surfaces

Do not solve hierarchy with stacked shadows.

### Principle E — Text must stay readable for long sessions
Body copy, notes, and dense tables should all remain comfortable for extended reading:
- IBM Plex Sans
- generous line-height
- olive ink instead of pure black

---

## 3. Core tokens

## 3.1 Color tokens

| Token | Value | Role |
| --- | --- | --- |
| `--background` | `#fdfdf8` | Page canvas / primary background |
| `--foreground` | `#4d4f46` | Default body text |
| `--headline` | `#23251d` | Strong headings / chart axes / priority text |
| `--card` | `#fffef8` | Primary contained surface |
| `--muted` | `#eeefe9` | Input fill / muted panel |
| `--muted-foreground` | `#65675e` | Secondary text |
| `--secondary` | `#e5e7e0` | Utility button / segmented container |
| `--input` | `#eeefe9` | Field background |
| `--input-foreground` | `#374151` | Input value text |
| `--input-border` | `#b6b7af` | Field borders |
| `--border` | `#bfc1b7` | Primary containment / dividers |
| `--primary` | `#1e1f23` | Dark CTA / strong action |
| `--primary-foreground` | `#fdfdf8` | Text on dark CTA |
| `--accent` | `#F54E00` | Orange hover / event emphasis |
| `--accent-soft` | `#fff1ea` | Soft orange surface |
| `--highlight` | `#F7A501` | Threshold / alert highlight |
| `--highlight-soft` | `#fff7df` | Soft amber surface |
| `--tan` | `#d4c9b8` | Warm featured neutral surface |
| `--tan-foreground` | `#23251d` | Text on tan surfaces |
| `--ring` | `rgba(59,130,246,.5)` | Keyboard focus ring |

## 3.2 Chart tokens

| Token | Value | Role |
| --- | --- | --- |
| `--chart-historical` | `#23251d` | Historical glucose line |
| `--chart-scan` | `#7d806f` | Scan glucose markers / secondary series |
| `--chart-event` | `#F54E00` | Meal/exercise/event markers |
| `--chart-threshold` | `#b17816` | Threshold line / threshold labels |
| `--grid` | `#dfe2d8` | Chart grid lines |

### Chart color rules
- Historical glucose gets the darkest stroke.
- Scan glucose must be distinguishable from historical without screaming for attention.
- Event markers may use orange because they represent user intent.
- Thresholds use amber, not orange, so they remain annotation rather than event.

## 3.3 Typography tokens

### Families
- `--font-sans`: IBM Plex Sans
- `--font-mono`: IBM Plex Mono

### Type scale

| Role | Size | Weight | Line Height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display | clamp(44–72px) | 800 | 1.02–1.08 | -0.04em | Showcase hero / launch sections |
| Section heading | 36px | 700 | 1.15–1.2 | -0.02em | Major report sections |
| Feature heading | 24px | 700 | 1.3–1.35 | -0.01em | Cards / modules |
| Card title | 20px | 700 | 1.25–1.35 | -0.01em | Dense surface titles |
| Body emphasis | 18px | 600 | 1.55 | 0 | Callouts / high-signal copy |
| Body | 16px | 400 | 1.6–1.7 | 0 | Default reading text |
| UI label | 13px | 700 | 1.2 | 0.03em | Labels / chips / toolbar labels |
| Metadata mono | 12–13px | 500 | 1.5–1.6 | 0 | timestamps / ids / raw values |

## 3.4 Spacing tokens

| Token | Value | Primary use |
| --- | --- | --- |
| `--space-1` | `2px` | hairline nesting |
| `--space-2` | `4px` | tight inline gaps |
| `--space-3` | `6px` | compact PostHog-style control rhythm |
| `--space-4` | `8px` | default inline spacing |
| `--space-5` | `12px` | input padding / toolbar gaps |
| `--space-6` | `16px` | default block padding |
| `--space-7` | `24px` | section interior spacing |
| `--space-8` | `32px` | surface separation |
| `--space-9` | `40px` | hero rhythm |
| `--space-10` | `48px` | page section padding |
| `--space-11` | `64px` | editorial breaks |

### Spacing rule
Promote **2px**, **6px**, and **12px** more aggressively than a generic 8pt system. This system benefits from a denser rhythm.

## 3.5 Radius tokens

| Token | Value | Use |
| --- | --- | --- |
| `--radius-2xs` | `2px` | micro tags |
| `--radius-xs` | `4px` | fields / tabs / quiet controls |
| `--radius-sm` | `6px` | buttons / cards / compact surfaces |
| `--radius-md` | `10px` | feature panels / grouped sections |
| `--radius-lg` | `16px` | showcase / editorial blocks |
| `--radius-pill` | `9999px` | status pills |

## 3.6 Shadow tokens

| Token | Value | Use |
| --- | --- | --- |
| `--shadow-subtle` | inset + 1px containment shadow | default cards |
| `--shadow-float` | `0 25px 50px -12px rgba(0,0,0,.25)` | dialogs / tooltips / floating layers |

### Shadow rule
Use **one** serious floating shadow. Everything else relies on borders and surface color.

---

## 4. Component contracts

## 4.1 Button

### Variants
- `default`: near-black fill, white text, orange hover text
- `secondary`: light sage fill, olive text, orange hover text
- `outline`: parchment fill, sage border
- `ghost`: transparent surface for low-emphasis action
- `warm`: tan fill for featured neutral CTA
- `quiet`: field-like muted surface

### Sizes
- `sm`: dense toolbar button
- `default`: standard action
- `lg`: hero / major action
- `icon`: square filter / utility action

### Behavior
- Never use hover scale transforms that change layout.
- Hover should primarily shift **text color** or **surface shade**.
- Focus uses blue ring.

## 4.2 Badge

### Variants
- `default`: muted neutral state
- `solid`: strong olive pill
- `orange`: event / user-authored note state
- `highlight`: threshold / notable signal
- `outline`: low-emphasis metadata

### Rules
- badges stay compact
- avoid oversized marketing pills
- use text + border + subtle fill, not loud fills everywhere

## 4.3 Inputs

### Shared rules
- field background uses `--input`
- border uses `--input-border`
- typed value text is darker than body copy
- placeholder stays soft sage-gray
- focused fields get blue ring + blue border

### Allowed field shapes
- standard input
- datetime input
- numeric threshold input
- textarea
- search field with inline icon

## 4.4 Tabs / segmented controls

### Rules
- list surface uses `--secondary`
- active tab switches back to parchment/card surface
- radius stays 4px-ish, not pill by default
- triggers can flash orange on hover, but active state should remain dark/neutral for readability

## 4.5 Switch

### Rules
- Use only for compact binary system toggles.
- Do not use switches where a filter button group is clearer.
- Track should stay subtle; the switch is not a playful toy component.

## 4.6 Cards

### Card types
1. **Default card** — card surface + border + subtle inset shadow
2. **Muted card** — muted surface for grouped controls
3. **Featured card** — tan or soft highlight used sparingly
4. **Floating card** — same border language, but with `--shadow-float`

### Card spacing
- header/body/footer spacing should respect 16px / 24px rhythm
- avoid giant empty padding unless it is an editorial hero surface

## 4.7 Data table shell

### Rules
- header row uses muted surface
- timestamps / ids can use mono
- rows highlight softly on hover
- borders remain visible and warm
- values must remain readable without hover

## 4.8 Chart shell

### Required parts
- visible axes/grid
- threshold annotation
- exact-value tooltip style
- text alternative or table fallback elsewhere
- distinct treatment for historical vs scan values

### Forbidden
- neon gradients
- default generic SaaS chart palette
- hiding value access behind hover only

---

## 5. Interaction rules

## Hover
- orange flash is welcome on text, icons, small accents
- do not use heavy lift / zoom patterns

## Focus
- keep focus blue
- focus must be obvious
- never remove focus outline without replacement

## Motion
- 150–200ms transitions
- reduced motion must be respected
- no decorative perpetual motion

## Loading
- use warm skeletons or subtle progress states
- never leave the screen blank during CSV parsing or filter recompute

---

## 6. Layout rules

## Containers
- page max width: `1440–1480px`
- hero/layout containers can stretch wider than product cards, but should remain centered

## Grid posture
- product pages should feel **content-dense**
- prefer 2-column and split-grid modules
- allow wide chart + narrow annotation sidecar layout

## Section rhythm
- default section gap: 32–48px
- compact module gap: 12–16px
- dense toolbar gap: 8–12px

## Toolbar rules
- filter toolbars are core UI, not secondary chrome
- compact height and low radius are preferred
- controls should align on a consistent baseline

---

## 7. Accessibility rules

- orange is never the only signal; pair it with text, icon, or position
- exact glucose values must be available in plain text
- table or list alternative must exist for chart-heavy views
- focus rings remain blue for recognizability
- body contrast must maintain comfortable long-read levels

---

## 8. Showcase obligations

The showcase page should demonstrate:
1. foundations (color, type, spacing, radius)
2. core components (button, badge, input, textarea, switch, tabs, cards)
3. report patterns (toolbar, KPI row, chart shell, data table, loading state)
4. implementation contract (token names + component inventory)

The showcase is a **design-system proving ground**, not the final glucose analysis app.

---

## 9. Implementation notes

- Tailwind v4 theme variables should map directly to the tokens above.
- Component primitives should follow shadcn naming/style patterns.
- Behaviors may use Radix where useful (tabs, tooltip, switch, etc.).
- Future pages must inherit this system before inventing new local variants.

---

## 10. Anti-pattern checklist

- ❌ cool blue dashboard palette replacing sage/olive warmth
- ❌ overly rounded cards everywhere
- ❌ large glass blur panels
- ❌ value visibility only on hover
- ❌ aggressive motion or scaling hover
- ❌ thick, dark borders that overpower content
- ❌ CTA orange used as the default base color for the whole interface
