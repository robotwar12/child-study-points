# Design System Specification: Editorial Vitality

## 1. Overview & Creative North Star: "The Nurturing Curator"
This design system rejects the "toy-like" aesthetic often found in parent-child apps. Instead, it adopts the persona of **"The Nurturing Curator."** We combine the warmth of a sun-drenched morning with the sophisticated structure of a high-end lifestyle journal. 

The goal is to move beyond a flat "app" feel toward an **Editorial Experience.** We achieve this through:
- **Intentional Asymmetry:** Using staggered card heights and off-center typography to create a sense of organic movement.
- **Layered Depth:** Replacing harsh lines with "Tonal Nesting," where surfaces feel like stacked sheets of premium, soft-touch paper.
- **Micro-Moments of Joy:** Using vibrant energy (Secondary/Tertiary) not just as indicators, but as glowing pulses within the UI.

---

## 2. Colors: Tonal Depth over Borders
The palette is rooted in an earthy, sophisticated warmth. We strictly adhere to the **"No-Line Rule"**: 1px solid borders are prohibited for sectioning. Boundaries are defined by background shifts or elevation.

### Primary & Core Accents
- **Primary (`#8a4c00`) / Primary Container (`#fd9000`):** Our "Sunny Ochre." Use the Container for high-action areas and the Primary for high-contrast text.
- **Secondary (`#006a28`) / Secondary Container (`#5cfd80`):** "Mint Vitality." Reserved exclusively for point additions and positive reinforcement.
- **Tertiary (`#b41924`) / Tertiary Container (`#ff928c`):** "Soft Coral." Used for deductions or required tasks.

### Surface Hierarchy & Nesting
To create a "High-End" feel, treat the screen as a physical workspace.
- **Base Layer:** `surface` (`#f8f7f0`). This is your canvas.
- **Sectioning:** Use `surface-container-low` (`#f2f1ea`) to group related content blocks.
- **The "Hero" Card:** Use `surface-container-lowest` (`#ffffff`) for the most important interactive cards (e.g., the current point balance) to create a "pop" against the off-white background.

**The Glass & Gradient Rule:** 
For floating action buttons or top navigation bars, use **Glassmorphism**. Apply `surface` at 80% opacity with a `backdrop-blur` of 20px. For primary CTAs, apply a subtle linear gradient from `primary_container` to `primary_fixed_dim` at 135 degrees to add a tactile, "curved" soul to the button.

---

## 3. Typography: Editorial Clarity
We use **Plus Jakarta Sans** (or Pretendard for Korean script) for its geometric yet friendly roundness. 

*   **Display (Large/Medium):** Reserved for point totals. Use `display-lg` (3.5rem) with `bold` weight. This is the "Hero" of the screen.
*   **Headlines:** Use `headline-md` (1.75rem) for section titles (e.g., "오늘의 할 일"). These should feel like magazine headers.
*   **Body:** Use `body-lg` (1rem) for most text. It provides generous legibility for parents and children alike.
*   **Labels:** Use `label-md` (0.75rem) in `on-surface-variant` for metadata (dates, timestamps).

**The Hierarchy Rule:** Never use more than three font sizes on a single screen. Rely on weight (Bold vs. Regular) and color (`on-surface` vs. `on-surface-variant`) to create distinction.

---

## 4. Elevation & Depth: The Layering Principle
We convey importance through **Tonal Layering** rather than structural lines.

- **Ambient Shadows:** For the main point card, use an extra-diffused shadow: `box-shadow: 0 12px 32px -8px rgba(138, 76, 0, 0.08)`. Note the tint: we use a fraction of the primary color, not grey, to keep the "warmth" alive.
- **The Layering Rule:** 
    1. Parent Container: `surface`
    2. Inner List Section: `surface-container`
    3. Interactive Item: `surface-container-lowest` (White card)
- **Ghost Border Fallback:** If a boundary is needed for a disabled state, use `outline-variant` at **15% opacity**. Never use a 100% opaque border.

---

## 5. Components: Tactile & Friendly

### Buttons
- **Primary:** `primary-container` background with `on-primary-container` text. Roundedness: `full` (pill-shape). 
- **Secondary:** `surface-container-high` background. No border.
- **Interaction:** On press, scale the button down to `0.96` to provide a tactile "squish" feel.

### Point Cards (Unique Component)
Instead of a list, use a **Staggered Card Deck**. 
- Additions (+): Use a subtle glow effect using `secondary-container` at 20% opacity as a background blur behind the point number.
- Deductions (-): Use `tertiary-container` for the point text color to indicate "energy spent."

### Inputs & Selectors
- **Fields:** Use `surface-container-highest` as the fill color.
- **Corners:** Always use `lg` (2rem) or `xl` (3rem) for inputs to maintain the "Soft & Friendly" vibe. 
- **Labels:** Floating labels are prohibited. Use `title-sm` typography sitting 8px above the input field for maximum clarity.

### The "No-Divider" List
For activity logs, do not use lines. Separate items using `spacing-3` (1rem) of vertical whitespace. If items need more distinction, alternate backgrounds between `surface` and `surface-container-low`.

---

## 6. Do’s and Don’ts

### ✅ Do
- Use **Korean Honorifics** (e.g., "~했어요", "~해볼까요?") to maintain the warm, professional tone.
- Use **Asymmetric Spacing**. For example, give the top of a card `spacing-8` and the bottom `spacing-6` to create an "upward" energy.
- Use **Large Touch Targets**. Every interactive element must be at least 48px in height.

### ❌ Don’t
- **No Pure Black:** Never use `#000000`. Use `on-surface` (`#2e2f2b`) for a softer, premium contrast.
- **No Hard Corners:** Anything less than `DEFAULT` (1rem) roundedness is too aggressive for this system.
- **No Default Shadows:** Avoid the standard CSS `box-shadow: 0 2px 4px`. It looks cheap. Use our tinted Ambient Shadow specification.
- **No "Childish" Icons:** Avoid cartoons. Use thick-stroke (2px) rounded line icons for a "Professional but Warm" look.

---

## 7. Spacing Scale Reference
*Use these tokens to ensure rhythmic consistency.*
- **Tight Layouts:** `2` (0.7rem) / `3` (1rem)
- **Content Padding:** `4` (1.4rem) / `6` (2rem)
- **Section Breaks:** `10` (3.5rem) / `12` (4rem)