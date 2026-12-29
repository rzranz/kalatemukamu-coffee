# DESIGN.md - Kalatemu Coffee & Villa (Editorial Hospitality Redesign)

## Design Read
Reading this as: Editorial hospitality & specialty coffee landing page for Kalatemu Coffee & Villa (Cibiru, Bandung), blending Exaggerated Minimalism (oversized display serif, generous negative space) with Warm Organic Bandung Architecture (sunlit plaster, roasted espresso, deep botanical forest green), dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## Why This Feels Unmistakably Kalatemu (Anti-Generic Moves)
1. **Full-Bleed Architectural Cover Hero:** Opens with sunlit garden-villa photography, directional espresso scrim (>10:1 text contrast), and oversized `Cormorant Garamond` display typography instead of a generic 2-column SaaS split.
2. **Signature "Ritme Waktu" (08.00 / 16.00 / 20.00):** Interactive timepiece section unique to Kalatemu's 08.00 - 00.00 WIB rhythm, shifting atmosphere, recommended zone, and paired drink.
3. **Printed Menu Book Sheet:** Double-ruled editorial menu board with dotted leader lines, underlined category indices, live search, and interactive tasting-note spotlight.
4. **Deep Forest Botanical Chapter (`#1A261E`):** High-contrast dark green architectural band for Ruang & Kalatemu Villa that breaks light-canvas monotony.
5. **Sharp Architectural Geometry:** `2px` editorial frame radii and `4px` tactile control radii instead of uniform rounded SaaS cards.

## Color System (60-30-10 & R-29)
- **Light Mode (Daylight Default):**
  - 60% Canvas: `#F7F3EC` (warm architectural plaster)
  - 30% Structure: `#FFFFFF` (printed menu paper), `#EFE9DE` (warm stone), `#D8CFC0` (1px hairline), `#1C1613` (espresso ink, 16.8:1), `#574B43` (muted warm ink, 7.6:1)
  - 10% Focal Accent: `#8A3F1A` (Roasted Gula Aren terracotta, `#FFFFFF` ink = 7.4:1)
  - Architectural Forest Chapter: `#1A261E` surface, `#F4EFE6` primary ink (13.4:1), `#C3D1C6` secondary ink (9.1:1), `#E08E5A` warm terracotta highlight (`#1A261E` ink = 6.5:1)
- **Evening Mode (`[data-theme="dark"]`):**
  - Canvas `#14100E`, Paper `#1D1815`, Recessed `#251F1B`, Hairline `#3A302A`, Primary Ink `#F4EFE6` (16.5:1), Muted Ink `#C4B8AC` (9.6:1), Accent `#DE8B57` (`#14100E` ink = 7.0:1).

## Typography (R-06)
- **Display:** `Cormorant Garamond` (500, 600, 700, italic 400/500) - editorial magazine warmth and architectural elegance; H1 `clamp(3.125rem, 6.2vw, 5.5rem)`, line-height `0.98`, tracking `-0.025em`.
- **Body & UI:** `Plus Jakarta Sans` (400, 500, 600, 700) - Indonesian-designed humanist sans-serif for crisp Indonesian copy & tabular-nums prices; `16px` base, `1.65` line-height, `max-width: 60ch`.

## Decision Log (R-31)
- **Why full-bleed hero?** Coffee shops and villas sell atmosphere first; showing the sunlit patio edge-to-edge communicates place in under 3 seconds.
- **Why deep forest chapter?** Mirrors Kalatemu's lush Cibiru garden & evening villa mood while creating unmistakable section-to-section rhythm (RHYTHM 3).
- **Why dotted-leader menu?** Evokes a physical specialty coffee menu board rather than a generic SaaS pricing table.
- **Why no fake testimonials/stats/FAQ?** Preserves honesty (R-17, R-18, R-28, R-38).
