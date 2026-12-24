# Royal Indian Wedding Invitation

A responsive React + Vite wedding invitation starter with a royal maroon-and-gold theme.

## 1. Run locally

Install Node.js (LTS), then in this folder run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## 2. Personalise the invitation

Edit the `wedding` object at the top of `src/App.jsx`:
- `bride` and `groom`
- `events` array, with the Wedding and Reception dates and venues shown on the details page

The closing Reception invitation uses the Reception date and venue from the `events` array. The wedding date scratch card remains on the second page.

## 3. Add background music

The app includes a play/pause control. Browsers require a visitor gesture before audio can start.

Add an instrumental track that you own or are licensed to use at:

`public/music/wedding-instrumental.mp3`

The app will load it from `/music/wedding-instrumental.mp3`. Do not use a commercial song unless you have permission to publish it.

## 4. Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## 5. Deploy free with Vercel

1. Create a GitHub repository and push this project.
2. Sign in at https://vercel.com/ and import the repository.
3. Vercel detects Vite automatically. Use `npm run build` and `dist` as the output directory.
4. Deploy and share the generated `*.vercel.app` URL.

You can also deploy the `dist/` folder to Netlify or another static host.

## Notes

- No backend is required for this first version.
- RSVP is not connected yet; add a form service or backend when needed.
- The map link is a search placeholder. Replace it with the exact venue's Google Maps link.
