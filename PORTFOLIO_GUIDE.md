# Budharaju Vinay — Portfolio Maintenance & Vercel Deployment Guide

## Local Setup & Build Verification
```bash
npm install
npm run dev
npm run build
npm run lint
```

## Deploying to Vercel

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push this repository to your GitHub account.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`).
4. Set the project name to `budharaju-vinay-portfolio` and click **Deploy**.

### Option 2: Vercel CLI
```bash
npx vercel
npx vercel --prod
```

## Updating Content, Resume & Project Links
All portfolio content is centralized in `src/data/portfolioData.js`:

1. **View Resume (Google Drive Link)**: Set `profileData.assets.resumeViewUrl` to your public Google Drive resume view URL ("Anyone with the link can view"). It currently opens the bundled PDF resume in a new tab.
2. **Download Resume PDF**: Update `profileData.assets.resumePdf` if replacing the PDF file in `public/assets/aistudio/`.
3. **Profile Photo**: Update `profileData.assets.profileImage`.
4. **Projects (`projectsData`)**: First 3 cards render initially; remaining projects reveal via **View More Projects**. Fill in `githubUrl` and `liveDemoUrl` with exact repository and deployment/video links as each project is published.
5. **Contact Form Endpoint**: Set `CONTACT_API_ENDPOINT` in `src/components/Contact.jsx` to a Formspree, EmailJS, or custom backend URL to enable direct form delivery.
