export function docsRedirect(request) {
  const url = new URL(request.url);

  if (url.pathname === "/") {
    url.pathname = "/en/";
    return Response.redirect(url, 302);
  }

  return null;
}

export default {
  async fetch(request, env) {
    return docsRedirect(request) ?? env.ASSETS.fetch(request);
  },
};
