---
description: Repository Information Overview
alwaysApply: true
---

# Portfolio Website Information

## Summary
A responsive personal portfolio website for Kumar Sarish, showcasing skills, projects, certifications, and contact information. The website features smooth animations, interactive elements, and a modern design with a dark theme.

## Structure
- **Root Directory**: Contains main HTML, CSS, and JavaScript files
- **images/**: Contains all image assets used throughout the website
- **videos/**: Contains video files for project demonstrations
- **Portfolioo-main/**: Duplicate directory with the same structure (likely a result of extraction)

## Language & Runtime
**Language**: HTML5, CSS3, JavaScript (ES6+)
**Build System**: None (static website)
**Deployment**: Static file hosting

## Dependencies
**External Libraries**:
- Boxicons (v2.1.4) - Icon library
- AOS (Animate On Scroll) - Animation library
- Google Fonts - Typography (Poppins, Roboto, Space Grotesk)

## Main Components

### Frontend Structure
- **index.html**: Main entry point containing the website structure
- **style.css**: Styling for all components with responsive design
- **app.js**: JavaScript functionality for animations, form handling, and interactivity

### Key Features
- Responsive navigation with mobile sidebar
- Animated hero section with 3D elements
- Project showcase with GitHub links
- Certifications carousel
- Contact form with FormSubmit integration
- Smooth scrolling and reveal animations

### Interactive Elements
- Animated circles in hero section
- Project cards with hover effects
- Certification carousel with navigation
- Contact form with validation and submission handling
- Resume download functionality

## Contact Form Integration
**Service**: FormSubmit
**Endpoint**: https://formsubmit.co/ajax/kumarsarish16@gmail.com
**Configuration**:
```javascript
fetch('https://formsubmit.co/ajax/kumarsarish16@gmail.com', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    },
    body: JSON.stringify(formData)
})
```

## Performance Optimizations
- Lazy loading for images and videos
- Animation state management (pausing when tab not visible)
- Reduced motion support for accessibility
- Optimized scroll event handling
- Responsive design for all screen sizes