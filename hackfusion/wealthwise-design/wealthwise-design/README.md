# WealthWise AI — Design System
## Instructions for Google Antigravity

---

## Overview

This design package defines the complete visual identity, component library, and page templates for WealthWise AI. Every colour, font, spacing value, and component pattern is defined here. Antigravity must use this design system consistently across all pages and components.

---

## Folder Structure

```
wealthwise-design/
├── tokens/
│   └── design-tokens.css        ← IMPORT FIRST in every file
├── styles/
│   ├── global.css               ← Base reset + utility classes
│   ├── components.css           ← All reusable UI components
│   └── layout.css               ← Sidebar, topbar, page grids
├── pages/
│   ├── landing.html             ← Landing page reference
│   ├── dashboard.html           ← Main dashboard reference
│   ├── chat.html                ← AI chat page reference
│   └── login.html               ← Auth pages reference
└── README.md                    ← This file
```

---

## How to Use This in Next.js / Tailwind

### Option A — Direct CSS Import
Copy all CSS files into `/styles/` of your Next.js project and import in `_app.tsx`:
```tsx
import '../styles/design-tokens.css'
import '../styles/global.css'
import '../styles/components.css'
import '../styles/layout.css'
```

### Option B — Tailwind Config Extension
Use the token values to extend `tailwind.config.ts`:
```ts
module.exports = {
  theme: {
    extend: {
      colors: {
        ink:      '#0A0F1E',
        teal:     '#00C9A7',
        'teal-dark': '#009E85',
        'teal-light': '#CCFAF2',
        coral:    '#FF6B6B',
        gold:     '#F5A623',
        violet:   '#7C5CBF',
        surface:  '#FFFFFF',
        'surface-2': '#F7F9FC',
        'surface-3': '#EEF1F7',
      },
      fontFamily: {
        display: ['DM Serif Display', 'Georgia', 'serif'],
        body:    ['Sora', 'system-ui', 'sans-serif'],
        mono:    ['DM Mono', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        'xl':  '12px',
        '2xl': '16px',
        '3xl': '20px',
      },
      boxShadow: {
        teal: '0 4px 24px rgba(0,201,167,0.25)',
      }
    }
  }
}
```

---

## Design Principles

### 1. Colour System
- **Teal (#00C9A7)** = gains, primary CTA, active states, AI indicators
- **Coral (#FF6B6B)** = losses, alerts, danger, negative values
- **Gold (#F5A623)** = warnings, FD asset class
- **Violet (#7C5CBF)** = crypto asset class
- **Sky (#3B82F6)** = MF/stocks asset class, informational
- **Ink (#0A0F1E)** = primary text, backgrounds in dark sections
- Never use pure black (#000) — always use Ink

### 2. Typography Rules
- **DM Serif Display** = hero titles, large display numbers, page headings only
- **Sora** = ALL body text, labels, buttons, navigation, data
- **DM Mono** = ALL financial numbers (prices, percentages, portfolio values)
- Financial numbers (₹, %, P&L) MUST always use `font-family: var(--font-mono)`

### 3. Financial Number Formatting
```tsx
// Always format in Indian number system
const formatINR = (n: number) => {
  if (n >= 10000000) return `₹${(n/10000000).toFixed(2)}Cr`
  if (n >= 100000)   return `₹${(n/100000).toFixed(1)}L`
  if (n >= 1000)     return `₹${(n/1000).toFixed(1)}K`
  return `₹${n.toLocaleString('en-IN')}`
}

// P&L colouring — always use teal for gains, coral for losses
const gainLossClass = (val: number) => val >= 0 ? 'text-teal' : 'text-coral'
```

### 4. Spacing
Always use the spacing scale from tokens. Never use arbitrary px values.
- Micro gaps: 4px, 8px, 12px
- Component padding: 16px, 20px, 24px
- Section spacing: 32px, 40px, 48px

### 5. Border Radius
- Inputs, small buttons: 8px (`--radius-md`)
- Cards, modals: 16px (`--radius-xl`) or 20px (`--radius-2xl`)
- Pills, badges, full-round: 9999px (`--radius-full`)

---

## Component Patterns

### Metric Card (portfolio stats)
```tsx
<div className="metric-card gain-card">
  <div className="metric-label">Total Portfolio Value</div>
  <div className="metric-value font-mono">₹28.4L</div>
  <div className="metric-change up">+₹2.1L (8.0%) all time</div>
</div>
```
Variants: `gain-card` (teal top border), `loss-card` (coral), `gold-card` (gold), `info-card` (sky)

### Data Table (holdings)
- Headers: UPPERCASE, 10-11px, `--ink-40`, letter-spaced
- Cells: 14px, alternating row hover to `--surface-2`
- Number cells: right-aligned, `font-mono`
- Gain cells: `--teal`, Loss cells: `--coral`

### Badge
```tsx
<span className="badge badge-teal">On Track</span>
<span className="badge badge-coral">At Risk</span>
<span className="badge badge-mf">Mutual Fund</span>
```

### Progress Bar
```tsx
<div className="progress-bar">
  <div className="progress-fill" style={{ width: '62%' }}></div>
</div>
```
Add `.warning` or `.danger` class to fill for colour variants.

---

## Page-Specific Notes

### Landing Page (`/`)
- Full-height hero with grid background pattern
- Teal radial glow blob on right side
- Animated headline with DM Serif Display
- Feature cards with hover lift effect
- Dark CTA section at bottom

### Dashboard (`/dashboard`)
- Sidebar: 240px wide, collapses to 64px on tablet
- Topbar: sticky, 64px, blurred glass effect
- 4-column metric grid → 2-column on tablet → 1-column mobile
- Main chart + allocation donut side by side
- AI chat quick access card at bottom with teal border accent

### AI Chat (`/dashboard/chat`)
- Full-height layout, no scrolling on outer body
- Messages animate in with `msgIn` keyframe
- User bubbles: `--ink` background, white text
- AI bubbles: white background, `--ink-10` border
- Typing indicator: 3-dot bounce animation
- Input area: auto-expanding textarea

### Auth Pages (`/auth/login`, `/auth/signup`)
- Two-column split: dark left panel + white form right
- Left: radial teal glow, testimonial card at bottom
- Right: Google OAuth button + email form
- Mobile: left panel hidden, form takes full width

---

## Dark Mode

All CSS variables have dark mode overrides under `[data-theme="dark"]`.
To enable dark mode in Next.js, add this to your layout:

```tsx
// In layout.tsx — detect system preference
useEffect(() => {
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}, [])
```

---

## Asset Class Colour Mapping

| Asset Class   | Colour  | Hex       | Tailwind    |
|---------------|---------|-----------|-------------|
| Mutual Funds  | Sky     | `#3B82F6` | `text-blue-500` |
| Stocks        | Teal    | `#00C9A7` | `text-teal` |
| Fixed Deposits| Gold    | `#F5A623` | `text-gold` |
| Gold / ETF    | Amber   | `#EAB308` | `text-yellow-500` |
| Crypto        | Violet  | `#7C5CBF` | `text-violet` |

---

## Fonts — Google Fonts CDN

Add to `<head>` or `layout.tsx`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">
```

---

## SEBI Disclaimer — MANDATORY

This text MUST appear as a footer on every `/dashboard/*` page:

> "WealthWise AI provides informational content only and is not a SEBI-registered investment advisor. Please consult a qualified financial advisor before making investment decisions."

Style: `font-size: 11px`, `color: var(--ink-20)`, inside a `--surface-2` rounded container.

---

*WealthWise AI Design System v1.0 — April 2026*
