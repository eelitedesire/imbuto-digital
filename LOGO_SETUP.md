# Logo Setup Instructions

## Adding the Imbuto Digital Logo

The logo you provided needs to be saved to the project. Follow these steps:

### Option 1: Manual Download
1. Save the logo image you provided as `logo.png`
2. Place it in `/public/images/logo.png`

### Option 2: Using the Image
If you have the image file:
\`\`\`bash
# Copy your logo to the public/images directory
cp /path/to/your/logo.png public/images/logo.png
\`\`\`

### Logo Specifications
- **Format**: PNG with transparency (recommended)
- **Size**: 512x512px or higher (will be scaled automatically)
- **Location**: `/public/images/logo.png`
- **Usage**: Navbar, Footer, Loading Screen

### Where the Logo Appears
1. **Navbar** - Top left corner (40x40px)
2. **Footer** - Company info section (40x40px)
3. **Loading Screen** - Center animated (80x80px)
4. **Favicon** - Browser tab (32x32px)

### Creating Favicon
Once you have the logo, create a favicon:
\`\`\`bash
# You can use online tools like:
# https://favicon.io/favicon-converter/
# Upload your logo.png and download the favicon.ico
# Place it in /public/favicon.ico
\`\`\`

### Alternative: Use Base64
If you want to embed the logo directly in the code, you can convert it to base64:
\`\`\`bash
base64 -i logo.png -o logo.txt
\`\`\`

Then use it in the img src:
\`\`\`jsx
<img src="data:image/png;base64,YOUR_BASE64_STRING" alt="Logo" />
\`\`\`

## Company Logos for "Trusted By" Section

Create a `/public/images/logos/` directory and add partner logos:

\`\`\`
public/images/logos/
├── brd.svg
├── usaid.svg
├── minagri.svg
├── mastercard.svg
├── agra.svg
├── worldbank.svg
├── fao.svg
└── ifad.svg
\`\`\`

### Logo Requirements
- **Format**: SVG (preferred) or PNG with transparency
- **Size**: 200x100px (will be scaled)
- **Color**: Monochrome or brand colors
- **Background**: Transparent

### Temporary Placeholders
The current implementation uses emoji placeholders. Replace them with actual logos by:

1. Adding logo files to `/public/images/logos/`
2. The component will automatically use them
3. Emojis are fallbacks if images aren't found

## Testing
After adding the logo:
\`\`\`bash
npm run dev
\`\`\`

Check:
- [ ] Logo appears in navbar
- [ ] Logo appears in footer
- [ ] Logo is sharp and clear
- [ ] Logo scales properly on mobile
- [ ] Loading screen shows logo

## Troubleshooting

**Logo not showing?**
- Check file path: `/public/images/logo.png`
- Check file permissions
- Clear browser cache
- Restart dev server

**Logo looks blurry?**
- Use higher resolution (512x512px minimum)
- Use PNG or SVG format
- Check image quality

**Logo too big/small?**
- Adjust size in component CSS
- Use object-fit: contain
- Check responsive breakpoints
