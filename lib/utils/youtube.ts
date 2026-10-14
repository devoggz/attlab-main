/**
 * YouTube helpers — turn any YouTube link a person might paste into a
 * privacy-friendly embed URL.
 *
 * Accepted: youtu.be/ID · youtube.com/watch?v=ID · /embed/ID · /shorts/ID ·
 * /live/ID · /v/ID · music.youtube.com/watch?v=ID · a bare 11-character ID.
 * Tracking params such as `?si=` are dropped.
 */

const ID = /^[A-Za-z0-9_-]{11}$/;

export function youTubeId(input?: string | null): string | null {
  if (!input) return null;
  const value = input.trim();
  if (ID.test(value)) return value;

  let url: URL;
  try {
    url = new URL(value.startsWith("http") ? value : `https://${value}`);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m|music)\./, "");
  let id: string | null = null;

  if (host === "youtu.be") {
    id = url.pathname.split("/")[1] ?? null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") {
      id = url.searchParams.get("v");
    } else {
      const [, kind, rest] = url.pathname.split("/");
      if (["embed", "shorts", "live", "v"].includes(kind)) id = rest ?? null;
    }
  }

  return id && ID.test(id) ? id : null;
}

export function isYouTube(input?: string | null): boolean {
  return youTubeId(input) !== null;
}

/** Embed URL for an <iframe>. Returns null if the link isn't YouTube. */
export function youTubeEmbedUrl(
  input?: string | null,
  { autoplay = false }: { autoplay?: boolean } = {},
): string | null {
  const id = youTubeId(input);
  if (!id) return null;
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (autoplay) params.set("autoplay", "1");
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
