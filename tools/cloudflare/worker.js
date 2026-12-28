/* Only the small films inside the site (*.mp4) come through here: an iPhone plays a film only from a server that can give it in parts, and the plain files of Cloudflare cannot. Everything else is served without this code */
export default {
  async fetch(req, env) {
    const res = await env.ASSETS.fetch(new Request(req.url, { method: 'GET' }));
    if (res.status !== 200) return res;
    const h = new Headers(res.headers), tag = h.get('ETag'), all = await res.arrayBuffer(), size = all.byteLength, body = b => req.method === 'HEAD' ? null : b;
    h.set('Accept-Ranges', 'bytes'); h.set('Cache-Control', 'public, max-age=86400'); h.set('Access-Control-Allow-Origin', '*');
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || ''), same = req.headers.get('If-Range');
    if (!m || !(m[1] || m[2]) || (same && same !== tag)) {
      if (tag && req.headers.get('If-None-Match') === tag) return new Response(null, { status: 304, headers: h });
      h.set('Content-Length', size); return new Response(body(all), { headers: h });
    }
    const from = m[1] ? +m[1] : Math.max(0, size - +m[2]), to = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
    if (from >= size || from > to) { h.set('Content-Range', 'bytes */' + size); return new Response(null, { status: 416, headers: h }); }
    h.set('Content-Range', `bytes ${from}-${to}/${size}`); h.set('Content-Length', to - from + 1);
    return new Response(body(all.slice(from, to + 1)), { status: 206, headers: h });
  }
};
