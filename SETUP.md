# Rajat Kaware Portfolio - Quick Setup Guide

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 🌐 Deployment Options

### GitHub Pages
```bash
# Update homepage in package.json first
npm run build
npm run deploy
```

### Vercel
- Connect your GitHub repo to Vercel
- Auto-deploys on push
- Custom domain support

### Netlify
- Connect your GitHub repo to Netlify  
- Configure build: `npm run build` → `dist`
- Auto-deploys on push

## 🎨 Customization

All personal info is in the `src/components/sections/` folder:
- Update your name, email, projects, skills, etc.
- Colors can be changed in `tailwind.config.js`
- Contact info in footer and contact section

## 📝 Key Files to Edit

1. `src/components/sections/Hero.jsx` - Main headline
2. `src/components/sections/About.jsx` - About you section
3. `src/components/sections/Projects.jsx` - Your projects
4. `src/components/sections/Skills.jsx` - Your skills
5. `src/components/Footer.jsx` - Contact details

## 🔗 Important Links

- Replace GitHub links throughout the site with your actual GitHub
- Update LinkedIn URL with your LinkedIn profile
- Change email address to your actual email

## ✅ Checklist Before Deployment

- [ ] Update all personal information
- [ ] Replace placeholder links (GitHub, LinkedIn)
- [ ] Update project descriptions and links
- [ ] Add your actual resume PDF
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Update meta descriptions for SEO
- [ ] Deploy to your chosen platform

---

**Ready to deploy? Follow the deployment section in README.md!**
