# 3D Portfolio — Next.js

Elegant & Professional Full Stack Developer Portfolio with 3D animations.

## Tech Stack

- **Next.js 14** (App Router)
- **Three.js** + **@react-three/fiber** + **@react-three/drei** (3D)
- **Framer Motion** (animations)
- **Tailwind CSS** (styling)
- **JavaScript**

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization Guide

### 1. Personal Info
- `components/sections/HeroSection.tsx` → Name, title, tagline
- `components/sections/AboutSection.tsx` → Bio, stats
- `components/ui/Navbar.tsx` → Logo initials

### 2. Projects
Edit the `projects` array in `components/sections/ProjectsSection.tsx`

### 3. Experience
Edit the `experiences` array in `components/sections/ExperienceSection.tsx`

### 4. Skills
Edit `skillCategories` in `components/sections/SkillsSection.tsx`

### 5. Contact
- Update email in `components/sections/ContactSection.tsx`
- Add email service (Resend / EmailJS) in `handleSubmit`

### 6. 3D Scene
Customize colors, distort level, rings in `components/3d/Scene3D.tsx`

### 7. Colors
All colors defined in `app/globals.css` as CSS variables:
```css
--gold: #C9A84C
--cream: #F5F0E8
--charcoal: #1A1A1A
```

### 8. Resume
Place your `resume.pdf` in the `/public` folder.

## Deployment

```bash
# Deploy to Vercel (recommended)
npx vercel

# Or build static export
npm run build
```

## Sections
- Hero (3D animated sphere)
- About (stats + photo)
- Skills (animated bars + tech pills)
- Projects (hover reveal list)
- Experience (timeline)
- Contact (form + info)
