# 🚀 Deployment Guide - Rajat Kaware Portfolio

## Pre-Deployment Checklist

- [ ] All personal information updated
- [ ] Resume PDF ready
- [ ] GitHub links updated
- [ ] LinkedIn profile URL added
- [ ] Contact form email configured
- [ ] Mobile responsiveness tested
- [ ] All animations working smoothly
- [ ] No console errors
- [ ] Build completes without warnings

## Step-by-Step Deployment

### 1. GitHub Pages Deployment

**Setup:**

1. Create a GitHub repository named `yourusername.github.io`
   - Replace `yourusername` with your actual GitHub username

2. Clone the repository locally (or initialize git in your portfolio folder)

3. Update `package.json` if needed:
```json
{
  "homepage": "https://yourusername.github.io"
}
```

4. Install gh-pages (if not already in dependencies):
```bash
npm install --save-dev gh-pages
```

**Deploy:**
```bash
npm run build
npm run deploy
```

Your portfolio will be live at `https://yourusername.github.io`

**Maintenance:**
- To make updates, edit files, commit changes, and run `npm run deploy`
- GitHub Pages updates within 1-2 minutes

---

### 2. Vercel Deployment (Recommended)

**Easiest & Fastest Method**

**Setup:**

1. Create account at [vercel.com](https://vercel.com)

2. Click "New Project" → "Import Git Repository"

3. Sign in with GitHub and select your portfolio repository

4. Configure project settings:
   - **Framework**: React
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `dist` (auto-detected)
   - **Environment Variables**: Leave empty (unless needed)

5. Click "Deploy"

**Your portfolio is instantly live!**

**Custom Domain:**
1. Go to project settings → "Domains"
2. Add your custom domain
3. Follow DNS configuration steps
4. Your domain will point to Vercel in ~5 minutes

**Auto-Deployment:**
- Future commits to main branch automatically deploy
- No manual steps needed

---

### 3. Netlify Deployment

**Setup:**

1. Sign up at [netlify.com](https://netlify.com) with GitHub

2. Click "New site from Git"

3. Choose your repository

4. Configure settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`

5. Click "Deploy site"

6. Visit the auto-generated URL (e.g., `your-site-12345.netlify.app`)

**Custom Domain:**
1. In site settings → "Domain settings"
2. Add custom domain
3. Update DNS records as instructed

**Environment Variables:**
- Go to "Site settings" → "Build & deploy" → "Environment"
- Add any environment variables needed

---

## Advanced Deployment: Custom Domain

### For All Platforms

1. **Buy a domain** from:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Route53

2. **Connect to deployment platform**
   - GitHub Pages: Add CNAME file
   - Vercel: Add in Vercel dashboard
   - Netlify: Add in Netlify dashboard

3. **Update DNS records** (usually automatic on modern platforms)

Example GitHub Pages setup:
```bash
echo "yourdomain.com" > CNAME
git add CNAME
git commit -m "Add custom domain"
git push origin main
```

---

## Post-Deployment Steps

### 1. Verify Deployment
- [ ] Visit your live URL
- [ ] Test all navigation links
- [ ] Check responsiveness on mobile
- [ ] Verify contact form (note: basic version doesn't send emails)
- [ ] Check all external links

### 2. Submit to Search Engines
- **Google**: Add to [Google Search Console](https://search.google.com/search-console)
- **Bing**: Add to [Bing Webmaster Tools](https://www.bing.com/webmasters)

### 3. Enable HTTPS
- **GitHub Pages**: Automatic
- **Vercel**: Automatic
- **Netlify**: Automatic

### 4. Set Up Analytics (Optional)
Add Google Analytics:
1. Create account at [analytics.google.com](https://analytics.google.com)
2. Add tracking code to `index.html`

---

## Contact Form Configuration

### Important: Default contact form logs to console only

To make the contact form send emails, implement one of:

#### Option 1: Formspree (Easiest)
```jsx
// In Contact.jsx, update the form action
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  {/* form fields */}
</form>
```
Get YOUR_FORM_ID from [formspree.io](https://formspree.io)

#### Option 2: EmailJS
1. Sign up at [emailjs.com](https://emailjs.com)
2. Install: `npm install @emailjs/browser`
3. Update Contact.jsx with EmailJS integration

#### Option 3: Backend API
Create your own backend service to handle emails securely

---

## Troubleshooting Deployment

### Issue: Build fails
**Solution:**
```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Issue: Assets 404 errors
**Solution:** Update `vite.config.js` base path
```js
export default defineConfig({
  base: '/portfolio/', // if deploying to subdirectory
})
```

### Issue: Styles not loading
**Solution:** Clear browser cache (Ctrl+Shift+Delete)

### Issue: Domain not working
**Solution:** Wait 24-48 hours for DNS propagation, or check DNS settings

---

## Performance Optimization

### Before Final Deployment

1. **Optimize Images**
   - Use WebP format
   - Compress PNG/JPG files
   - Use appropriate image sizes

2. **Minify Code**
   - Run: `npm run build`
   - Generates optimized `dist/` folder

3. **Lazy Load Components** (Advanced)
   - Use React.lazy() for above-the-fold content

4. **Monitor Performance**
   - Use Lighthouse in Chrome DevTools
   - Target 90+ score

---

## Continuous Deployment

### GitHub Pages
```bash
# After any changes:
git add .
git commit -m "Update portfolio"
git push origin main
npm run deploy
```

### Vercel/Netlify
```bash
# Simply push to main branch
git add .
git commit -m "Update portfolio"
git push origin main
# Auto-deploys in 1-2 minutes
```

---

## Security Best Practices

1. ✅ Never commit sensitive data
2. ✅ Use environment variables for API keys
3. ✅ Enable branch protection on main
4. ✅ Use HTTPS only (auto on all platforms)
5. ✅ Keep dependencies updated: `npm audit fix`

---

## Rollback (If Something Goes Wrong)

### GitHub
```bash
git log --oneline  # Find previous commit
git revert COMMIT_HASH
git push origin main
npm run deploy
```

### Vercel/Netlify
- Go to Deployments tab
- Click previous successful deployment
- Click "Redeploy" button

---

## Getting Help

If deployment fails:
1. Check build logs in dashboard
2. Review error messages carefully
3. Try on local machine first: `npm run build`
4. Check platform's status page
5. Search similar issues on GitHub
6. Contact platform support

---

## Common Deployment URLs

After deployment, your portfolio will be at:

- **GitHub Pages**: `https://yourusername.github.io`
- **Vercel**: `https://portfolio-yourusername.vercel.app` or custom
- **Netlify**: `https://portfolio-yourusername.netlify.app` or custom
- **Custom**: `https://yourdomain.com`

---

## Next Steps After Deployment

1. ✅ Share on LinkedIn with portfolio link
2. ✅ Add to resume
3. ✅ Share with potential employers
4. ✅ Monitor analytics
5. ✅ Regularly update projects and skills
6. ✅ Keep dependencies updated

---

**Your portfolio is now live! Congratulations! 🎉**
