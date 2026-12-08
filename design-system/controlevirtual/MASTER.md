# ControleVirtual — Design System (MASTER)

Generated using **UI/UX Pro Max** (`internal analytics dashboard`, density `8/10`) + **Web Design Guidelines**.

## 1. Visual Direction
- **Style:** Data-Dense Dashboard + Flat Design
- **Principles:** Clean 2D surfaces, crisp 1px borders, minimal elevation, high data-to-chrome ratio, fast 150–200ms transitions, zero ornamental clutter.
- **Mode Support:** Light (`claro`) and Dark (`escuro`) via `data-tema` on `<html>`, preserving user-customizable store accent color (`--azul` / `--primary`).

## 2. Color Tokens
### Light Mode (`:root`)
- `--bg`: `#f8fafc` (Canvas background)
- `--surface`: `#ffffff` (Cards, sidebar, modals)
- `--surface-2`: `#f1f5f9` (Subtle panels, table headers, hover fills)
- `--text`: `#0f172a` (Primary text, contrast > 15:1)
- `--text-muted`: `#475569` (Secondary text, contrast > 7:1)
- `--border`: `#e2e8f0` (Crisp structural borders)
- `--azul` (Primary / Accent): `#2563eb` (Overridable by store customization `config_cor`)
- `--verde` (Success): `#059669` (`--verde-suave`: `#ecfdf5`)
- `--vermelho` (Destructive): `#dc2626` (`--vermelho-suave`: `#fef2f2`)
- `--ambar` (Warning): `#d97706` (`--ambar-suave`: `#fffbeb`)

### Dark Mode (`:root[data-tema="escuro"]`)
- `--bg`: `#0b1120`
- `--surface`: `#111827`
- `--surface-2`: `#1e293b`
- `--text`: `#f1f5f9`
- `--text-muted`: `#94a3b8`
- `--border`: `#263244`
- `--azul`: `#3b82f6` (Overridable by `config_cor`)

## 3. Typography
- **UI Sans:** `"Fira Sans", "Inter", system-ui, -apple-system, sans-serif`
- **Data / Mono:** `"Fira Code", ui-monospace, SFMono-Regular, monospace`
- **Numeric Alignment:** `font-variant-numeric: tabular-nums` on all prices, KPIs, quantities, dates, and table columns.
- **Headings:** `text-wrap: balance` on page and card headings.

## 4. Density & Layout Rules
- **Spacing Scale (Dense Dashboard):** `4px` (`0.25rem`), `8px` (`0.5rem`), `12px` (`0.75rem`), `16px` (`1rem`), `24px` (`1.5rem`).
- **Radii:** `--raio: 14px`, `--raio-md: 10px`, `--raio-sm: 8px`.
- **Content Max Width:** `1200px` for operational dashboards and tables.

## 5. Accessibility & Interaction Contract (Web Design Guidelines)
- **Focus:** Never remove `outline` without a visible `:focus-visible` ring (`0 0 0 3px var(--azul-suave)` + `2px solid var(--azul)`).
- **Skip Link:** Provide skip-to-content link targeting `#conteudo-principal`.
- **Semantic Elements:** Use `<button>` / `<Link>` instead of `<div onClick>`. Decorative SVGs carry `aria-hidden="true"`.
- **Modals & Overlays:** Apply `overscroll-behavior: contain` and trap/manage focus cleanly.
- **Motion:** Animate `transform` / `opacity` / `background-color` / `border-color` explicitly (no `transition: all`). Respect `prefers-reduced-motion: reduce`.
- **Copy:** Use typographic ellipsis `…` instead of `...` in loading/placeholder states.
