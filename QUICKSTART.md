# 🚀 Quick Start Guide

## Get Started in 3 Steps

### 1️⃣ Install Dependencies
\`\`\`bash
npm install
\`\`\`

### 2️⃣ Run Development Server
\`\`\`bash
npm run dev
\`\`\`

### 3️⃣ Open Browser
Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎨 What You'll See

✅ **Animated loading screen** with Imbuto logo  
✅ **3D particle hero** with floating seeds  
✅ **Multi-language navbar** (EN, RW, FR, SW)  
✅ **Live stats counters** with smooth animations  
✅ **Glassmorphism cards** with hover effects  
✅ **WhatsApp floating button** (bottom right)  
✅ **Smooth page transitions**  

---

## 🌐 Test Language Switching

1. Click the flag icon in the navbar
2. Select a language (English, Kinyarwanda, French, Swahili)
3. Watch instant translation across the entire site

---

## 📱 Test Responsive Design

- Desktop: Full-width hero, bento grid layouts
- Tablet: Adjusted columns, touch-friendly
- Mobile: Hamburger menu, stacked cards

---

## 🎯 Key Pages to Explore

| Page | URL | Highlights |
|------|-----|------------|
| Home | `/` | Hero, features, testimonials |
| Product | `/product` | AI solutions showcase |
| Pricing | `/pricing` | 3-tier pricing table |
| About | `/about` | Team, mission, values |
| Impact | `/impact` | Dashboard-style stats |
| Blog | `/blog` | Article cards |
| Contact | `/contact` | Form + map |

---

## 🛠️ Customization Tips

### Change Colors
Edit `tailwind.config.ts`:
\`\`\`typescript
colors: {
  forest: "#0D3B2E",  // Your primary color
  electric: "#0066FF", // Your accent color
  // ...
}
\`\`\`

### Add Translations
Edit files in `/public/locales/{locale}/common.json`

### Modify Content
Edit page files in `/pages/*.tsx`

---

## 🚀 Deploy to Vercel

\`\`\`bash
npm i -g vercel
vercel
\`\`\`

Follow the prompts and your site will be live in minutes!

---

## 💡 Pro Tips

- **Performance**: Run `npm run build` to check bundle size
- **SEO**: Update meta tags in each page's `<Head>` component
- **Analytics**: Add Google Analytics in `_app.tsx`
- **Images**: Use Next.js `<Image>` component for optimization

---

## 🆘 Troubleshooting

**Issue**: Module not found errors  
**Fix**: Run `npm install` again

**Issue**: Port 3000 already in use  
**Fix**: Run `npm run dev -- -p 3001` to use port 3001

**Issue**: Translations not working  
**Fix**: Check that locale files exist in `/public/locales/`

---

**Need help?** Open an issue on GitHub or contact hello@imbutodigital.rw
