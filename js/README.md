# JavaScript Documentation - El Naufragio

## Overview

The JavaScript functionality for El Naufragio is organized into modular components for better maintainability and extensibility.

---

## Files Structure

### 1. **tabs-menu.js** - Tab & Menu Management
Core functionality for interactive tabs and mobile menu.

#### TabManager
Handles menu tab switching between Desayunos, Comidas, and Bar sections.

**Methods:**
- `init()` - Initialize tab listeners and keyboard navigation
- `switchTab(id, btn)` - Switch to a specific tab
- `setupTabListeners()` - Attach click handlers to tabs
- `setupKeyboardNav()` - Enable arrow key navigation between tabs

**Features:**
- ✅ Tab switching with smooth animations
- ✅ Keyboard navigation (Arrow Left/Right)
- ✅ ARIA accessibility attributes
- ✅ Automatic reveal element animation on tab switch

**Usage:**
```html
<!-- HTML Structure -->
<div class="menu-tabs" role="tablist">
  <button class="tab active" data-tab="des" role="tab">Desayunos</button>
  <button class="tab" data-tab="com" role="tab">Comidas</button>
  <button class="tab" data-tab="bar" role="tab">Bar</button>
</div>

<div class="menu-panel active" id="panel-des" role="tabpanel">
  <!-- Content -->
</div>
```

#### MobileMenu
Manages the hamburger menu and mobile navigation.

**Methods:**
- `init()` - Set up event listeners
- `toggle()` - Toggle menu open/close
- `open()` - Open mobile menu
- `close()` - Close mobile menu

**Features:**
- ✅ Hamburger animation
- ✅ Close on escape key
- ✅ Close when clicking outside menu
- ✅ Close when clicking a menu link
- ✅ Prevent body scroll when menu is open
- ✅ ARIA accessibility attributes

**Usage:**
```html
<div class="hamburger" id="ham" onclick="toggleMenu()">
  <span></span><span></span><span></span>
</div>
```

#### SmoothScroll
Handles smooth scrolling for internal anchor links.

**Features:**
- ✅ Smooth scroll animation
- ✅ Auto-closes mobile menu on navigation
- ✅ Works with all `a[href^="#"]` links

---

### 2. **utils.js** - Utilities & Animations
Additional utilities for animations, form handling, and UI interactions.

#### RevealOnScroll
Animates elements when they scroll into view.

**Methods:**
- `init()` - Initialize intersection observer
- `animateCounter(el)` - Animate number counters

**Features:**
- ✅ Fade-in animations on scroll
- ✅ Counter animation for statistics
- ✅ Intersection Observer API

#### Toast Notification System
Enhanced notification system for feedback messages.

**Methods:**
```javascript
Toast.show(message, type, duration)
Toast.success(message)
Toast.error(message)
Toast.warning(message)
Toast.info(message)
```

**Usage:**
```javascript
// Show different types of notifications
Toast.success('Order placed successfully!');
Toast.error('Please fill in all required fields');
Toast.warning('This action cannot be undone');
Toast.info('Loading...');

// Custom duration (milliseconds)
Toast.show('Custom message', 'success', 6000);
```

#### FormValidator
Validates form fields and provides user feedback.

**Methods:**
- `init()` - Set up form validation
- `validateForm(form)` - Validate all required fields
- `clearForm(form)` - Clear form inputs

**Features:**
- ✅ Required field validation
- ✅ Visual feedback (red border on error)
- ✅ ARIA invalid attribute
- ✅ Prevent form submission if invalid

#### ScrollEffects
Manages scroll-based UI effects.

**Features:**
- ✅ Navigation bar scroll detection
- ✅ Smooth scroll hint animation
- ✅ Performance optimized with passive listeners

#### CustomCursor
Custom cursor animation for desktop users.

**Features:**
- ✅ Custom cursor dot
- ✅ Animated cursor ring
- ✅ Ring enlarges on interactive elements
- ✅ Desktop-only (checks pointer capability)

#### ParticleAnimation
Generates animated particles in hero section.

**Features:**
- ✅ Randomized particle creation
- ✅ Floating animation with easing
- ✅ Random colors (cyan and burnt)

---

## Global Functions (Backward Compatibility)

The scripts export global functions for use in `onclick` handlers:

```javascript
// Tabs
window.switchTab(id, btn)  // Switch menu tab
window.toggleMenu()        // Toggle mobile menu
window.closeMobile()       // Close mobile menu

// Toast notifications
window.showToast(message, isError)  // Show toast notification
window.Toast                        // Access Toast object
```

---

## HTML Integration

### Required Elements

Your HTML should include these elements for full functionality:

```html
<!-- Mobile Menu -->
<div class="hamburger" id="ham" onclick="toggleMenu()">
  <span></span><span></span><span></span>
</div>
<div class="mobile-menu" id="mobileMenu">
  <!-- Menu links -->
</div>

<!-- Menu Tabs -->
<div class="menu-tabs" role="tablist">
  <button class="tab active" data-tab="des" onclick="switchTab('des',this)">
    Desayunos
  </button>
  <!-- More tabs -->
</div>

<!-- Menu Panels -->
<div class="menu-panel active" id="panel-des">
  <!-- Content -->
</div>

<!-- Toast Container -->
<div id="toast-container"></div>

<!-- Custom Cursor (Optional) -->
<div id="cur" class="cursor"></div>
<div id="curRing" class="cursor-ring"></div>

<!-- Particles Container (Optional) -->
<div id="particles" class="particles"></div>
```

### CSS Classes

- `.tab` - Menu tab button
- `.tab.active` - Active tab state
- `.menu-panel` - Menu content panel
- `.menu-panel.active` - Active panel
- `.mobile-menu` - Mobile menu container
- `.mobile-menu.open` - Opened mobile menu
- `.reveal`, `.reveal-l`, `.reveal-r` - Elements with scroll reveal animation
- `.reveal.visible` - Revealed element state
- `.toast` - Toast notification
- `.toast.show` - Visible toast
- `.toast-error` - Error toast variant

---

## Keyboard Navigation

| Key | Action |
|-----|--------|
| Arrow Left | Previous menu tab |
| Arrow Right | Next menu tab |
| Escape | Close mobile menu |
| Enter | Activate links/buttons |

---

## Accessibility Features

✅ **ARIA Attributes:**
- `role="tab"` - Tab buttons
- `role="tabpanel"` - Tab content
- `role="tablist"` - Tab container
- `aria-selected` - Current tab state
- `aria-controls` - Tab-panel relationship
- `aria-expanded` - Menu expand state
- `aria-invalid` - Form validation error
- `aria-live="polite"` - Toast notifications
- `aria-label` - Hamburger menu label

✅ **Semantic HTML:**
- Proper heading hierarchy
- Label associations
- Native button elements
- Link functionality

---

## Customization

### Change Tab Animation Duration
Edit in CSS (naufragio_landing_4.0.html):
```css
.menu-panel {
  animation: fadePanel 0.5s ease-in-out; /* Change 0.5s */
}
```

### Modify Toast Notifications
Edit in utils.js:
```javascript
Toast.success(message, 5000); // Change duration to 5 seconds
```

### Add More Tabs
1. Add new button in HTML:
```html
<button class="tab" data-tab="new" onclick="switchTab('new',this)">
  Nuevo
</button>
```

2. Add corresponding panel:
```html
<div class="menu-panel" id="panel-new">
  <!-- Content -->
</div>
```

### Customize Toast Styles
Edit CSS in naufragio_landing_4.0.html:
```css
.toast {
  background: /* your color */;
  /* other styles */
}
```

---

## Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers

**Features requiring modern APIs:**
- Intersection Observer (scroll animations)
- RequestAnimationFrame (smooth animations)
- CSS Grid/Flexbox

---

## Performance Notes

- **Lazy Loading:** DOM elements only created on first use
- **Passive Event Listeners:** Scroll events use passive mode
- **RequestAnimationFrame:** Smooth 60fps animations
- **Debouncing:** Scroll effects optimized
- **Memory:** Proper cleanup on menu close

---

## Troubleshooting

### Tabs not switching
- Ensure `data-tab` attribute matches panel ID
- Check browser console for errors
- Verify `switchTab()` function is accessible

### Mobile menu not closing
- Check if body overflow is being reset
- Verify close event listeners are attached
- Clear browser cache

### Toast notifications not appearing
- Ensure `#toast-container` exists in HTML
- Check CSS for `.toast` styling
- Verify Toast.js is loaded

### Custom cursor not showing
- Only works on desktop (pointer:fine)
- Ensure `#cur` and `#curRing` elements exist
- Check CSS cursor properties aren't overridden

---

## Support

For issues or enhancements, review the inline comments in each JS file.
