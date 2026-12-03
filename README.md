# Highway Radio

Highway Radio is a full-screen retro music player. It shows a truck dashboard with
three road views and plays old Hindi songs on loop.

The background changes with the playlist. Song 1 shows morning, song 2 shows
afternoon, song 3 shows evening, and then it repeats. The songs, covers and truck
videos are loaded from ImageKit, so this repo only contains the code.

## What you need

- Node.js 20 or newer
- npm
- An ImageKit account (or any CDN that gives you direct file URLs)
- ffmpeg with ffprobe on your PATH, only if you want to use the add song script

## How to run the project

1. Download or clone this repo, then open a terminal in the project folder.

2. Install the packages.

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env.local`.

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env.local
   ```

4. Open `.env.local` and fill in your media URL.

   ```env
   NEXT_PUBLIC_MEDIA_BASE_URL=https://ik.imagekit.io/your_endpoint
   ```

   This is the only required variable. The app builds every song, cover and video
   URL from it. The public folder is not needed at runtime.

   If you also want to use the upload scripts, add these two lines:

   ```env
   IMAGEKIT_PRIVATE_KEY=your_private_key
   IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_endpoint
   ```

   `NEXT_PUBLIC_SITE_URL` is optional. Set it to your real site address when you
   deploy, for example `https://highway-radio.vercel.app`.

5. Start the development server.

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 and click **Start the engine**.

The browser needs that click before it will play audio.

## Build for production

```bash
npm run build
npm start
```

Before building, make sure `NEXT_PUBLIC_MEDIA_BASE_URL` is set. It is baked into
the build, so changing it later means you need to build again.

## Where the media goes

The app expects these paths on your CDN:

```text
/music/01-dekha-ek-khwab.mp3
/covers/01-dekha-ek-khwab.jpg
/truck/morning.mp4
/truck/morning.jpg
/truck/afternoon.mp4
/truck/afternoon.jpg
/truck/evening.mp4
/truck/evening.jpg
```

Keep the filenames the same as `src/lib/tracks.ts` and `src/lib/views.ts`.

If you want to upload from your computer, put the files in `public/music`,
`public/covers` and `public/truck`, then run:

```bash
npm run upload:media
```

You can also upload only one type:

```bash
npm run upload:music
npm run upload:covers
npm run upload:truck
```

The upload scripts need `IMAGEKIT_PRIVATE_KEY` and `IMAGEKIT_URL_ENDPOINT` in
`.env.local`. Do not commit that file.

## Add a new song

Use the add song script. It reads the duration, names the file, uploads the song,
and adds the entry to `src/lib/tracks.ts`.

```bash
npm run add:song -- "C:\Music\song.mp3" --cover="C:\Art\cover.jpg"
```

It will ask for the title, film, year and artist. You can also pass them directly:

```bash
node --env-file-if-exists=.env.local scripts/add-song.mjs "C:\Music\song.mp3" --title="Song name" --film="Film name" --year=1995 --artist="Singer name" --cover="C:\Art\cover.jpg"
```

The cover is optional. If you skip it, the disc shows a plain vinyl look.

You can also drop a file in `public/music` and run `npm run add:song` without any
arguments. The script will find the new file. After uploading, it removes the
temporary copy from `public`.

## Player controls

- Play and pause with the middle button.
- Skip with the previous and next buttons.
- Click or drag anywhere on the progress bar to seek. It also works with touch.
- Use the arrow keys, Home, End, PageUp or PageDown when the progress bar is
  focused.
- Change the volume with the slider.
- Click the speaker icon to mute or unmute.

Volume is saved in your browser. Playback moves to the next song automatically
and loops back to the first song after the last one.

## Notes about the media

The demo songs and album covers are copyrighted. I am using them here only for a
private preview. If you make this site public, use music and artwork that you have
the rights to use, or keep the project private.

The repo does not include any songs, videos or covers. Only the code is tracked.
`public/` is ignored and `.env.local` is ignored too.

If you already published the ImageKit URL somewhere, remember that anyone with
that URL can access the files. It is a public delivery URL, not a private key. The
private key must stay secret.

## Project files

```text
src/app/                  pages, layout and global styles
src/components/           player, truck scene and overlay
src/components/player/    audio state, controls, seek bar and disc
src/lib/                  tracks, scenes and media URL helpers
scripts/                  song upload and add song scripts
docs/                     extra hosting notes
```

## Scripts

```bash
npm run dev          start the dev server
npm run build        build for production
npm start            run the production build
npm run lint         run eslint
npm run upload:media upload all media to ImageKit
npm run add:song     add one song to the playlist
```
