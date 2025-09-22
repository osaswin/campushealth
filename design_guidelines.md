# Campus Health Monitoring System - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from healthcare and productivity platforms like Epic MyChart, Teladoc, and Notion for their clean, trustworthy interfaces that balance functionality with approachability.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light Mode: 200 85% 25% (deep teal for trust and healthcare)
- Dark Mode: 200 60% 15% (darker teal variant)

**Secondary Colors:**
- Light Mode: 220 15% 96% (soft gray backgrounds)
- Dark Mode: 220 15% 12% (dark gray backgrounds)

**Accent Colors:**
- Success: 145 65% 45% (medical green for positive health indicators)
- Warning: 35 85% 55% (amber for alerts)
- Error: 5 75% 55% (medical red for urgent items)

### Typography
- **Primary Font**: Inter (Google Fonts) - excellent readability for medical data
- **Headers**: 600-700 weight, sizes from text-lg to text-3xl
- **Body**: 400-500 weight, text-sm to text-base
- **Data/Numbers**: 500 weight for emphasis on health metrics

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 6, and 8
- Tight spacing (p-2, m-2) for form elements
- Medium spacing (p-4, gap-4) for card content
- Large spacing (p-6, mb-8) for section separation

### Component Library

**Navigation**
- Side navigation for desktop with collapsible menu
- Role-based menu items with clear iconography
- Health status indicator in header (green/yellow/red dot)

**Dashboard Cards**
- Clean white/dark cards with subtle shadows
- Health metric cards with large, readable numbers
- Appointment cards with time, doctor, and status indicators
- Quick action buttons prominently displayed

**Forms & Data Entry**
- Generous form spacing for accessibility
- Clear field labels with health-specific terminology
- Date/time pickers optimized for appointment booking
- Multi-step forms for comprehensive health records

**Data Displays**
- Health history tables with sortable columns
- Appointment calendars with color-coded statuses
- Progress charts for health metrics over time
- Alert banners for urgent health notifications

**Chatbot Interface**
- Fixed bottom-right chat bubble
- Clean conversation bubbles with medical iconography
- Quick response buttons for common health queries
- Professional, calming color scheme

### User Experience Patterns

**Role-Based Dashboards**
- **Student/Teacher**: Personal health overview, appointment booking, chatbot access
- **Admin**: System-wide health metrics, user management, appointment oversight

**Health Record Views**
- Chronological timeline layout for health history
- Expandable sections for detailed medical information
- Visual indicators for different types of health events

**Appointment System**
- Calendar grid view with available time slots
- Confirmation flows with clear next steps
- Status tracking with progress indicators

### Accessibility & Usability
- High contrast ratios for all text (4.5:1 minimum)
- Large touch targets (44px minimum) for mobile
- Clear error states with actionable messages
- Consistent dark mode implementation across all components
- Screen reader friendly with proper ARIA labels

### Trust & Security Indicators
- Secure login badges
- Privacy notices clearly displayed
- Data encryption indicators
- Professional medical iconography throughout

This design system prioritizes clarity, trust, and functionality while maintaining a modern, approachable aesthetic suitable for a campus health environment.