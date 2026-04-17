# Libre CSV Analysis Dashboard Override

This override applies specifically to the real product page at `/`.

## Page purpose
- turn the warm-data design system into a working glucose analysis surface
- prioritize exact value lookup over decorative dashboards
- keep upload, filters, chart, table, and memo-event summaries in one editorial page

## Page-specific layout
1. **Intro + upload**
   - explain local-only CSV analysis
   - provide upload CTA and small trust notes
2. **Filter toolbar + KPI strip**
   - time range
   - threshold
   - series visibility toggles
3. **Trend + selected point detail**
   - wide chart on the left
   - persistent text detail on the right
4. **Records table + event summary panel**
   - table remains the authoritative exact-value view
   - event panel is secondary but always visible

## Layout overrides
- Keep the page wide (`1440–1480px`) with dense 2-column sections.
- Prefer chart-left / detail-right split.
- Keep toolbar controls compact and aligned on a single baseline when possible.

## Component emphasis
- Use line chart + threshold annotation as the primary visualization.
- Use semantic `<table>` structure for records.
- Use orange only for event emphasis and active intent.
- Use badges to distinguish source (`historical`, `scan`, `event`) and event tags.

## UX overrides
- Empty states must explain why no rows matched.
- Loading states must appear during parsing and recomputation.
- Exact timestamp + mg/dL must remain readable outside tooltip hover.
- Avoid animated pulses or glowing health-dashboard tropes.

## Rejected ui-ux-pro-max alternative
The automated `ui-ux-pro-max` page generation suggested dark-mode / personalization patterns that conflict with `DESIGN.md`. Those outputs are explicitly rejected for this page. Keep the warm parchment / sage / olive direction from the master design system.
