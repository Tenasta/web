# Tenasta

The single-page website for Nick Martin-Kruck at [www.tenasta.com](https://www.tenasta.com/). The production site uses the main branch on Vercel. The page and its animation live in `app/(site)`.

Use Node 24 and npm. Run `npm ci` followed by `npm run dev` for a local copy on http://127.0.0.1:3210. Google Tag Manager is optional. Leave `NEXT_PUBLIC_GTM_ID` unset for local development.

Run `npm run lint`, `npm test`, `npm run typecheck`, `npm run build` and `npm run format:check` on a clean checkout before release. Deploy only tracked files.

The animation starts with a still orbit. When at least 40% of the artwork is visible, it loads and plays once, pausing off screen. Click to pause, resume or replay. Reduced motion and browsers without JavaScript show the finished T.
