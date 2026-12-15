# Bodith Academy — Learn Today Lead Tomorrow

A modern, frontend-only online tutoring landing page for **Bodith Academy** serving students in **Grades 6–12** across **CBSE**, **ICSE**, **IGCSE**, **USA Curriculum**, and **State Boards**.

Built with **React 18**, **Vite**, and **Tailwind CSS** to help parents and students explore tuition batches, discover subject tracks, and book a free demo class directly via **WhatsApp** or email/phone inquiry.

---

## Tech Stack

- **Framework:** React 18 (JavaScript)
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 3 + CSS design tokens (`src/styles/global.css`)
- **Typography:** Manrope (primary) & Noto Serif (supporting editorial accent)
- **Palette:** Primary Navy (`#172B4D`), Warm Orange (`#F28C28`), Warm Ivory (`#FAF9F5`)
- **Lead Generation:** Client-side form validation + prefilled `wa.me` WhatsApp links (`+91 90100 30262`) & `mailto:` / `tel:` links (`bodithacademy@gmail.com`)

---

## Project Structure

```text
Bodith Academy/
├── index.html                  # HTML entry point, Google Fonts & SEO meta tags
├── package.json                # Dependencies and Vite scripts
├── tailwind.config.js          # Custom navy/accent palette & Manrope/Noto Serif fonts
├── postcss.config.js           # Tailwind + Autoprefixer setup
├── vercel.json                 # Vercel Vite build & SPA rewrite configuration
├── .gitignore                  # Excludes node_modules, dist, .vercel, env & OS files
├── preview.html                # Standalone single-file browser preview
└── src/
    ├── main.jsx                # React root & bundled favicon setup
    ├── App.jsx                 # Page composition & course finder filter state
    ├── index.css               # Entry stylesheet
    ├── styles/
    │   └── global.css          # CSS variables, typography, buttons & gradients
    ├── config/
    │   └── constants.js        # Brand name, phone, email, WhatsApp, curricula & nav
    ├── utils/
    │   └── whatsapp.js         # Prefilled WhatsApp URL builders
    ├── data/
    │   ├── programs.js         # Grades 6–8, 9–10 & 11–12 program cards
    │   ├── subjects.js         # Core subjects data
    │   ├── testimonials.js     # Sample parent/student testimonials
    │   └── faqs.js             # Frequently asked questions
    ├── Asserts/
    │   ├── Bodith logo 1.jpeg              # Simple icon emblem (navbar & favicon)
    │   └── Artboard 1 copy-100.jpg.jpeg    # Complete brand logo (About & Footer)
    └── components/
        ├── Header.jsx
        ├── Hero.jsx
        ├── CourseFinder.jsx
        ├── ProgramsSection.jsx
        ├── ProgramCard.jsx
        ├── SubjectsSection.jsx
        ├── BenefitsSection.jsx
        ├── HowItWorks.jsx
        ├── TeachersSection.jsx
        ├── AboutSection.jsx
        ├── TestimonialsSection.jsx
        ├── FAQSection.jsx
        ├── DemoBookingForm.jsx
        ├── ContactSection.jsx
        ├── Footer.jsx
        └── WhatsAppButton.jsx
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Create production build (optional check before pushing):**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deploying to Vercel

### 1. Verify Git Identity & Tracked Files (Important on Windows)
Make sure `node_modules` and `dist` are not tracked by Git and your Git author email matches your GitHub account:

```bash
git config --global user.name "bodithacademy-dot"
git config --global user.email "bodithacademy@gmail.com"
```

If `node_modules` was ever committed previously, untrack it once (safe—keeps your local files):
```bash
git rm -r --cached node_modules
```

### 2. Push Code to GitHub
```bash
git add .
git commit -m "Prepare Bodith Academy for Vercel deployment"
git push origin main
```

### 3. Import & Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with your **GitHub** account (`bodithacademy-dot`).
2. Click **Add New... -> Project** and select the **Bodith-Academy** repository.
3. Confirm the build settings (auto-configured via `vercel.json`):
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. Vercel will install dependencies cleanly on Linux, build the Vite bundle into `dist/`, and publish your live URL.

---

## Customizing Content & Contact Details

All central business values live in [`src/config/constants.js`](src/config/constants.js):
- `BRAND_CONFIG` (brand name, tagline)
- `BUSINESS_PHONE` / `BUSINESS_PHONE_RAW`
- `WHATSAPP_NUMBER`
- `BUSINESS_EMAIL`
- `CURRICULA`, `GRADES`, `NAV_LINKS`
