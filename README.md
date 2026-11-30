# Subham Gupta — Portfolio

A responsive, recruiter-focused monochrome portfolio built with React and Vite. Inspired by the clean, section-led presentation of https://www.alvalens.my.id/ while using original content and styling.

## Included sections
- Home and profile photo
- About Me and casual photo gallery
- Skills & Expertise displayed as visual technology widgets
- Four featured projects with actual application screenshots, clickable previews, source and live links
- Five certificate PDF previews
- Education (MCA and BCA)
- Open-to-work status: Java Backend Developer opportunities in Bengaluru; immediately available
- Tools and contact links

Scroll-triggered reveal transitions, a grayscale-to-colour profile-photo hover effect, and reduced-motion accessibility are included. Professional Experience is intentionally not included. Phone number is not displayed.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `subham-portfolio`) under `subhamg6`.
2. Push the contents of this folder to the repository's `main` branch.
3. In GitHub, open **Settings → Pages**.
4. Set the build/deployment source to **GitHub Actions**.
5. The included `.github/workflows/deploy.yml` builds and deploys the site on every push to `main`.

Vite is configured with relative asset paths (`base: './'`) so the built site works under a GitHub Pages project URL.

## Personal asset files
The `public/assets` directory contains the supplied profile/casual photos, five certificates, and resume. Replace any file there to update the corresponding asset; keep the filenames unchanged unless you also update `src/App.jsx`.
