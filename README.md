# 🌱 Imbuto Digital AgriTech

> **Ultra-premium, enterprise-grade AI-powered agricultural technology platform**

Built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and Three.js. Inspired by world-class SaaS platforms like Grafana, Vercel, Linear, and Stripe.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## ✨ Features

### 🎨 Design
- **Dark-first modern aesthetic** with glassmorphism effects
- **Premium color palette**: Deep forest green, electric blue, soft white, accent gold
- **World-class typography** using Inter/Geist fonts
- **Smooth animations** with Framer Motion
- **3D particle effects** with Three.js
- **Pixel-perfect responsive** design

### 🌐 Multi-Language Support
- **4 languages**: English, Kinyarwanda, French, Swahili
- **Flag-based language switcher** in navbar
- **Auto-detection** from browser settings
- **Instant translation** toggle with i18next

### 📄 Pages
1. **Home** - Animated hero, stats, features, testimonials
2. **Product** - AI solutions showcase with demos
3. **Pricing** - 3-tier pricing with monthly/annual toggle
4. **About** - Team, mission, values, Africa map
5. **Impact** - Grafana-style dashboard with live stats
6. **Blog** - Articles with category filtering
7. **Contact** - Form, map, social links

### 🚀 Performance
- **Lighthouse score**: 90+ target
- **SEO optimized** with meta tags
- **Code splitting** and lazy loading
- **Optimized images** and assets
- **Fast page transitions**

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe development |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Smooth animations |
| **Three.js** | 3D graphics and particles |
| **i18next** | Internationalization |
| **React Icons** | Icon library |

---

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

\`\`\`bash
# Clone the repository
git clone https://github.com/yourusername/imbuto-digital.git
cd imbuto-digital

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
\`\`\`

The app will be available at [http://localhost:3000](http://localhost:3000)

---

## 🌍 Language Support

The website automatically detects the user's browser language and defaults to the appropriate translation. Users can manually switch languages using the navbar dropdown.

**Supported Languages:**
- 🇬🇧 English (en)
- 🇷🇼 Kinyarwanda (rw)
- 🇫🇷 Français (fr)
- 🇹🇿 Kiswahili (sw)

Translation files are located in `/public/locales/{locale}/common.json`

---

## 🎨 Design System

### Colors
\`\`\`css
--forest: #0D3B2E    /* Deep forest green */
--electric: #0066FF   /* Electric blue */
--soft: #F8FAFC       /* Soft white */
--gold: #F4C430       /* Accent gold */
\`\`\`

### Typography
- **Headings**: Bold, gradient text effects
- **Body**: Inter font, 16px base
- **Display**: Large, attention-grabbing

### Components
- **Glassmorphism cards**: Frosted glass effect with blur
- **Gradient backgrounds**: Smooth color transitions
- **Animated counters**: Number animations on scroll
- **Floating particles**: 3D background effects

---

## 📁 Project Structure

\`\`\`
imbuto-digital/
├── components/          # Reusable React components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HeroBackground.tsx
│   ├── AnimatedCounter.tsx
│   └── LoadingScreen.tsx
├── pages/              # Next.js pages
│   ├── index.tsx       # Home page
│   ├── product.tsx     # Product showcase
│   ├── pricing.tsx     # Pricing tiers
│   ├── about.tsx       # About us
│   ├── impact.tsx      # Impact dashboard
│   ├── blog.tsx        # Blog/resources
│   ├── contact.tsx     # Contact form
│   ├── _app.tsx        # App wrapper
│   └── _document.tsx   # HTML document
├── public/
│   └── locales/        # Translation files
│       ├── en/
│       ├── rw/
│       ├── fr/
│       └── sw/
├── styles/
│   └── globals.css     # Global styles
├── next.config.js      # Next.js config
├── tailwind.config.ts  # Tailwind config
└── tsconfig.json       # TypeScript config
\`\`\`

---

## 🚀 Deployment

### Vercel (Recommended)

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

Or connect your GitHub repository to Vercel for automatic deployments.

### Environment Variables
No environment variables required for basic deployment.

---

## 🎯 Key Features Breakdown

### 1. Hero Section
- 3D animated particle background
- Gradient text effects
- Live stats counter
- Dual CTA buttons

### 2. Bento Grid Layout
- Asymmetric card layouts
- Hover animations
- Gradient icons
- Responsive grid

### 3. Language Switcher
- Flag-based UI
- Smooth transitions
- Persistent selection
- Auto-detection

### 4. WhatsApp Integration
- Floating chat button
- Direct messaging link
- Animated entrance

### 5. Glassmorphism Effects
- Frosted glass cards
- Backdrop blur
- Subtle borders
- Depth perception

---

## 📊 Performance Optimization

- **Code splitting**: Automatic with Next.js
- **Image optimization**: Next.js Image component
- **Lazy loading**: Dynamic imports for heavy components
- **Font optimization**: Variable fonts with display swap
- **CSS purging**: Tailwind removes unused styles

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 📧 Contact

**Imbuto Digital AgriTech**
- 🌐 Website: [imbutodigital.rw](https://imbutodigital.rw)
- 📧 Email: hello@imbutodigital.rw
- 📱 WhatsApp: +250 788 000 000
- 📍 Location: Kigali, Rwanda

---

## 🙏 Acknowledgments

- Design inspiration: Grafana, Vercel, Linear, Stripe
- Icons: React Icons
- Fonts: Google Fonts (Inter)
- 3D Graphics: Three.js & React Three Fiber

---

**Built with ❤️ in Kigali, Rwanda 🇷🇼**
# imbuto-digital
