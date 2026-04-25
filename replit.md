# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

---

## Hendrix-Kennedy Foundation — Brand Guidelines

### Logo
The official logo is a geometric monogram mark (two vertical bars with a stylized "HK" diagonal) paired with the wordmark "Hendrix-Kennedy Foundation" in a clean sans-serif.

**Available logo files (in `attached_assets/`):**
| File | Use case |
|------|----------|
| `henken_logo_png_blk_1777149665568.jpg` | Light backgrounds (navbar, white sections) |
| `henken_logo_blk_bkgd_1777149665566.png` | Dark backgrounds (footer, dark hero) |
| `henken_logo_png_wht_1777149665569.png` | Transparent white version |
| `henken_logo_wht_bkgd_1777149665571.jpg` | White background variant |
| `1000037761_(1)_1777149665561.jpg` | Physical sign / gold version photo |

**Import via:** `@assets/<filename>` (Vite alias)

### Color Palette
| Token | Value | Use |
|-------|-------|-----|
| **Gold (Primary)** | `hsl(43, 70%, 40%)` ≈ `#B8882A` | Buttons, links, active nav, accents |
| **Black** | `#141414` / `hsl(0, 0%, 8%)` | Foreground text, footer background (`stone-950`) |
| **White** | `#FFFFFF` / `hsl(0, 0%, 100%)` | Cards, backgrounds, logo on dark |
| **Gold Light (Accent)** | `hsl(43, 60%, 94%)` | Section tints, card accent backgrounds |
| **Stone** | `hsl(40, 20%, 98%)` | Page background (warm off-white) |

### Typography
- **Serif / Display**: `Fraunces` — headlines, section titles, hero text
- **Sans-serif / Body**: `DM Sans` — body copy, nav links, captions

### Logo Usage Rules
- Always use the black logo on light/white backgrounds
- Always use the white logo on dark/black backgrounds
- Minimum clear space: equal to the height of the "H" mark on all sides
- Never recolor the logo — use approved black, white, or gold versions only
- Gold metallic version is for print/physical signage only

### Tone & Voice
- Warm, grounded, empowering
- Never clinical or bureaucratic
- Speak to dignity and possibility, not pity

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
