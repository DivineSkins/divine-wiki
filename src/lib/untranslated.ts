import untranslated from "@/lib/untranslated.json";

// Written by scripts/prebuild.mjs from content/docs.
const UNTRANSLATED: Record<string, string[] | undefined> = untranslated;

/**
 * True for a docs path whose locale has no translation of the page, like
 * "/tr-TR/docs/deadlock/tools". Those paths redirect to the English page
 * (next.config.mjs), so each guide has one URL per language it's written in.
 */
export function isUntranslated(pathname: string): boolean {
  const [, lang, path] =
    pathname.match(/^\/([^/]+)\/docs\/([^?#]+?)\/?(?:[?#]|$)/) ?? [];
  if (!lang || !path) return false;
  return (UNTRANSLATED[lang] ?? []).some((entry) =>
    entry.endsWith("/*")
      ? `${path}/`.startsWith(entry.slice(0, -1))
      : path === entry,
  );
}

/** The same href, or its English version when the page isn't translated. */
export function translatedHref(href: string): string {
  return isUntranslated(href) ? href.replace(/^\/[^/]+/, "/en") : href;
}
