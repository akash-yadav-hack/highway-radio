"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { formatTime, tracks, type Track } from "@/lib/tracks";

const VOLUME_KEY = "hr:volume";
const DEFAULT_VOLUME = 0.8;
const PLAYBACK_ERROR = "Radio signal unavailable — check the stream.";
let cachedVolume: number | null = null;
const volumeListeners = new Set<() => void>();

function getVolumeSnapshot() {
  if (cachedVolume === null) {
    const raw = window.localStorage.getItem(VOLUME_KEY);
    const stored = raw === null ? Number.NaN : Number(raw);
    cachedVolume =
      Number.isFinite(stored) && stored >= 0 && stored <= 1
        ? stored
        : DEFAULT_VOLUME;
  }
  return cachedVolume;
}

function getVolumeServerSnapshot() {
  return DEFAULT_VOLUME;
}

function subscribeVolume(listener: () => void) {
  volumeListeners.add(listener);
  return () => volumeListeners.delete(listener);
}

function persistVolume(value: number) {
  cachedVolume = value;
  window.localStorage.setItem(VOLUME_KEY, String(value));
  for (const listener of volumeListeners) listener();
}

type PlayerContextValue = {
  track: Track;
  index: number;
  started: boolean;
  isPlaying: boolean;
  isMuted: boolean;
  error: string | null;
  volume: number;
  progress: number;
  duration: number;
  elapsedLabel: string;
  durationLabel: string;
  start: () => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  startSeeking: () => void;
  endSeeking: () => void;
  setVolume: (percent: number) => void;
  toggleMute: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const startedRef = useRef(false);
  const seekingRef = useRef(false);

  const [started, setStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const volume = useSyncExternalStore(
    subscribeVolume,
    getVolumeSnapshot,
    getVolumeServerSnapshot,
  );
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(tracks[0].duration);

  const track = tracks[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  // Swap the source whenever the playlist moves on.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    seekingRef.current = false;
    setError(null);
    setProgress(0);
    setDuration(track.duration);

    if (startedRef.current) {
      void audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    }
  }, [track]);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setStarted(true);

    const audio = audioRef.current;
    if (!audio) return;
    void audio.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!startedRef.current) {
      start();
      return;
    }
    if (!audio) return;

    if (audio.paused) {
      void audio.play().then(
        () => setIsPlaying(true),
        () => setIsPlaying(false),
      );
    } else {
      audio.pause();
    }
  }, [start]);

  const next = useCallback(() => {
    setIndex((current) => (current + 1) % tracks.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((current) => (current - 1 + tracks.length) % tracks.length);
  }, []);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio) return;

      const limit =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? audio.duration
          : track.duration;
      const target = Math.min(Math.max(seconds, 0), Math.max(limit, 0));

      audio.currentTime = target;
      setProgress(target);
    },
    [track.duration],
  );

  const startSeeking = useCallback(() => {
    seekingRef.current = true;
  }, []);

  const endSeeking = useCallback(() => {
    seekingRef.current = false;
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.currentTime)) {
      setProgress(audio.currentTime);
    }
  }, []);

  const setVolume = useCallback((percent: number) => {
    const clamped = Math.min(100, Math.max(0, percent));
    persistVolume(clamped / 100);

    const audio = audioRef.current;
    if (audio && clamped > 0 && audio.muted) {
      audio.muted = false;
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.muted || audio.volume === 0) {
      audio.muted = false;
      if (audio.volume === 0) {
        audio.volume = DEFAULT_VOLUME;
        persistVolume(DEFAULT_VOLUME);
      }
    } else {
      audio.muted = true;
    }

    setIsMuted(audio.muted);
  }, []);

  // Lock-screen / hardware media keys.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator)) {
      return;
    }

    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist ?? "Highway Radio",
      album: [track.film, track.year].filter(Boolean).join(" · ") || "Highway Radio",
      artwork: track.cover
        ? [{ src: track.cover, sizes: "600x600" }]
        : undefined,
    });

    const handlers: Array<[MediaSessionAction, MediaSessionActionHandler]> = [
      ["play", () => void audioRef.current?.play()],
      ["pause", () => audioRef.current?.pause()],
      ["nexttrack", next],
      ["previoustrack", prev],
      [
        "seekbackward",
        (details) =>
          seek((audioRef.current?.currentTime ?? 0) - (details.seekOffset ?? 10)),
      ],
      [
        "seekforward",
        (details) =>
          seek((audioRef.current?.currentTime ?? 0) + (details.seekOffset ?? 10)),
      ],
      [
        "seekto",
        (details) => {
          if (typeof details.seekTime === "number") seek(details.seekTime);
        },
      ],
    ];

    for (const [action, handler] of handlers) {
      try {
        session.setActionHandler(action, handler);
      } catch {
        // Some actions are not supported on every browser.
      }
    }
  }, [track, next, prev, seek]);

  useEffect(() => {
    if (typeof navigator !== "undefined" && "mediaSession" in navigator) {
      navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
    }
  }, [isPlaying]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      track,
      index,
      started,
      isPlaying,
      isMuted,
      error,
      volume,
      progress,
      duration,
      elapsedLabel: formatTime(progress),
      durationLabel: formatTime(duration),
      start,
      toggle,
      next,
      prev,
      seek,
      startSeeking,
      endSeeking,
      setVolume,
      toggleMute,
    }),
    [
      track,
      index,
      started,
      isPlaying,
      isMuted,
      error,
      volume,
      progress,
      duration,
      start,
      toggle,
      next,
      prev,
      seek,
      startSeeking,
      endSeeking,
      setVolume,
      toggleMute,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onPlay={() => {
          setIsPlaying(true);
          setError(null);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={next}
        onError={() => {
          setIsPlaying(false);
          setError(PLAYBACK_ERROR);
        }}
        onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
        onLoadedMetadata={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setDuration(value);
        }}
        onDurationChange={(event) => {
          const value = event.currentTarget.duration;
          if (Number.isFinite(value) && value > 0) setDuration(value);
        }}
        onTimeUpdate={(event) => {
          if (!seekingRef.current) setProgress(event.currentTarget.currentTime);
        }}
      />
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used inside <PlayerProvider>");
  }
  return context;
}
