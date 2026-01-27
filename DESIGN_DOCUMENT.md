# Design Document: Personal Portfolio Homepage

## Project Description

A professional personal portfolio homepage designed to showcase my journey as a software engineer transitioning from industry to academia. The website serves as a digital resume and project showcase, targeting recruiters and hiring managers for Summer 2026 software engineering internships and co-ops.

**Key Features:**

- Clean, professional design with modern aesthetics
- Interactive 3D card flip grid showcasing three major projects
- Responsive layout optimized for desktop and mobile viewing
- Semantic HTML5 structure with accessible navigation
- ES6+ modules for interactive functionality
- Direct links to LinkedIn, GitHub, and contact information

**Creative Differentiator:**
The portfolio features an interactive 3D card flip grid as its centerpiece. Each project card displays a project image on the front, and when hovered, smoothly flips to reveal the technology stack and detailed description on the back. This creates an engaging, memorable user experience while efficiently presenting information in a space-conscious manner.

**Target Audience:**

- Technical recruiters at major tech companies (FAANG, unicorns, startups)
- Engineering managers seeking co-op students and interns
- Academic advisors and professors
- Professional network connections

---

## User Personas

### Persona 1: Reet Shrivastav - Technical Recruiter at Apple

**Demographics:**

- Age: 34
- Role: Senior Technical Recruiter, Apple Software Engineering
- Location: Cupertino, CA (remote recruiting nationwide)
- Experience: 10 years in technical recruitment

**Background:**
Reet leads campus recruiting efforts for Apple's internship program, focusing on Master's students with industry experience. She reviews 60-80 portfolios and resumes daily during peak recruiting season. She has a Computer Science background herself, which helps her quickly assess technical depth.

**Goals:**

- Identify candidates with both academic rigor and practical industry experience
- Find self-starters who can contribute to team projects immediately
- Assess communication skills and cultural fit through portfolio presentation
- Quickly evaluate technical stack alignment with Apple's technologies
- Build a diverse pipeline of talent for Summer 2026 internship program

**Pain Points:**

- Overwhelming volume of applications during recruiting season
- Generic portfolios that don't differentiate candidates
- Difficulty assessing real-world impact from project descriptions
- Limited time (45-90 seconds per portfolio on first pass)
- Portfolios that are either too minimal or overly complex
- Broken links or poor mobile experience when reviewing on iPad

**Technology Comfort:**
Expert - uses LinkedIn Recruiter, ATS systems, and various portfolio platforms daily

**Story:**
Reet is preparing for Apple's spring recruiting cycle and needs to identify strong candidates for SDE internships. She's specifically looking for candidates with production system experience who can hit the ground running. While reviewing Northeastern's CS graduate program candidates, she comes across Preshit's portfolio. The clean, professional design immediately catches her attention. She hovers over the project cards and appreciates the 3D flip interaction - it's polished but not gimmicky. The CloudXP project with "millions of transactions" and "100+ REST APIs" signals real production experience. She quickly checks his LinkedIn and GitHub links (both working perfectly), notes his 3+ years at Jio Platforms, and adds him to her "Priority Review" folder. Total time spent: 2 minutes. The portfolio did its job - it communicated technical competence, professional experience, and attention to detail without overwhelming her.

**What This Persona Needs from the Portfolio:**

- Professional, bug-free presentation
- Clear hierarchy of information (name → experience → projects → contact)
- Quick-loading, responsive design
- Quantifiable achievements in project descriptions
- Working links to LinkedIn and GitHub
- Evidence of production-level experience
- Clean, modern design that suggests technical competence

---

### Persona 2: Nair Siddharth - Engineering Manager at Startup

**Demographics:**

- Age: 36
- Role: Engineering Manager, Boston-based fintech startup (Series B)
- Location: Boston, MA
- Experience: 14 years in software engineering, 4 years in management

**Background:**
Siddharth manages a team of 12 engineers at a growing fintech company building payment infrastructure. He's actively involved in hiring and mentoring. His team works with microservices, REST APIs, and cloud infrastructure. He values candidates who can work independently, ask smart questions, and contribute beyond just coding - documentation, code review, and technical discussions matter.

**Goals:**

- Find co-op students who can take ownership of meaningful projects
- Assess code quality and engineering judgment through GitHub activity
- Identify candidates who understand system design and scalability
- Build a pipeline for potential full-time hires after graduation
- Find someone who fits the startup culture (self-motivated, adaptable, collaborative)

**Pain Points:**

- Limited bandwidth to train junior developers
- Needs candidates who can ramp up quickly (8-month co-op window)
- Difficulty assessing real skill level from academic projects alone
- Portfolios that focus on frameworks/tools rather than problem-solving
- Candidates who only have coursework, no production experience
- Communication gaps - needs someone who can document and explain decisions

**Technology Comfort:**
Expert - full-stack engineer by background, comfortable reviewing code and technical architecture

**Story:**
Siddharth's team is expanding and has budget for one co-op starting July 2026. They need someone with backend/API experience who can contribute to their billing microservice. He posts on Northeastern's job board and receives 30+ applications. Reviewing Preshit's portfolio, he immediately notices the CloudXP billing system experience - that's exactly what they need. He clicks through to the Jio Platforms CloudXP page to understand the scale. He then checks Preshit's GitHub (github.com/Preshit13) to see code quality and contribution patterns. The Airbnb clone demonstrates full-stack capability. The calendar application shows he can work with established patterns (MVC architecture). What seals it: the bio mentions "collaborative work with cross-functional teams" - that's crucial for their startup environment. Siddharth adds Preshit to his "Phone Screen" list and notes: "Industry billing experience + APIs + Northeastern co-op eligible + Boston local = strong fit." He spends 4 minutes total on the portfolio and GitHub.

**What This Persona Needs from the Portfolio:**

- Evidence of production-scale work (not just toy projects)
- Links to actual code repositories (GitHub)
- Descriptions that explain technical decisions and tradeoffs
- Understanding of system design concepts
- Clear communication in project descriptions
- Signals of professionalism (clean code, documentation, thoughtful architecture)
- Availability information (co-op timeline, graduation date)
- Demonstration of learning and growth mindset

---

## Design Mockups

### Mockup 1: Desktop View (1920x1080)

```
┌─────────────────────────────────────────────────────────────────┐
│                          NAVIGATION BAR                          │
│  [LOGO/NAME]           About  Projects  Contact        [Theme]  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                          HERO SECTION                            │
│                                                                   │
│         ┌──────────┐                                             │
│         │          │        Hi, I'm Preshit Pimple               │
│         │  PHOTO   │        Software Engineer & CS Graduate      │
│         │  (200px) │        Student at Northeastern University   │
│         │          │                                             │
│         └──────────┘        [View Resume] [Contact Me]          │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                          ABOUT SECTION                           │
│                                                                   │
│  [3 paragraphs of bio text - professional, centered, max-width] │
│                                                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐            │
│  │   💼 3+     │  │   🎓 MS CS  │  │  🔧 100+    │            │
│  │   Years Exp │  │   @ NEU     │  │  APIs Built │            │
│  └─────────────┘  └─────────────┘  └─────────────┘            │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        PROJECTS SECTION                          │
│                     "Featured Projects"                          │
│                                                                   │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐        │
│  │             │    │             │    │             │        │
│  │  PROJECT 1  │    │  PROJECT 2  │    │  PROJECT 3  │        │
│  │   CARD      │    │   CARD      │    │   CARD      │        │
│  │  (3D FLIP)  │    │  (3D FLIP)  │    │  (3D FLIP)  │        │
│  │             │    │             │    │             │        │
│  │  [HOVER ME] │    │  [HOVER ME] │    │  [HOVER ME] │        │
│  │             │    │             │    │             │        │
│  └─────────────┘    └─────────────┘    └─────────────┘        │
│                                                                   │
│  Each card: 350px width x 400px height                          │
│  Front: Project image + title                                    │
│  Back: Tech stack + description + link                          │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        CONTACT SECTION                           │
│                                                                   │
│              Let's Connect                                       │
│                                                                   │
│     ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│     │ LinkedIn │  │  GitHub  │  │   Email  │  │ Location │   │
│     │   ICON   │  │   ICON   │  │   ICON   │  │   ICON   │   │
│     └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                            FOOTER                                │
│            © 2025 Preshit Pimple | MIT License                  │
└─────────────────────────────────────────────────────────────────┘
```

**Design Specifications:**

- **Color Scheme:**
  - Primary: Navy Blue (#1e3a8a)
  - Secondary: White (#ffffff)
  - Accent: Gold/Orange (#f59e0b) for CTAs and hover states
  - Text: Dark Gray (#1f2937) on white backgrounds
  - Background: Light Gray (#f9fafb) for sections

- **Typography:**
  - Headings: 'Inter' or 'Poppins' (sans-serif, bold)
  - Body: 'Inter' or 'Open Sans' (sans-serif, regular)
  - Code: 'Fira Code' (monospace)

- **Spacing:**
  - Section padding: 80px vertical, 20px horizontal
  - Card gaps: 30px between cards
  - Max content width: 1200px (centered)

- **Interactive Elements:**
  - 3D card flip animation: 0.6s cubic-bezier ease
  - Button hover: subtle scale (1.05) + shadow increase
  - Smooth scroll navigation
  - Link hover: color change + underline animation

---

### Mockup 2: Mobile View (375x812 - iPhone X)

```
┌───────────────────┐
│   ☰    PRESHIT    │  ← Hamburger menu
└───────────────────┘

┌───────────────────┐
│                   │
│   ┌─────────┐    │
│   │         │    │
│   │  PHOTO  │    │
│   │ (150px) │    │
│   │         │    │
│   └─────────┘    │
│                   │
│   Hi, I'm         │
│   Preshit Pimple  │
│                   │
│   Software        │
│   Engineer        │
│                   │
│  [View Resume]    │
│  [Contact Me]     │
│                   │
└───────────────────┘

┌───────────────────┐
│   ABOUT SECTION   │
│                   │
│  [Bio text in     │
│   paragraphs]     │
│                   │
│  ┌─────────────┐ │
│  │   💼 3+     │ │
│  │   Years     │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │   🎓 MS CS  │ │
│  │   @ NEU     │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │  🔧 100+    │ │
│  │  APIs Built │ │
│  └─────────────┘ │
│                   │
└───────────────────┘

┌───────────────────┐
│ FEATURED PROJECTS │
│                   │
│  ┌─────────────┐ │
│  │             │ │
│  │  PROJECT 1  │ │
│  │   CARD      │ │
│  │  (TAP TO   │ │
│  │   FLIP)     │ │
│  │             │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │             │ │
│  │  PROJECT 2  │ │
│  │   CARD      │ │
│  │             │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │             │ │
│  │  PROJECT 3  │ │
│  │   CARD      │ │
│  │             │ │
│  └─────────────┘ │
│                   │
└───────────────────┘

┌───────────────────┐
│  LET'S CONNECT    │
│                   │
│  ┌─────────────┐ │
│  │  LinkedIn   │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │   GitHub    │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │    Email    │ │
│  └─────────────┘ │
│                   │
│  ┌─────────────┐ │
│  │  Boston, MA │ │
│  └─────────────┘ │
│                   │
└───────────────────┘

┌───────────────────┐
│      FOOTER       │
│  © 2025 Preshit   │
│   MIT License     │
└───────────────────┘
```

**Mobile-Specific Features:**

- Hamburger menu (slides in from left)
- Touch-friendly buttons (minimum 44px tap targets)
- Single column layout for all sections
- Cards stack vertically with full width
- Tap interaction for card flip (instead of hover)
- Reduced padding (40px vertical instead of 80px)
- Slightly smaller font sizes
- Collapsible navigation menu

**Responsive Breakpoints:**

- Mobile: 320px - 767px
- Tablet: 768px - 1023px
- Desktop: 1024px+

---

## Design Rationale

### Visual Design Decisions

**1. Professional Color Palette**
Navy blue conveys trust, professionalism, and technical competence - essential for a software engineering portfolio targeting corporate recruiters. The gold/orange accent adds energy and draws attention to key CTAs without being overwhelming. This palette is accessible (WCAG AA compliant) and works well in both light and dark themes.

**2. Clean, Spacious Layout**
Generous whitespace and clear visual hierarchy reduce cognitive load for recruiters who review dozens of portfolios daily. The centered, max-width content (1200px) ensures comfortable reading on large displays while maintaining focus.

**3. Typography Choices**
Sans-serif fonts (Inter/Poppins) provide clean, modern readability across all devices. The monospace font (Fira Code) for any code snippets maintains technical authenticity.

### Interactive Design Decisions

**4. 3D Card Flip as Creative Differentiator**
The card flip interaction serves multiple purposes:

- **Engagement:** Creates a memorable, interactive experience without being gimmicky
- **Information Architecture:** Efficiently presents both visual appeal (project image) and detailed information (tech stack, description) without cluttering the page
- **Technical Demonstration:** Showcases CSS3 transforms and ES6 event handling - proving technical capability through the portfolio itself
- **Progressive Disclosure:** Allows users to explore projects at their own pace

**5. Mobile-First Responsive Approach**
With 40%+ of portfolio views happening on mobile devices (recruiters reviewing on phones/tablets), the design prioritizes mobile usability:

- Touch-friendly interactions
- Readable font sizes without zooming
- Fast-loading images
- No hover-dependent functionality (cards flip on tap)

### Content Strategy Decisions

**6. Quantified Achievements**
Project descriptions include specific metrics ("millions of transactions", "100+ APIs") because recruiters look for measurable impact, not just technology lists.

**7. Strategic Information Hierarchy**
The page follows the "recruiter scan pattern":

1. Name and title (immediate context)
2. Professional photo (builds connection)
3. Brief bio (qualification check)
4. Projects (technical depth)
5. Contact (easy next step)

This order matches how recruiters evaluate candidates, reducing friction in the decision-making process.

**8. Accessibility Considerations**

- Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<article>`)
- Alt text for all images
- Keyboard navigation support
- ARIA labels for interactive elements
- Color contrast ratios exceeding WCAG AA standards
- Focus indicators for all interactive elements

### Technical Implementation Decisions

**9. Vanilla ES6+ (No Frameworks)**
Per assignment requirements, using vanilla JavaScript demonstrates:

- Deep understanding of web fundamentals
- Ability to build without framework dependencies
- Performance optimization through minimal dependencies
- Versatility as a developer

**10. ES6 Modules Architecture**
Breaking functionality into modules (`cardFlip.js`, `navigation.js`, `theme.js`) demonstrates:

- Clean code organization
- Maintainability
- Understanding of modern JavaScript patterns
- Scalability for future features

**11. Performance Optimization**

- Lazy loading for project images
- CSS animations (GPU-accelerated) over JavaScript animations
- Minimal external dependencies
- Optimized asset sizes
- Efficient DOM manipulation

---

## Success Metrics

This portfolio will be successful if it achieves:

1. **Recruiter Engagement:** Average time on page > 90 seconds (industry standard is 45-60s)
2. **Technical Demonstration:** Successfully showcases ES6+ skills through the card flip implementation
3. **Mobile Experience:** Fully functional and visually appealing on mobile devices (no horizontal scroll, readable text, working interactions)
4. **Accessibility:** Passes WAVE accessibility checker with zero errors
5. **Performance:** Lighthouse score > 90 on all metrics (Performance, Accessibility, Best Practices, SEO)
6. **Contact Conversion:** Clear path to LinkedIn/GitHub/Email with working links
7. **Professional Impression:** Clean, bug-free experience that reflects attention to detail

---

## Next Steps

1. **Development Phase:**
   - Set up project structure with ES6 modules
   - Implement HTML5 semantic structure
   - Create CSS with responsive design
   - Build 3D card flip functionality with ES6
   - Add smooth scroll navigation
   - Implement mobile menu

2. **Content Integration:**
   - Add professional photo
   - Write and refine project descriptions
   - Gather/create project images (or use high-quality placeholders)
   - Add third-party images with proper attribution

3. **Testing & Refinement:**
   - Cross-browser testing (Chrome, Firefox, Safari, Edge)
   - Mobile device testing (iOS, Android)
   - Accessibility audit (WAVE, axe DevTools)
   - Performance optimization (Lighthouse)
   - Code review and refinement

4. **Deployment:**
   - GitHub repository setup with clear README
   - GitHub Pages deployment
   - MIT License addition
   - Documentation of Git workflow (4+ days of commits)

5. **Documentation:**
   - Create demo video (screen recording with narration)
   - Write comprehensive README
   - Document any third-party resources used
   - Complete code review checklist

---

**Document Version:** 1.0  
**Last Updated:** January 26, 2025  
**Author:** Preshit Pimple  
**Course:** CS5610 - Web Development  
**Project:** Project 1 - Personal Homepage
