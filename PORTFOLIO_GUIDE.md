# Budharaju Vinay — Portfolio Maintenance & Setup Guide

## Local Setup & Commands
```bash
npm install
npm run dev
npm run build
```

## Updating Content, Google Drive Resume & Project Links
All portfolio content is centralized in `src/data/portfolioData.js`:

1. **View Resume (Google Drive Link)**: Set `profileData.assets.resumeViewUrl` to your public Google Drive resume view URL (with "Anyone with the link can view"). It currently opens the bundled PDF resume in a new tab.
2. **Download Resume PDF**: Update `profileData.assets.resumePdf` if replacing the PDF file.
3. **Profile Photo**: Update `profileData.assets.profileImage`.
4. **Projects (`projectsData`)**: First 3 cards render initially; remaining projects reveal via **View More Projects**. Fill in `githubUrl` and `liveDemoUrl` with exact repository and deployment/video links as each project is published.
5. **Contact Form Endpoint**: Set `CONTACT_API_ENDPOINT` in `src/components/Contact.jsx` to a Formspree, EmailJS, or backend API endpoint to enable server-side email delivery.
6. **Custom Deployment URL**: When deploying to Vercel, name the project `budharaju-vinay-portfolio` so the public URL reads `budharaju-vinay-portfolio.vercel.app`.
