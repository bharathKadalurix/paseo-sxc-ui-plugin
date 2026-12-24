import type { PluginClientContext } from "@getpaseo/plugin/client";
import { MARK_PNG } from "./client/logo";

// Leaves "Add project" as the only home-screen tile.
const HIDDEN_TEST_IDS = [
  "community-links-github-star",
  "community-links-sponsor",
  "community-links-discord",
  "open-project-import-session",
  "open-project-setup-providers",
  "open-project-pair-device",
];

// The left sidebar is the element whose direct child is its footer.
const SIDEBAR = 'div:has(> [data-testid="sidebar-footer"])';

// The empty space in the sidebar's top row, right of the toggle button. It holds the logo.
const LOGO_SLOT = `${SIDEBAR} [data-testid="menu-button"] + div`;

// Paseo's own logo has no test ID. Its 700x700 viewBox is the only one of that size in the app.
const PASEO_LOGO = 'svg[viewBox="0 0 700 700"]';

// Colors are the "Midnight & Marigold" @theme tokens in sxc-frontend/src/app/globals.css;
// the token name follows each value. Layout numbers mirror the Tailwind classes of
// DashboardShell.tsx, Logo.tsx and Card.tsx in sxc-frontend.
const CSS = `
/* Inter in the weights sxc-frontend loads. Paseo reads its interface font from this variable. */
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap");
:root { --paseo-ui-font: Inter, Helvetica, Arial, sans-serif !important; }

${HIDDEN_TEST_IDS.map((id) => `[data-testid="${id}"]`).join(",\n")} { display: none !important; }

/* Card: rounded-lg shadow-sm. Its white fill and line border come from the theme. */
[data-testid="open-project-submit"] {
  border-radius: 8px;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
}

/* Paseo's logo becomes the S mark in the text color: hide its path, cut the mark out of a fill. */
${PASEO_LOGO} {
  background-color: var(--colors-foreground);
  mask: url("${MARK_PNG}") center / contain no-repeat;
}
${PASEO_LOGO} path { display: none; }

/* Paseo styles read these theme variables, so redefining them here recolors only the sidebar. */
${SIDEBAR} {
  --colors-surface-sidebar: #14213d; /* side-bg */
  --colors-surface-sidebar-hover: #22335c; /* side-active-bg */
  --colors-surface-sidebar-selected: #22335c; /* side-active-bg */
  --colors-surface0: #14213d; /* side-bg */
  --colors-surface1: #22335c; /* side-active-bg */
  --colors-surface2: #22335c; /* side-active-bg */
  --colors-surface3: #25345a; /* side-line */
  --colors-surface4: #25345a; /* side-line */
  --colors-border: #25345a; /* side-line */
  --colors-foreground: #ffffff; /* side-strong */
  --colors-foreground-muted: #c9d1e6; /* side-text */
  --colors-foreground-extra-muted: #8f9bba; /* side-muted */
  --colors-foreground-sidebar-hover: #8f9bba; /* side-muted */
  --colors-foreground-sidebar-selected: #8f9bba; /* side-muted */
  --colors-accent: #f2a93b; /* accent */
  --colors-accent-foreground: #14213d; /* ink */
  /* The narrow layout paints the sidebar on a parent, so the fill is also set here. */
  background-color: #14213d;
  color: #c9d1e6;
}

/* Paseo's rows are <button>s, which browsers draw in black text unless told to inherit. */
${SIDEBAR} button { color: inherit; }

/* Icons carry their color as an attribute, not a variable, so they follow the row's text color.
   Known limit: an icon stroked in a status color turns the row's color too. */
${SIDEBAR} svg[stroke]:not([stroke="none"]),
${SIDEBAR} svg [stroke]:not([stroke="none"]) { stroke: currentColor; }
${SIDEBAR} [role="button"]:hover { color: #ffffff; }

/* The open item: marigold text and icon on the lighter pill, like the app's active nav link. */
${SIDEBAR} [aria-selected="true"] {
  --colors-foreground: #ffc25e; /* side-active-text */
  color: #ffc25e;
}

/* Paseo's fade under the top row takes its color from the theme's white sidebar. */
${SIDEBAR} [data-testid="sidebar-top-scrim"] stop { stop-color: #14213d; }

/* Logo: 24px mark, gap-2, then the two-color wordmark. A narrow sidebar cuts it off. */
${LOGO_SLOT} {
  display: block;
  height: 24px;
  margin-left: 8px;
  padding-left: 32px;
  overflow: hidden;
  background: url("${MARK_PNG}") left center / 24px no-repeat;
  font-family: var(--paseo-ui-font);
  font-size: 14px;
  font-weight: 800;
  line-height: 24px;
  letter-spacing: 0.025em;
  white-space: pre;
}
${LOGO_SLOT}::before { content: "Several "; color: #ffffff; }
${LOGO_SLOT}::after { content: "Consulting"; color: #ffc25e; }
`;

// The theme is the app's light surface: canvas page, white cards and panels, ink text, line
// borders, navy `primary` for buttons and focus (the app's `secondary` button; Paseo draws
// accent text near-white, so marigold fills would not be readable).
// `sidebar` stays white because Paseo also paints the tab bar, file explorer and settings
// list with it, in text a theme cannot recolor. The navy left sidebar comes from CSS above.
export default function contribute(client: PluginClientContext) {
  client.addTheme({
    id: "severalx",
    name: "SeveralX",
    appearance: "light",
    colors: {
      background: "#f4f5f9", // canvas
      foreground: "#14213d", // ink
      mutedForeground: "#55607a", // muted
      foregroundExtraMuted: "#8590a8", // faint
      raised: "#ffffff", // cards: bg-white
      control: "#ffffff", // inputs: bg-white
      border: "#e1e4ec", // line
      surface3: "#eceef4", // line-soft
      surface4: "#c9cfdd", // line-strong
      accent: "#243b7a", // primary
      ring: "#243b7a", // :focus-visible uses primary
      sidebar: "#ffffff", // header: bg-white
      sidebarHover: "#f4f5f9", // subtle
      sidebarSelected: "#e3e8f6", // primary-soft
    },
  });

  // Unsupported workaround: Paseo has no setting or plugin API for the logo, the font, the
  // home tiles or sidebar text colors, so on web and desktop we style Paseo's own markup. If
  // Paseo renames something, that part falls back to Paseo's look and stays readable. Native
  // mobile apps have no `document` and keep the theme only.
  if (typeof document === "undefined") return () => {};
  const style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);
  return () => style.remove();
}
