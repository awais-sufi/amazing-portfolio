# Awais Sufi Portfolio

A modern, animated developer portfolio built with React, TypeScript, Vite, Three.js, Zustand, and optional Gemini-powered AI features. It is designed to showcase projects, skills, experience, contact details, insights, and interactive UI experiments in one polished single-page application.

This repository can also be used as a starter template. Clone it, replace the personal content with your own information, update the SEO fields, and deploy it as your own portfolio.

## Live Sections

- Hero introduction with animated text and visual effects
- About section with resume download
- Experience and skills overview
- Filterable project gallery
- Optional publications section
- AI insights section
- Contact cards for email, phone, location, LinkedIn, and GitHub
- Footer social links with icons
- Command palette, theme controls, custom cursor, scroll effects, sound effects, and 3D/model support

## Tech Stack

- React 18
- TypeScript
- Vite
- Zustand
- Three.js
- React Three Fiber
- Drei
- Lottie React
- Google Gemini API
- Tailwind utility classes through the Tailwind CDN
- GitHub Actions for build verification

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- A Gemini API key if you want AI features to work

### Installation

```bash
git clone https://github.com/awais-sufi/amazing-portfolio.git
cd amazing-portfolio
npm install
```

To use it as your own portfolio, clone it into a new folder name:

```bash
git clone https://github.com/awais-sufi/amazing-portfolio.git my-portfolio
cd my-portfolio
npm install
```

### Environment Variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your Gemini API key:

```bash
GEMINI_API_KEY=your_gemini_api_key_here
```

The portfolio can still run without this key, but Gemini-based features will not work correctly.

### Run Locally

```bash
npm run dev
```

Open the local app:

```text
http://localhost:3000/
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customize It For Your Own Portfolio

Use this checklist after cloning the project.

### 1. Update Personal Information

Edit these files:

- `components/Hero.tsx` - name, role, headline, and intro copy
- `components/About.tsx` - bio, resume link, summary, skills, and about copy
- `components/Experience.tsx` - experience, education, or timeline content
- `components/Contact.tsx` - email, phone, location, LinkedIn, and GitHub
- `components/Footer.tsx` - footer name, email, LinkedIn, and GitHub links
- `components/Header.tsx` - logo/name and navigation labels if needed
- `components/CommandPalette.tsx` - quick actions such as resume and GitHub links

### 2. Replace Projects And Insights

Edit:

```text
data/mockData.ts
```

Replace `mockProjects`, `mockPublications`, and `mockInsights` with your own data.

Project object format:

```ts
{
  id: 'proj-1',
  title: 'Project Name',
  description: 'Short project description.',
  tags: ['React', 'Node.js', 'MongoDB'],
  imageUrl: 'https://example.com/project-image.jpg',
  liveUrl: 'https://your-live-demo.com',
  sourceUrl: 'https://github.com/your-username/your-repo',
  modelUrl: 'https://example.com/model.glb'
}
```

`liveUrl`, `sourceUrl`, and `modelUrl` are optional.

### 3. Replace Resume Or CV

Current resume file:

```text
data/Awais Ali CV.pdf
```

Replace it with your own PDF and update imports in:

- `components/About.tsx`
- `components/CommandPalette.tsx`

### 4. Update SEO And Social Preview Data

Edit:

- `index.html` - title, description, keywords, author, Open Graph, and Twitter card metadata
- `metadata.json` - app name and description
- `robots.txt` - sitemap URL
- `sitemap.xml` - deployed site URL

Important fields to change:

- Site title
- Meta description
- Author name
- Social preview image
- Public portfolio URL
- Sitemap URL

### 5. Update Branding And Theme

Most theme values live in `index.html` inside the inline Tailwind and CSS variable setup.

Common values to customize:

- `--accent-hsl`
- Light theme background/text variables
- Dark theme background/text variables
- Font imports
- Tailwind color tokens

Reusable icons live in:

```text
components/icons.tsx
```

### 6. Update Deployment URL

Before deploying, replace all old URLs with your own domain or hosting URL:

```bash
rg "awais-sufi|amazing-portfolio|Awais Sufi|awais6javaid|linkedin.com/in/awaisali-exe1"
```

Then update every result that belongs to the cloned portfolio.

## Project Structure

```text
.
├── App.tsx
├── index.tsx
├── index.html
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── ...
├── data/
│   ├── mockData.ts
│   └── Awais Ali CV.pdf
├── hooks/
├── store/
├── utils/
├── types.ts
├── vite.config.ts
├── metadata.json
├── robots.txt
├── sitemap.xml
└── .github/workflows/build.yml
```

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server on port `3000`.

```bash
npm run build
```

Creates the production build in `dist/`.

```bash
npm run preview
```

Previews the production build locally.

## GitHub Actions

The repository includes a build workflow at:

```text
.github/workflows/build.yml
```

It runs on pushes and pull requests to `main`, installs dependencies with `npm ci`, and verifies the project with `npm run build`.

## Deployment

This app can be deployed to Vercel, Netlify, GitHub Pages, or any static hosting provider that supports Vite builds.

Recommended production settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `20`
- Environment variable: `GEMINI_API_KEY`

## Project Health Checklist

These are the main things currently missing or worth improving:

- No `lint` script is configured. Add ESLint to catch code quality issues before deployment.
- No test setup is configured. Add Vitest and React Testing Library for critical component and store behavior.
- Tailwind is loaded from the CDN in `index.html`. For a production portfolio, consider installing Tailwind locally with PostCSS for smaller, more controlled builds.
- The production bundle is large because of 3D, Lottie, and animation dependencies. Consider code-splitting heavier features with dynamic imports.
- The `News` section currently shows placeholder text. Replace it with real updates or remove the section.
- Personal content is spread across multiple components. A future improvement would be moving profile/contact/SEO data into one config file.
- There is no `LICENSE` file. Add one if you want others to reuse the template clearly.
- There is no contribution guide. Add `CONTRIBUTING.md` if you expect external contributions.
- There are no screenshots in the README. Add desktop and mobile screenshots after deployment.

## Notes For Template Users

- Replace all personal links, names, resume files, project data, and SEO metadata before publishing.
- Keep `.env.local` private. Do not commit real API keys.
- Use optimized images for project thumbnails when possible.
- Run `npm run build` before deploying or pushing major changes.

## Author

**Awais Sufi**

- Email: `awais6javaid@gmail.com`
- Phone: `+923356620397`
- Location: Faisalabad / Lahore, Pakistan
- LinkedIn: https://www.linkedin.com/in/awaisali-exe1
- GitHub: https://github.com/awais-sufi
