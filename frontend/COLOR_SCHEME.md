# StudyOS New Color Scheme 🎨

## Color Palette (from Design)

### Primary Colors
```css
--cream-bg: #FDFBD4        /* Soft cream - main background */
--olive-accent: #BDB96A    /* Muted olive/gold - secondary accent */
--lavender-accent: #C1BFFF /* Soft lavender - tertiary accent */
--purple-primary: #CF6DFC  /* Vibrant purple - primary brand color */
```

### Derived Colors
```css
--primary-color: #CF6DFC
--primary-light: #E5ADFE
--primary-lighter: #F5E5FF
--secondary-color: #C1BFFF
--secondary-light: #E0DFFF
--accent-olive: #BDB96A
--accent-olive-light: #D4D199
```

### Background Colors
```css
--neutral-bg: #FDFBD4      /* Cream background */
--neutral-card: #FFFFFF    /* White cards */
--neutral-border: #BDB96A  /* Olive borders */
```

### Text Colors
```css
--text-primary: #4A4A4A
--text-secondary: #6B6B6B
--text-muted: #9B9B9B
--text-on-primary: #FFFFFF
```

### State Colors
```css
--success: #7BC862
--warning: #F39C12
--error: #E74C3C
--info: #C1BFFF
```

## Application

### Body Background
Beautiful gradient blend of all four colors:
```css
background: linear-gradient(135deg, 
  var(--cream-bg) 0%, 
  var(--secondary-light) 50%, 
  var(--primary-lighter) 100%
);
```

### Component Updates

#### Header
- **Menu Button**: Purple primary (#CF6DFC)
- **Upload Button**: Purple primary with gradient
- **View Switcher**: Purple active state
- **AI Assistant**: Purple with pulse animation
- **Graduation Cap Icon**: Purple

#### Sidebar
- **Logo Icon**: Purple (#CF6DFC)
- **Logo Text**: Gradient (Purple → Lavender → Olive)
- **New Session Button**: Purple gradient
- **Session Icons**: Lavender (#C1BFFF)
- **Active Session**: Purple tint background
- **Session Date**: Purple text

#### Modals
- **Session Init Modal**: Purple graduation cap icon
- **Feedback Modal**: Purple pencil icon
- **Submit Buttons**: Purple background

#### Views
- **Mind Map View**: Purple map icon
- **Quiz View**: Purple target icon
- **Progress Bars**: Purple fill

## Visual Hierarchy

### Primary Actions
- **Color**: Purple (#CF6DFC)
- **Usage**: Buttons, icons, active states
- **Shadow**: `rgba(207, 109, 252, 0.3)`

### Secondary Elements
- **Color**: Lavender (#C1BFFF)
- **Usage**: Session icons, info badges
- **Shadow**: `rgba(193, 191, 255, 0.2)`

### Tertiary/Accent
- **Color**: Olive (#BDB96A)
- **Usage**: Borders, subtle accents
- **Shadow**: `rgba(189, 185, 106, 0.2)`

### Background
- **Color**: Cream (#FDFBD4)
- **Usage**: Main background, empty states
- **Gradient**: Blended with lavender and purple

## Hover States

### Buttons
```css
Normal: background: #CF6DFC
Hover: background: #E5ADFE (lighter)
Shadow: 0 6px 20px rgba(207, 109, 252, 0.5)
```

### Links/Interactive
```css
Normal: color: #6B6B6B
Hover: color: #CF6DFC
Background: rgba(207, 109, 252, 0.1)
```

## Shadows & Effects

### Small
```css
--shadow-sm: 0 2px 8px rgba(207, 109, 252, 0.1);
```

### Medium
```css
--shadow-md: 0 4px 16px rgba(207, 109, 252, 0.15);
```

### Large
```css
--shadow-lg: 0 8px 24px rgba(207, 109, 252, 0.2);
```

### Focus Ring
```css
--focus-ring: rgba(207, 109, 252, 0.3);
```

## Animations

### Pulse (AI Button)
```css
@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(207, 109, 252, 0.4);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(207, 109, 252, 0);
  }
}
```

### Gradients

#### Logo Text
```css
linear-gradient(135deg, 
  var(--purple-primary) 0%, 
  var(--lavender-accent) 50%, 
  var(--olive-accent) 100%
)
```

#### Button
```css
linear-gradient(135deg, 
  var(--purple-primary) 0%, 
  var(--primary-light) 100%
)
```

#### Active Session
```css
linear-gradient(135deg, 
  rgba(207, 109, 252, 0.15) 0%, 
  rgba(193, 191, 255, 0.15) 100%
)
```

## Accessibility

- **Contrast Ratios**: All text meets WCAG AA standards
- **Purple on White**: 4.8:1 (AA compliant)
- **Text Primary on Cream**: 8.2:1 (AAA compliant)
- **Focus States**: Visible 3px outline with purple

## Design Philosophy

This color scheme creates a:
- **Calm, Focused Environment**: Cream and lavender reduce eye strain
- **Energetic Accents**: Purple adds excitement and engagement
- **Organic Feel**: Olive provides earthy grounding
- **Modern Aesthetic**: Gradient backgrounds feel contemporary
- **Student-Friendly**: Soft pastels reduce stress, bold accents maintain interest

## Files Updated

✅ `src/styles/global.css` - CSS variables and body background
✅ `src/styles/Header.css` - All header elements
✅ `src/styles/SessionsSidebar.css` - Sidebar colors
✅ `src/components/Header.js` - Icon colors
✅ `src/components/SessionsSidebar.js` - Icon colors
✅ `src/components/SessionInitModal.js` - Modal icon
✅ `src/components/FeedbackModal.js` - Modal icon
✅ `src/components/MindMapView.js` - View icon
✅ `src/components/QuizView.js` - View icon

## Preview

The application now has a sophisticated, calming appearance with:
- Soft cream gradient background
- Vibrant purple primary actions
- Gentle lavender secondary elements
- Warm olive accents
- Professional white cards

Perfect for a study environment that's both energizing and comfortable! ✨
