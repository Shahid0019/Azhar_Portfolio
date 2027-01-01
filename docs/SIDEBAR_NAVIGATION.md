# Sidebar Navigation System

## Overview

The application now features a modern, responsive sidebar navigation system that provides consistent navigation across all pages. The sidebar is available on both public portfolio pages and admin dashboard pages with context-appropriate menu items.

## Architecture

### Sidebar Component

Location: `components/common/sidebar.tsx`

The `Sidebar` component is a reusable navigation component that:
- Accepts an `isAdmin` prop to determine which menu items to display
- Shows responsive behavior (full width on desktop, collapsible on mobile)
- Highlights the currently active route
- Includes smooth animations and transitions

#### Key Features

1. **Logo Section**
   - Shows "Cinema Visuals" on public pages
   - Shows "Admin" on admin pages
   - Clickable to navigate to home/dashboard

2. **Navigation Menu**
   - Public pages: Home, Projects, Gallery, Contact
   - Admin pages: Dashboard, Projects, Categories, Inquiries, Photos
   - Active state highlighting with golden accent color
   - Smooth hover effects

3. **Mobile Responsiveness**
   - Fixed sidebar on desktop
   - Collapsible hamburger menu on mobile
   - Backdrop overlay when menu is open
   - Smooth slide-in/out animations

4. **Icons**
   - Inline SVG icons for all menu items
   - Consistent iconography
   - Opacity changes on active/inactive states

### Layout Wrappers

#### MainLayoutWrapper

Location: `components/common/main-layout-wrapper.tsx`

Wraps the public portfolio pages with the sidebar navigation.

**Usage:**
```tsx
import { MainLayoutWrapper } from '@/components/common/main-layout-wrapper';

export default function Home() {
  return (
    <MainLayoutWrapper>
      {/* Your page content */}
    </MainLayoutWrapper>
  );
}
```

#### AdminLayoutWrapperNew

Location: `components/common/admin-layout-wrapper.tsx`

Wraps admin pages with:
- Sidebar navigation (admin version)
- Top bar with logout button
- Authentication handling

**Usage:**
```tsx
import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';

export default function AdminPage() {
  return (
    <AdminLayoutWrapperNew>
      {/* Your admin page content */}
    </AdminLayoutWrapperNew>
  );
}
```

## Design System

### Colors

- **Background**: `#0f0f0f` / `#0d0d0d` (dark)
- **Borders**: `#1a1a1a` / `#1f1f1f`
- **Text Primary**: `#f0f0ee`
- **Text Secondary**: `#888` / `#666`
- **Active/Accent**: `#e8a020` (golden)

### Typography

- **Font**: System font stack for readability
- **Sizes**: Consistent with app design
- **Weights**: Light (300) for headings, Regular (400) for body

### Spacing

- Sidebar width: `16rem` (w-64)
- Padding: Consistent 6px/24px units
- Gaps: Consistent spacing between items

## Usage Examples

### Public Page with Sidebar

```tsx
'use client';

import { MainLayoutWrapper } from '@/components/common/main-layout-wrapper';
import { Hero } from '@/components/hero';
import { Projects } from '@/components/projects';

export default function Home() {
  return (
    <MainLayoutWrapper>
      <div className="bg-background text-foreground overflow-x-hidden">
        <Hero />
        <Projects />
      </div>
    </MainLayoutWrapper>
  );
}
```

### Admin Page with Sidebar

```tsx
'use client';

import { AdminLayoutWrapperNew } from '@/components/common/admin-layout-wrapper';
import { Button } from '@/components/ui/button';

export default function AdminPage() {
  return (
    <AdminLayoutWrapperNew>
      <div className="min-h-screen bg-background">
        <div className="p-8">
          {/* Your content */}
        </div>
      </div>
    </AdminLayoutWrapperNew>
  );
}
```

## Mobile Behavior

On mobile devices:

1. **Menu Toggle**
   - Hamburger button appears in top-left
   - Click to open/close sidebar
   - Backdrop overlay prevents interactions with page content

2. **Navigation**
   - Tap an item to navigate
   - Menu automatically closes after navigation
   - Sidebar slides smoothly in/out

3. **Layout**
   - Content takes full width
   - Sidebar overlays content on mobile
   - No horizontal scroll

## Customization

### Adding New Menu Items

Edit the `navItems` array in `sidebar.tsx`:

```tsx
const publicNavItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/', icon: <SidebarIcons.Home />, section: 'main' },
  // Add new item:
  { id: 'about', label: 'About', href: '/#about', icon: <SidebarIcons.Info />, section: 'main' },
];
```

### Creating Custom Icons

Add new icon components in the `SidebarIcons` object:

```tsx
const SidebarIcons = {
  NewIcon: () => (
    <svg width="20" height="20" viewBox="...">
      {/* SVG content */}
    </svg>
  ),
};
```

### Theme Customization

Modify colors in the component classes:

- Active state color: `from-[#e8a020]/20` (golden accent)
- Background: `bg-[#0f0f0f]` (dark)
- Border: `border-[#1a1a1a]` (subtle)

## Accessibility

### Features

- Semantic HTML with proper link elements
- ARIA-friendly navigation structure
- Keyboard navigation support
- Clear visual focus states
- Sufficient color contrast (WCAG AA)

### Best Practices

- Use meaningful labels
- Keep menu items concise
- Provide clear active states
- Ensure touch targets are large enough

## Performance

- Sidebar is client-side rendered (`'use client'`)
- Icons are inline SVG (no external requests)
- Minimal JavaScript for animations
- CSS transitions for smooth effects
- Mobile menu uses efficient CSS-based toggle

## Browser Support

- Modern browsers with CSS Flexbox
- Mobile browsers (iOS Safari, Chrome)
- Desktop browsers (Chrome, Firefox, Safari, Edge)

## Future Enhancements

Potential improvements:

1. **Collapsible Sidebar** - Minimize to icons on desktop
2. **Search** - Quick navigation search
3. **Favorites** - Bookmark frequently used pages
4. **Nested Items** - Dropdown submenus
5. **Custom Icons** - Upload custom navigation icons
6. **Animations** - More elaborate transitions

## Migration Guide

If updating existing pages to use the new sidebar:

1. Import the layout wrapper at the top of your page component
2. Wrap your entire page content with the wrapper
3. Ensure the page uses `'use client'` directive
4. Remove any redundant header/navigation components
5. Test on mobile and desktop

Example migration:

```tsx
// Before
export default function Page() {
  return (
    <div>
      <Header />
      {/* content */}
    </div>
  );
}

// After
import { MainLayoutWrapper } from '@/components/common/main-layout-wrapper';

export default function Page() {
  return (
    <MainLayoutWrapper>
      <div>
        {/* content - Header no longer needed */}
      </div>
    </MainLayoutWrapper>
  );
}
```

## Troubleshooting

### Sidebar Not Appearing

- Ensure layout wrapper is properly imported
- Check if component is wrapped with `'use client'`
- Verify sidebar component path is correct

### Navigation Items Not Highlighting

- Check pathname matching logic
- Ensure `href` values are correct
- Verify `isAdmin` prop is set correctly

### Mobile Menu Not Working

- Check for JavaScript errors in console
- Verify Tailwind CSS is properly configured
- Ensure viewport meta tag is present

## Support

For issues or questions about the sidebar navigation:

1. Check this documentation
2. Review component source code
3. Check console for errors
4. Test in different browsers
