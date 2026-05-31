import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // ─── Brand Colors ───────────────────────────────────────────────────
      colors: {
        bg: '#F8FAFC',
        fg: '#334155',
        primary: '#2563EB',
        'primary-dark': '#1D4ED8',
        'primary-light': '#DBEAFE',
        secondary: '#0F172A',
        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#DC2626',
        info: '#0891B2',
        surface: '#FFFFFF',
        'sidebar-bg': '#0F172A',
        'sidebar-active': '#2563EB',
        'sidebar-text': '#CBD5E1',
        border: '#E2E8F0',
        muted: '#64748B',
        heading: '#0F172A',
        body: '#334155',
        'table-header': '#F1F5F9',
        'table-hover': '#EFF6FF',
        'input-border': '#CBD5E1',
        'input-focus': '#2563EB',
      },
      // ─── Shadows / Glow ─────────────────────────────────────────────────
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
      },
      // ─── Typography ─────────────────────────────────────────────────────
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        ibm: ['IBM Plex Sans', 'sans-serif'],
        inter_italic: ['Inter Italic', 'sans-serif'],
        ibm_italic: ['IBM Plex Sans Italic', 'sans-serif'],
      },
      // ─── Spacing ────────────────────────────────────────────────────────
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        'section-y': '6rem',
        'section-x': '2rem',
      },
      // ─── Border Radius ──────────────────────────────────────────────────
      borderRadius: {
        card: '1rem',
        xl2: '1.25rem',
      },
      // ─── Animations ─────────────────────────────────────────────────────
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-in-slow': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-up-slow': 'slideUp 0.9s ease-out forwards',
        'slide-down': 'slideDown 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
export default config;
