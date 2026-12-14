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
      return Response.redirect(routes[path], 308);
    }

    // Clean-URL rewrites for card comparison, category discovery, and app pages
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
