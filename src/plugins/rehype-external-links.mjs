// Makes links in Markdown posts that point to other sites open in a new tab.
// Links to this site (relative paths, #anchors, mailto:, gamedesignology.com)
// are left alone.
//
// Registered in astro.config.mjs under markdown.rehypePlugins.

const OWN_HOSTS = new Set(["gamedesignology.com", "www.gamedesignology.com"]);

function isExternal(href) {
  if (typeof href !== "string" || !/^https?:\/\//i.test(href)) return false;
  try {
    return !OWN_HOSTS.has(new URL(href).hostname.toLowerCase());
  } catch {
    return false;
  }
}

function visit(node) {
  if (node.type === "element" && node.tagName === "a") {
    const props = (node.properties ??= {});
    if (isExternal(props.href)) {
      props.target = "_blank";
      // stop the opened page from controlling this tab, and don't leak the URL
      props.rel = ["noopener", "noreferrer"];
    }
  }
  if (Array.isArray(node.children)) node.children.forEach(visit);
}

export default function rehypeExternalLinks() {
  return (tree) => visit(tree);
}
