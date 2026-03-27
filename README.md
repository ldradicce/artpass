# ArtPass Prototype

Premium iOS-style cultural discovery web app for Munich, built with Vite.

## Stack

- Vite
- Vanilla HTML, CSS, and JavaScript

## Requirements

- Node.js 20+ recommended
- npm 10+ recommended

## Run locally

```bash
cd "/Users/lucianoradicce/Desktop/ArtPass Files/filter-artpass-prototype"
npm install
npm run dev
```

Vite will print the local and network URLs in the terminal.

## Production build

```bash
cd "/Users/lucianoradicce/Desktop/ArtPass Files/filter-artpass-prototype"
npm install
npm run build
```

The production output will be created in `dist/`.

To preview the production build locally:

```bash
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel dashboard

1. Push this folder to a Git repository.
2. In Vercel, click **Add New Project**.
3. Import the repository.
4. Set the project root to:
   - `filter-artpass-prototype` if the repo contains other folders
   - or the repo root if this app is the only project
5. Framework preset:
   - `Vite`
6. Build command:
   - `npm run build`
7. Output directory:
   - `dist`
8. Deploy.

### Option 2: Vercel CLI

```bash
cd "/Users/lucianoradicce/Desktop/ArtPass Files/filter-artpass-prototype"
npm install
npx vercel
```

For production deployment:

```bash
npx vercel --prod
```

## Project files

- `index.html` - app shell and screen templates
- `styles.css` - design system and layout
- `app.js` - app state, rendering, interactions
- image assets - local event images, branding, avatars, favicon

## Notes

- This app is intentionally front-end only and uses realistic mock data.
- The UI is optimized for a mobile viewport and can be deployed as a static site.
