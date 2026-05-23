# Hidup40: Design System & Custom Shadcn Theme

Welcome to the comprehensive design system and theme documentation for **Hidup40** (Simulasi Karakter Nabawiyah). This document details the custom Shadcn-compatible theme, the Tailwind v4 integration, specific OKLCH color palettes, retro cyber-brutalist geometry, and typography styles that establish this application's premium and unique aesthetic.

---

## 1. Aesthetic Philosophy: Cyber-Islamic Brutalism

The design system of **Hidup40** bridges two seemingly distinct aesthetics to create a premium, high-impact gaming and simulation experience:

1. **Futuristic Cyber-Brutalism**: Highlighted by completely sharp edges (`--radius: 0;`), heavy borders, blocky components, dark deep carbon backgrounds, high-contrast layouts, and the high-tech, angular typography of the **Oxanium** variable font.
2. **Royal Islamic/Nabawi Elements**: Infused with luxurious metallic gold highlights (`#D4AF37`), deep spiritual emerald greens (`#1B4332` & `#52B788`), and interactive elements that reflect character-building phases (Tamyiz, Murahaqah, Thufulah, Syaikh) and noble virtues (Ihsaan, Sabr, Amanah).

This combination ensures that the user is wowed at first glance by high-contrast panels that feel both incredibly modern and spiritually meaningful.

---

## 2. Typography

Hidup40 uses a custom typography configuration imported via `@fontsource-variable/oxanium`. 

* **Primary Font (Sans)**: `'Oxanium Variable', sans-serif`
* **Heading Font**: Synchronized with the primary sans-serif font for custom block headings and cyberpunk titles.

`Oxanium` is characterized by its wide, hexagonal structure and futuristic, sci-fi-like cuts, making text-heavy simulation pages look exceptionally striking and gamified.

```css
@theme inline {
  --font-sans: 'Oxanium Variable', sans-serif;
  --font-heading: var(--font-sans);
}
```

---

## 3. Geometry & Radius System

A core tenet of this system is **pure geometric rigidity**. To evoke a tactical, board-game card feel and raw cyber-brutalist vibe, all border radii are hard-capped at **0**.

| CSS Variable | Formula / Modifier | Computed Value | Description |
| :--- | :--- | :--- | :--- |
| `--radius` | Base radius | `0` | Completely flat, sharp corners. |
| `--radius-sm` | `calc(var(--radius) * 0.6)` | `0px` | Small elements (badges, indicator dots). |
| `--radius-md` | `calc(var(--radius) * 0.8)` | `0px` | Medium elements (buttons, small panels). |
| `--radius-lg` | `var(--radius)` | `0px` | Main containers (cards, headers). |
| `--radius-xl` | `calc(var(--radius) * 1.4)` | `0px` | Large dialogs / overlays. |
| `--radius-2xl` | `calc(var(--radius) * 1.8)` | `0px` | Section blocks. |

*Note: In components where shadcn components would normally expect smooth rounded corners, Hidup40 applies strict rectangular styling, reinforcing a sturdy, structural feel.*

---

## 4. CSS Color Variables (Tailwind v4 OKLCH System)

Hidup40 leverages Tailwind CSS v4's native support for the high-dynamic-range **OKLCH color space**. OKLCH delivers more uniform perceived lightness and chroma adjustments compared to traditional HSL.

### A. Light Mode Values (`:root`)

| CSS Variable | OKLCH Value | Color Description / Visual Role |
| :--- | :--- | :--- |
| `--background` | `oklch(1 0 0)` | Pure clean white background |
| `--foreground` | `oklch(0.145 0 0)` | Extremely dark charcoal/black |
| `--card` | `oklch(1 0 0)` | High-contrast white card |
| `--card-foreground` | `oklch(0.145 0 0)` | Dark charcoal card text |
| `--popover` | `oklch(1 0 0)` | Crisp white popup overlay panels |
| `--popover-foreground` | `oklch(0.145 0 0)` | Dark popover text |
| `--primary` | `oklch(0.496 0.265 301.924)` | **Vivid Royal Violet / Purple** (Lightness: ~50%, Chroma: 0.265, Hue: ~302°) |
| `--primary-foreground`| `oklch(0.977 0.014 308.299)` | Highly reflective pale violet-white text |
| `--secondary` | `oklch(0.967 0.001 286.375)` | Very soft cool greyish-purple |
| `--secondary-foreground`| `oklch(0.21 0.006 285.885)` | Deep slate purple for muted text |
| `--muted` | `oklch(0.97 0 0)` | Soft neutral grey |
| `--muted-foreground` | `oklch(0.556 0 0)` | Medium neutral slate grey |
| `--accent` | `oklch(0.97 0 0)` | Neutral background highlight |
| `--accent-foreground` | `oklch(0.205 0 0)` | Dark grey accent text |
| `--destructive` | `oklch(0.577 0.245 27.325)` | **Vibrant Crimson Red** (Ujian/Takdir Buruk indicator) |
| `--border` | `oklch(0.922 0 0)` | High-visibility thin grey border |
| `--input` | `oklch(0.922 0 0)` | High-visibility text input border |
| `--ring` | `oklch(0.708 0 0)` | Mid-tone focus ring |

---

### B. Dark Mode Values (`.dark`)

Active by default in the main gameplay simulation interface to project an immersive gaming workspace:

| CSS Variable | OKLCH Value | Color Description / Visual Role |
| :--- | :--- | :--- |
| `--background` | `oklch(0.145 0 0)` | **Deep Carbon Black** (`#0D1F2D` equivalent) |
| `--foreground` | `oklch(0.985 0 0)` | Near-white platinum text |
| `--card` | `oklch(0.205 0 0)` | Deep slate card panels (`#132A3A` equivalent) |
| `--card-foreground` | `oklch(0.985 0 0)` | Platinum text inside cards |
| `--popover` | `oklch(0.205 0 0)` | Sleek slate floating popup containers |
| `--popover-foreground` | `oklch(0.985 0 0)` | Platinum popover text |
| `--primary` | `oklch(0.438 0.218 303.724)` | **Vibrant Deep Amethyst Violet** (Lightness: ~44%, Chroma: 0.218, Hue: ~304°) |
| `--primary-foreground`| `oklch(0.977 0.014 308.299)` | Reflective pale violet-white text |
| `--secondary` | `oklch(0.274 0.006 286.033)` | Slate grey-blue background accent |
| `--secondary-foreground`| `oklch(0.985 0 0)` | Platinum secondary text |
| `--muted` | `oklch(0.269 0 0)` | Dark charcoal base |
| `--muted-foreground` | `oklch(0.708 0 0)` | Pale slate-grey for descriptions |
| `--accent` | `oklch(0.269 0 0)` | Slate highlight |
| `--accent-foreground` | `oklch(0.985 0 0)` | Platinum accent text |
| `--destructive` | `oklch(0.704 0.191 22.216)` | **Deep Rust/Crimson Red** (Fails/Destruction) |
| `--border` | `oklch(1 0 0 / 10%)` | Semi-transparent white border overlay (10% opacity) |
| `--input` | `oklch(1 0 0 / 15%)` | Semi-transparent white input line overlay (15% opacity) |
| `--ring` | `oklch(0.556 0 0)` | Steel grey focus indicator |

---

### C. Custom Premium Theme Accents

Complementing the base shadcn palette are specific hex and OKLCH color codes utilized within the gameplay boards to emphasize state changes and user levels:

*   **🏆 Royal Islamic Gold (`#D4AF37` / `oklch(0.769 0.176 83.18)`)**
    *   **Usage**: Host badge, main game title border, card frames, premium buttons, and status highlight.
    *   **Aesthetic Tone**: Elegance, status, spiritual wealth, and authority.
*   **🌿 Spiritual Emerald Green (`#52B788` & `#1B4332` / `oklch(0.708 0.165 148)`)**
    *   **Usage**: Active user sessions, successful character trait level-ups, positive Islamic narratives, and positive Takdir Baik cards.
    *   **Aesthetic Tone**: Life, growth, faith (Iman), and success.
*   **🌌 Midnight Navy & Slate Blue (`#0D1F2D` & `#132A3A`)**
    *   **Usage**: Deep canvas backgrounds and nested cards that keep the simulation dark and contrasty, preventing eye strain during long gaming sessions.

---

## 5. UI Elements & Layout Guidelines

### A. Strict Border Rules
Interactive containers must feel tangible and click-reactive. 
Every card and container uses an explicit border with sharp colors:
```html
<div className="bg-[#132A3A] border border-[#D4AF37]/20 p-6 shadow-xl relative overflow-hidden">
  ...
</div>
```
Interactive cards toggle interactive highlights (e.g., border glowing emerald or gold) to guide player attention:
```javascript
// Example interactive outline toggle
const borderStyle = isHighlighted 
  ? "border-2 border-[#52B788] shadow-[0_0_15px_rgba(82,183,136,0.25)]" 
  : "border border-[#D4AF37]/15";
```

### B. Shadcn Button Configurations (`button.jsx`)
The custom shadcn button variant has been modified to incorporate these design systems:
1. **Transition Effects**: Micro-interaction translations on active press (`active:translate-y-px`) for tactile weight.
2. **Variants**:
   * `default`: Deep Violet background with pale text.
   * `destructive`: Soft red tinted backplate (`bg-destructive/10`) with vibrant red text (`text-destructive`), transitioning beautifully on hover.
   * `outline`: Adaptive dark-and-light responsive borders.

---

## 6. Verification & Accessibility (a11y)

1. **High Contrast**: White text (`#ECEFF1` or `oklch(0.985 0 0)`) over dark carbon backgrounds (`#0D1F2D` or `#132A3A`) ensures WCAG AAA compliant readability.
2. **Keyboard Navigation**: Buttons are styled with visible outline focuses:
   ```css
   focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50
   ```
3. **Cursor Prompts**: Interactive buttons are configured to explicitly display pointer states:
   ```css
   button:not(:disabled), [role="button"]:not(:disabled) {
     cursor: pointer;
   }
   ```

---
*Created dynamically for Hidup40. May this design system bring blessings and professional success to the project!*
