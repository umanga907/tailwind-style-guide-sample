/** @type {import('tailwindcss').Config} */
// Every value the design uses lives here. Nothing is retyped in markup.
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        // brand
        primary: {
          50:  '#eef4ff',
          100: '#dce7fd',
          500: '#2f5fe8',
          600: '#2249c4',
          700: '#1c3ba0',
        },
        // text and surfaces
        ink: {
          900: '#16181d',
          700: '#3a3f4a',
          500: '#6b7280',
          300: '#d1d5db',
          100: '#f3f4f6',
        },
        // feedback
        success: { 100: '#e8f6ee', 700: '#1a7a45' },
        danger:  { 100: '#fdecec', 700: '#b42323' },
        warning: { 100: '#fdf3e1', 800: '#8a5a10' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      // 4px spacing scale is Tailwind default; type scale below is the only override
      fontSize: {
        'display': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        'title':   ['1.375rem', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        'ctl': '0.5rem', // one radius for all controls
      },
    },
  },
  plugins: [],
}
