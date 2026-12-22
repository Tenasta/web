# Tenasta web

The Next.js site for Tenasta Ltd. Use Node 24 and npm. Run `npm ci` followed by `npm run dev` for a local copy on http://127.0.0.1:3210.

On Foundry the enabled user service already runs this checkout at [tenasta.foundry.tenastalabs.com](https://tenasta.foundry.tenastalabs.com). Use `systemctl --user restart tenasta-web` after installing dependencies and `journalctl --user -u tenasta-web` for logs. Caddy also accepts http://tenasta.foundry. The development origin list covers those two hosts.

## Configuration

No credentials are required to preview the site. The optional settings are in `.env.example`. Configure all four Brevo settings in the deployment environment to enable delivery. Without them the contact API returns 503 for a valid submission. Leave analytics disabled on Foundry. Keep credentials out of version control.

## Verification

Run `npm run lint`, `npm test`, `npm run typecheck`, `npm run build` and `npm run format:check`. The tests mock mail delivery. The main site uses Tailwind 3 including custom print layouts. Keep ESLint 9 and TypeScript 6 until the Next lint dependencies support newer majors.
