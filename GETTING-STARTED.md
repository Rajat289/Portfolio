# 📖 Complete Setup & Installation Guide

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Running the Project](#running-the-project)
4. [First Customizations](#first-customizations)
5. [Building for Production](#building-for-production)
6. [Deployment](#deployment)
7. [Troubleshooting](#troubleshooting)

---

## System Requirements

### Required
- **Node.js**: v16.0.0 or higher
- **npm**: v8.0.0 or higher (comes with Node.js)
- **Git**: v2.30.0 or higher (for version control)
- **Code Editor**: VS Code recommended

### Optional
- **GitHub Account**: For deploying to GitHub Pages
- **Vercel Account**: For easy deployment
- **Netlify Account**: Alternative deployment option

---

## Installation Steps

### Step 1: Install Node.js

**Windows:**
1. Download from [nodejs.org](https://nodejs.org)
2. Choose LTS (Long Term Support) version
3. Run installer and follow prompts
4. Verify installation:
```cmd
node --version
npm --version
```

**macOS:**
```bash
brew install node
```

**Linux (Ubuntu):**
```bash
sudo apt update
sudo apt install nodejs npm
```

### Step 2: Verify Installation

```bash
node --version  # Should show v16.0.0 or higher
npm --version   # Should show v8.0.0 or higher
```

### Step 3: Navigate to Project Folder

**Windows (PowerShell):**
```powershell
cd d:\Portfolio
```

**macOS/Linux (Terminal):**
```bash
cd ~/Portfolio  # or wherever your portfolio folder is
```

### Step 4: Install Dependencies

```bash
npm install
```

This will:
- Read package.json
- Download all required packages
- Create node_modules folder
- Generate package-lock.json

**This may take 2-5 minutes depending on internet speed.**

---

## Running the Project

### Development Mode

Start the development server:
```bash
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in 000 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

**Open your browser** and go to: `http://localhost:5173`

### Access from Other Devices

To view from another device on same network:
1. Find your computer's IP: 
   - **Windows**: `ipconfig` → look for IPv4
   - **Mac/Linux**: `ifconfig` → look for inet
2. Visit: `http://YOUR_IP:5173`

### Stop Development Server

Press `Ctrl + C` in terminal

---

## First Customizations

### Essential Updates (Do These First!)

#### 1. Update Your Name
**File**: `src/components/sections/Hero.jsx`
```javascript
// Line 11 - Change this:
const fullText = "AI & Machine Learning Enthusiast"
// To your title:
const fullText = "Rajat Kaware | ML Engineer & Developer"
```

#### 2. Update Email
**File**: `src/components/sections/Contact.jsx`

Find and replace:
- `rajatkaware2005@gmail.com` → Your email

**File**: `src/components/Footer.jsx`

Find and replace:
- `rajatkaware2005@gmail.com` → Your email

#### 3. Update GitHub & LinkedIn Links
- Search for `https://github.com` → Replace with your GitHub
- Search for `https://linkedin.com` → Replace with your LinkedIn

#### 4. Update Location
**File**: `src/components/Footer.jsx`
```javascript
// Replace "Nagpur, Maharashtra, India"
```

### Verify Changes

After editing, save files and:
1. Look at browser (auto-refreshes)
2. Check for any errors in terminal
3. Refresh page if needed (F5)

---

## Building for Production

### Create Optimized Build

```bash
npm run build
```

This:
- Minifies code
- Optimizes images
- Bundles components
- Creates dist/ folder

**Output:**
```
vite v5.0.0 building for production...
✔ 100 modules transformed.
dist/index.html                   0.50 kB
dist/assets/main-xxx.js          xx.xx kB
dist/assets/main-xxx.css        x.xx kB
```

### Test Production Build Locally

```bash
npm run preview
```

Visit: `http://localhost:4173` to see production version

### Verify Build Quality

When build completes:
- ✅ No error messages
- ✅ dist/ folder created
- ✅ dist/index.html exists
- ✅ Size is reasonable

---

## Deployment

### Option A: GitHub Pages (Recommended)

**Setup:**

1. Create GitHub repository:
   - Go to [github.com/new](https://github.com/new)
   - Repo name: `portfolio` (or any name)
   - Make it Public
   - Click "Create repository"

2. Initialize git in your project:
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main
```

3. Build and deploy:
```bash
npm run build
npm run deploy
```

**Access at:**
- `https://yourusername.github.io/portfolio`
- or `https://yourusername.github.io` (if repo is named username.github.io)

---

### Option B: Vercel (Easiest)

1. Sign up at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"
5. Done! Your site is live

**Access at:**
- `https://portfolio-xxxxx.vercel.app`
- or your custom domain

---

### Option C: Netlify

1. Sign up at [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub
4. Select your portfolio repository
5. Click "Deploy site"

**Access at:**
- `https://portfolio-xxxxx.netlify.app`
- or your custom domain

---

## Troubleshooting

### Problem: npm install fails

**Solution 1:** Clear npm cache
```bash
npm cache clean --force
npm install
```

**Solution 2:** Delete and reinstall
```bash
rm -r node_modules
npm install
```

**Solution 3:** Check Node.js version
```bash
node --version  # Should be v16+
npm install
```

---

### Problem: Port 5173 already in use

**Windows:**
```cmd
netstat -ano | findstr :5173
taskkill /PID [NUMBER] /F
npm run dev
```

**Mac/Linux:**
```bash
lsof -i :5173
kill -9 [PID]
npm run dev
```

---

### Problem: Changes not showing in browser

1. Save all files (Ctrl+S)
2. Hard refresh browser (Ctrl+Shift+R)
3. If still not working, restart dev server:
   ```bash
   # Press Ctrl+C in terminal
   npm run dev
   ```

---

### Problem: Build fails with errors

```bash
# Try rebuilding:
rm -rf dist
npm run build

# If that doesn't work:
rm -rf node_modules
npm install
npm run build
```

---

### Problem: Deployment shows blank page

1. Check if `dist/index.html` exists
2. Verify all paths are correct
3. Check browser console for errors (F12)
4. Clear browser cache
5. Wait 5 minutes and refresh

---

### Problem: Styles/colors not loading

1. Save all CSS files
2. Hard refresh (Ctrl+Shift+R)
3. Check if Tailwind CSS is generating properly:
   ```bash
   npm run build
   ```

---

### Problem: Images not showing

1. Check image paths in code
2. Verify images are in correct folder
3. Use relative paths: `./image.jpg` not `image.jpg`
4. For deployment, use absolute paths from public folder

---

## Next Steps Checklist

After successful setup:

- [ ] Run `npm install`
- [ ] Update your name and contact info
- [ ] Update projects section with your projects
- [ ] Update skills with your skills
- [ ] Test on mobile (F12 → toggle device toolbar)
- [ ] Run `npm run build`
- [ ] Deploy to GitHub Pages / Vercel / Netlify
- [ ] Share your portfolio URL!

---

## Quick Reference Commands

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages (after GitHub setup)
npm run deploy

# Check for dependency updates
npm outdated

# Update all dependencies
npm update

# Check for security issues
npm audit

# Fix security issues
npm audit fix
```

---

## Getting Help

If you get stuck:

1. **Check the error message** - Copy the exact error text
2. **Search similar issues** on:
   - [GitHub Issues](https://github.com)
   - [Stack Overflow](https://stackoverflow.com)
   - [React Documentation](https://react.dev)

3. **Common fixes:**
   - Restart dev server
   - Clear browser cache
   - Reinstall node_modules
   - Check Node.js version

4. **Check deployment platform:**
   - GitHub Pages: [Help](https://docs.github.com/en/pages)
   - Vercel: [Documentation](https://vercel.com/docs)
   - Netlify: [Support](https://docs.netlify.com)

---

## System Specifications

Recommended for best experience:

| Component | Requirement |
|-----------|------------|
| RAM | 4GB minimum |
| Disk Space | 1GB for project + dependencies |
| Internet | Broadband (for npm install) |
| Browser | Chrome, Firefox, Safari, Edge (latest) |
| OS | Windows 10+, macOS 10.15+, Ubuntu 18.04+ |

---

**You're all set! Follow these steps and your portfolio will be live. Enjoy! 🚀**

For detailed customization, see: [CUSTOMIZATION.md](CUSTOMIZATION.md)
For deployment details, see: [DEPLOYMENT.md](DEPLOYMENT.md)
