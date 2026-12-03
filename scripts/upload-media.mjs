#!/usr/bin/env node
/**
 * Uploads the local media to ImageKit so the repo can stay small.
 *
 * Setup:
 *   1. Create a free ImageKit account and open Developer Options.
 *   2. Add to .env.local:
 *        IMAGEKIT_PRIVATE_KEY=private_xxxxxxxxxxxxxxxx
 *        IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_endpoint_id
 *   3. Run: npm run upload:media
 *
 * Targets:
 *   public/music/*   -> /music/*
 *   public/truck/*   -> /truck/*   (morning / afternoon / evening scenes)
 *   public/covers/*  -> /covers/*  (album art for the spinning disc)
 *
 * Flags:
 *   --only=music | --only=truck | --only=covers
 *   --match=<substring>   upload only files whose name contains it
 */
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const AUDIO_TYPES = {
  ".mp3": "audio/mpeg",
  ".m4a": "audio/mp4",
  ".aac": "audio/aac",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".flac": "audio/flac",
};

const VIDEO_TYPES = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
};

const COVER_TYPES = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

const TARGETS = [
  { key: "music", dir: "public/music", folder: "/music", types: AUDIO_TYPES },
  { key: "truck", dir: "public/truck", folder: "/truck", types: VIDEO_TYPES },
  { key: "covers", dir: "public/covers", folder: "/covers", types: COVER_TYPES },
];

const onlyArg = process.argv
  .slice(2)
  .find((arg) => arg.startsWith("--only="))
  ?.split("=")[1];

const matchArg = process.argv
  .slice(2)
  .find((arg) => arg.startsWith("--match="))
  ?.split("=")[1];

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
const urlEndpoint = (process.env.IMAGEKIT_URL_ENDPOINT ?? "").replace(/\/+$/, "");

function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

if (!privateKey) {
  fail(
    "IMAGEKIT_PRIVATE_KEY is missing. Add it to .env.local (see docs/media-hosting.md).",
  );
}

const targets = onlyArg
  ? TARGETS.filter((target) => target.key === onlyArg)
  : TARGETS;

if (targets.length === 0) {
  fail(`Unknown --only value "${onlyArg}". Use music, truck or covers.`);
}

const auth = `Basic ${Buffer.from(`${privateKey}:`).toString("base64")}`;
let baseUrl = urlEndpoint;
let uploaded = 0;
let failed = 0;

for (const target of targets) {
  const absoluteDir = path.join(process.cwd(), target.dir);
  let entries = [];

  try {
    entries = (await readdir(absoluteDir, { withFileTypes: true }))
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => target.types[path.extname(name).toLowerCase()])
      .filter((name) => !matchArg || name.includes(matchArg))
      .sort();
  } catch {
    console.warn(`\n! Skipping ${target.dir} (not found).`);
    continue;
  }

  if (entries.length === 0) {
    console.warn(`\n! No media found in ${target.dir}.`);
    continue;
  }

  console.log(
    `\nUploading ${entries.length} file(s) from ${target.dir} to ${target.folder || "/"}…\n`,
  );

  for (const name of entries) {
    const filePath = path.join(absoluteDir, name);
    const extension = path.extname(name).toLowerCase();
    const bytes = await readFile(filePath);

    const form = new FormData();
    form.append(
      "file",
      new Blob([bytes], { type: target.types[extension] }),
      name,
    );
    form.append("fileName", name);
    form.append("folder", target.folder);
    form.append("useUniqueFileName", "false");
    form.append("responseFields", "url,filePath");

    process.stdout.write(`  ${name} … `);

    try {
      const response = await fetch(
        "https://upload.imagekit.io/api/v1/files/upload",
        {
          method: "POST",
          headers: { Authorization: auth },
          body: form,
        },
      );
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        console.log(`failed (${response.status}) ${data.message ?? ""}`.trim());
        failed += 1;
        continue;
      }

      if (!baseUrl && data.url && data.filePath) {
        baseUrl = data.url.slice(0, data.url.length - data.filePath.length);
      }

      console.log("done");
      uploaded += 1;
    } catch (error) {
      console.log(`failed (${error.message})`);
      failed += 1;
    }
  }
}

console.log(`\n${uploaded} uploaded, ${failed} failed.`);

if (uploaded > 0) {
  if (!baseUrl) {
    fail(
      "Upload succeeded but the URL endpoint could not be detected. " +
        "Set IMAGEKIT_URL_ENDPOINT and run again.",
    );
  }

  console.log(
    "\nAdd this to .env.local and to your hosting provider's environment variables:\n",
  );
  console.log(`NEXT_PUBLIC_MEDIA_BASE_URL=${baseUrl}\n`);
}

if (failed > 0) {
  process.exitCode = 1;
}
