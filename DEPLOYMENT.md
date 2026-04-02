# 🚀 Deployment Guide

## Deploy to Vercel (Recommended)

Vercel is the recommended platform for deploying Next.js applications. It's built by the creators of Next.js and offers the best performance and developer experience.

### Method 1: GitHub Integration (Easiest)

1. **Push to GitHub**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/imbuto-digital.git
   git push -u origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"

3. **Done!** 🎉
   - Your site will be live in ~2 minutes
   - Automatic deployments on every push
   - Preview deployments for pull requests

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   \`\`\`bash
   npm i -g vercel
   \`\`\`

2. **Login**
   \`\`\`bash
   vercel login
   \`\`\`

3. **Deploy**
   \`\`\`bash
   vercel
   \`\`\`

4. **Production Deploy**
   \`\`\`bash
   vercel --prod
   \`\`\`

---

## Deploy to Netlify

1. **Build Command**: \`npm run build\`
2. **Publish Directory**: \`.next\`
3. **Install Command**: \`npm install\`

### netlify.toml
\`\`\`toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
\`\`\`

---

## Deploy to AWS Amplify

1. Connect your GitHub repository
2. Build settings:
   - Build command: \`npm run build\`
   - Output directory: \`.next\`
3. Deploy

---

## Environment Variables

No environment variables are required for basic deployment. If you add features like analytics or APIs, add them in your deployment platform:

### Vercel
- Go to Project Settings → Environment Variables
- Add your variables
- Redeploy

### Example Variables (Optional)
\`\`\`
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_API_URL=https://api.imbutodigital.rw
\`\`\`

---

## Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain (e.g., imbutodigital.rw)
3. Update DNS records as instructed
4. SSL certificate auto-generated

### DNS Records
\`\`\`
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
\`\`\`

---

## Performance Optimization

### Before Deployment Checklist

✅ **Run production build locally**
\`\`\`bash
npm run build
npm start
\`\`\`

✅ **Check bundle size**
\`\`\`bash
npm run build
# Look for "First Load JS" sizes
\`\`\`

✅ **Test Lighthouse score**
- Open Chrome DevTools
- Go to Lighthouse tab
- Run audit
- Target: 90+ score

✅ **Optimize images**
- Use WebP format
- Compress images
- Use Next.js Image component

✅ **Enable compression**
- Vercel does this automatically
- For other platforms, enable gzip/brotli

---

## Post-Deployment

### 1. Test All Pages
- [ ] Home page loads correctly
- [ ] All navigation links work
- [ ] Language switcher functions
- [ ] Forms submit properly
- [ ] Mobile responsive
- [ ] WhatsApp button works

### 2. SEO Setup
- [ ] Add Google Analytics
- [ ] Submit sitemap to Google Search Console
- [ ] Add meta descriptions
- [ ] Set up Open Graph images

### 3. Monitoring
- [ ] Set up Vercel Analytics
- [ ] Configure error tracking (Sentry)
- [ ] Monitor Core Web Vitals

---

## Continuous Deployment

### Automatic Deployments
- **Production**: Deploys on push to \`main\` branch
- **Preview**: Deploys on pull requests
- **Rollback**: Instant rollback to previous versions

### Branch Strategy
\`\`\`
main (production)
  ├── develop (staging)
  └── feature/* (preview)
\`\`\`

---

## Troubleshooting

### Build Fails
**Error**: Module not found  
**Fix**: Ensure all dependencies are in package.json

**Error**: TypeScript errors  
**Fix**: Run \`npm run build\` locally first

### Slow Performance
**Issue**: Large bundle size  
**Fix**: Use dynamic imports for heavy components

**Issue**: Slow API calls  
**Fix**: Implement caching and CDN

### 404 Errors
**Issue**: Pages not found  
**Fix**: Check file names match routes exactly

---

## Scaling

### As Your Traffic Grows

1. **Enable Vercel Pro** ($20/month)
   - Unlimited bandwidth
   - Advanced analytics
   - Priority support

2. **Add CDN**
   - Cloudflare (free tier available)
   - Faster global delivery

3. **Database**
   - Start with Vercel Postgres
   - Scale to AWS RDS or MongoDB Atlas

4. **Caching**
   - Redis for session storage
   - CDN for static assets

---

## Cost Estimates

### Vercel Hobby (Free)
- ✅ Perfect for MVP
- ✅ 100GB bandwidth/month
- ✅ Unlimited deployments
- ❌ No commercial use

### Vercel Pro ($20/month)
- ✅ Commercial use
- ✅ Unlimited bandwidth
- ✅ Advanced analytics
- ✅ Team collaboration

### Expected Costs at Scale
- **1K users/day**: Free tier sufficient
- **10K users/day**: ~$20/month (Vercel Pro)
- **100K users/day**: ~$100/month (Pro + CDN)

---

## Support

**Deployment Issues?**
- Vercel Discord: [vercel.com/discord](https://vercel.com/discord)
- Next.js Docs: [nextjs.org/docs](https://nextjs.org/docs)
- Our Email: hello@imbutodigital.rw

---

**Ready to deploy?** Run \`vercel\` and go live in 2 minutes! 🚀
