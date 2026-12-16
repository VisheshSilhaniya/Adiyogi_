# Everest Parland - Real Estate Township Website

A modern, responsive React + Vite real estate website for **Hari Ashray Nagar** township in Haridwar, Uttarakhand. Built with a consistent design system across all pages.

## 🏗️ Project Structure

```
my-react-app/
├── index.html                    # HTML entry point
├── package.json                  # Dependencies & scripts
├── vite.config.js               # Vite configuration
├── .oxlintrc.json               # Oxlint configuration
├── public/                       # Static assets
│   └── vite.svg
└── src/                          # Source code
    ├── main.jsx                 # App entry point (React 18 + Router)
    ├── App.jsx                  # Root component with routing
    ├── App.css                  # Global app styles (Price List section)
    ├── index.css                # Global styles import
    │
    ├── pages/                    # Page-level components (separate routes)
    │   ├── About/
    │   │   ├── About.jsx        # About page - Hero, Story, Vision, Milestones, Offerings, Advantages, Location, FAQ, RERA, CTA
    │   │   └── About.css        # About page styles (matches home page design system)
    │   └── Contact/
    │       ├── Contact.jsx      # Contact page - Hero with form, Experience/Contact cards, Location, FAQ, RERA, CTA
    │       └── Contact.css      # Contact page styles (matches home page design system)
    │
    ├── features/                 # Feature components (used on home page)
    │   ├── hero/
    │   │   ├── Hero.jsx         # Hero section - Text + Property card slider (auto-slide, swipe, drag)
    │   │   ├── Hero.css         # Hero styles (grid layout, animations, slider)
    │   │   └── index.js
    │   ├── plan/
    │   │   ├── Plan.jsx         # Investment plans section (placeholder image)
    │   │   ├── Plan.css
    │   │   └── index.js
    │   ├── amenities/
    │   │   ├── Amenities.jsx    # Amenities grid with images
    │   │   ├── Amenities.css
    │   │   └── index.js
    │   ├── properties/
    │   │   ├── FeaturedProperties.jsx  # Property listings grid
    │   │   ├── FeaturedProperties.css
    │   │   ├── components/
    │   │   │   └── PropertyCard/       # Individual property card
    │   │   └── index.js
    │   ├── services/
    │   │   ├── Services.jsx     # Services grid (6 services)
    │   │   ├── Services.css
    │   │   └── index.js
    │   ├── stats/
    │   │   ├── Stats.jsx        # Statistics counter section
    │   │   ├── Stats.css
    │   │   └── index.js
    │   ├── testimonials/
    │   │   ├── Testimonials.jsx # Client testimonials carousel
    │   │   ├── Testimonials.css
    │   │   └── index.js
    │   ├── cta/
    │   │   ├── CtaSection.jsx   # Call-to-action section
    │   │   ├── CtaSection.css
    │   │   └── index.js
    │   ├── header/
    │   │   ├── Header.jsx       # Navigation header (logo, nav links, actions)
    │   │   ├── Header.css
    │   │   └── index.js
    │   └── footer/
    │       ├── Footer.jsx       # Footer with links, contact, social
    │       ├── Footer.css
    │       └── index.js
    │
    └── shared/                   # Shared components & design system
        ├── components/
        │   ├── Button/
        │   │   ├── Button.jsx   # Reusable button (primary, outline, secondary, sizes)
        │   │   ├── Button.css
        │   │   └── index.js
        │   ├── Container/
        │   │   ├── Container.jsx # Responsive container (max-width 1280px)
        │   │   ├── Container.css
        │   │   └── index.js
        │   ├── Badge/
        │   │   ├── Badge.jsx    # Badge component
        │   │   ├── Badge.css
        │   │   └── index.js
        │   └── SectionHeader/
        │       ├── SectionHeader.jsx  # Section title with badge, subtitle, action
        │       ├── SectionHeader.css
        │       └── index.js
        │
        └── styles/               # Design system (CSS variables)
            ├── variables.css     # Colors, shadows, radius, transitions, typography
            ├── reset.css         # CSS reset
            ├── base.css          # Base styles (container, section-header, badges)
            ├── buttons.css       # Button base styles
            ├── badges.css        # Badge base styles
            └── index.css         # Imports all shared styles
```

## 🎨 Design System (Shared Styles)

All pages use a **unified design system** defined in `src/shared/styles/`:

### Colors
```css
--primary: #1e3a5f;        /* Navy blue */
--primary-light: #2d4a7c;
--primary-dark: #152a4a;
--secondary: #c9a86c;      /* Gold */
--secondary-light: #d4b884;
--secondary-dark: #b09058;
--white: #ffffff;
--off-white: #fafafa;
--gray-100 to --gray-900;  /* Neutral grays */
--success: #2e7d32;
--error: #c62828;
--warning: #ed6c02;
```

### Spacing & Layout
```css
--container-max: 1280px;
--header-height: 80px;
--radius-sm: 6px;
--radius-md: 10px;
--radius-lg: 16px;
--radius-xl: 24px;
```

### Shadows & Transitions
```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
--shadow-md: 0 4px 6px rgba(0,0,0,0.07);
--shadow-lg: 0 10px 25px rgba(0,0,0,0.1);
--shadow-xl: 0 20px 40px rgba(0,0,0,0.12);
--transition-fast: 150ms ease;
--transition-normal: 250ms ease;
--transition-slow: 350ms ease;
```

### Typography
```css
--font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

## 📄 Page Details

### Home Page (`/`) - Single Page Layout
| Section | Component | ID | Description |
|---------|-----------|-----|-------------|
| Hero | `Hero` | `#home` | Text + Property card slider (4 cards, auto-slide, swipe, drag) |
| Plan | `Plan` | `#plan` | Investment plans with placeholder |
| Amenities | `Amenities` | `#amenities` | 6 amenity cards with images |
| Price List | Inline in `App.jsx` | `#price-list` | 3 pricing cards (Plots, Villas, Commercial) |
| Services | `Services` | `#services` | 6 service cards |
| Stats | `Stats` | - | Key metrics |
| Testimonials | `Testimonials` | - | Client reviews |
| CTA | `CtaSection` | - | Call to action |

### About Page (`/about`) - Separate Route
| Section | Description |
|---------|-------------|
| Hero | Text + Featured township card (matches home hero layout) |
| Our Story | Founder vision, quote, spiritual image + floating card |
| Vision & Mission | 3 cards (Vision, Mission, Values) with icons |
| Milestones | 4 stats on dark gradient (200+ Acres, 2000+ Units, 1200+ Families, 80+ Shops) |
| Offerings | 4 property types (Plots, Villas, Commercial, Amenities) |
| Advantages | Comparison table (7 rows: Legal, Security, Utilities, Roads, Green, Education, Community) |
| Location | Spiritual highlights + Map placeholder + Office hours |
| FAQ | 6 collapsible questions |
| RERA | 7 phase registration numbers |
| CTA | Final conversion section |

### Contact Page (`/contact`) - Separate Route
| Section | Description |
|---------|-------------|
| Hero | **Text + Enquiry Form** (matches home hero layout with form instead of slider) |
| Experience & Contact | 2 cards side-by-side: Experience Centre (4 benefits + CTA) + Contact Details (WhatsApp, Email, Phone + Office) |
| Location | 5 landmarks + Map placeholder + Office hours |
| FAQ | 6 collapsible questions |
| RERA | 7 phase registration numbers |
| Footer CTA | HRDA & RERA approved badge with contact info |

## 🧭 Navigation

**Header Links:**
- `Home` → `/` (scrolls to sections)
- `Plan` → `#plan` (anchor scroll)
- `Amenities` → `#amenities` (anchor scroll)
- `Price List` → `#price-list` (anchor scroll)
- `Services` → `#services` (anchor scroll)
- `About` → `/about` (separate page)
- `Contact` → `/contact` (separate page)

## 🔧 Commands

```bash
# Development
npm run dev          # Start dev server (port 5173)

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Run ESLint
```

## 📱 Responsive Breakpoints

All pages use consistent breakpoints:
- **Desktop**: ≥ 1024px
- **Tablet**: 768px - 1023px
- **Mobile**: ≤ 767px
- **Small Mobile**: ≤ 480px

## 🎯 Key Features

1. **Consistent Design System** - All 3 pages share identical styling
2. **Smooth Scroll Navigation** - Home page sections linked via anchors
3. **Hero Card Slider** - Auto-slide, touch swipe, mouse drag, keyboard navigation
4. **Enquiry Form** - Integrated in Contact hero (matches home hero layout)
5. **FAQ Accordions** - Native `<details>` elements with animations
6. **RERA Compliance** - All 7 phase registration numbers displayed
6. **Fully Responsive** - Mobile-first approach with consistent breakpoints

## 🛠️ Tech Stack

- **React 18** + **Vite 5**
- **React Router DOM v6** (for /about, /contact routes)
- **Vanilla CSS** with CSS Variables (no CSS-in-JS)
- **ESLint** + **Oxlint** for code quality