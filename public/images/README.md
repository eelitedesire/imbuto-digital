# Images Directory

## Logo Placement

Place the Imbuto Digital logo here:
- **File**: `logo.png`
- **Format**: PNG with transparency
- **Size**: 512x512px or higher
- **Background**: Transparent

The logo you provided should be saved as `/public/images/logo.png`

## Partner Logos

Create a `logos/` subdirectory for partner organization logos:

```
public/images/logos/
├── brd.svg
├── usaid.svg
├── minagri.svg
├── mastercard.svg
├── agra.svg
├── worldbank.svg
├── fao.svg
└── ifad.svg
```

## Temporary Placeholder

Until you add the actual logo, the components will show:
- A placeholder or fallback image
- The site will still work perfectly

## Adding Your Logo

1. Save your logo as `logo.png` in this directory
2. Restart the dev server: `npm run dev`
3. The logo will appear in:
   - Navbar (top left)
   - Footer (company info)
   - Loading screen (animated)

## Image Optimization

Next.js automatically optimizes images for:
- Different screen sizes
- WebP format (when supported)
- Lazy loading
- Responsive sizing
