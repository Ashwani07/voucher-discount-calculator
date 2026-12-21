import routes from './routes.json';

function rewriteAsset(request, url, targetPath) {
  return new Request(new URL(targetPath + url.search, url.origin), request);
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname;

    // Check if the requested path exists in our JSON redirect map
    if (routes[path]) {
      const target = new URL(routes[path]);
      for (const [k, v] of url.searchParams.entries()) {
        if (!target.searchParams.has(k)) {
          target.searchParams.set(k, v);
        }
      }
      return Response.redirect(target.toString(), 308);
    }

    // Short /go/<slug> alias for card apply/affiliate links (forwards to /out/apply-<slug>)
    if (path.startsWith('/go/')) {
      const slug = path.slice('/go/'.length).replace(/\/+$/, '').replace(/_/g, '-');
      const mapped = routes[`/out/apply-${slug}`];
      if (mapped) {
        const target = new URL(mapped);
        for (const [k, v] of url.searchParams.entries()) {
          if (!target.searchParams.has(k)) {
            target.searchParams.set(k, v);
          }
        }
        return Response.redirect(target.toString(), 302);
      }
      return Response.redirect(new URL(`/compare.html`, url.origin).toString(), 302);
    }

    // Clean-URL rewrites for card comparison, single card, category discovery, and app pages
    if (path.startsWith('/card/')) {
      return env.ASSETS.fetch(rewriteAsset(request, url, '/card.html'));
    }
    if (path.startsWith('/compare/')) {
      return env.ASSETS.fetch(rewriteAsset(request, url, '/compare.html'));
    }
    if (path.startsWith('/best-for/')) {
      return env.ASSETS.fetch(rewriteAsset(request, url, '/cardCompareDiscover.html'));
    }
    if (path === '/app/privacy') {
      return env.ASSETS.fetch(rewriteAsset(request, url, '/app/privacy.html'));
    }
    if (path === '/app/delete-account') {
      return env.ASSETS.fetch(rewriteAsset(request, url, '/app/delete-account.html'));
    }

    // Fallback: If not a redirect/rewrite path, serve the regular static assets of your site
    return env.ASSETS.fetch(request);
  }
};
