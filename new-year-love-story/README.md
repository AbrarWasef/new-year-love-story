# A New Year Love Story

## Add your files (exact lowercase names)
- Music: `public/assets/music/background-music.mp3`
- Celebration sound (optional): `public/assets/sounds/celebration.mp3`
- Photos: `public/assets/images/jan.png`, `feb.png`, `mar.png`, `apr.png`, `may.png`, `jun.png`, `jul.png`, `aug.png`, `sep.png`, `oct.png`, `nov.png`, `dec.png` (portrait 4:5, about 1000×1250, under 300 KB)

## Edit stories, titles, dates and paths
Everything is in `src/data/memories.js`.

## Run locally
Install Node.js 20 or newer, then run `npm install` and `npm run dev`.

## Deploy to Vercel
1. Push this folder to a GitHub repository (keep it private; it holds your photos).
2. On vercel.com choose Add New → Project and import it.
3. Keep the Vite preset (build `npm run build`, output `dist`) and press Deploy.

Without GitHub: run `npx vercel --prod` inside this folder.
Anyone with the site link can see the photos, so share it carefully.
