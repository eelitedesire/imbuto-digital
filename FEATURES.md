# 🎨 Features & Components Guide

## Complete Feature Breakdown

### 🎭 Animations & Effects

#### 1. Loading Screen
- **Location**: `components/LoadingScreen.tsx`
- **Features**:
  - Rotating logo animation
  - Pulsing text effect
  - Smooth fade-out transition
  - 2-second display duration

#### 2. Hero Background
- **Location**: `components/HeroBackground.tsx`
- **Features**:
  - 2000 floating particles
  - 3D rotation effect
  - Canvas-based rendering
  - Gradient overlay
  - Performance optimized

#### 3. Animated Counters
- **Location**: `components/AnimatedCounter.tsx`
- **Features**:
  - Scroll-triggered animation
  - Smooth number transitions
  - Customizable duration
  - Prefix/suffix support

#### 4. Page Transitions
- **Implementation**: Framer Motion in `_app.tsx`
- **Features**:
  - Fade between routes
  - Smooth enter/exit
  - No layout shift

---

### 🌐 Multi-Language System

#### Supported Languages
1. **English (en)** 🇬🇧 - Default
2. **Kinyarwanda (rw)** 🇷🇼 - Rwanda
3. **Français (fr)** 🇫🇷 - French
4. **Kiswahili (sw)** 🇹🇿 - Swahili

#### How It Works
- **Auto-detection**: Browser language detected on first visit
- **Manual switch**: Flag dropdown in navbar
- **Persistence**: Selection saved in browser
- **Instant**: No page reload required

#### Adding New Languages
1. Create folder: `/public/locales/{locale}/`
2. Add `common.json` with translations
3. Update `next.config.js` locales array
4. Add flag to `Navbar.tsx`

---

### 🎨 Design System

#### Color Palette
\`\`\`css
Primary Colors:
- Forest Green: #0D3B2E (backgrounds, accents)
- Electric Blue: #0066FF (CTAs, links, highlights)
- Soft White: #F8FAFC (text, borders)
- Accent Gold: #F4C430 (premium touches)

Gradients:
- Hero: forest → electric → gold
- Text: electric → gold
- Cards: forest/10 with blur
\`\`\`

#### Typography Scale
\`\`\`
Display: 72px (4.5rem) - Hero titles
H1: 60px (3.75rem) - Page titles
H2: 48px (3rem) - Section titles
H3: 36px (2.25rem) - Card titles
H4: 24px (1.5rem) - Subsections
Body: 16px (1rem) - Paragraphs
Small: 14px (0.875rem) - Captions
\`\`\`

#### Spacing System
\`\`\`
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
3xl: 64px
\`\`\`

---

### 🧩 Component Library

#### Navbar
- **Sticky positioning** with blur effect
- **Glassmorphism** on scroll
- **Language switcher** with flags
- **Mobile menu** with hamburger
- **Smooth transitions**

#### Footer
- **4-column layout** (responsive)
- **Newsletter signup** form
- **Social media** links
- **Quick links** to all pages
- **WhatsApp integration**

#### Cards
- **Glass effect**: backdrop-blur(20px)
- **Hover animations**: scale(1.02)
- **Border glow**: on hover
- **Gradient icons**: unique per card

#### Buttons
- **Primary**: Electric blue, white text
- **Secondary**: Glass effect, border
- **Hover**: Scale up 5%
- **Active**: Slight press effect

---

### 📄 Page Breakdown

#### 1. Home Page (`/`)
**Sections**:
- Hero with 3D background
- Live stats bar (4 metrics)
- Features bento grid (4 cards)
- Testimonials (3 farmers)
- Partners logo strip
- Final CTA with gradient

**Animations**:
- Staggered card reveals
- Counter animations
- Floating particles
- Scroll-triggered fades

#### 2. Product Page (`/product`)
**Sections**:
- 4 product showcases
- Alternating left/right layout
- Feature lists with checkmarks
- Demo placeholders
- CTA buttons

**Unique Features**:
- Gradient product icons
- Animated feature lists
- Hover card effects

#### 3. Pricing Page (`/pricing`)
**Sections**:
- Monthly/Annual toggle
- 3-tier pricing cards
- Feature comparison
- Popular badge
- Custom solution CTA

**Interactive Elements**:
- Price toggle animation
- Hover card scaling
- Feature checkmarks/crosses

#### 4. About Page (`/about`)
**Sections**:
- Origin story
- Mission/Vision/Impact cards
- Team member grid (4 people)
- Core values (4 values)
- Africa map visualization

**Highlights**:
- Team member hover effects
- Animated value cards
- Gradient text effects

#### 5. Impact Page (`/impact`)
**Sections**:
- 6 stat cards with counters
- Country breakdown with bars
- Progress bar animations
- UN SDG alignment
- Success story highlight

**Dashboard Style**:
- Grafana-inspired layout
- Animated progress bars
- Real-time counters
- Color-coded metrics

#### 6. Blog Page (`/blog`)
**Sections**:
- Category filter
- Article grid (3 columns)
- Newsletter signup
- Read time indicators

**Features**:
- Hover card animations
- Category badges
- Emoji illustrations
- Responsive grid

#### 7. Contact Page (`/contact`)
**Sections**:
- Contact form (left)
- Contact info cards (right)
- Office map
- Social links
- WhatsApp direct link

**Form Fields**:
- First/Last name
- Email
- Phone
- Subject dropdown
- Message textarea

---

### 🎯 Interactive Elements

#### WhatsApp Button
- **Position**: Fixed bottom-right
- **Animation**: Floating effect
- **Link**: Direct to WhatsApp chat
- **Color**: Green (#25D366)
- **Icon**: WhatsApp logo

#### Cookie Consent
- **Trigger**: 2 seconds after load
- **Position**: Bottom-right
- **Actions**: Accept/Decline
- **Storage**: localStorage
- **Animation**: Slide up

#### Language Switcher
- **Trigger**: Click flag icon
- **Display**: Dropdown menu
- **Options**: 4 languages with flags
- **Effect**: Instant translation

---

### 🚀 Performance Features

#### Code Splitting
- Dynamic imports for heavy components
- Route-based splitting (automatic)
- Component-level splitting

#### Image Optimization
- Next.js Image component
- Automatic WebP conversion
- Lazy loading
- Responsive sizes

#### Font Optimization
- Google Fonts with display:swap
- Preloaded font files
- Variable font support

#### CSS Optimization
- Tailwind purges unused styles
- Critical CSS inlined
- Minified in production

---

### 📱 Responsive Breakpoints

\`\`\`css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Extra large */
\`\`\`

#### Mobile Optimizations
- Hamburger menu
- Stacked cards
- Touch-friendly buttons (44px min)
- Reduced animations
- Optimized images

---

### 🔧 Customization Guide

#### Change Brand Colors
Edit `tailwind.config.ts`:
\`\`\`typescript
colors: {
  forest: "#YOUR_COLOR",
  electric: "#YOUR_COLOR",
  // ...
}
\`\`\`

#### Add New Page
1. Create `pages/newpage.tsx`
2. Add to navbar in `components/Navbar.tsx`
3. Add translations to locale files
4. Add to footer links

#### Modify Animations
Edit animation settings in components:
\`\`\`typescript
initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.8 }}
\`\`\`

#### Add New Language
1. Create `/public/locales/xx/common.json`
2. Add to `next.config.js` locales
3. Add flag to navbar
4. Translate all keys

---

### 🎓 Best Practices

#### Performance
- ✅ Use Next.js Image component
- ✅ Lazy load heavy components
- ✅ Minimize bundle size
- ✅ Enable compression

#### Accessibility
- ✅ Semantic HTML
- ✅ Alt text on images
- ✅ Keyboard navigation
- ✅ ARIA labels

#### SEO
- ✅ Meta tags on all pages
- ✅ Structured data
- ✅ Sitemap.xml
- ✅ Robots.txt

#### Security
- ✅ HTTPS only
- ✅ Content Security Policy
- ✅ XSS protection
- ✅ CSRF tokens on forms

---

### 📊 Analytics Integration

#### Google Analytics
Add to `_app.tsx`:
\`\`\`typescript
import { useEffect } from 'react';
import { useRouter } from 'next/router';

// Track page views
useEffect(() => {
  const handleRouteChange = (url: string) => {
    window.gtag('config', 'GA_ID', { page_path: url });
  };
  router.events.on('routeChangeComplete', handleRouteChange);
  return () => router.events.off('routeChangeComplete', handleRouteChange);
}, [router.events]);
\`\`\`

---

**Need more details?** Check the component source code or contact hello@imbutodigital.rw
