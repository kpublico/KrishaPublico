# KAP. — Krisha Arellano Publico Portfolio

A modern, minimalist, **Emerald Tech** personal portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**.

## Features

- **Emerald Tech Design System**: Dark forest green (`#101B18`), deep green (`#173C2E`), emerald accent (`#22A06B`), glassmorphism surfaces, subtle animated hero grid, and clean typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`).
- **Dark / Light Mode Toggle**: Dark mode by default, persisted in `localStorage`.
- **Complete Portfolio Sections**: Home/Hero (`KAP.`), About Me, Education Timeline, Experience & Leadership, Categorized Skills (no invented percentages), Featured Projects (`MannalonApp` & `TreeSure`), Achievements & Recognitions, Certifications & Activities, Contact Form, and Footer.
- **Interactive Modals**: Project Details modal (Overview, Screenshots Gallery, Demo Video slot) and Certificate Preview modal.
- **Downloadable CV**: Ready-to-download starter PDF at `public/Krisha-Arellano-Publico-CV.pdf`.
- **Smooth UX**: Active navigation highlighting (`ScrollSpy`), smooth scrolling, section reveal animations, mobile drawer navigation, and Back-to-Top button.

## Quick Customization

All content, links, and media paths are centralized in `src/data/portfolioData.js`:

1. **Profile Photo**: Save your portrait at `public/images/profile.jpg` and set `profileImage: '/images/profile.jpg'` in `src/data/portfolioData.js`.
2. **Actual Project Screenshots & Demo Videos**:
   - Replace or add screenshots inside `public/images/projects/`.
   - Update `screenshotSlots` and `demoVideo` (`available: true`, `embedUrl`) in `src/data/portfolioData.js`.
3. **Certificate Scans**:
   - Place images inside `public/images/certificates/`.
   - Update each certification's `image` path in `src/data/portfolioData.js`.
4. **Contact Info & Social Links**:
   - Replace the editable placeholder email and Facebook, LinkedIn, and GitHub URLs in `src/data/portfolioData.js`.
5. **Contact Form Backend (Optional)**:
   - Create a `.env` file in the project root and set:
     ```env
     VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
     ```
   - Without an endpoint configured, the form validates inputs and provides a ready-to-send email draft (`mailto:`) plus one-click copy.
6. **Replace CV PDF**:
   - Replace `public/Krisha-Arellano-Publico-CV.pdf` with your final CV PDF.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```
