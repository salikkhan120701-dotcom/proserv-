# ProServ - Professional Digital Services Website

🚀 A modern, professional frontend for ProServ digital services company offering web design, freelancing, digital marketing, and SEO services.

## 📋 Features

✨ **Modern Design**
- Beautiful gradient color scheme (Purple & Blue)
- Responsive and mobile-friendly
- Smooth animations and transitions
- Professional layout

🎯 **Core Sections**
- **Homepage** - Hero section with call-to-action
- **Services** - 6 main service categories
  - Web Design
  - Web Development
  - Freelancing Services
  - Digital Marketing
  - SEO Services
  - Analytics & Insights
- **Blog** - Article posting and management
- **Contact** - Multiple contact options
- **About** - Company information

📱 **Responsive Features**
- Mobile hamburger menu
- Tablet optimization
- Desktop-first design
- Touch-friendly buttons

📞 **Contact Options**
- Phone contact link
- Email contact form
- Facebook integration
- Instagram integration

📝 **Blog System**
- Article listing page
- Article cards with previews
- Category tags
- Author information
- Date stamps
- Sample articles included

## 📁 Project Structure

```
proserv-/
├── index.html              # Main homepage
├── blog.html               # Blog listing page
├── styles/
│   ├── main.css           # Main stylesheet
│   └── responsive.css     # Mobile responsive styles
├── scripts/
│   ├── main.js            # Main JavaScript functionality
│   └── blog.js            # Blog page functionality
├── README.md              # This file
└── .gitignore             # Git ignore configuration
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)
- Git for version control

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/salikkhan120701-dotcom/proserv-.git
   cd proserv-
   ```

2. **Open in browser**
   - Option 1: Double-click `index.html`
   - Option 2: Use Live Server extension in VS Code
   - Option 3: Run a local server
     ```bash
     # Python 3
     python -m http.server 8000
     # Python 2
     python -m SimpleHTTPServer 8000
     ```

3. **View the website**
   - Open `http://localhost:8000` in your browser

## 🎨 Customization

### Update Contact Information

Edit `index.html` lines for contact details:
```html
<!-- Update phone number -->
<a href="tel:+92XXXXXXXXXX">+92 XXX XXXXXXX</a>

<!-- Update email -->
<a href="mailto:info@proserv.com">info@proserv.com</a>

<!-- Update social links -->
<a href="https://facebook.com/proserv" target="_blank">
<a href="https://instagram.com/proserv" target="_blank">
```

### Change Colors

Edit `styles/main.css` to modify the color scheme:
```css
/* Current primary color: #667eea (Purple-Blue) */
/* Current secondary color: #764ba2 (Deep Purple) */
/* Current accent color: #ff6b6b (Red) */
```

### Add New Blog Articles

Edit `scripts/blog.js` and add to the `articles` array:
```javascript
{
    id: 7,
    title: "Your Article Title",
    excerpt: "Article summary...",
    category: "Category",
    date: "Date",
    author: "Author Name",
    icon: "emoji"
}
```

### Modify Services

Edit `index.html` and update the services grid section with new service cards.

## 🔧 Technical Details

### HTML
- Semantic HTML5 structure
- Proper meta tags for SEO
- Font Awesome icons integration
- Mobile viewport configuration

### CSS
- CSS Grid for layouts
- Flexbox for alignment
- CSS variables for easy customization
- Media queries for responsiveness
- Gradient backgrounds
- Smooth transitions and animations

### JavaScript
- Vanilla JavaScript (no frameworks)
- Mobile menu toggle functionality
- Smooth scroll anchors
- Form validation
- Intersection Observer for animations
- Active nav link indicator

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 Form Handling

Currently, the contact form shows a confirmation message. To actually send emails:

1. **Option 1**: Use a backend service (Node.js, PHP, Python)
2. **Option 2**: Use third-party service (Formspree, Netlify Forms)
3. **Option 3**: Integrate with email service API

## 📚 Content Management

For a more robust blog system, consider:
- Backend database (MongoDB, MySQL)
- CMS integration (WordPress, Contentful)
- Headless CMS solution
- Static site generator (Jekyll, Hugo)

## 🚀 Deployment

### GitHub Pages
```bash
git push origin main
# Enable GitHub Pages in repository settings
# Select 'main' branch as source
```

### Netlify
1. Connect your GitHub repository
2. Set build command: (leave empty for static)
3. Set publish directory: `/`
4. Deploy

### Vercel
1. Import your GitHub repository
2. Deploy automatically
3. Set custom domain

## 🐛 Known Issues

- Contact form doesn't send actual emails (need backend)
- Blog articles are hardcoded (need database)
- No admin panel for content management (need backend)

## 📋 TODO / Future Enhancements

- [ ] Add backend for email sending
- [ ] Create admin panel for blog management
- [ ] Add database integration
- [ ] Implement user authentication
- [ ] Add search functionality
- [ ] Create portfolio/work showcase section
- [ ] Add testimonials section
- [ ] Implement dark mode
- [ ] Add newsletter signup
- [ ] Analytics integration

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**ProServ Team**
- Website: [ProServ](https://github.com/salikkhan120701-dotcom/proserv-)
- Email: info@proserv.com
- Facebook: [@proserv](https://facebook.com/proserv)
- Instagram: [@proserv](https://instagram.com/proserv)

## 🤝 Contributing

Contributions are welcome! Please feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support, email us at info@proserv.com or contact us through:
- Phone: +92 XXX XXXXXXX
- Facebook: facebook.com/proserv
- Instagram: instagram.com/proserv

---

**Last Updated**: July 18, 2026

**Version**: 1.0.0
