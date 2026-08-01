const canonicalHost = "docs.codexloom.ai";

export function docsRedirect(request) {
  const url = new URL(request.url);

  if (url.hostname === canonicalHost && url.protocol !== "https:") {
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url, 308);
  }

  if (url.pathname === "/") {
    url.pathname = "/en/";
    return Response.redirect(url, 302);
  }

  return null;
}

export function markdownCanonical(requestUrl) {
  const url = new URL(requestUrl);
  const match = url.pathname.match(/^\/_markdown\/(en|zh-cn)\/(.+)\.md$/);

  if (!match) return null;

  const [, locale, sourcePath] = match;
  let logicalPath = sourcePath;

  if (logicalPath === "index") {
    logicalPath = "";
  } else if (logicalPath.endsWith("/index")) {
    logicalPath = logicalPath.slice(0, -"/index".length);
  }

  const pathname = `/${locale}/${logicalPath ? `${logicalPath}/` : ""}`;
  return new URL(pathname, `https://${canonicalHost}`).href;
}

export function applyResponsePolicy(request, response) {
  const url = new URL(request.url);
  if (!url.pathname.startsWith("/_markdown/")) return response;

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, follow");

  const canonical = markdownCanonical(url);
  if (response.ok && canonical) {
    headers.append("Link", `<${canonical}>; rel="canonical"`);
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const redirect = docsRedirect(request);
    if (redirect) return redirect;

    const response = await env.ASSETS.fetch(request);
    return applyResponsePolicy(request, response);
  },
};
