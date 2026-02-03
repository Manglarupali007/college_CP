# 🎨 Visual Guide & UI/UX Reference

## Color Scheme

### Primary Colors
```
Primary Purple:    #4f46e5  (Main brand color)
Primary Dark:      #4338ca  (Hover state)
Primary Light:     #6366f1  (Accents)
```

### Status Colors
```
Success Green:     #10b981  (Resolved, completed)
Warning Amber:     #f59e0b  (In Progress)
Danger Red:        #ef4444  (Open, urgent)
Info Blue:         #0ea5e9  (Information)
```

### Neutral Colors
```
Gray-50:  #f9fafb  (Lightest background)
Gray-100: #f3f4f6  (Light background)
Gray-200: #e5e7eb  (Light border)
Gray-300: #d1d5db  (Medium border)
Gray-400: #9ca3af  (Light text)
Gray-500: #6b7280  (Medium text)
Gray-600: #4b5563  (Dark text)
Gray-700: #374151  (Darker text)
Gray-800: #1f2937  (Text)
Gray-900: #111827  (Darkest)
```

---

## Typography Scale

```
Display:    28px  Bold    (Page titles)
Heading 1:  24px  Bold    (Section titles)
Heading 2:  20px  SemiBold (Card titles)
Heading 3:  18px  SemiBold (Subtitles)
Body:       16px  Regular  (Normal text)
Small:      14px  Regular  (Secondary text)
Tiny:       12px  Regular  (Labels, captions)
```

---

## Spacing Scale

```
xs:  4px   - Tiny gaps
sm:  8px   - Small gaps
md:  12px  - Medium gaps
lg:  16px  - Large gaps
xl:  20px  - Extra large gaps
2xl: 24px  - Double extra large
```

---

## Component States

### Buttons
```
Primary Button:
  Default:  #4f46e5 background, white text
  Hover:    #4338ca background, shadow
  Active:   Scale 0.98
  Disabled: 60% opacity

Secondary Button:
  Default:  #f3f4f6 background, gray text
  Hover:    #e5e7eb background

Danger Button:
  Default:  #ef4444 background, white text
  Hover:    #dc2626 background
```

### Input Fields
```
Default:    Gray border (#d1d5db)
Focused:    Purple border (#4f46e5), light purple shadow
Error:      Red border (#ef4444), light red background
Disabled:   Gray background, gray text
```

### Badges
```
Success:    #f0fdf4 background, #166534 text
Danger:     #fef2f2 background, #991b1b text
Warning:    #fffbeb background, #92400e text
Info:       #f0f9ff background, #0c4a6e text
Primary:    #eff6ff background, #1e40af text
```

---

## Layout Patterns

### Desktop Layout (1200px+)
```
┌─────────────────────────────────────────┐
│           Navigation Bar (60px)         │
├─────────────────────────────────────────┤
│                                         │
│  Dashboard Content (Full width)         │
│                                         │
│  - 4 column stat grid                   │
│  - Filter tabs                          │
│  - 3 column ticket grid                 │
│                                         │
│                                         │
└─────────────────────────────────────────┘
```

### Tablet Layout (768px - 1200px)
```
┌──────────────────────────────┐
│   Navigation Bar (60px)      │
├──────────────────────────────┤
│  Dashboard Content           │
│                              │
│  - 2 column stat grid        │
│  - Filter tabs               │
│  - 2 column ticket grid      │
│                              │
└──────────────────────────────┘
```

### Mobile Layout (< 768px)
```
┌─────────────────┐
│  Mobile Nav     │
├─────────────────┤
│ Dashboard       │
│ Content         │
│                 │
│ Full width      │
│ Single column   │
│ layout          │
│                 │
│                 │
└─────────────────┘
```

---

## Component Visual Reference

### Card Component
```
┌──────────────────────────────┐
│  Card Header                 │
├──────────────────────────────┤
│                              │
│  Card Content                │
│  - Padding: 20px             │
│  - Border radius: 8px        │
│  - Box shadow                │
│                              │
└──────────────────────────────┘
```

### Stat Card
```
┌──────────────────┐
│                  │
│      42          │ (font-size: 32px)
│                  │
│  Total Tickets   │ (font-size: 13px)
│                  │
│  ▄▄▄▄▄▄▄▄▄▄      │ (Left border highlight)
└──────────────────┘
```

### Ticket Card
```
┌──────────────────────────────┐
│ Title              [HIGH]     │ (Priority badge)
│ ────────────────────────────  │
│ Short description preview     │ (2 lines max)
│ ────────────────────────────  │
│ Category | [Open] Status      │
│ ────────────────────────────  │
│ Feb 3, 2026        [View]     │
└──────────────────────────────┘
```

### Status Badge
```
[OPEN]        - Red background
[IN PROGRESS] - Amber background
[RESOLVED]    - Green background

Padding: 4px 12px
Border radius: 20px
Font size: 12px
Font weight: 500
```

### Form Group
```
Label Text
──────────────────────────────────
│ Input field or select          │
──────────────────────────────────
Error message (if any)
```

### Navbar
```
┌──────────────────────────────────────────────┐
│ 🎓 Logo   Welcome User   [STUDENT]  👤 Menu │
├──────────────────────────────────────────────┤
│                                              │
```

---

## Interactive Elements

### Button Variants

**Primary Button**
```
Default:  [BUTTON] (Purple)
Hover:    [BUTTON] (Darker Purple + Shadow)
Click:    [BUTTON] (Scaled down)
Loading:  [Loading...] (Disabled state)
```

**Secondary Button**
```
Default:  [BUTTON] (Light Gray)
Hover:    [BUTTON] (Medium Gray)
```

**Danger Button**
```
Default:  [BUTTON] (Red)
Hover:    [BUTTON] (Dark Red)
```

### Links
```
Default:  Blue (#4f46e5) underline
Hover:    Dark blue (#4338ca) underline
```

---

## Animation Effects

### Transitions
- Smooth duration: 0.3s
- Easing: ease
- Properties: all

### Hover Effects
- Box shadow increase
- Color change
- Scale adjustment (0.98)

### Loading Spinner
```
  ╔═══╗
  ║   ║  Spinning border
  ║   ║  Animation: 0.8s
  ║   ║  Color: Primary purple
  ╚═══╝
```

### Fade-in Animation
```
Start:  Opacity 0%
End:    Opacity 100%
Duration: 0.3s
```

---

## Responsive Grid Examples

### Stats Grid
```
Desktop:   4 columns
Tablet:    2 columns
Mobile:    1 column
Min width: 200px per item
Gap:       20px
```

### Ticket Grid
```
Desktop:   3 columns
Tablet:    2 columns
Mobile:    1 column
Min width: 280px per item
Gap:       20px
```

### Dashboard Grid
```
Desktop:   2 columns (350px + 1fr)
Tablet:    1 column
Mobile:    1 column (stacked)
```

---

## Error & Success States

### Error Alert
```
┌─────────────────────────────────────┐
│ ⚠️ Error message here               │
└─────────────────────────────────────┘
Background: #fef2f2
Border: #fca5a5
Text: #991b1b
```

### Success Alert
```
┌─────────────────────────────────────┐
│ ✓ Success message here              │
└─────────────────────────────────────┘
Background: #f0fdf4
Border: #86efac
Text: #166534
```

### Warning Alert
```
┌─────────────────────────────────────┐
│ ⚠️ Warning message here             │
└─────────────────────────────────────┘
Background: #fffbeb
Border: #fcd34d
Text: #92400e
```

### Info Alert
```
┌─────────────────────────────────────┐
│ ℹ️ Info message here                │
└─────────────────────────────────────┘
Background: #f0f9ff
Border: #bae6fd
Text: #0c4a6e
```

---

## Form Validation Visual

### Valid Input
```
├─ Field Label
├─ ┌──────────────────────┐
│ │ Input value here   ✓ │
│ └──────────────────────┘
│ Gray border
```

### Invalid Input
```
├─ Field Label
├─ ┌──────────────────────┐
│ │ Input value here   ✗ │
│ └──────────────────────┘
│ Red border, light red background
├─ ⚠️ Error message in red
```

---

## Modal/Dialog

```
┌─────────────────────────────────────┐
│ Modal Title                      × │
├─────────────────────────────────────┤
│                                     │
│  Modal Content                      │
│  - Form or information              │
│                                     │
│  [Cancel]  [Confirm]                │
│                                     │
└─────────────────────────────────────┘

Background: Overlay with 50% opacity
Box shadow: 0 20px 25px rgba(0,0,0,0.15)
```

---

## Empty State

```
┌─────────────────────────────┐
│                             │
│          📭                 │
│                             │
│  No tickets found           │
│                             │
│  [Create your first ticket] │
│                             │
└─────────────────────────────┘
```

---

## Loading State

```
┌─────────────────────────────┐
│                             │
│      ⟳ Loading...           │
│      (Spinner)              │
│                             │
│  Centered, semi-transparent │
│                             │
└─────────────────────────────┘
```

---

## Dropdown Menu

```
┌─────────────────┐
│ User: John Doe  │  (Button)
└─────────────────┘
         │
         ▼
    ┌─────────────┐
    │ john@co.com │
    ├─────────────┤
    │ 👤 Profile  │
    │ 🚪 Logout   │
    └─────────────┘

Slide down animation
Box shadow: 0 4px 12px rgba(0,0,0,0.15)
```

---

## Accessibility Highlights

✅ High contrast colors
✅ Large touch targets (min 44px)
✅ Clear focus states
✅ Semantic HTML
✅ ARIA labels ready
✅ Keyboard navigation
✅ Color + symbols (not just color)

---

## Responsive Breakpoints

```
Mobile First:
  Base styles for mobile

Tablet (768px):
  @media (min-width: 768px)
  2 column layouts
  Slightly larger padding

Desktop (1200px):
  @media (min-width: 1200px)
  Full layouts
  Multiple columns
  Side panels
```

---

## Print Friendly

```
@media print {
  Hide navigation
  Hide buttons
  Single column layout
  Black on white colors
  Full width content
}
```

---

## Dark Mode Ready

CSS structure supports dark mode:

```css
@media (prefers-color-scheme: dark) {
  :root {
    /* Dark theme variables */
  }
}
```

---

## Performance Optimizations

✅ CSS Variables instead of repeated values
✅ Single CSS file per component
✅ Utility classes instead of unique styles
✅ Hardware-accelerated animations
✅ Minimal use of shadows
✅ Optimized media queries

---

## UI Test Checklist

- [ ] All colors display correctly
- [ ] All fonts render properly
- [ ] Buttons respond to clicks
- [ ] Forms accept input
- [ ] Responsive design works
- [ ] Animations are smooth
- [ ] No layout shift on load
- [ ] Touch targets are large enough
- [ ] Contrast ratio is sufficient
- [ ] Loading states appear

---

**Visual design complete and production-ready! 🎨✨**
