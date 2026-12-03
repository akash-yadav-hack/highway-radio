# Highway Radio

A nostalgic Indian truck-cabin music station built on Next.js. Switch tracks and watch the outside world shift seamlessly from morning sun to golden hour to a moonlit highway—while the dashboard, hanging tassels, and radio deck stay right where they are.

## Why I built this

I always loved the vibe of late-night highway drives and the classic hand-painted Indian truck interiors ("Mera Bharat Mahan", "Horn OK Please", swinging jhumars). Instead of a standard flat music player, I wanted to build an ambient radio web app where changing the music changes the mood and time of day outside the windshield without breaking the immersion.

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


