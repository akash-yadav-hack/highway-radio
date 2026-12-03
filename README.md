# Highway Radio · Truck FM

Three windows. One long road. Old Hindi songs.

A full-screen truck-driving scene that plays sixteen handpicked Hindi film classics
on loop through a dashboard radio. Every song change rolls the view from morning
to afternoon to evening and back. No library browsing; just play, pause, seek, or
skip.

## Stack

- **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript
- **Tailwind CSS v4** + **shadcn/ui** (Base UI)
- **next/font**: Fraunces (display), DM Sans (UI), Caveat (handwritten accents)
- Player state: React context + a single `<audio>` element mounted in the root layout
- Pointer-driven seek bar (click, drag, touch, or keyboard) and volume/mute control
- **Media Session API** for lock-screen / hardware media keys

## Run it

```bash
npm install
npm run dev
```

Create `.env.local` from `.env.example` and set `NEXT_PUBLIC_MEDIA_BASE_URL` to
your CDN endpoint first. The repo ships no local media, so without it the UI loads
but the songs, covers, and truck clips 404.

Open http://localhost:3000 and press **Start the engine** (the gesture is required
for audio autoplay by every browser).

```bash
npm run build
npm start
```

## The three scenes

| Scene | CDN clip |
| --- | --- |
| Morning | `/truck/morning.mp4` |
| Afternoon | `/truck/afternoon.mp4` |
| Evening | `/truck/evening.mp4` |

The background follows the playlist: track 1 is morning, track 2 afternoon, track 3
evening, then it cycles. Pressing Next/Previous — or letting a song finish —
crossfades to the next scene over 1.5s. All three clips stay stacked so the cabin
never jumps; the idle clips pause once the fade ends to keep bandwidth down.
Scenes are defined in `src/lib/views.ts`.

## Media hosting (keep the repo small)

All songs, covers, and truck clips live on the CDN, so nothing large is **committed**
or kept in `public/`. Every media URL is built from one required variable:

```env
NEXT_PUBLIC_MEDIA_BASE_URL=https://ik.imagekit.io/<your-url-endpoint>
```

It resolves to:

- `${NEXT_PUBLIC_MEDIA_BASE_URL}/music/<file>.mp3`
- `${NEXT_PUBLIC_MEDIA_BASE_URL}/covers/<file>.jpg`
- `${NEXT_PUBLIC_MEDIA_BASE_URL}/truck/morning.mp4`
- `${NEXT_PUBLIC_MEDIA_BASE_URL}/truck/morning.jpg` (and afternoon/evening)

If the variable is missing, the URLs fall back to `/music/...`; with `public/`
gone those requests 404. Set the same variable on your host (Vercel → Project
Settings → Environment Variables) and rebuild, because it is inlined at build time.

Works with ImageKit or Cloudinary. The ImageKit uploader reads optional local
staging copies from `public/`; it recreates nothing by itself:

```bash
npm run upload:media     # songs + covers + all three scenes + posters
npm run upload:music     # songs only
npm run upload:covers    # album art only
npm run upload:truck     # scenes + posters only
```

See **[docs/media-hosting.md](docs/media-hosting.md)** for the full walkthrough.

## Add a song

One command probes the duration, names the file, uploads the song and optional
cover art to ImageKit, and appends the entry to the playlist:

```bash
npm run add:song -- "C:\Music\song.mp3" --cover="C:\Art\cover.jpg"
```

It asks for title, film, year, and artist. To pass them non-interactively:

```bash
node --env-file-if-exists=.env.local scripts/add-song.mjs "C:\Music\song.mp3" --title="Ek Ajnabee Haseena Se" --film="Ajnabee" --year=1974 --artist="Kishore Kumar" --cover="C:\Art\ajnabee.jpg"
```

Or drop a file into `public/music/` and run `npm run add:song` with no arguments;
it picks up any unreferenced file. The script creates `public/music/` and
`public/covers/` when needed, then removes the staging copies and empty folders
after uploading an external file. Missing film/year/artist, or `--cover`, can be
left out. Requires `ffprobe` on `PATH` and `IMAGEKIT_PRIVATE_KEY` in `.env.local`.

## Project layout

```
src/
  app/
    layout.tsx                 fonts, metadata, PlayerProvider
    page.tsx                   renders the highway experience
    globals.css                palette, keyframes, film grain
  components/
    truck-experience.tsx       scene + header + player composition
    truck-scene.tsx            stacked background clips + crossfade
    site-header.tsx            floating glass header with on-air status
    entry-overlay.tsx          "Start the engine" autoplay gate
    player/
      player-provider.tsx      single audio element, queue, seeking, Media Session
      player-card.tsx          desktop dashboard radio card
      mobile-dock.tsx          mobile bottom dock
      seek-bar.tsx             draggable progress line
      controls.tsx             play / previous / next / volume controls
      vinyl.tsx                spinning record
      equalizer.tsx            animated signal bars
  lib/
    views.ts                   the three scenes + their CDN clips
    tracks.ts                  track metadata + time formatting
    media.ts                   builds media URLs from NEXT_PUBLIC_MEDIA_BASE_URL
scripts/
  upload-media.mjs             uploads songs + truck assets to ImageKit
  add-song.mjs                 add a song to the playlist + CDN in one step
docs/
  media-hosting.md             CDN setup (ImageKit / Cloudinary)
```

There is no required `public/` media tree. The uploader can use one as optional
local staging, but runtime media comes from `NEXT_PUBLIC_MEDIA_BASE_URL`.

## Playlist

1. Dekha Ek Khwab — Silsila (1981)
2. Mere Sapno Ki Rani — Aradhana (1969)
3. Kya Hua Tera Wada — Hum Kisise Kum Nahin (1977)
4. Meri Pyari Bindu — Padosan (1968)
5. O Mere Dil Ke Chain — Mere Jeevan Saathi (1972)
6. Panna Ki Tamanna Hai — Heera Panna (1973)
7. Tere Bina Dil Lagta Nahi — Deewana Mastana (1997)
8. Mere Rang Mein Rangne Wali — Maine Pyar Kiya (1989)
9. Ek Ajnabee Haseena Se — Ajnabee (1974)
10. Chunnari Chunnari — Biwi No.1 (1999)
11. Main Nikla Gaddi Leke — Gadar: Ek Prem Katha (2001)
12. Main Toh Raste Se Ja Raha Tha — Coolie No.1 (1995)
13. Odhani Odh Ke Nachu — Tere Naam (2003)
14. Aaye Ho Meri Zindagi Mein — Raja Hindustani (1996)
15. Chori Chori Dil Tera — Phool Aur Angaar (1993)
16. Mujhse Mohabbat Ka Izhaar — Hum Hain Rahi Pyar Ke (1993)

Playback auto-advances and loops back to track 1. Volume is remembered in
`localStorage`, and the speaker button mutes/unmutes instantly. Click, drag, or
touch anywhere on the progress bar to seek — the timestamp follows the drag — and
use the arrow keys, Home, End, or PageUp/PageDown when it has focus. Each track
carries a `cover` (600x600 album art) that spins on the deck; the disc pauses with
the audio.

The album art in this demo is sourced from Apple Music / iTunes artwork and is
only meant for local preview. Replace it with licensed or original art before
publishing.

## Notes

- The background clips are muted, re-encoded to ~1.3 MB each, and served from the
  CDN. Their URLs add `?tr=f-mp4`, because ImageKit's auto-format path returns 404
  for Chrome/Firefox on the bare video URL. The forced format works everywhere and
  still supports range requests.
- Songs are commercial, copyrighted recordings. They are fine for a local demo,
  but you need a license to host or monetize them publicly. Avoid committing the
  MP3s to a public repository if you plan to open-source the project.
- Add or reorder tracks in `src/lib/tracks.ts`. Film, year, and artist are optional.
- `NEXT_PUBLIC_MEDIA_BASE_URL` is inlined at build time — change it in your host's
  environment variables and redeploy, not just at runtime.
- Set `NEXT_PUBLIC_SITE_URL` to the deployed origin (for example
  `https://highway-radio.vercel.app`) so canonical and Open Graph URLs are correct.
  It falls back to `http://localhost:3000` when unset.
