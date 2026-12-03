# paseo-sxc-ui-plugin

Makes Paseo look like the SeveralX web app ("Several Consulting").

- **Theme (Paseo plugin API):** adds the **SeveralX** theme to Settings → Appearance: canvas page, white panels, ink text, navy buttons.
- **Branding (injected CSS, web and desktop only):** navy sidebar with the Several Consulting logo and marigold active item, the S mark in place of Paseo's logo, the Inter font (loaded from Google Fonts), and a home screen trimmed to **Add project**.

Paseo has no plugin API for the branding part, so the CSS targets Paseo's own test IDs and theme variables. Check it after Paseo upgrades. Native mobile apps get the theme only.

## Install

Requires Paseo 0.16.0 or later with `"pluginsEnabled": true` in the daemon's `config.json`.

```sh
npm install
npm run typecheck
paseo plugin install <absolute-path-to-this-directory>
```

Then pick **SeveralX** in Settings → Appearance. Paseo does not switch themes automatically.

## Change the look

Colors and CSS are in `index.client.ts`, taken from the "Midnight & Marigold" `@theme` block in `sxc-frontend/src/app/globals.css`. The S mark in `client/logo.ts` is `sxc-frontend/public/favicon.png` as a data URI. After editing, run `paseo plugin reload paseo-sxc-ui-plugin`.
