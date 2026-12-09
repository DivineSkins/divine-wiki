import Link from "next/link";
import { SearchIcon } from "lucide-react";
import { Button, EmptyState } from "@divineskins/ui";
import { discordInviteUrl } from "@/lib/config";

/**
 * The 404 body, as divineskins.gg's "Page not found" (its catalog's
 * GameNotFound): the package's EmptyState with a search tile, one line, and
 * pill buttons. Shared by the root 404 and the [lang] one.
 */
export function NotFoundState({
  docsHref,
  homeHref,
}: {
  docsHref: string;
  homeHref: string;
}) {
  return (
    <main className="flex min-h-[70vh] flex-1 items-center justify-center px-4 py-12">
      <EmptyState
        icon={<SearchIcon />}
        title="Page not found"
        titleAs="h2"
        className="max-w-md"
        description={
          <>
            Nothing lives at this address. The guides are a good place to look
            instead, or ask us on{" "}
            <a
              href={discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-divine-primary-light hover:underline"
            >
              Discord
            </a>
            .
          </>
        }
        action={
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-3.5">
            <Button asChild className="w-full px-6 sm:w-auto">
              <Link href={docsHref}>Browse guides</Link>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="w-full px-6 sm:w-auto"
            >
              <Link href={homeHref}>Go home</Link>
            </Button>
          </div>
        }
      />
    </main>
  );
}
