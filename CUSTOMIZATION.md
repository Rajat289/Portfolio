# 🔧 Customization Guide

## Quick Customization

### 1. Update Your Name & Title

**File**: `src/components/sections/Hero.jsx`

Replace:
```javascript
const fullText = "AI & Machine Learning Enthusiast"
```

With your title:
```javascript
const fullText = "Your Custom Title Here"
```

---

### 2. Update Contact Information

**File**: `src/components/sections/Contact.jsx` and `src/components/Footer.jsx`

Find and replace:
- `rajatkaware2005@gmail.com` → Your email
- `+91-XXXXXXXXXX` → Your phone (or remove)
- GitHub link → Your GitHub profile
- LinkedIn link → Your LinkedIn profile

---

### 3. Update About Section

**File**: `src/components/sections/About.jsx`

Modify the text in the left column:
```javascript
<p className="text-gray-300 leading-relaxed">
  I'm a Computer Science undergraduate at <span className="text-accent font-semibold">Your University</span>, graduating in 20XX with a strong CGPA of X.X/10.
</p>
```

---

### 4. Add Your Projects

**File**: `src/components/sections/Projects.jsx`

Edit the `projects` array:
```javascript
{
  id: 1,
  title: 'Your Project Name',
  description: 'Your project description here...',
  technologies: ['Tech1', 'Tech2', 'Tech3'],
  keyFeatures: [
    'Feature 1',
    'Feature 2',
    'Feature 3',
  ],
  learnings: 'What you learned...',
  github: 'https://github.com/yourusername/project',
  color: 'from-blue-500 to-cyan-500', // Choose different colors
}
```

Available color combos:
- `from-blue-500 to-cyan-500`
- `from-purple-500 to-pink-500`
- `from-orange-500 to-red-500`
- `from-green-500 to-emerald-500`
- `from-indigo-500 to-blue-500`
- `from-violet-500 to-purple-500`

---

### 5. Update Skills

**File**: `src/components/sections/Skills.jsx`

Modify the `skillCategories` array:
```javascript
{
  title: 'Programming Languages',
  skills: ['Python', 'Java', 'SQL', 'JavaScript'],
  color: 'from-blue-500 to-cyan-500',
},
```

Add as many categories as you need!

---

### 6. Update Experience

**File**: `src/components/sections/Experience.jsx`

Edit the `experiences` array:
```javascript
{
  title: 'Your Job Title',
  company: 'Company Name',
  location: 'City, State',
  period: 'Month Year – Present',
  description: 'Brief description of your role...',
  achievements: [
    'Achievement 1',
    'Achievement 2',
    'Achievement 3',
  ],
  skills: ['Skill1', 'Skill2', 'Skill3'],
},
```

---

### 7. Update Certifications

**File**: `src/components/sections/Achievements.jsx`

Edit the `certifications` array:
```javascript
{
  title: 'Certification Name',
  issuer: 'Issuing Organization',
  platform: 'Platform',
  date: '2024',
  description: 'Brief description...',
  color: 'from-blue-500 to-cyan-500',
}
```

---

### 8. Update Competitive Programming

**File**: `src/components/sections/Achievements.jsx`

Edit the `programmingPlatforms` array:
```javascript
{
  platform: 'LeetCode',
  description: 'Your description here',
  stats: '200+ Problems Solved',
  link: 'https://leetcode.com/yourusername',
},
```

---

### 9. Change Color Scheme

**File**: `tailwind.config.js`

```javascript
colors: {
  primary: '#0f172a',      // Main dark background
  secondary: '#1e293b',    // Secondary dark background
  accent: '#3b82f6',       // Blue accent (primary)
  accentPurple: '#8b5cf6', // Purple accent (secondary)
}
```

Popular color combinations:
- **Blue + Purple** (current): #3b82f6 + #8b5cf6
- **Green + Teal**: #10b981 + #14b8a6
- **Pink + Red**: #ec4899 + #ef4444
- **Orange + Yellow**: #f59e0b + #eab308
- **Cyan + Blue**: #06b6d4 + #0ea5e9

---

### 10. Change Fonts

**File**: `index.html`

Current:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
```

Popular alternatives:
- **Roboto**: `family=Roboto:wght@300;400;500;700`
- **Montserrat**: `family=Montserrat:wght@300;400;600;700`
- **Open Sans**: `family=Open+Sans:wght@300;400;600;700`
- **Ubuntu**: `family=Ubuntu:wght@300;400;500;700`

Then update `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Your Font Name', 'sans-serif'],
},
```

---

## Advanced Customization

### Add a Blog Section

1. Create `src/components/sections/Blog.jsx`
2. Add component import in `src/App.jsx`
3. Add section to the JSX

---

### Add Dark/Light Mode Toggle

Already partially implemented in Navbar. To enhance:
1. Use React Context for state management
2. Toggle classes on document root
3. Persist preference in localStorage

---

### Add GitHub API Integration

```bash
npm install axios
```

Then fetch repositories dynamically:
```javascript
import axios from 'axios'

const fetchGitHubRepos = async (username) => {
  const response = await axios.get(`https://api.github.com/users/${username}/repos`)
  return response.data
}
```

---

### Add Analytics

Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

Replace `GA_ID` with your Google Analytics ID.

---

### Add Email Functionality to Contact Form

Using **Formspree** (Easiest):

1. Sign up at [formspree.io](https://formspree.io)
2. Create new form
3. Copy form ID
4. Update Contact.jsx:

```javascript
const handleSubmit = (e) => {
  e.preventDefault()
  // Your form will work with Formspree endpoint
  fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "Content-Type": "application/json" }
  })
  .then(response => {
    if (response.ok) {
      setSubmitted(true)
    }
  })
}
```

---

## CSS Customization

### Global Styles

**File**: `src/index.css`

Modify or add custom classes:
```css
.my-custom-button {
  @apply px-6 py-3 bg-gradient-to-r from-accent to-accentPurple text-white font-bold rounded-lg transition-all hover:scale-110;
}
```

---

### Animation Customization

Add new keyframes to `tailwind.config.js`:
```javascript
keyframes: {
  customAnimation: {
    '0%': { transform: 'translateX(0)' },
    '100%': { transform: 'translateX(10px)' },
  }
},
animation: {
  customAnimation: 'customAnimation 1s ease-in-out',
}
```

---

## Testing Your Changes

After customization:

```bash
# Start dev server to see live changes
npm run dev

# Build and test production version
npm run build
npm run preview
```

---

## Common Customization Issues

### Issue: Colors not updating
**Solution**: Hard refresh browser (Ctrl+Shift+R)

### Issue: Font not loading
**Solution**: Check Google Fonts import URL in index.html

### Issue: Animations not working
**Solution**: Ensure Tailwind CSS classes are spelled correctly

### Issue: Layout broken on mobile
**Solution**: Use Tailwind responsive classes (sm:, md:, lg:)

---

**Happy customizing! Show us your unique portfolio! 🎨**
