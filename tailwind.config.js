/** Her art direction, as tokens. Nothing in the app hard-codes a hex. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream:  '#FAF8F4',   // page
        surf:   '#FFFFFF',   // raised
        well:   '#F0EDE8',   // card
        line:   '#E4E0D9',   // hairline
        bordc:  '#D6D1C8',
        ink:    '#2A211C',   // text
        mut:    '#6B5F55',   // secondary text
        ondark: '#B8AC9E',
        plum:   '#3B1A1E',   // player
        accent: '#C8102E',   // her red
        water:  { light: '#7FCDF2', mid: '#63BCEA', core: '#2E8FD0', deep: '#1A6AA9', edge: '#9FBCCD' },
      },
      fontFamily: { sans: ['Poppins', 'system-ui', 'sans-serif'] },
      boxShadow: {
        e1: '0 1px 1px rgba(42,33,28,.04), 0 3px 9px -3px rgba(42,33,28,.08), inset 0 1px 0 rgba(255,255,255,.95)',
        e2: '0 2px 3px rgba(42,33,28,.05), 0 12px 24px -10px rgba(42,33,28,.15), inset 0 1px 0 rgba(255,255,255,.95)',
        ed: '0 3px 8px rgba(42,33,28,.17), 0 20px 36px -14px rgba(42,33,28,.36)',
      },
      keyframes: {
        wave:  { to: { transform: 'translateX(22px)' } },
        sheen: { '0%': { transform: 'translateX(-130%) skewX(-18deg)' }, '100%': { transform: 'translateX(420%) skewX(-18deg)' } },
      },
      animation: {
        wave: 'wave 2.2s linear infinite',
        sheen: 'sheen 2.6s cubic-bezier(.4,0,.2,1) .8s both',
      },
    },
  },
  plugins: [],
}
