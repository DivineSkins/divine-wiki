import { Button } from "@divineskins/ui";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import type { LayoutTab } from "fumadocs-ui/layouts/shared";
import type * as PageTree from "fumadocs-core/page-tree";
import { SHARED_SECTIONS, source } from "@/lib/source";
import { baseOptions } from "@/lib/layout.shared";
import { localizePageTree } from "@/lib/tree-localization";
import { getMessages } from "@/lib/locale";
import { AppearanceSettings } from "@/components/appearance-settings";
import { SidebarSeparatorWithContribute } from "@/components/sidebar-contribute";
import { SidebarRailTooltip } from "@/components/sidebar-rail-tooltip";
import { DiscordLogo, GitHubLogo } from "@/components/brand-logos";
import { GameGlyph } from "@/components/game-glyph";
import { hasGameGlyph } from "@/lib/game-glyphs";
import {
  contributeSidebarNodeId,
  discordInviteUrl,
  githubRepoUrl,
} from "@/lib/config";

/** A shared section's folder (contributing), by the last segment of its id. */
const isSharedSection = (node: PageTree.Node) =>
  node.type === "folder" &&
  SHARED_SECTIONS.includes(node.$id?.split("/").at(-1) ?? "");

/**
 * Adds the Add a guide sentinel node to every list the sidebar can render:
 * the top level, and the children of each `root: true` folder (game
 * segments) — fumadocs swaps the visible tree to the active root's children,
 * so the sentinel has to exist in both places. It goes after the game's own
 * categories and above the shared sections (contributing), which sit under
 * the button. The sidebar's Separator renderer turns it into the button
 * (see src/components/sidebar-contribute.tsx).
 */
function appendContributeNode(root: PageTree.Root): PageTree.Root {
  const sentinel: PageTree.Separator = {
    type: "separator",
    $id: contributeSidebarNodeId,
  };
  const withSentinel = (nodes: PageTree.Node[]) => [
    ...nodes.filter((node) => !isSharedSection(node)),
    sentinel,
    ...nodes.filter(isSharedSection),
  ];
  const mapNodes = (nodes: PageTree.Node[]): PageTree.Node[] =>
    nodes.map((node) =>
      node.type === "folder"
        ? {
            ...node,
            children: node.root
              ? withSentinel(mapNodes(node.children))
              : mapNodes(node.children),
          }
        : node,
    );
  return { ...root, children: withSentinel(mapNodes(root.children)) };
}

/**
 * The game switcher's icons: each game's glyph tile, as in the navbar's Guides
 * menu, in place of the colour app icons the meta.json `icon` names (those
 * stay for guides that show a game's logo in their content).
 */
const gameSwitcherTabs = {
  transform: (option: LayoutTab): LayoutTab => {
    const slug = option.url.match(/\/docs\/([^/#?]+)/)?.[1];
    if (!slug || !hasGameGlyph(slug)) return option;
    return {
      ...option,
      icon: <GameGlyph slug={slug} className="size-full rounded-[6px]" />,
    };
  },
};

export default async function Layout({
  params,
  children,
}: LayoutProps<"/[lang]/docs">) {
  const { lang } = await params;
  // Non-English locales fall back to the English page tree until Crowdin
  // lands translated content. `source.pageTree[lang]` can be undefined for
  // locales with no content dir yet.
  const rawTree = source.pageTree[lang] ?? source.pageTree["en"];
  const tree = appendContributeNode(
    localizePageTree(rawTree, lang, {
      translateName: true,
      translateTitle: true,
      translateIndex: false,
      translateChildren: true,
    }),
  );
  const messages = getMessages(lang);

  return (
    // `--fd-layout-width` is the cap fumadocs uses for the whole docs grid
    // (sidebar | content | TOC). Its default (97rem ≈ 1552px) leaves the
    // content in a narrow centered column on large monitors with the TOC
    // floating far to its right. Widening it lets the grid fill the viewport:
    // sidebar pinned left, TOC pinned right, content filling the middle.
    // Set here (an ancestor of fumadocs' grid) so it covers every docs page
    // including the landing — no per-page `:root` override needed.
    <div className="flex min-h-screen flex-col [--fd-layout-width:2000px]">
      <DocsLayout
        tree={tree}
        {...baseOptions(lang)}
        sidebar={{
          tabs: gameSwitcherTabs,
          components: { Separator: SidebarSeparatorWithContribute },
          // One flat icon row: Discord + GitHub on the left, the
          // appearance gear on the right. Replaces fumadocs' boxed
          // icon strip (no `githubUrl` / icon links on docs pages) so
          // the footer has no bordered containers.
          // `key` is required even though this is a single element: fumadocs'
          // Sidebar is a client component that renders `footer` as one entry of
          // a children array. React normally skips key validation for such
          // static arrays, but the flag that suppresses it is lost when the
          // element is serialized across the RSC boundary from this Server
          // Component — so without a key React warns on every render.
          footer: (
            <div key="footer" className="flex items-center gap-2 pt-1">
              <Button asChild variant="field" className="size-10 px-0">
                <a
                  href={discordInviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={messages.nav.discord}
                >
                  <DiscordLogo />
                </a>
              </Button>
              <Button asChild variant="field" className="size-10 px-0">
                <a
                  href={githubRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GitHubLogo />
                </a>
              </Button>
              <div className="flex-1" />
              <AppearanceSettings labels={messages.settings} />
            </div>
          ),
        }}
      >
        {children}
      </DocsLayout>
      <SidebarRailTooltip />
    </div>
  );
}
