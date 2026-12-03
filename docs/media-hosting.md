# Hosting media on a CDN

The repo ships no songs, truck scenes, or posters. Every media URL is built from
one required environment variable:

```env
NEXT_PUBLIC_MEDIA_BASE_URL=https://ik.imagekit.io/<your-url-endpoint>
```

It maps CDN paths directly:

| CDN path | URL |
| --- | --- |
| `/music/01-dekha-ek-khwab.mp3` | `${BASE}/music/01-dekha-ek-khwab.mp3` |
| `/covers/01-dekha-ek-khwab.jpg` | `${BASE}/covers/01-dekha-ek-khwab.jpg` |
| `/truck/morning.mp4` | `${BASE}/truck/morning.mp4` |
| `/truck/morning.jpg` | `${BASE}/truck/morning.jpg` |
| `/truck/afternoon.mp4` | `${BASE}/truck/afternoon.mp4` |
| `/truck/evening.mp4` | `${BASE}/truck/evening.mp4` |

`public/` is not needed at runtime. Upload scripts can use `public/music/`,
`public/covers/`, and `public/truck/` as optional local staging folders; they are
gitignored, and you can delete them after uploading. If the variable is empty,
URLs fall back to `/music/...` and 404 because no local media is shipped.

Both ImageKit and Cloudinary work; pick one.

---

## Option A — ImageKit (script provided)

1. Create a free account at <https://imagekit.io>.
2. In **Developer Options**, copy:
   - **Private API key**
   - **URL endpoint**, e.g. `https://ik.imagekit.io/abcd1234`
3. Create `.env.local` in the project root:

   ```env
   IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxxxxxxxx
   IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/abcd1234
   ```

4. Upload everything:

   ```bash
   npm run upload:media
   ```

   - local `public/music/*` staging → `/music/*`
   - local `public/covers/*` staging → `/covers/*`
   - local `public/truck/*` staging → `/truck/*`

   The script prints the value to use:

   ```env
   NEXT_PUBLIC_MEDIA_BASE_URL=https://ik.imagekit.io/abcd1234
   ```

   Upload only one group:

   ```bash
   npm run upload:music
   npm run upload:covers
   npm run upload:truck
   ```

5. Add that line to `.env.local`, restart `npm run dev`, and confirm the network
   panel loads tracks and scenes from `ik.imagekit.io`.
6. For production, add `NEXT_PUBLIC_MEDIA_BASE_URL` to your host (Vercel → Project
   Settings → Environment Variables) and redeploy. It is inlined at build time, so
   changing it requires a new build.

Note: ImageKit transcodes video uploads and delivers MP4. The app appends
`?tr=f-mp4` to video URLs, because ImageKit's auto-format path returns a 404 for
Chrome/Firefox on the bare video URL. The forced format works on all browsers and
still supports range requests (seeking).

### Adding a song later

The uploader only handles files that already exist locally. The add-song script
ties the whole flow together — duration probe, file naming, song and cover CDN
upload, and a new entry in `src/lib/tracks.ts`:

```bash
npm run add:song -- "C:\Music\song.mp3" --cover="C:\Art\cover.jpg"
```

It prompts for title, film, year, and artist. For a fully scripted run:

```bash
node --env-file-if-exists=.env.local scripts/add-song.mjs "C:\Music\song.mp3" --title="..." --film="..." --year=1974 --artist="..." --cover="C:\Art\cover.jpg"
```

Or drop the file into `public/music/` and run `npm run add:song` with no arguments;
it picks up unreferenced audio files. Staging folders are created on demand, and
a staged copy of an external file (and the empty folder) is removed after a
successful upload. Missing film/year/artist or `--cover` is allowed.

---

## Option B — Cloudinary (manual upload)

1. Create a free account at <https://cloudinary.com>.
2. Note your **cloud name**.
3. In **Media Library**, create three folders: `music`, `covers`, and `truck`.
4. Upload:
   - the MP3s from your local copies into `music/`
   - the square album art into `covers/`
   - `morning`, `afternoon`, and `evening` videos + posters into `truck/`

   Keep the exact filenames. Cloudinary stores audio and video under the **video**
   resource type.
5. Set:

   ```env
   NEXT_PUBLIC_MEDIA_BASE_URL=https://res.cloudinary.com/<cloud-name>/video/upload
   ```

   Tracks then resolve to
   `https://res.cloudinary.com/<cloud-name>/video/upload/music/01-dekha-ek-khwab.mp3`
   and the background to
   `https://res.cloudinary.com/<cloud-name>/video/upload/truck/morning.mp4`.
6. Add the same variable to Vercel (or your host) and redeploy.

If your public IDs don't match the filenames, either rename them in Cloudinary or
change the paths in `src/lib/tracks.ts` / `src/lib/views.ts`.

---

## Why a CDN instead of git / LFS

- GitHub warns above 50 MB per file and blocks above 100 MB, and every clone
  downloads all history. The playlist alone is ~64 MB.
- Git LFS still has storage/bandwidth quotas and requires Git LFS installed.
- A CDN streams with range requests (seeking works), caches at the edge, and keeps
  the repo tiny.

## Things to watch

- **Bandwidth:** the playlist is ~85 MB per full playthrough, plus ~4 MB for the
  three scenes and ~0.4 MB for their posters on each page load. ImageKit's free
  tier is ~20 GB/month, so roughly 230 full playthroughs. A public URL can be hotlinked
  by anyone; enable hotlink protection if you don't need clones to work out of the
  box.
- **Hotlink protection:** if you restrict delivery to your domain, a fresh clone
  pointing at your endpoint will get 403s. That is the trade-off for "anyone can
  clone and it just works".
- **Secrets:** only `NEXT_PUBLIC_MEDIA_BASE_URL` is public. Never commit
  `IMAGEKIT_PRIVATE_KEY`; `.env*` is gitignored (except `.env.example`).
- **Licensing:** these are commercial recordings. Uploading them to a public CDN
  and repo distributes copyrighted music, which can get the account or repo
  flagged. Keep the repo private for a demo, or replace the tracks with licensed /
  royalty-free audio before making it public. The demo cover art is pulled from
  Apple Music / iTunes artwork and carries the same restriction — swap it for
  licensed or original art before publishing.

## Quick check before pushing

```bash
git add .
git status --short
```

`public/`, `.env.local`, and any root-level `*.mp3` / `*.mp4` should not appear.
Then commit and push. A clone only needs `NEXT_PUBLIC_MEDIA_BASE_URL` to see the
full UI and hear the music.
