# Manish Nayak — Personal Portfolio 🚀

A modern, responsive personal portfolio website built with **React.js** and **Tailwind CSS**.

## 🔗 Live Demo
> Deploy to Vercel / Netlify and add your link here.

## 📋 Sections
- **Hero** — Introduction with typewriter animation
- **About** — Professional bio, hobbies, languages
- **Skills** — Animated skill bars organized by category
- **Projects** — Project cards with tech tags, GitHub & demo links
- **Education** — Timeline design for academic history
- **Contact** — Contact cards + frontend-only message form

## 🛠️ Tech Stack
- **React.js** (with Hooks)
- **Tailwind CSS**
- **Vite** (build tool)
- **Lucide React** (icons)

## ⚡ Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation
```bash
# Clone or download the project
cd Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── portfolio.js    ← All your info lives here
├── App.jsx
├── main.jsx
└── index.css
```

## 🎨 Customization
All personal data is stored in `src/data/portfolio.js`. Update it to change:
- Name, bio, contact links
- Skills and proficiency levels
- Projects (add GitHub & demo URLs)
- Education history

## 🚀 Deployment
Deploy for free on:
- [Vercel](https://vercel.com) — recommended
- [Netlify](https://netlify.com)
- [GitHub Pages](https://pages.github.com)

---
© 2025 Manish Nayak
