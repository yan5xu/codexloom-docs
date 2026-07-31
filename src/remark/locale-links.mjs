const localeDirectory = /[/\\]src[/\\]content[/\\]docs[/\\](en|zh-cn)[/\\]/;

function rewrite(node, prefix) {
  if (node?.type === "link" && typeof node.url === "string") {
    if (
      node.url.startsWith("/") &&
      !node.url.startsWith("//") &&
      !node.url.startsWith("/en/") &&
      !node.url.startsWith("/zh-cn/")
    ) {
      node.url = `/${prefix}${node.url}`;
    }
  }

  if (Array.isArray(node?.children)) {
    for (const child of node.children) rewrite(child, prefix);
  }
}

export default function localeLinks() {
  return (tree, file) => {
    const match = String(file.path ?? "").match(localeDirectory);
    if (!match) return;
    rewrite(tree, match[1]);
  };
}
