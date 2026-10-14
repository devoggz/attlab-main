import { describe, expect, it } from "vitest";
import { youTubeEmbedUrl, youTubeId } from "@/lib/utils/youtube";

describe("youtube helpers", () => {
  it("reads the id from every common link shape", () => {
    const id = "uZ0NfZug9ns";
    for (const url of [
      "https://youtu.be/uZ0NfZug9ns?si=C2h3fvwJ2ENxNf0O",
      "https://www.youtube.com/watch?v=uZ0NfZug9ns&t=10s",
      "https://m.youtube.com/watch?v=uZ0NfZug9ns",
      "https://www.youtube.com/embed/uZ0NfZug9ns",
      "https://www.youtube.com/shorts/uZ0NfZug9ns",
      "youtu.be/uZ0NfZug9ns",
      "uZ0NfZug9ns",
    ]) {
      expect(youTubeId(url)).toBe(id);
    }
  });

  it("rejects links that are not YouTube", () => {
    expect(youTubeId("https://player.vimeo.com/video/123456789")).toBeNull();
    expect(youTubeId("")).toBeNull();
    expect(youTubeEmbedUrl(undefined)).toBeNull();
  });

  it("builds a privacy-friendly embed url without tracking params", () => {
    const url = youTubeEmbedUrl("https://youtu.be/uZ0NfZug9ns?si=abc")!;
    expect(url.startsWith("https://www.youtube-nocookie.com/embed/uZ0NfZug9ns?")).toBe(true);
    expect(url).not.toContain("si=");
    expect(youTubeEmbedUrl("uZ0NfZug9ns", { autoplay: true })).toContain("autoplay=1");
  });
});
