/**
 * Mindbody proxy for the Halden booking demo (phase 2).
 *
 * The browser must never see the Mindbody API key, so the demo page calls
 * this Worker at /api/mindbody/classes and the Worker adds the key.
 *
 * Setup (Cloudflare dashboard → your Worker → Settings → Variables and Secrets):
 *   MINDBODY_API_KEY  (secret)  your key from the Mindbody developer portal
 *   MINDBODY_SITE_ID  (text)    -99 for the sandbox, or the studio's Site ID once activated
 *
 * Then set CONFIG.live = true in /demo/index.html.
 *
 * Check the query parameter names against the current Public API v6 docs
 * (GET /public/v6/class/classes) before going live.
 */
const MB_BASE = 'https://api.mindbodyonline.com/public/v6';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/mindbody/classes' && request.method === 'GET') {
      const start = url.searchParams.get('start');
      const end = url.searchParams.get('end');
      if (!start || !end) {
        return json({ error: 'start and end are required' }, 400);
      }

      const mb = new URL(`${MB_BASE}/class/classes`);
      mb.searchParams.set('request.startDateTime', start);
      mb.searchParams.set('request.endDateTime', end);
      mb.searchParams.set('request.limit', '200');

      const res = await fetch(mb, {
        headers: {
          'Api-Key': env.MINDBODY_API_KEY,
          'SiteId': env.MINDBODY_SITE_ID || '-99',
          'Accept': 'application/json',
        },
        cf: { cacheTtl: 60, cacheEverything: true },
      });

      return new Response(res.body, {
        status: res.status,
        headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=60' },
      });
    }

    // Everything else is the static site.
    return env.ASSETS.fetch(request);
  },
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}
