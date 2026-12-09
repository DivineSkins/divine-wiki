import localFont from "next/font/local";
import { TrackNotFound } from "@/components/analytics";
import { NotFoundState } from "@/components/not-found-state";
import "./global.css";

const manrope = localFont({
  src: "./fonts/manrope/Manrope-Variable.woff2",
  variable: "--font-manrope",
  weight: "200 800",
  display: "swap",
});

/**
 * Root-level not-found. Required by Next.js whenever the root layout is a
 * pass-through (it returns children unchanged) — without this, the 404 path
 * has no <html>/<body> wrapper and the framework throws "Missing <html> and
 * <body> tags in the root layout."
 *
 * Most broken links land here, not in [lang]/not-found.tsx, which only
 * notFound() calls reach. It has none of the [lang] layout's providers, so it
 * loads Manrope itself and shows the same NotFoundState. TrackNotFound
 * records the 404.
 */
export default function RootNotFound() {
  return (
    <html lang="en" className={`dark ${manrope.variable}`}>
      <body className="flex min-h-screen flex-col">
        <TrackNotFound />
        <NotFoundState docsHref="/en/docs" homeHref="/" />
      </body>
    </html>
  );
}
