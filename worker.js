/* hy4-ryancv — Cloudflare Worker (static assets + SPA fallback) */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path = decodeURIComponent(url.pathname);
    if (path === '/' || path === '') path = '/index.html';
    const headers = {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'no-referrer-when-downgrade'
    };
    try {
      const asset = await env.ASSETS.fetch(new URL(path, url.origin));
      if ([200,206,304].includes(asset.status)) {
        const h = new Headers(asset.headers);
        for (const [k, v] of Object.entries(headers)) h.set(k, v);
        return new Response(asset.body, { status: asset.status, headers: h });
      }
    } catch (e) { /* SPA fallback */ }
    const fallback = await env.ASSETS.fetch(new URL('/index.html', url.origin));
    const h = new Headers(fallback.headers);
    for (const [k, v] of Object.entries(headers)) h.set(k, v);
    return new Response(fallback.body, { status: 200, headers: h });
  }
};