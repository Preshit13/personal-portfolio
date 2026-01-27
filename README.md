# Personal Portfolio Website

**Author:** Preshit Pimple  
**Course:** CS5610 - Web Development  
**Class Link:** https://northeastern.instructure.com/courses/245751  
**Institution:** Northeastern University  
**Semester:** Spring 2025

---

## Screenshot

![Portfolio Homepage Screenshot](images/homepage-screenshot.png)

_Note: Screenshot shows the hero section and navigation of the portfolio website_

---

## Project Objective

To create a professional, responsive personal portfolio website that showcases my software engineering experience, technical skills, and academic projects. The website serves as a digital resume for potential employers and demonstrates proficiency in modern web development technologies including HTML5, CSS3, and ES6+ JavaScript.

---

## Project Description

A responsive personal portfolio website showcasing my professional experience, technical skills, and academic projects. Built using vanilla HTML5, CSS3, and ES6+ JavaScript with no frameworks or libraries, following modern web development best practices.

**Live Demo:** [View Portfolio](https://preshit13.github.io/personal-portfolio/)

---

## Creative Differentiator

**3D Card Flip Animation**: The portfolio features interactive project cards that flip in 3D space when hovered (desktop) or tapped (mobile), revealing detailed project information on the back. This creates an engaging user experience while efficiently presenting information.

---

## Features

- Fully responsive design (mobile, tablet, desktop)
- Semantic HTML5 structure
- ES6 JavaScript modules for clean, maintainable code
- Smooth scroll navigation
- Mobile hamburger menu
- Accessibility features (keyboard navigation, ARIA labels)
- Third-party images from Unsplash
- Professional color scheme with interactive animations

---

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, transforms, transitions
- **JavaScript (ES6+)**: Modules, arrow functions, modern syntax
- **Git**: Version control
- **GitHub Pages**: Deployment

---

## Installation & Setup

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Git (optional, for cloning)

### Running Locally

1. **Clone or download this repository**

   ```bash
   git clone https://github.com/Preshit13/personal-portfolio.git
   cd personal-portfolio
   ```

2. **Open index.html in your browser**
   - Simply double-click `index.html`, OR
   - Use a local server (recommended):

     ```bash
     # Python 3
     python -m http.server 8000

     # Then open http://localhost:8000
     ```

3. **No build process or dependencies required** - pure vanilla web technologies

---

## Project Structure

```
personal-portfolio/
├── index.html              # Main HTML file
├── resume.html             # Resume page
├── timeline.html           # Journey timeline (AI-generated)
├── css/
│   └── styles.css          # All CSS styles
├── js/
│   ├── main.js             # Main entry point (ES6 module)
│   ├── navigation.js       # Navigation functionality
│   └── cardFlip.js         # 3D card flip logic
├── images/
│   ├── profile.jpg         # Profile photo
│   ├── cloudxp.jpg         # Project screenshot
│   ├── airbnb.jpg          # Project screenshot
│   └── calendar.jpg        # Project screenshot
├── DESIGN_DOCUMENT.md      # Design documentation
├── README.md               # This file
├── LICENSE                 # MIT License
├── package.json            # Project metadata
└── .eslintrc.json          # ESLint configuration
```

---

## Usage

- **Navigation**: Click navigation links to scroll to sections
- **Project Cards**: Hover (desktop) or tap (mobile) to flip cards and see details
- **Mobile Menu**: Tap hamburger icon to open/close navigation
- **Keyboard**: Use Tab, Enter, and Escape keys for accessibility

---

## Third-Party Resources

### Images

- **Unsplash** (https://unsplash.com) - Decorative background images
  - Hero section background
  - About section coding workspace image
  - Contact section gradient background

All project screenshots and profile photo are original content.

---

## Use of Generative AI

This project utilized **Claude 3.5 Sonnet (Anthropic)** as a development assistant and content generator for specific components:

### AI-Generated Content

1. **Timeline Page (timeline.html)** - Fully AI-generated
   - **Model:** Claude 3.5 Sonnet by Anthropic
   - **Version:** claude-sonnet-3-5-20241022
   - **Purpose:** Created the interactive timeline page showing my professional journey
   - **What was AI-generated:**
     - Complete HTML structure for the zigzag timeline layout
     - CSS animations and positioning for timeline cards
     - Content organization and narrative flow for each milestone
     - Visual design of circular center element and color-coded badges
     - Interactive hover effects and responsive mobile layout
   - **Sample Prompts:**
     - "Create an interactive timeline page showing my journey from undergraduate studies (2018-2022) at SPPU Pune, through my internship at Daynt Tech (2020), my work as SDE at Jio Platforms (2022-2025) in Mumbai, my transition to Boston, and my current MS CS program at Northeastern University (2025-present)"
     - "Design a vertical zigzag timeline with cards alternating left and right, with a center circle saying 'My Journey' at the top, and make cards pop up when hovered"
     - "Add an AI attribution section at the bottom clearly explaining this page was AI-generated for CS5610 coursework"

2. **Design Document (DESIGN_DOCUMENT.md)** - Partially AI-assisted
   - **Model:** Claude 3.5 Sonnet
   - **What was AI-generated:**
     - Helped rephrase language and structure the document professionally

### Human-Created Content

All factual and substantive content is original:

- Professional experience details (Jio Platforms work, specific achievements)
- Educational background and timeline dates
- Project descriptions and technical implementations
- Skills and technologies list
- Personal biography and interests
- Contact information
- All project screenshots and personal photos

### How AI Was Used

- **Content Generator:** Created the timeline page layout and user personas

### Transparency & Academic Integrity

The timeline page (timeline.html) includes prominent attribution stating: "This interactive timeline was designed and generated using AI (Claude by Anthropic)" to maintain full transparency about AI usage in accordance with CS5610 course guidelines and academic integrity standards.

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Contact

**Preshit Pimple**  
📧 Email: pimple.p@northeastern.edu  
💼 LinkedIn: [linkedin.com/in/preshit-pimple](https://www.linkedin.com/in/preshit-pimple/)  
🐙 GitHub: [github.com/Preshit13](https://github.com/Preshit13)  
📍 Location: Boston, MA

---

## Development Notes

- Built without frameworks to demonstrate core web development skills
- ES6 modules used for clean code organization
- Mobile-first responsive design approach
- WCAG accessibility guidelines followed
- Cross-browser compatible

---

**Last Updated:** January 2025
