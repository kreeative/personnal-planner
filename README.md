# Mon tableau de bord

Personal planner. React 18 + Vite + Tailwind + Framer Motion.
Same stack as Rich & Friends, so the Supabase layer can be lifted across unchanged.

    npm install
    npm run dev

## Where things are

    src/data.js              all the content, in one file. Swap for Supabase queries.
    tailwind.config.js       the art direction as tokens. No hex is hard-coded anywhere else.
    src/components/
      Folder.jsx             her folders, turned in 3D, with the home dock
      WaterGlass.jsx         the tumbler that fills with blue water
      widgets.jsx            week strip, today, goals, budget, cycle, player
      Shell.jsx              bottom bar on phone, folder rail from lg: up
      motion.jsx             the house easing and the stagger
    src/pages/               one file per screen

## Responsive

One app, not two. Phone layout below `lg`, tablet layout at `lg` and up:
the folder rail appears on the left and the preview splits into two columns.

## Playlists

Her Apple Music playlists live in `PLAYLISTS` in `src/data.js`. To add one, copy its
link from Apple Music and add a line:

```js
{ id: 'slug', title: 'TITRE', count: 12, url: 'https://music.apple.com/...' },
```

The Musique page lists them all, and the first one is the featured card on the player.

## Palette

Brown and pink, taken from **Aissakee at Kreeative** (`kreeative/kreeative-`,
`aissakee/style.css`), where her own comments name each value. The tokens live in
`tailwind.config.js` and nothing else in the app hard-codes a colour.

| token | value | her name |
|---|---|---|
| `cream` | `#FDD8E5` | the page: her `--pink` lightened toward `--cream` |
| `well` | `#FFF8FB` | cards, lifting off the pink ground |
| `paper` | `#F6F1E9` | `--paper`, kept for warm surfaces |
| `ink` | `#2A1814` | `--ink` |
| `mut` | `#6B4F49` | `--ink-soft` |
| `cocoa` | `#3B231F` | `--cocoa`, the dark ground |
| `deep` | `#24130F` | `--cocoa-deep` |
| `ondark` | `#CFB2AB` | `--fog` |
| `rose` | `#D81B7F` | `--rose`, exact brand pink |
| `pink` | `#FFC6DE` | `--pink` |
| `accent` | `#BD186F` | `--rose`, 6% darker |

On a pink ground her `--rose` falls to 3.68:1, under the 4.5:1 that small text needs.
`accent` keeps the identical hue (328.3) six percent darker, so 10-12px labels stay
legible; `rose` holds her exact value for fills and display type. Every pairing used
in the app was checked: the lowest is 4.58:1, nothing fails.

Water stays blue. It is water.
