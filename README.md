# Kanagavel Natarajan — Responsive Portfolio (Task 2)

Multi-page personal portfolio upgraded for Advanced CSS3 & Responsive Architecture.

## Pages
- `index.html` — Home
- `about.html` — About and skills
- `projects.html` — Project cards
- `contact.html` — Accessible contact form

## Task 2 requirements
- **CSS Grid:** hero, feature cards, skills, projects, and contact layouts.
- **Flexbox:** header, navigation, button groups, tags, and footer.
- **Mobile-first:** base styles target small screens, with tablet (`640px`) and desktop (`900px`) enhancements.
- **CSS variables:** centralized colour, surface, border, radius, and shadow tokens.
- **Light/dark mode:** accessible toggle on every page; remembers the user's choice when storage is available and otherwise follows system preference.
- **Accessibility:** semantic landmarks, skip link, keyboard-operable controls, visible focus, form labels, live status message, and reduced-motion support.

## Run locally
Open `index.html` in a browser, or use VS Code Live Server.

## Deploy with GitHub Pages
The GitHub Actions workflow deploys the site when changes are pushed to `main`. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**. The first deployment runs after that setting is enabled.

## Customize
1. Replace sample project descriptions with your real projects.
2. Add your real email address and professional links on the Contact page.
3. Add project screenshots and links if available.

## Contact form
The form currently performs browser-side validation only. It does not send or store messages. Connect it to a secure backend or form service before using it for real enquiries.

## Test
Check mobile, tablet, and desktop widths; test keyboard navigation and the theme toggle; then run Lighthouse Accessibility, SEO, Best Practices, and Performance audits on the deployed website. A perfect Lighthouse score cannot be guaranteed by source code alone.
