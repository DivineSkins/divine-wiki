"use client";

import { useLayoutEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { Button } from "@divineskins/ui";
import { discordInviteUrl } from "@/lib/config";

const RELOAD_KEY = "divine-wiki:crash-reload";
const RELOAD_COOLDOWN_MS = 60_000;

// A tab left open across a deploy can load the new deploy's JS next to the
// old one. The two builds share module ids but not export names, so the page
// crashes and React's reset() can't help: the browser keeps the mixed modules
// until a full page load. Reload once; the cooldown stops a loop when the
// crash is a real bug and happens again on a fresh page.
function reloadOnce(): boolean {
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY));
    if (last && Date.now() - last < RELOAD_COOLDOWN_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // Storage blocked: without the guard a reload could loop, so don't.
    return false;
  }
  window.location.reload();
  return true;
}

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const main = useRef<HTMLElement>(null);
  const params = useParams<{ lang?: string }>();
  const lang = params?.lang ?? "en";

  // Layout effect: hide the crash screen before it paints when we reload,
  // since the old page stays on screen until the new one arrives.
  useLayoutEffect(() => {
    console.error(error);
    if (reloadOnce() && main.current) main.current.style.visibility = "hidden";
  }, [error]);

  // The main site's empty-state pattern (its ErrorBoundary, the catalog's
  // "No skins found"): the crying bee, a plain title, one line, pill buttons.
  // Static markup only, since it renders right after something failed.
  return (
    <main
      ref={main}
      className="flex min-h-[70vh] flex-1 items-center justify-center px-4 py-12 text-center"
    >
      <div className="mx-auto max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element -- static art on a crash screen */}
        <img
          src="/brand/empty-state.webp"
          alt=""
          aria-hidden
          width={120}
          height={120}
          className="mx-auto mb-4 size-[120px] object-contain"
        />
        <h1 className="text-divine-text mb-2 text-xl font-medium">
          Something went wrong
        </h1>
        <p className="text-divine-text-muted text-base leading-relaxed">
          That one&apos;s on us. Refresh the page, and if it keeps happening,
          tell us on{" "}
          <a
            href={discordInviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-divine-primary-light hover:underline"
          >
            Discord
          </a>
          .
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
          <Button
            onClick={() => window.location.reload()}
            className="w-full px-6 text-base sm:w-auto"
          >
            Refresh page
          </Button>
          <Button
            asChild
            variant="secondary"
            className="w-full px-6 text-base sm:w-auto"
          >
            <a href={`/${lang}/docs`}>Back to docs</a>
          </Button>
        </div>
        {error.digest ? (
          <p className="text-divine-muted mt-6 font-mono text-xs">
            Error ID: {error.digest}
          </p>
        ) : null}
      </div>
    </main>
  );
}
