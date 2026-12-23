/**
 * AZIT MANIKPURI — Shared Tailwind Theme Configuration
 * Single source of truth for colours, typography, spacing, and motion tokens.
 */
globalThis.tailwind = globalThis.tailwind || {};
globalThis.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'surface': '#FAF8F4',
        'on-surface': '#161412',
        'surface-mat': '#F2EFE9',
        'on-surface-mat': '#161412',
        'surface-container': '#EAE5DC',
        'on-surface-container': '#161412',
        'on-surface-muted': '#635D55',
        'primary': '#161412',
        'on-primary': '#FAF8F4',
        'accent': '#7D5A3C',
        'on-accent': '#FAF8F4',
        'outline': '#DCD6CC',
        'outline-strong': '#161412',
        'success': '#2D5A3C',
        'on-success': '#FAF8F4',
        'warning': '#7A5218',
        'on-warning': '#FAF8F4',
        'error': '#93000A',
        'on-error': '#FAF8F4',
      },
      borderRadius: {
        'none': '0px',
        'DEFAULT': '0px',
        'sm': '0px',
        'md': '0px',
        'lg': '0px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },
      fontFamily: {
        'display': ['"Playfair Display"', 'serif'],
        'headline': ['"Playfair Display"', 'serif'],
        'title': ['"Lato"', 'sans-serif'],
        'body': ['"Antic Didone"', 'serif'],
        'label': ['"Lato"', 'sans-serif'],
        'mono': ['"IBM Plex Mono"', 'monospace'],
      },
      fontSize: {
        'display-lg': ['56px', { lineHeight: '62px', letterSpacing: '-0.5px', fontWeight: '600' }],
        'display-lg-mobile': ['32px', { lineHeight: '36px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'display-md': ['40px', { lineHeight: '46px', letterSpacing: '-0.25px', fontWeight: '600' }],
        'display-md-mobile': ['28px', { lineHeight: '34px', letterSpacing: '0px', fontWeight: '600' }],
        'headline-lg': ['28px', { lineHeight: '34px', letterSpacing: '0.5px', fontWeight: '600' }],
        'headline-md': ['22px', { lineHeight: '28px', letterSpacing: '0.25px', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '500' }],
        'body-lg': ['16px', { lineHeight: '1.8em', letterSpacing: '0px', fontWeight: '400' }],
        'body-md': ['15px', { lineHeight: '1.8em', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '0.8px', fontWeight: '500' }],
        'mono-sm': ['12px', { lineHeight: '16px', letterSpacing: '0.6px', fontWeight: '400' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'plate-hover': '400ms',
        'panel-reveal': '250ms',
      },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.2, 0, 0, 1)',
        'plate-hover': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
};
if (typeof module !== 'undefined') module.exports = globalThis.tailwind.config;
