# INSOCTOR — 1a Redesign Implementation

Drop-in replacement files for `C:\Users\asnaq\INSOCTOR-Website`.
Design reference: **1a** in `INSOCTOR Review.dc.html`.

## Copy these files (overwrite existing)

| From (this folder) | To (your repo) |
|---|---|
| `src/components/sections/Hero.jsx` | `src/components/sections/Hero.jsx` |
| `src/components/sections/CapabilityStrip.jsx` | `src/components/sections/CapabilityStrip.jsx` |
| `src/components/sections/CTA.jsx` | `src/components/sections/CTA.jsx` |
| `src/components/sections/IndustrySelection.jsx` | `src/components/sections/IndustrySelection.jsx` |
| `src/assets/brand/logo-wordmark.png` | `src/assets/brand/logo-wordmark.png` (2MB → ~small, same look) |
| `src/assets/brand/Logo-shield.png` | `src/assets/brand/Logo-shield.png` |

No changes needed in `App.jsx` — all props/state flows are preserved
(`selectedIndustry`, `investigationStarted`, `handleStartInvestigation`, `ContinuePhaseCTA`).

## What changed & why

1. **Hero.jsx** — split layout: headline left, AI core right (one focal point,
   core no longer below the fold). Fake metric chips (99% confidence, 127 streams)
   replaced with honest proof points. Duplicate mission strip removed
   (lifecycle now lives in CapabilityStrip). SideNetwork cards removed — they
   added noise; industries now appear properly in Phase 01.
2. **CapabilityStrip.jsx** — now a connected lifecycle rail
   (Detect → Investigate → Explain → Plan → Govern → Respond) instead of
   6 disconnected chips.
3. **CTA.jsx** — 3 buttons → 1 primary + 1 secondary.
4. **IndustrySelection.jsx** — Banking is a featured card; the 4 "Coming Soon"
   industries collapsed into a compact list (demo no longer looks 5/6 empty).
   Right-column scenario/launch logic untouched. All 8–10px labels bumped to 11px.
5. **Logo PNGs** — downscaled from 1536px/~2MB each to display size.

## Not included (manual, small)

- Other sections (Phase 02–08): bump any `text-[8px]`/`text-[9px]`/`text-[10px]`
  labels to `text-[11px]`, and remove glow `shadow-[0_0_...]` from everything
  except primary CTAs and the AI core.
- Navigation: give nav links real `href`s (`#industry-selection` etc.).
