// Brand colour comes from .env (EXPO_PUBLIC_PRIMARY_COLOR) so each shop's copy of the app has its own look.
// brand = fills (buttons, chips, cart bar); primary = text/icons/borders on white.
// For a light brand (e.g. yellow) text on fills turns dark and primary uses EXPO_PUBLIC_ACCENT_COLOR or a darker shade.
const isHex = (v) => /^#[0-9a-fA-F]{6}$/.test(v || '');
const brand = isHex(process.env.EXPO_PUBLIC_PRIMARY_COLOR) ? process.env.EXPO_PUBLIC_PRIMARY_COLOR : '#8b1414';

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * ch(n >> 16) + 0.7152 * ch((n >> 8) & 255) + 0.0722 * ch(n & 255);
}
const lightBrand = luminance(brand) > 0.4;

// Mix the brand colour with white (amount 0–1) for soft backgrounds
function tint(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c + (255 - c) * amount);
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}
function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(c * (1 - amount));
  const r = mix(n >> 16), g = mix((n >> 8) & 255), b = mix(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

// Maxro Pizza: dark theme. Black background, dark grey cards, white text, dark red buttons.
// On black, the dark red brand is too dim for text, so text/icons/prices use a brighter red.
const primary = isHex(process.env.EXPO_PUBLIC_ACCENT_COLOR) ? process.env.EXPO_PUBLIC_ACCENT_COLOR : '#ef4b3f';

export const dark = true;

export const colors = {
  brand,
  onBrand: lightBrand ? '#1a1a1a' : '#ffffff',
  // Icons / text on the dark fills (− / + steppers, cart bar)
  onBlack: '#ffffff',
  primary,
  primaryDark: '#ff7a6e',
  primarySoft: '#3a1515',
  // Raised dark fill: steppers, table header (the cart bar uses the brand)
  black: '#2b2b2b',
  // Titles and big numbers
  heading: '#ffffff',
  surface: '#1a1a1a',
  surface2: '#242424',
  background: '#0d0d0d',
  border: '#2e2e2e',
  text: '#f2f2f2',
  muted: '#a3a3a3',
  faint: '#6f6f6f',
  success: '#34c26a',
  successSoft: '#13301f',
  danger: '#ff6b5e',
  dangerSoft: '#3a1714',
  warning: '#f0a040',
  warningSoft: '#3a2a12',
  sale: '#ff3b5c',
};

// Bills, QR codes and print previews are always black on white paper
export const paper = {
  ...colors,
  primary: brand,
  primaryDark: shade(brand, 0.35),
  primarySoft: tint(brand, 0.88),
  black: '#121212',
  heading: '#121212',
  surface: '#ffffff',
  background: '#f6f6f6',
  border: '#e5e5e5',
  text: '#111827',
  muted: '#64748b',
  faint: '#94a3b8',
  success: '#15803d',
  danger: '#c0392b',
};

export const statusColors = {
  pending:          { fg: '#f0a040', bg: '#3a2a12' },
  confirmed:        { fg: '#7aa7ff', bg: '#16233f' },
  ready_for_delivery: { fg: '#3fd0bd', bg: '#0f2f2b' },
  out_for_delivery: { fg: '#b794ff', bg: '#2a1d47' },
  ready:            { fg: '#b794ff', bg: '#2a1d47' },
  delivered:        { fg: '#34c26a', bg: '#13301f' },
  completed:        { fg: '#ffffff', bg: '#15803d' },
  cancelled:        { fg: '#ff6b5e', bg: '#3a1714' },
  active:           { fg: '#34c26a', bg: '#13301f' },
  inactive:         { fg: '#a3a3a3', bg: '#262626' },
};
