/** Her art direction, as tokens. Nothing in the app hard-codes a hex. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Aissakee at Kreeative. Values taken from kreeative/kreeative-
        // aissakee/style.css, where her own comments name each one.
        cream:  '#FDD8E5',   // the page: her --pink lightened toward --cream
        surf:   '#FFFFFF',   // raised
        well:   '#FFF8FB',   // card, lifts off the pink ground
        paper:  '#F6F1E9',   // --paper, kept for warm surfaces
        line:   '#E2BFC9',   // --line-light over the pink ground
        bordc:  '#D2B0B9',   // the same, stronger
        ink:    '#2A1814',   // --ink      text on light
        mut:    '#6B4F49',   // --ink-soft secondary text
        ondark: '#CFB2AB',   // --fog      secondary text on cocoa
        cocoa:  '#3B231F',   // --cocoa    the dark ground
        deep:   '#24130F',   // --cocoa-deep
        rose:   '#D81B7F',   // --rose     her exact brand pink, for fills and big type
        pink:   '#FFC6DE',   // --pink     the soft one
        // Her rose is 3.68:1 on the pink ground, under the 4.5 small text needs.
        // Same hue (328.3), 6% darker: 4.58 on the page, 5.70 on a card.
        accent: '#BD186F',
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
