# Portfolio — Software Engineer

A modern, dark-themed developer portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Motion** (Framer Motion v11).

## ✨ Features

- **Smooth animations** — entrance animations, scroll-triggered reveals, carousel transitions
- **Typing hero** — animated role typewriter effect
- **Experience carousel** — tab + arrow navigation for work history
- **Projects carousel** — arrow navigation with animated slide transitions
- **Clean layout** — spacious sections, breathing room, no visual clutter
- **Responsive** — mobile-first, looks great on all screen sizes
- **Dark theme** — deep blacks with red accent color system

## 🗂 Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Navbar.jsx     # Sticky navbar with mobile menu
│   ├── Footer.jsx     # Footer with back-to-top
│   ├── FadeIn.jsx     # Scroll-triggered animation wrapper
│   └── SectionHeader.jsx  # Consistent section titles
├── sections/          # Page sections (one per scroll section)
│   ├── Hero.jsx       # Typewriter hero + code card
│   ├── About.jsx      # About me + traits grid
│   ├── Education.jsx  # Education card
│   ├── Experience.jsx # Work experience carousel
│   ├── Projects.jsx   # Projects carousel
│   ├── Certifications.jsx
│   ├── TechStack.jsx  # Tech pills
│   └── Contact.jsx    # Contact form
├── hooks/
│   └── useScrollAnimation.js  # InView animation hook
├── data/
│   └── index.js       # All portfolio data (edit this!)
├── App.jsx
├── main.jsx
└── index.css
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 🏗 Build for Production

```bash
npm run build
npm run preview
```

## 🎨 Customization

Edit `src/data/index.js` to update:
- Your name, role, bio
- Work experience entries
- Projects
- Certifications
- Tech stack

Update colors in `tailwind.config.js` under the `colors` key.
