# Design Guidelines: Argus Skoleavis

## Design Approach
**Reference-Based Approach** inspired by modern digital publications (Medium, The Verge, Norwegian news sites like NRK) with clean, readable layouts optimized for content consumption and easy article management.

## Core Design Principles
- **Editorial Focus**: Content-first design that prioritizes readability and article discovery
- **Youthful Professionalism**: Modern, clean aesthetic suitable for a school environment
- **Efficient Management**: Intuitive admin interface for student journalists

## Color Palette

### Light Mode
- **Primary**: 215 85% 45% (Editorial Blue - trustworthy, academic)
- **Secondary**: 215 75% 35% (Darker blue for depth)
- **Accent**: 25 90% 55% (Warm orange for CTAs and highlights)
- **Background**: 0 0% 98% (Soft white)
- **Surface**: 0 0% 100% (Pure white for cards)
- **Text Primary**: 215 25% 15% (Near black with blue tint)
- **Text Secondary**: 215 15% 45% (Muted for metadata)

### Dark Mode
- **Primary**: 215 80% 60% (Lighter blue for contrast)
- **Secondary**: 215 70% 50%
- **Accent**: 25 85% 60%
- **Background**: 220 15% 10% (Deep blue-black)
- **Surface**: 220 12% 14% (Elevated surfaces)
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 215 10% 65%

## Typography
- **Headings**: "Inter" (700-800 weight) - modern, authoritative
- **Body**: "Inter" (400-500 weight) - excellent readability
- **Article Content**: "Georgia" or "Merriweather" (serif for long-form reading)
- **Scale**: text-sm (metadata), text-base (UI), text-lg (body), text-2xl/3xl/4xl (headings)

## Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Container: max-w-7xl for main layout, max-w-3xl for article content
- Grid: 1-column mobile, 2-3 column tablet/desktop for article cards
- Padding: p-4 mobile, p-6 tablet, p-8 desktop

## Component Library

### Homepage Layout
- **Header**: Fixed navigation with logo, category links, admin button (if authenticated)
- **Hero Section**: Featured article with large image (16:9 aspect), overlay gradient, headline, excerpt (80vh height)
- **Article Grid**: Masonry/card layout with thumbnail images (4:3), title, excerpt, category badge, author, date
- **Categories**: Horizontal scrollable tabs (Nyheter, Sport, Kultur, Meninger)

### Article Page
- **Hero**: Full-width cover image with title overlay (dark gradient bottom)
- **Content Container**: max-w-3xl, generous line-height (1.7), comfortable font size (18-20px)
- **Metadata Bar**: Author avatar, name, category, publish date, read time
- **Related Articles**: 3-column grid at bottom

### Admin Panel
- **Dashboard Layout**: Sidebar navigation (Articles, New Post, Categories, Settings)
- **Article Editor**: 
  - Rich text editor for content (consider TipTap or similar)
  - Image upload zone with drag-drop
  - Metadata fields (title, excerpt, category, author)
  - Preview/Publish buttons
- **Article List**: Table view with thumbnail, title, status, date, quick actions

### UI Elements
- **Cards**: Rounded corners (rounded-lg), subtle shadow (shadow-md), hover lift effect
- **Buttons**: 
  - Primary: Filled with accent color, rounded-md, px-6 py-3
  - Secondary: Outline style with primary color
  - Ghost: Transparent on dark backgrounds (blur backdrop for hero)
- **Forms**: Floating labels, focus rings in primary color, error states in red
- **Category Badges**: Small pills with category color coding (rounded-full, px-3 py-1, text-xs)

## Images
- **Hero Image**: Large dramatic newspaper/student journalism photo (students working, campus scene, or abstract editorial imagery) - 1920x1080, dark overlay gradient
- **Article Thumbnails**: Student-captured photos, events, activities - 800x600
- **Placeholder**: Use subtle gray patterns or brand-colored gradients when images unavailable
- **Admin**: Simple illustration or icon for empty states

## Animations
- **Minimal & Purposeful**: 
  - Smooth page transitions (fade)
  - Card hover: subtle lift (translate-y-1) + shadow increase
  - Button interactions: standard hover states
  - Image loading: blur-up progressive loading

## Accessibility & Responsive
- Maintain WCAG AA contrast ratios
- Full keyboard navigation in admin panel
- Mobile-first: Stack cards single column, collapsible admin sidebar
- Touch targets minimum 44x44px

## Special Considerations
- **Norwegian Language**: Ensure proper typography for Norwegian characters (Æ, Ø, Å)
- **School Branding**: Reserve space for potential school logo in header
- **Password Protection**: Simple but secure admin authentication (consider session-based)
- **Article Status**: Draft/Published workflow with visual indicators