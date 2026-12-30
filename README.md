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

## To wire the playlist

Put the link in `PLAYLIST.url` in `src/data.js`. The button turns live on its own.
