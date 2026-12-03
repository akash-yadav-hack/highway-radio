#!/usr/bin/env node
/**
 * Adds a song end-to-end:
 *   1. probes the duration with ffprobe
 *   2. copies/renames it into public/music as NN-slug.mp3
 *   3. optionally stages its cover in public/covers as NN-slug.jpg
 *   4. uploads the song and cover to ImageKit (/music, /covers)
 *   5. appends the track to src/lib/tracks.ts
 *
 * Usage:
 *   npm run add:song -- "C:\Music\song.mp3" --title="..." --film="..." --year=1974 --artist="..." --cover="C:\Art\cover.jpg"
 *   npm run add:song                    # picks up any unreferenced file in public/music
 *
 * Title, film, year and artist are prompted when missing. Use --defaults (or run
 * without a TTY) to accept the filename-derived title and leave optional fields out.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rename,
  rmdir,
  unlink,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { createInterface } from "node:readline/promises";

const AUDIO_TYPES = new Set([".mp3", ".m4a", ".aac", ".wav", ".ogg", ".flac"]);
const COVER_TYPES = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const TRACKS_FILE = path.join(process.cwd(), "src/lib/tracks.ts");
const MUSIC_DIR = path.join(process.cwd(), "public/music");
const COVERS_DIR = path.join(process.cwd(), "public/covers");

const args = process.argv.slice(2);
const flags = Object.fromEntries(
  args
    .filter((arg) => arg.startsWith("--") && arg.includes("="))
    .map((arg) => {
      const at = arg.indexOf("=");
      return [arg.slice(2, at), arg.slice(at + 1)];
    }),
);
const positional = args.filter((arg) => !arg.startsWith("--"));
const useDefaults = args.includes("--defaults") || !process.stdin.isTTY;

function fail(message) {
  console.error(`\n✗ ${message}\n`);
  process.exit(1);
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function titleFromName(name) {
  return path
    .basename(name, path.extname(name))
    .replace(/^\d+[\s._-]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function probeDuration(file) {
  try {
    const out = execFileSync(
      "ffprobe",
      [
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=nw=1:nk=1",
        file,
      ],
      { encoding: "utf8" },
    );
    const seconds = Number.parseFloat(out);
    return Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds) : 0;
  } catch {
    return 0;
  }
}

function nextNumberFor(files) {
  const highest = files.reduce((max, name) => {
    const match = /^(\d+)-/.exec(name);
    return match ? Math.max(max, Number(match[1])) : max;
  }, 0);
  return highest + 1;
}

function escape(value) {
  return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}

async function main() {
  if (!existsSync(TRACKS_FILE)) fail("src/lib/tracks.ts not found.");

  const [tracksSource, files] = await Promise.all([
    readFile(TRACKS_FILE, "utf8"),
    readdir(MUSIC_DIR).catch(() => []),
  ]);

  const referenced = new Set(
    [...tracksSource.matchAll(/mediaUrl\("\/music\/([^"]+)"\)/g)].map(
      (match) => match[1],
    ),
  );
  const audioFiles = files.filter((name) =>
    AUDIO_TYPES.has(path.extname(name).toLowerCase()),
  );

  let sources;
  if (positional.length > 0) {
    sources = positional.map((entry) => path.resolve(entry));
    for (const source of sources) {
      if (!existsSync(source)) fail(`File not found: ${source}`);
      if (!AUDIO_TYPES.has(path.extname(source).toLowerCase())) {
        fail(`Unsupported audio type: ${path.extname(source)}`);
      }
    }
  } else {
    sources = audioFiles
      .filter((name) => !referenced.has(name))
      .map((name) => path.join(MUSIC_DIR, name));
    if (sources.length === 0) {
      console.log(
        "\nNothing new to add. Drop a song in public/music or pass a file path.\n",
      );
      return;
    }
  }

  const rl = useDefaults
    ? null
    : createInterface({ input: process.stdin, output: process.stdout });
  const ask = async (label, fallback) => {
    if (!rl) return fallback;
    const suffix = fallback ? ` [${fallback}]` : " (optional)";
    const answer = (await rl.question(`${label}${suffix}: `)).trim();
    return answer || fallback;
  };

  let source = tracksSource;
  let added = 0;
  // Count numbers already in tracks.ts too, otherwise the first song added
  // after deleting the local staging folder would restart at 01.
  let nextNumber = nextNumberFor([...referenced, ...audioFiles]);

  for (const file of sources) {
    const base = path.basename(file);
    if (referenced.has(base)) {
      console.log(`\n! ${base} is already in the playlist — skipping.`);
      continue;
    }

    const defaultTitle = titleFromName(base);
    let title = flags.title || "";
    let film = flags.film ?? "";
    let year = flags.year ?? "";
    let artist = flags.artist ?? "";

    if (!useDefaults) {
      title = await ask("Song title", title || defaultTitle);
      film = await ask("Film", film);
      year = await ask("Year", year);
      artist = await ask("Artist", artist);
    }

    title = (title || defaultTitle).trim() || "Untitled";
    if (year && !/^\d{4}$/.test(year)) {
      console.warn(`! Ignoring year "${year}" (expected 4 digits).`);
      year = "";
    }

    const extension = path.extname(base).toLowerCase();
    const slug = slugify(title) || `song-${Date.now()}`;
    const inMusicDir = path.dirname(file) === MUSIC_DIR;
    const numberMatch = inMusicDir ? /^(\d+)-/.exec(base) : null;
    const number = numberMatch ? Number(numberMatch[1]) : nextNumber++;
    let fileName = `${String(number).padStart(2, "0")}-${slug}${extension}`;

    let suffix = 2;
    while (
      existsSync(path.join(MUSIC_DIR, fileName)) &&
      path.resolve(MUSIC_DIR, fileName) !== path.resolve(file)
    ) {
      fileName = `${String(number).padStart(2, "0")}-${slug}-${suffix}${extension}`;
      suffix += 1;
    }

    const target = path.join(MUSIC_DIR, fileName);
    const duration = probeDuration(file);

    await mkdir(MUSIC_DIR, { recursive: true });

    if (!inMusicDir) {
      await copyFile(file, target);
      console.log(`\nStaged ${base} → public/music/${fileName}`);
    } else if (path.resolve(file) !== path.resolve(target)) {
      await rename(file, target);
      console.log(`\nRenamed ${base} → public/music/${fileName}`);
    } else {
      console.log(`\nUsing public/music/${fileName}`);
    }

    if (duration === 0) {
      console.warn(
        "! Could not read the duration with ffprobe — add it to tracks.ts manually.",
      );
    }

    let coverFileName = "";
    let coverTarget = "";
    if (flags.cover) {
      const coverSource = path.resolve(flags.cover);
      if (!existsSync(coverSource)) fail(`Cover not found: ${coverSource}`);
      const coverExtension = path.extname(coverSource).toLowerCase();
      if (!COVER_TYPES.has(coverExtension)) {
        fail(`Unsupported cover type: ${coverExtension || "(none)"}`);
      }
      coverFileName = `${String(number).padStart(2, "0")}-${slug}${coverExtension}`;
      coverTarget = path.join(COVERS_DIR, coverFileName);
      await mkdir(COVERS_DIR, { recursive: true });
      await copyFile(coverSource, coverTarget);
      console.log(`Staged cover → public/covers/${coverFileName}`);
    }

    console.log("Uploading to ImageKit…");
    execFileSync(
      process.execPath,
      ["scripts/upload-media.mjs", "--only=music", `--match=${fileName}`],
      { stdio: "inherit" },
    );

    if (coverFileName) {
      execFileSync(
        process.execPath,
        ["scripts/upload-media.mjs", "--only=covers", `--match=${coverFileName}`],
        { stdio: "inherit" },
      );
      await unlink(coverTarget).catch(() => {});
      await rmdir(COVERS_DIR).catch(() => {});
      console.log("Removed the local cover staging copy after upload.");
    }

    // The original stays next to where it came from; drop the staging copy so
    // local uploads do not quietly rebuild a large public/music folder.
    if (!inMusicDir) {
      await unlink(target).catch(() => {});
      await rmdir(MUSIC_DIR).catch(() => {});
      console.log("Removed the local staging copy after upload.");
    }

    let id = slug;
    let idSuffix = 2;
    while (source.includes(`id: "${id}"`)) {
      id = `${slug}-${idSuffix}`;
      idSuffix += 1;
    }

    const block = [
      "  {",
      `    id: "${id}",`,
      `    title: "${escape(title)}",`,
      film ? `    film: "${escape(film)}",` : null,
      year ? `    year: ${year},` : null,
      artist ? `    artist: "${escape(artist)}",` : null,
      `    duration: ${duration},`,
      `    src: mediaUrl("/music/${fileName}"),`,
      coverFileName
        ? `    cover: mediaUrl("/covers/${coverFileName}"),`
        : null,
      "  },",
      "",
    ]
      .filter((line) => line !== null)
      .join("\n");

    const marker = "\n];";
    const at = source.lastIndexOf(marker);
    if (at === -1) fail("Could not find the end of the tracks array.");

    source = `${source.slice(0, at + 1)}${block}${source.slice(at + 1)}`;
    added += 1;

    console.log(`✓ Added "${title}" as /music/${fileName}`);
  }

  rl?.close();

  if (added === 0) return;

  await writeFile(TRACKS_FILE, source, "utf8");

  console.log(
    `\n${added} song(s) added to src/lib/tracks.ts and uploaded to ImageKit.`,
  );
  console.log("Run `npm run build` (or let the dev server refresh) to see them.\n");
}

main().catch((error) => {
  fail(error.stack || error.message);
});
