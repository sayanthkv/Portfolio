# Sayanth KV — MERN Stack Developer Portfolio

A modern, responsive, developer-focused portfolio built with **React** and **Vite**. Engineered specifically for showcasing profile details, categorized skills, featured full-stack projects, academic background, and an authentic developer journey to recruiters and hiring managers.

---

## 🌟 Key Features

- **Dark Charcoal Aesthetic**: Sleek palette (`#0b0f17`, `#111624`) with electric indigo (`#6366f1`), violet (`#8b5cf6`), and cyan (`#38bdf8`) accents.
- **Authentic & Honest**: Zero fabricated metrics, fake proficiency percentages, or artificial certificates.
- **Developer Showcase (No Fake Photo)**: Clean **SKV monogram** emblem alongside an interactive developer terminal card highlighting core MERN stack architecture.
- **Categorized Technical Skills**: Grouped into Frontend, Backend, Database, and Tools & Design with recognizable vector icons.
- **Interactive Project Mockups**:
  - **Fragranzia** — Luxury fragrance e-commerce storefront preview.
  - **Dashtar** — Administrative analytics and order management dashboard.
- **Education & Training Timeline**:
  - BCA undergraduate degree at **Yenepoya (Deemed to be University), Bangalore** (2023–2026).
  - 6-month MERN Full Stack Development program at **Softoniics / Softroniics, Calicut** (Started 5 June 2026).
- **Interactive Contact Form & Placeholders**:
  - Client-side validation with real-time feedback.
  - 1-click fallback to pre-filled `mailto:` email client.
  - Labeled placeholders with guidance modals explaining how to plug in live links.
- **Responsive & Accessible**: Seamlessly adapts across mobile, tablet, and widescreen desktop layouts. Complies with `prefers-reduced-motion`.

---

## 📁 Project Structure

```text
Portfolio/
├── index.html                   # HTML entry point with SEO metadata and Google Fonts
├── package.json                 # Project dependencies (React, Vite, Lucide-React)
├── vite.config.js               # Vite configuration
├── README.md                    # Project documentation & configuration guide
└── src/
    ├── main.jsx                 # React root renderer
    ├── App.jsx                  # Main application assembly with ScrollSpy & modal state
    ├── App.css                  # Component-specific styles and responsive layouts
    ├── index.css                # Global CSS design tokens, reset, and utilities
    ├── data/
    │   └── portfolioData.js     # 📌 Central configuration for all content and links
    └── components/
        ├── Navbar.jsx           # Sticky navigation with mobile drawer & active indicator
        ├── Hero.jsx             # Hero section with status pill, headline & code terminal
        ├── About.jsx            # Professional introduction & 3 highlight cards
        ├── Skills.jsx           # Categorized skills grid with filter tabs
        ├── Projects.jsx         # Project showcase cards with custom UI mockups
        ├── Education.jsx        # Timeline layout for BCA degree & Softoniics training
        ├── Journey.jsx          # 5-step developer learning progression
        ├── Contact.jsx          # Contact panel, copy-to-clipboard, form validation
        ├── Footer.jsx           # Footer with navigation, dynamic copyright year & back-to-top
        ├── SocialIcons.jsx      # Clean vector SVG icons (GitHub, LinkedIn, Figma)
        ├── TechIcon.jsx         # Dynamic icon mapper for Lucide technology icons
        └── PlaceholderModal.jsx # Helpful modal explaining where to update placeholders
```

---

## 🚀 How to Run and Preview the Website

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher recommended).

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open your browser and navigate to the local URL displayed in the terminal:
```text
http://127.0.0.1:5173/
```

### 3. Build for Production
To create an optimized production build in the `dist/` directory:
```bash
npm run build
```

### 4. Preview the Production Build Locally
```bash
npm run preview
```

---

## ⚙️ How to Update Your Personal Placeholders

All personal links, project URLs, and contact details are organized in a single file:  
👉 **[`src/data/portfolioData.js`](file:///c:/Users/ASUS/Downloads/Antigravity/Portfolio/src/data/portfolioData.js)**

### 1. Update Contact & Social URLs
Open `src/data/portfolioData.js` and edit the `personalInfo` object:
```javascript
export const personalInfo = {
  // Replace these with your actual links:
  email: "your.real.email@gmail.com",
  github: "https://github.com/your-real-github-username",
  linkedin: "https://linkedin.com/in/your-real-linkedin-username",
  // ...
};
```

### 2. Update Live Project Demos & Repositories
In `src/data/portfolioData.js`, locate `projectsData` and update `liveDemoUrl` and `githubUrl`:
```javascript
{
  id: "fragranzia",
  title: "Fragranzia — E-commerce Website",
  // Replace null with your deployed URL and GitHub repository:
  liveDemoUrl: "https://fragranzia-store.vercel.app",
  githubUrl: "https://github.com/your-username/fragranzia",
}
```
*Note: Whenever `liveDemoUrl` or `githubUrl` is `null`, clicking the button in the UI opens the guidance modal automatically.*

### 3. Adding a Real Profile Photograph (Optional)
Currently, an elegant **SKV monogram** is used in the hero section and terminal card. When you wish to use a real portrait photo:
1. Place your photo file (e.g. `profile.jpg`) in the `public/` directory or `src/assets/`.
2. In `src/components/Hero.jsx`, replace the `<div className="monogram-symbol">` block with an `<img>` tag:
```jsx
<img 
  src="/profile.jpg" 
  alt="Sayanth KV" 
  className="w-12 h-12 rounded-lg object-cover" 
/>
```

### 4. Connecting the Contact Form to a Backend or Email Service
The contact form currently validates inputs and provides an option to open the pre-filled message in the sender's default mail client (`mailto:`). To connect it to a free form service:
- **Formspree**: Replace the `<form>` submit handler with Formspree's endpoint `https://formspree.io/f/your_form_id`.
- **EmailJS**: Install `@emailjs/browser` and trigger `emailjs.send(...)` inside `handleSubmit` in `src/components/Contact.jsx`.

---

## 🎨 Design System

- **Primary Accent**: `#6366f1` (Electric Indigo)
- **Secondary Accent**: `#8b5cf6` (Deep Violet)
- **Highlight Accent**: `#38bdf8` (Electric Cyan)
- **Background Main**: `#0b0f17` (Deep Charcoal)
- **Card Background**: `rgba(22, 28, 45, 0.75)` with `backdrop-filter: blur(12px)`
- **Typography**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (Headings & Body) and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (Code & Badges)

---

## 📄 License
This portfolio is open for personal customization and deployment on platforms such as Vercel, Netlify, or GitHub Pages.
