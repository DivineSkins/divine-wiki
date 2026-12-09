/**
 * Each game's glyph (public/brand/games), drawn as a mask on its tile by
 * GameGlyph, and how much of the tile it covers. Server-safe, so the docs
 * layout can ask which games have one.
 */
export const GAME_GLYPHS: Record<string, { src: string; size: string }> = {
  lol: { src: "/brand/games/lol-glyph.svg", size: "100%" },
  deadlock: { src: "/brand/games/deadlock-glyph.svg", size: "69.14%" },
  "genshin-impact": {
    src: "/brand/games/genshin-impact-glyph.svg",
    size: "100%",
  },
  "honkai-star-rail": {
    src: "/brand/games/honkai-star-rail-glyph.svg",
    size: "100%",
  },
  "zenless-zone-zero": {
    src: "/brand/games/zenless-zone-zero-glyph.svg",
    size: "100%",
  },
  "wuthering-waves": {
    src: "/brand/games/wuthering-waves-glyph.svg",
    size: "100%",
  },
};

export function hasGameGlyph(slug: string): boolean {
  return slug in GAME_GLYPHS;
}
