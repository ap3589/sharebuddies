# Sharebuddies Design Guidelines

## Design Approach: Accessibility-First Learning Experience
**Selected Approach:** Custom design optimized for neurodiverse learners, drawing inspiration from educational apps like Duolingo and Khan Academy Kids, with emphasis on clarity, warmth, and cognitive ease.

**Core Principles:**
- Maximum readability and visual clarity
- Calming, non-distracting aesthetics
- Clear visual hierarchy and predictable patterns
- Gentle, encouraging interaction design

---

## Typography

**Font Selection:**
- Primary: 'Poppins' or 'Nunito' (rounded, friendly, highly legible)
- Weights: 400 (regular), 600 (semibold), 700 (bold)

**Type Scale:**
- Hero heading: text-4xl md:text-5xl (Sharebuddies title)
- Tagline: text-lg md:text-xl
- Screen titles: text-2xl md:text-3xl
- Message bubbles: text-base md:text-lg (16-18px minimum for accessibility)
- Button text: text-base font-semibold
- Navigation: text-sm font-medium

---

## Layout System

**Spacing Primitives:** Use Tailwind units: 2, 4, 6, 8, 12, 16, 20
- Component padding: p-6 md:p-8
- Section spacing: space-y-8 md:space-y-12
- Message gaps: space-y-4
- Button spacing: px-8 py-4

**Container Strategy:**
- Max width: max-w-4xl (optimal reading width for chat)
- Centered layouts: mx-auto
- Safe mobile margins: px-4 md:px-6

---

## Color System (Pastels & Warmth)

**Background:** Soft pastel gradient (cream/peach to light lavender)
**Cards:** White with subtle shadow (shadow-md), rounded-2xl
**Student messages:** Pastel blue background (right-aligned)
**Buddy messages:** Pastel yellow/peach background (left-aligned)
**Buttons:** Bright, encouraging colors (coral/teal) with rounded-full
**Progress indicators:** Soft green for completion

---

## Component Library

### Home Screen
- Centered vertical layout with generous spacing
- Large "Sharebuddies" heading with playful styling
- Tagline: "Empowering neurodiverse learners through play & reflection" in subdued text
- Prominent "Start Story" button (large, rounded-full, shadow-lg)
- Buddy avatar positioned near title (100-120px size)

### Chat Screen
- Fixed header with story title
- Chat container: scrollable area with padding
- Message bubbles: max-w-xs md:max-w-sm, rounded-3xl, p-4
- Student (right): ml-auto, blue pastel bg
- Buddy (left): mr-auto, yellow pastel bg, includes small avatar
- Messages appear sequentially with subtle fade-in
- Navigation: fixed bottom bar with "Home" and "Next" buttons

### Reflection Screen
- Card-based layout with rounded-2xl container
- Section 1: "How did you feel?" with 5-6 large emoji buttons (text-4xl, hover:scale-110)
- Section 2: "Would you try this?" with Yes/No/Maybe buttons (full-width on mobile, inline on desktop)
- Generous spacing between sections (space-y-8)
- Submit button prominent at bottom

### Progress Page
- Header with total count (large number display)
- List of completed stories with checkmarks
- Each story: card with rounded-xl, title, completion date, emoji response
- Reset button: outline style, positioned at bottom, requires confirmation

---

## Images

**Buddy Avatar:**
- Friendly robot or cartoon animal (kawaii style)
- Size: 80-100px on home, 40px in chat bubbles
- Placement: Next to title on home screen, left of buddy messages in chat
- Style: Colorful, approachable, non-threatening

**No hero image required** - focus on clean, uncluttered interface

---

## Navigation

**Fixed Bottom Bar (mobile-friendly):**
- Sticky bottom navigation on all screens except Home
- Buttons: rounded-full, equal width, spaced evenly
- Clear icons or text labels
- Active state: filled background, inactive: outline

**Top Navigation:**
- Minimal header with app name/logo
- Progress link in top-right corner

---

## Accessibility Features

- Minimum touch target: 44x44px for all interactive elements
- High contrast ratios for all text (WCAG AAA where possible)
- Clear focus states: ring-4 ring-blue-300
- No time-limited interactions
- Message delay: 800-1200ms (not too fast, not too slow)
- Large, clear emoji choices (no ambiguous symbols)
- Persistent visual feedback on selections

---

## Animation Strategy

**Minimal, Purposeful Animations:**
- Message appearance: fade-in with slight slide (200-300ms)
- Button hover: subtle scale (1.05) and shadow increase
- Emoji selection: scale bounce effect
- Transitions: smooth, 200-300ms duration
- NO distracting background animations or parallax

---

## Responsive Behavior

- Mobile-first approach
- Single column on mobile, optimal spacing on desktop
- Chat bubbles: narrower on mobile (max-w-xs), wider on desktop (max-w-sm)
- Navigation: bottom bar on mobile, optional top bar on desktop
- Touch-friendly sizing throughout