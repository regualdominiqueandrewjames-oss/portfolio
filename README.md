# Modern Neumorphic Portfolio Website

A sophisticated, modern full-stack developer portfolio website featuring a clean neumorphic design with light mode aesthetics.

## 🎨 Design Philosophy

### Color Scheme
- **Background**: Soft light gray (`#E0E5EC`)
- **Primary Text**: Deep navy (`#1F2937`)
- **Secondary Text**: Medium gray (`#4B5563`)
- **Accent Colors**: Gradient from soft teal (`#64B5F6`) to muted gold (`#D4AF37`)

### Typography
- **Primary Font**: Montserrat (headings, body)
- **Secondary Font**: Poppins (alternative accents)

### Neumorphic Effects
All UI elements feature soft-shadow and highlight effects creating a tactile, paper-like 3D appearance:
- **Raised Elements**: Soft outer shadows with subtle highlights
- **Pressed Inputs**: Inset shadows for depth
- **Interactive Hover**: Transform and shadow transitions

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML structure
├── styles.css          # Complete CSS styling with neumorphic design
├── script.js           # JavaScript interactivity and animations
└── README.md           # This file
```

## 🚀 Getting Started

### Local Development
1. Place files in your web server directory (e.g., `C:\xampp\htdocs\portfolio\`)
2. Open `index.html` in your browser
3. No build process required - pure HTML, CSS, and JavaScript

### Live Server
For best development experience, use VS Code Live Server:
```
npm install -g live-server
live-server
```

## 📖 Website Sections

### 1. **Header & Navigation**
- Sticky header with logo
- Right-aligned navigation menu with rounded tab buttons
- Active link highlights with gradient accent
- Smooth navigation with scroll-based link highlighting

### 2. **Hero Section**
- Split layout with content and profile image
- Bold typography with gradient text
- Call-to-action buttons (Primary and Secondary styles)
- Responsive image frame with neumorphic styling
- Parallax scroll effect

### 3. **About Me**
- Four-card grid layout
- Each card is a soft-embossed neumorphic unit
- Covers: Who I Am, My Approach, Areas of Interest, Philosophy
- Hover animations for interactivity

### 4. **Skills & Technologies**
- Multi-column grid with skill categories
- Categories include: Web Development, Mobile Development, Database & Backend, Tools & DevOps
- Skill tags as interactive "pill" buttons
- Gradient accents on hover

### 5. **Featured Project (Native Flora)**
- Large showcase layout with side-by-side content
- Problem, Solution, and Highlights sections
- Three mobile device mockups with neumorphic frames
- Detailed feature highlights with arrow bullets

### 6. **Web Development Projects**
- Three-column responsive grid
- Project cards with images, descriptions, and skill tags
- Hover effects with image zoom and shadow elevation

### 7. **Mobile Development Projects**
- Two-column responsive grid
- DNSC and ShoeWise app projects
- Mobile-optimized card layouts

### 8. **Timeline**
- Vertical timeline with gradient accent line
- Four milestones (2023-2026)
- Concentric circle markers with embossed styling
- Alternating text layout for visual balance

### 9. **Contact Section**
- Two-column layout: Direct Info + Contact Form
- Social contact cards (Email, GitHub, LinkedIn, Facebook)
- Full message form with validation
- Deeply pressed neumorphic input fields
- Prominent gradient submit button

### 10. **Footer**
- Copyright information
- Minimal, clean design

## 🎯 Features

### Interactivity
- ✅ Smooth scroll navigation
- ✅ Active nav link highlighting based on scroll position
- ✅ Form validation with user feedback
- ✅ Hover animations on cards and buttons
- ✅ Parallax scroll effect on hero image
- ✅ Intersection Observer for scroll-triggered animations
- ✅ Alert notifications for form submission

### Responsive Design
- ✅ Mobile-first approach
- ✅ Breakpoints at 768px and 480px
- ✅ Flexible grid layouts
- ✅ Touch-friendly button sizes
- ✅ Adaptive navigation

### Performance
- ✅ No external dependencies (except fonts)
- ✅ Optimized CSS with variables
- ✅ Smooth animations with GPU acceleration
- ✅ Lazy-loaded intersection observer
- ✅ Minimal JavaScript footprint

### Accessibility
- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy
- ✅ Alt text for images
- ✅ Keyboard navigation support
- ✅ Color contrast compliance

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --bg-primary: #E0E5EC;        /* Background */
    --text-primary: #1F2937;      /* Main text */
    --accent-teal: #64B5F6;       /* Primary accent */
    --accent-gold: #D4AF37;       /* Secondary accent */
}
```

### Add New Sections
1. Add HTML section in `index.html`
2. Create CSS styling with neumorphic shadows
3. Add smooth scroll nav link
4. Update navigation menu

### Update Portfolio Content
Simply edit the HTML text content:
- Replace "Michael Angelo Acera" with your name
- Update project descriptions and details
- Change skill categories and tags
- Modify contact information
- Update social media links

### Replace Placeholder Images
1. Update image URLs in the HTML
2. Use your own images or image service
3. Recommended sizes:
   - Hero image: 350x400px
   - Project cards: 350x200px
   - Mobile mockups: 250x500px

## 📱 Responsive Breakpoints

```css
/* Desktop: Full layout */
Default: All features displayed

/* Tablet: 768px and below */
- Single column for hero
- Adjusted grid columns
- Stack navigation vertically

/* Mobile: 480px and below */
- Single column layouts
- Stacked buttons
- Simplified grid layouts
- Touch-optimized spacing
```

## 🔧 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Form Submission

The contact form includes client-side validation but currently logs messages to console. To enable email sending:

1. **Option 1: Backend Service**
   - Set up a backend endpoint
   - Replace form submission handler in `script.js`

2. **Option 2: Third-party Service**
   - Use Formspree: `https://formspree.io/`
   - Update form action and method

3. **Option 3: Email Service API**
   - Implement EmailJS or SendGrid
   - Add API integration to script.js

## 🎓 Learning Resources

- **Neumorphism**: https://neumorphism.io/
- **CSS Variables**: https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- **Intersection Observer**: https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- **CSS Grid**: https://css-tricks.com/snippets/css/complete-guide-grid/
- **Flexbox**: https://css-tricks.com/snippets/css/a-guide-to-flexbox/

## 📈 Performance Optimization Tips

1. **Image Optimization**
   - Compress images before upload
   - Use appropriate dimensions
   - Consider WebP format

2. **Caching**
   - Enable browser caching
   - Use CDN for static assets

3. **Minification**
   - Minify CSS and JavaScript for production
   - Use build tools like Webpack

4. **Lazy Loading**
   - Implement image lazy loading
   - Consider code splitting for large portfolios

## 🔐 Security Tips

1. Validate all form inputs server-side
2. Use HTTPS in production
3. Sanitize user input before processing
4. Implement rate limiting on contact form
5. Use environment variables for sensitive data

## 📄 License

This portfolio template is open source and free to use for personal projects.

## 👨‍💻 Author

Created as a modern, neumorphic portfolio template for full-stack developers.

---

**Last Updated**: 2026-06-09
**Version**: 1.0.0
