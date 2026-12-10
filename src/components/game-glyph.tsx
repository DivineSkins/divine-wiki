"use client";

import { cn, iconTileVariants } from "@divineskins/ui";
import { GAME_GLYPHS } from "@/lib/game-glyphs";

/**
 * A game's glyph on a dark tile, in the purple gradient, or muted grey for a
 * game without guides yet. Used by the navbar's Guides menu and the docs
 * sidebar's game switcher. Size and corner radius come from `className`.
 */
export function GameGlyph({
  slug,
  muted = false,
  className,
}: {
  slug: string;
  muted?: boolean;
  className?: string;
}) {
  const glyph = GAME_GLYPHS[slug];
  if (!glyph) return null;
  const mask = `url(${glyph.src}) center / ${glyph.size} no-repeat`;
  return (
    <span
      aria-hidden
      className={cn(
        iconTileVariants({ size: null, tone: null }),
        "relative overflow-hidden",
        className,
      )}
    >
      <span
        className="absolute inset-0 block"
        style={{
          background: muted
            ? "var(--color-divine-muted)"
            : "linear-gradient(180deg, var(--divine-highlight) 0%, var(--divine-accent) 100%)",
          mask,
          WebkitMask: mask,
        }}
      />
    </span>
  );
}
