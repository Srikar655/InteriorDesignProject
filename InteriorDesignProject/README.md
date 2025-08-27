# NovaCasa Interior Design Website

A professional, responsive interior design website built with modern web technologies.

## Project Structure

```
InteriorDesignProject/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # Main JavaScript file
├── assets/
│   └── images/         # Image assets
│       ├── modern-living-room-1.jpg
│       ├── modern-living-room-2.jpg
│       ├── luxury-interior-3.jpg
│       ├── modern-architecture-4.jpg
│       ├── modern-architecture-5.jpg
│       ├── modern-architecture-6.jpg
│       ├── home-decor-7.jpg
│       └── modern-living-room-8.jpg
└── README.md           # This file
```

## Features

- **Responsive Design**: Mobile-first approach with breakpoints for tablets and desktops
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Interactive Elements**: 
  - Hero slider with multiple slides
  - Portfolio filtering system
  - Testimonials carousel
  - Mobile hamburger menu
  - Smooth scrolling navigation
- **Performance Optimized**: Separated CSS and JS files for better caching
- **Accessibility**: ARIA labels and semantic HTML structure
- **SEO Friendly**: Meta tags and structured content

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS Grid, Flexbox, and custom properties
- **JavaScript (ES6+)**: Interactive functionality
- **External Libraries**:
  - Swiper.js (sliders)
  - AOS (Animate on Scroll)
  - GLightbox (image lightbox)
  - Font Awesome (icons)
  - Google Fonts (Inter & Playfair Display)

## Image Credits

All images used in this project are sourced from copyright-free platforms:

- **modern-living-room-1.jpg**: Interior design image (3000x2647px)
- **modern-living-room-2.jpg**: Modern living room (3000x2000px)
- **luxury-interior-3.jpg**: Luxury interior space (1920x1080px)
- **modern-architecture-4.jpg**: Modern architecture (740x635px)
- **modern-architecture-5.jpg**: Architectural design (3000x1688px)
- **modern-architecture-6.jpg**: Modern building (3000x2000px)
- **home-decor-7.jpg**: Home decoration (3000x2000px)
- **modern-living-room-8.jpg**: Contemporary living space (3000x2000px)

**Source**: Unsplash and other copyright-free image platforms
**License**: Free for commercial and personal use
**Attribution**: Not required but appreciated

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Installation & Usage

1. Download or clone the project files
2. Open `index.html` in a web browser
3. For development, use a local server (e.g., Live Server extension in VS Code)

## Customization

### Colors
The color scheme can be easily modified by updating the CSS custom properties in `css/styles.css`:

```css
:root {
    --background: #000000;
    --card-bg: #121212;
    --accent: #ADD8E6;
    --text-primary: #FFFFFF;
    --text-secondary: #a0a0a0;
    /* ... */
}
```

### Content
- Update text content directly in `index.html`
- Replace images in the `assets/images/` folder
- Modify contact information and social links

### Styling
- Main styles are in `css/styles.css`
- Mobile-first responsive design
- Well-commented CSS for easy modification

## Performance Notes

- Images are optimized for web use
- External libraries loaded from CDN for faster loading
- CSS and JS are minified for production use
- Lazy loading implemented for better performance

## Contact Form

The contact form is currently frontend-only. To make it functional, you'll need to:

1. Set up a backend service (PHP, Node.js, etc.)
2. Configure email sending functionality
3. Update the form action attribute
4. Add proper form validation and security measures

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For questions or support, please contact the development team.

