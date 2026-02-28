# ⚡ Quick Reference Card

## 🚀 Get Started in 3 Steps

```bash
# Step 1: Install dependencies
npm install

# Step 2: Start development server
npm run dev

# Step 3: Open in browser
http://localhost:5173
```

---

## 📁 Key Files to Edit

| File | What to Edit |
|------|------------|
| **Hero.jsx** | Main headline |
| **About.jsx** | Your background |
| **Skills.jsx** | Skills & categories |
| **Projects.jsx** | Your projects |
| **Experience.jsx** | Internship details |
| **Achievements.jsx** | Certs & competitive stats |
| **Contact.jsx** | Email & contact info |
| **Footer.jsx** | Social links & info |

All in: `src/components/sections/`

---

## 🎨 Quick Customizations

### Change Your Name
`src/components/sections/Hero.jsx` line 11
```javascript
const fullText = "YOUR NEW TITLE"
```

### Update Email
Search & replace everywhere:
```
rajatkaware2005@gmail.com → your-email@example.com
```

### Update GitHub/LinkedIn
Search & replace:
```
https://github.com → YOUR_GITHUB_URL
https://linkedin.com → YOUR_LINKEDIN_URL
```

### Change Colors
`tailwind.config.js` - `colors` section:
```javascript
accent: '#3b82f6',        // Change this blue
accentPurple: '#8b5cf6',  // Change this purple
```

Popular options:
- Green + Teal: `#10b981` + `#14b8a6`
- Pink + Red: `#ec4899` + `#ef4444`
- Orange + Yellow: `#f59e0b` + `#eab308`

---

## 📦 Essential Commands

```bash
npm run dev      # Start development
npm run build    # Build for production
npm run preview  # See production build
npm run deploy   # Deploy to GitHub Pages
```

---

## 🌐 Deploy Online (Choose One)

### GitHub Pages (Free, Recommended)
```bash
npm run deploy
# Visit: https://yourusername.github.io
```

### Vercel (Free, Easiest)
1. Go to vercel.com
2. Import your GitHub repo
3. Click Deploy
4. Done! ✅

### Netlify (Free, User-Friendly)
1. Go to netlify.com
2. Import your GitHub repo
3. Click Deploy
4. Done! ✅

---

## ✅ Pre-Deployment Checklist

- [ ] Updated your name
- [ ] Updated email
- [ ] Updated GitHub/LinkedIn
- [ ] Added your projects
- [ ] Updated skills
- [ ] Updated experience
- [ ] Tested on mobile (F12)
- [ ] All links working
- [ ] Ran `npm run build`

---

## 🐛 Quick Fixes

### Changes not showing?
```bash
Ctrl+Shift+R  # Hard refresh browser
```

### Port already in use?
```bash
# Windows: Find and kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID [process_id] /F

# Mac/Linux:
lsof -i :5173
kill -9 [PID]
```

### Build fails?
```bash
rm -rf node_modules
npm install
npm run build
```

---

## 📚 Documentation

| Doc | Purpose |
|-----|---------|
| [PROJECT-OVERVIEW.md](PROJECT-OVERVIEW.md) | What was built |
| [GETTING-STARTED.md](GETTING-STARTED.md) | Installation |
| [CUSTOMIZATION.md](CUSTOMIZATION.md) | How to change things |
| [DEPLOYMENT.md](DEPLOYMENT.md) | How to deploy |

---

## 🎯 Typical Timeline

| Task | Time |
|------|------|
| Setup | 10 min |
| Basic customization | 15 min |
| Full customization | 1 hour |
| Testing | 15 min |
| Deployment | 10 min |
| **Total** | **~2 hours** |

---

## 🔗 Important Links

- **Node.js**: https://nodejs.org
- **Vercel**: https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub**: https://github.com
- **React Docs**: https://react.dev

---

## 📞 Common Commands

```bash
# Navigate to project
cd d:\Portfolio

# Install all dependencies
npm install

# Start dev server
npm run dev

# Stop dev server
Ctrl + C

# Build production version
npm run build

# See production version locally
npm run preview

# Deploy (GitHub Pages)
npm run deploy

# Update npm
npm install -g npm@latest

# Check Node version
node --version
```

---

## 🎨 Color Customization Quick Guide

Find in `tailwind.config.js`:

```javascript
colors: {
  primary: '#0f172a',      // Dark background
  secondary: '#1e293b',    // Lighter background
  accent: '#3b82f6',       // Main color
  accentPurple: '#8b5cf6', // Secondary color
}
```

**Hex color picker**: https://htmlcolorcodes.com

---

## 📱 Responsive Preview

Press `F12` in browser → Click device icon → Choose device

Mobile sizes:
- iPhone: 375px
- iPad: 768px  
- Tablet: 1024px
- Desktop: 1440px

---

## 🚀 Deployment Comparison

| Platform | Setup | Speed | Features | Price |
|----------|-------|-------|----------|-------|
| **GitHub Pages** | 5 min | Good | Free | Free |
| **Vercel** | 2 min | ⚡ Fast | Many | Free tier |
| **Netlify** | 2 min | Good | Many | Free tier |

**Recommendation**: Vercel for best experience

---

## 💡 Pro Tips

1. **Use a custom domain**
   - Makes your portfolio professional
   - $10-15/year
   - All platforms support it

2. **Update your portfolio regularly**
   - Add new projects
   - Update skills
   - Keep it fresh

3. **Share your portfolio**
   - LinkedIn
   - Resume
   - Email signatures
   - GitHub bio

4. **Monitor your portfolio**
   - Check Google Analytics
   - See what visitors click
   - Improve based on data

5. **Keep code clean**
   - Good for you learning
   - Shows code quality to recruiters

---

## 🎓 Learning While Building

Concepts you'll learn:
- ✅ React components
- ✅ Tailwind CSS
- ✅ Responsive design
- ✅ Git & GitHub
- ✅ Web deployment
- ✅ Modern web dev

Great for your resume!

---

## 📊 Files Count

- **Configuration**: 6 files
- **React Components**: 8 files
- **Documentation**: 9 files
- **Config**: 5 files
- **Total**: ~28 files

Everything is organized and ready!

---

## ✨ Features At a Glance

- ✅ 8 Section pages
- ✅ Fully responsive
- ✅ Smooth animations
- ✅ Modern design
- ✅ Easy to customize
- ✅ Production ready
- ✅ SEO optimized
- ✅ Fast performance

---

## 🎉 You Have Everything!

✅ Full source code
✅ Complete documentation
✅ Setup instructions
✅ Customization guide
✅ Deployment guide
✅ Troubleshooting help
✅ Best practices

**You're ready to launch! 🚀**

---

## 📞 When You're Stuck

1. Check [DOCUMENTATION-INDEX.md](DOCUMENTATION-INDEX.md)
2. Search the relevant document
3. Google the error
4. Check platform help

---

## ⏱️ Time Management

| If you have | Do this |
|-------------|---------|
| **5 min** | Read PROJECT-OVERVIEW.md |
| **15 min** | Run `npm install && npm run dev` |
| **30 min** | Basic customization |
| **1 hour** | Full customization |
| **1.5 hours** | Test & deploy |

---

## 🌟 Next Steps

1. ✅ `npm install`
2. ✅ `npm run dev`
3. ✅ Customize information
4. ✅ Test on mobile
5. ✅ `npm run build`
6. ✅ Deploy online
7. ✅ Share with world! 🎉

---

## 📝 Notes

```
Your Portfolio Path: d:\Portfolio
Development URL: http://localhost:5173
Documentation: See DOCUMENTATION-INDEX.md
Help: Start with PROJECT-OVERVIEW.md
```

---

**Print this card and keep it handy!**

*Built with React + Tailwind CSS for Rajat Kaware*
