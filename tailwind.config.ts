import type { Config } from 'tailwindcss';

/**
 * Brand palette (from the project brief):
 *  Midnight Navy #101D31 | Deep Blue #1C3048 | Champagne Gold #AB8644
 *  Background #FFFFFF | Light background #F7F8FA | Text #17263A
 * `gold-700` is a darker champagne used for gold TEXT on white (meets WCAG AA contrast).
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#101D31', 950: '#0B1524', 900: '#101D31', 800: '#1C3048', 700: '#2A4363', 600: '#3C5779' },
        gold: { DEFAULT: '#AB8644', 300: '#D9C08D', 400: '#C4A263', 500: '#AB8644', 600: '#957436', 700: '#7F6128' },
        paper: '#F7F8FA',
        ink: '#17263A',
      },
      fontFamily: {
        serif: ['"Playfair Display Variable"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,29,49,.04), 0 8px 24px -12px rgba(16,29,49,.14)',
        lift: '0 2px 4px rgba(16,29,49,.05), 0 20px 40px -16px rgba(16,29,49,.28)',
      },
      maxWidth: { prose: '68ch' },
      keyframes: {
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(14px)' }, '100%': { opacity: '1', transform: 'none' } },
      },
      animation: { 'fade-up': 'fade-up .7s cubic-bezier(.2,.7,.2,1) both' },
    },
  },
  plugins: [],
} satisfies Config;
