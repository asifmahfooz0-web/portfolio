# Asif Mahfooz | Developer Portfolio

A responsive, animated, single-page portfolio for a Frontend / Web Developer, with a working contact form (via Formspree).

## Features

- Full-screen hero with typing animation and animated background
- Slide-out navigation menu
- Skills, projects, experience timeline and education sections
- Scroll-reveal animations, animated counters, scrolling tech banner
- Contact form that delivers messages to your inbox
- Fully responsive and respects reduced-motion preferences

## Tech stack

HTML5, CSS3 and vanilla JavaScript (ES6). No build step and no backend needed.

## Getting started

1. Clone the repository
   ```bash
   git clone https://github.com/<your-username>/asif-portfolio.git
   cd asif-portfolio
   ```
2. Open `index.html` in a browser, or run a local server: `python3 -m http.server 8000`
3. Set up the contact form: create a free form at [formspree.io](https://formspree.io), then paste its URL into `FORM_ENDPOINT` at the top of `script.js`. Until you do, the form opens the visitor's email app instead.

## Project structure

```
index.html   Page markup
style.css    Styles and animations
script.js    Resume data, interactions and contact form logic
```

## Customising

All resume content (roles, skills, projects, experience) is stored at the top of `script.js`.

## Deployment (GitHub Pages)

Push to GitHub, then open Settings > Pages, choose the `main` branch and the `/ (root)` folder, and save. The site goes live at `https://<your-username>.github.io/asif-portfolio/`.

## Contact

asifmahfooz0@gmail.com | Delhi, India
