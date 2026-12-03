/**
 * Media lives on a CDN in production so the repo stays small.
 *
 * Set NEXT_PUBLIC_MEDIA_BASE_URL in `.env.local` (and in your hosting provider):
 *   - ImageKit:   https://ik.imagekit.io/<your-url-endpoint>
 *   - Cloudinary: https://res.cloudinary.com/<cloud-name>/video/upload
 *
 * The repo ships without a `public/` media folder, so this must be set. If it
 * is empty the URLs fall back to `/music/...` and return 404.
 */
const RAW_BASE_URL = process.env.NEXT_PUBLIC_MEDIA_BASE_URL ?? "";

const MEDIA_BASE_URL = RAW_BASE_URL.replace(/\/+$/, "");

export function mediaUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${MEDIA_BASE_URL}${normalized}`;
}

/**
 * ImageKit's auto-format path 404s for Chrome/Firefox on the bare video URL, so
 * force MP4 delivery for ImageKit. Other hosts (Cloudinary, local files) get the
 * plain URL.
 */
export function videoUrl(path: string) {
  const url = mediaUrl(path);
  return MEDIA_BASE_URL.includes("ik.imagekit.io") ? `${url}?tr=f-mp4` : url;
}
