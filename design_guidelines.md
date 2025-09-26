# ResiTrace - Design Guidelines

## Design Approach
**Utility-Focused Design System Approach** - Given the functional nature of farm management, data entry, and multi-role authentication, I'm selecting **Material Design** principles for its strong form handling, clear visual feedback, and mobile-first responsive patterns.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light mode: Green 120 60% 35% (agricultural primary)
- Dark mode: Green 120 45% 65% (softer for dark backgrounds)

**Supporting Colors:**
- Success indicators: Green 140 70% 45% 
- Warning/alerts: Orange 35 85% 55%
- Error states: Red 5 75% 50%
- Neutral grays: 210 10% 85% (light), 210 15% 15% (dark)

**Background Treatment:**
- Clean, minimal backgrounds with subtle texture suggestions
- Light green tints (120 20% 98%) for section divisions
- No distracting patterns - focus on data clarity

### B. Typography
**Font System:** Inter via Google Fonts
- Headings: Inter 600-700 (semibold to bold)
- Body text: Inter 400 (regular)
- UI elements: Inter 500 (medium)
- Scale: 14px base, 16px body, 20px/24px/32px headings

### C. Layout System
**Tailwind Spacing Primitives:** Consistent use of 2, 4, 8, 12, 16 units
- Mobile: p-4, gap-6, m-2 for tight spacing
- Desktop: p-8, gap-8, m-4 for comfortable spacing
- Cards and components: p-6, rounded-lg consistently

### D. Component Library

**Navigation:**
- Mobile: Bottom tab navigation for role dashboards
- Desktop: Side navigation with collapsible sections
- Clean header with role indicator and logout

**Forms:**
- Material Design inspired input fields with floating labels
- Strong focus states with green accent borders
- File upload areas with drag-and-drop visual cues
- OTP input as segmented number fields

**Data Display:**
- Card-based layout for dashboard widgets
- Clean tables for data lists with zebra striping
- Chart containers with subtle shadows and rounded corners

**Interactive Elements:**
- Primary buttons: Solid green with white text
- Secondary buttons: Outline style with green borders
- Floating Analytics button: Circular FAB with chart icon
- Modal overlays: Centered with backdrop blur

**Mobile Optimization:**
- Touch-friendly button sizes (minimum 44px height)
- Swipe gestures for navigation where appropriate
- Thumb-zone consideration for primary actions
- Responsive breakpoints at 640px, 768px, 1024px

### E. Role-Specific Visual Treatment

**Farmer Interface:**
- Emphasis on large, easy-to-tap buttons
- Agricultural iconography (animals, crops)
- Green color dominance with earth tones

**Veterinarian Interface:**
- Medical-inspired clean whites and blues as accents
- Professional certification emphasis
- Clear volunteer vs professional visual distinction

**Cooperative Interface:**
- Regional map integration preparation
- Community-focused iconography
- Emphasis on data aggregation and overview

### Analytics Modal Design
- Full-screen mobile, centered desktop modal
- Chart area with white/dark theme adaptation
- Interactive legends with clear data points
- "Coming Soon" placeholder with subtle animation hint
- Clean close button and navigation

**Key Design Principles:**
1. **Mobile-First:** Every interaction designed for thumb navigation
2. **Role Clarity:** Visual cues distinguish user types immediately
3. **Data Focus:** Clean presentation prioritizes information over decoration
4. **Accessibility:** High contrast ratios, clear focus states
5. **Scalability:** Component system supports future feature additions

This utilitarian approach ensures the portal serves its functional purpose while maintaining professional aesthetics appropriate for agricultural and veterinary professionals.