# Rajat Kaware - Professional Portfolio Website

A modern, responsive portfolio website showcasing expertise in Machine Learning, Deep Learning, and Software Development. Built with React and Tailwind CSS.

## 🌟 Features

- **Modern Design**: Clean, professional, and tech-forward aesthetic
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Dark Theme**: Eye-friendly dark mode with blue/purple accent colors
- **Smooth Animations**: Fade-in and slide-in animations for enhanced user experience
- **Component-Based Architecture**: Reusable, maintainable React components
- **Performance Optimized**: Fast loading and optimized bundle size
- **SEO-Friendly**: Semantic HTML and meta tags for search engine visibility
- **Interactive Contact Form**: Functional contact form with validation

## 📋 Sections

1. **Hero Section** - Eye-catching introduction with CTA buttons
2. **About Me** - Professional background and expertise overview
3. **Skills** - Categorized technical skills with visual badges
4. **Projects** - Detailed project cards showcasing major work
5. **Experience** - Professional internship and work history
6. **Achievements** - Certifications and competitive programming stats
7. **Contact** - Contact information and message form

## 🛠 Tech Stack

- **Frontend Framework**: React 18.2.0
- **Styling**: Tailwind CSS 3.3.0
- **Build Tool**: Vite 5.0.0
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Fonts**: Google Fonts (Poppins + Inter)

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Steps

1. **Clone or navigate to the project directory**
```bash
cd portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

## 🚀 Deployment

### Option 1: Deploy to GitHub Pages

1. **Update package.json**
```json
"homepage": "https://yourusername.github.io",
```

2. **Build the project**
```bash
npm run build
```

3. **Deploy using gh-pages**
```bash
npm run deploy
```

### Option 2: Deploy to Vercel

1. **Create account on [Vercel](https://vercel.com)**

2. **Import your GitHub repository**
   - Connect Vercel with your GitHub account
   - Select this repository
   - Vercel will automatically detect React + Vite setup

3. **Configure settings**
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Deploy**
   - Click "Deploy" button
   - Your site will be live in seconds

### Option 3: Deploy to Netlify

1. **Create account on [Netlify](https://netlify.com)**

2. **Connect GitHub Repository**
   - Sign up with GitHub
   - Authorize Netlify
   - Select this repository

3. **Configure build settings**
   - Build Command: `npm run build`
   - Publish Directory: `dist`

4. **Deploy**
   - Click "Deploy site"
   - Custom domain setup available in Netlify dashboard

## 📁 Project Structure

```
portfolio/
├── index.html                 # Main HTML file
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js        # Tailwind CSS config
├── postcss.config.js         # PostCSS configuration
├── .gitignore                # Git ignore rules
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx              # Main App component
│   ├── index.css            # Global styles
│   └── components/
│       ├── Navbar.jsx       # Navigation component
│       ├── Footer.jsx       # Footer component
│       └── sections/
│           ├── Hero.jsx     # Hero section
│           ├── About.jsx    # About me section
│           ├── Skills.jsx   # Skills section
│           ├── Projects.jsx # Projects showcase
│           ├── Experience.jsx # Work experience
│           ├── Achievements.jsx # Certs & achievements
│           └── Contact.jsx  # Contact form
└── README.md               # This file
```

## 🎨 Customization

### Edit Personal Information
- **Hero Section**: Update headline in `src/components/sections/Hero.jsx`
- **About Section**: Modify content in `src/components/sections/About.jsx`
- **Skills**: Update categories in `src/components/sections/Skills.jsx`
- **Projects**: Edit projects in `src/components/sections/Projects.jsx`
- **Experience**: Update internship details in `src/components/sections/Experience.jsx`
- **Contact**: Modify contact info in `src/components/sections/Contact.jsx` and `src/components/Footer.jsx`

### Color Scheme
Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  primary: '#0f172a',
  secondary: '#1e293b',
  accent: '#3b82f6',
  accentPurple: '#8b5cf6',
}
```

### Fonts
- Edit `index.html` to change Google Fonts imports
- Update font-family in `tailwind.config.js`

## 📞 Contact Information

- **Email**: rajatkaware2005@gmail.com
- **Location**: Nagpur, Maharashtra, India
- **GitHub**: [GitHub Profile](https://github.com)
- **LinkedIn**: [LinkedIn Profile](https://linkedin.com)

## 📄 Resume

To add a resume PDF:
1. Place your resume file in the `public/` folder
2. Update the download link in `src/components/sections/Hero.jsx`

## 🔧 Available Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to GitHub Pages (after setup)
npm run deploy
```

## 🚀 Performance Optimization

- **Code Splitting**: Automatic with Vite
- **Image Optimization**: Consider using optimized image formats
- **Lazy Loading**: Implement lazy loading for images if needed
- **Minification**: Automatic in production build
- **Caching**: Configure in deployment platform

## 🌐 SEO

The portfolio includes:
- Meta description
- Meta keywords
- Semantic HTML tags
- Proper heading hierarchy
- Alt text for images
- Open Graph tags (can be added)

## 📱 Responsive Design

The website is fully responsive and tested for:
- Mobile devices (320px - 480px)
- Tablets (481px - 768px)
- Desktops (769px and above)
- Ultra-wide screens (2560px+)

## 🐛 Troubleshooting

### Port Already in Use
```bash
# On Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# On macOS/Linux
lsof -i :5173
kill -9 <PID>
```

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run build
```

### Deployment Issues
- Ensure `npm run build` completes without errors
- Verify `dist/` folder is created
- Check platform-specific deployment requirements

## 📚 Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)
- [React Icons](https://react-icons.github.io/react-icons/)

## 📝 License

This portfolio template is open source and available under the MIT License.

## 🎯 Next Steps

1. Replace placeholder GitHub and LinkedIn links
2. Add actual project links and GitHub repositories
3. Update contact information with real phone number
4. Add actual resume PDF file
5. Customize colors and fonts to match your brand
6. Test on all devices and browsers
7. Deploy to your chosen platform

## 💡 Future Enhancements

- Dark/Light mode toggle (can be extended)
- Blog section for technical articles
- GitHub API integration for live project data
- Blog section with markdown support
- Comments and interactions
- Analytics integration
- Newsletter signup

---

**Built with ❤️ by Rajat Kaware**

For any questions or support, reach out via email or connect on LinkedIn.
