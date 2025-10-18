# Margaret Jemituwi — Luxury Landing Page

A premium, fully responsive landing page and portfolio for Margaret Jemituwi, Confidence Coach & Entrepreneur.

## 📋 Features

- **Responsive Design**: Mobile-first approach, works perfectly on all devices
- **Glass Morphism Navigation**: Modern sticky navbar with blur effect
- **Smooth Animations**: Intersection Observer for reveal animations, parallax scrolling
- **Interactive Modals**: Service and portfolio modals with smooth transitions
- **Testimonials Carousel**: Auto-advancing carousel with manual controls
- **Contact Form**: Integrated with FormSubmit.co for email delivery
- **WhatsApp Integration**: Direct WhatsApp CTA buttons throughout
- **SEO Optimized**: Structured data (JSON-LD), Open Graph tags, meta descriptions
- **Performance**: Lazy-loaded images, optimized CSS/JS, minimal external dependencies
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

## 📁 File Structure

\`\`\`
margaret-site/
├── index.html          # Main landing page
├── thank-you.html      # Thank you page after form submission
├── styles.css          # All styling (CSS variables, responsive design)
├── scripts.js          # Vanilla JavaScript (ES6)
├── assets/             # Images and icons
│   ├── hero.webp
│   ├── portrait.webp
│   └── service-icons/
└── README.md           # This file
\`\`\`

## 🚀 Getting Started

### Option 1: Direct File Usage
1. Download all files to your local machine
2. Replace placeholder images in the \`assets/\` folder with your own
3. Update contact information in \`index.html\` and \`scripts.js\`
4. Open \`index.html\` in your browser

### Option 2: Deploy to Vercel
1. Push files to a GitHub repository
2. Connect to Vercel and deploy
3. Update environment variables if needed

### Option 3: Deploy to Netlify
1. Drag and drop the folder to Netlify
2. Configure form settings in Netlify dashboard

## 🎨 Customization

### Colors
Edit CSS variables in \`styles.css\`:
\`\`\`css
:root {
    --primary-color: #0A1D3B;      /* Deep royal blue */
    --accent-gold: #D4AF37;         /* Gold accent */
    --white: #FFFFFF;
    --text-muted: #9AA3B2;
    --text-light: #E6E9EE;
    --bg-light: #F5F7FA;
}
\`\`\`

### Fonts
Fonts are loaded from Google Fonts. To change:
1. Update the \`<link>\` tag in \`index.html\` head
2. Update font-family in CSS variables

### Images
Replace placeholder images:
- Hero image: Update \`src\` in \`.image-card img\`
- Portfolio images: Update portfolio grid images
- Testimonial avatars: Update testimonial author images

### Contact Form
The form is configured to use FormSubmit.co:
1. Update the form \`action\` URL with your FormSubmit endpoint
2. Update the \`_next\` hidden input to your thank-you page URL
3. Update email address in contact section

### WhatsApp Link
Replace \`https://wa.link/qgfh4w\` with your WhatsApp link throughout the site

### Social Links
Update social media URLs in the footer:
- LinkedIn: \`https://www.linkedin.com/in/margaret-jemituwi/\`
- Facebook: \`https://www.facebook.com/jemituwi/\`

## 📧 Form Configuration

The contact form uses FormSubmit.co (free service):

1. First submission will send you a confirmation email
2. Click the link in the confirmation email to activate
3. All future submissions will be sent to your email

To change the recipient email:
1. Go to FormSubmit.co
2. Create a new form endpoint
3. Update the form \`action\` attribute

## 🖼️ Image Optimization

For best performance:
- Use WebP format for images
- Recommended sizes:
  - Hero image: 2000x1200px
  - Portrait: 800x800px
  - Portfolio items: 600x600px
- Compress images using tools like TinyPNG or Squoosh

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast meets WCAG standards
- Form labels properly associated with inputs

## 📱 Responsive Breakpoints

- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## 🔍 SEO

- Meta tags for search engines
- Open Graph tags for social sharing
- JSON-LD structured data (Person schema)
- Semantic HTML elements
- Descriptive alt text on images

## 🚀 Performance Tips

1. **Images**: Use WebP format and lazy loading
2. **CSS**: Minify in production
3. **JavaScript**: Minify in production
4. **Fonts**: Using \`font-display: swap\` for better performance
5. **Caching**: Configure server caching headers

## 🐛 Troubleshooting

### Form not sending emails
- Check FormSubmit.co confirmation email
- Verify form \`action\` URL is correct
- Check browser console for errors

### Images not loading
- Verify image paths are correct
- Check file extensions (.webp, .jpg, .png)
- Ensure images are in the \`assets/\` folder

### Animations not working
- Check browser console for JavaScript errors
- Ensure JavaScript is enabled
- Verify CSS animations are not disabled in browser settings

## 📄 License

This template is provided as-is for Margaret Jemituwi's use.

## 📞 Support

For issues or customization help:
- Email: Margaretjemituwi@gmail.com
- WhatsApp: https://wa.link/qgfh4w
- LinkedIn: https://www.linkedin.com/in/margaret-jemituwi/

---

**Last Updated**: October 2025
**Version**: 1.0
