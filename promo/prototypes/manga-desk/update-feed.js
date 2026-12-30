const latestRelease = 'https://api.github.com/repos/fishwinds/kindleComics/releases/latest';
const releases = 'https://github.com/fishwinds/kindleComics/releases';
const route = '/api/updates/';

// Mirror metadata only. Keep signed assets byte-for-byte and follow GitHub's
// download redirects on the server so desktop clients can stay on this host.
export async function updateFeed(url, method) {
  if (method !== 'GET' && method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  let target;
  let contentType;
  if (url.pathname === route + 'desktop.json') {
    // CNB's signed pointer is readable server-side even without browser CORS.
    target = 'https://cnb.cool/fishwinds1/kindleComics/-/releases/download/updates-stable/desktop.json';
    contentType = 'application/json';
  } else if (url.pathname === route + 'windows.json') {
    target = latestRelease;
    contentType = 'application/json';
  } else if (url.pathname === route + 'appcast-macos.xml') {
    target = releases + '/latest/download/appcast-macos.xml';
    contentType = 'application/xml';
  } else {
    const tag = url.searchParams.get('tag');
    const asset = url.pathname === route + 'manifest.json' ? 'manifest.json'
      : url.pathname === route + 'manifest.sig' ? 'manifest.sig' : null;
    if (!asset || !tag || !/^v\d+\.\d+\.\d+$/.test(tag)) {
      return new Response(null, { status: 404 });
    }
    target = releases + '/download/' + tag + '/' + asset;
    contentType = asset === 'manifest.json' ? 'application/json' : 'text/plain';
  }

  try {
    const upstream = await fetch(target, {
      method,
      headers: { 'User-Agent': 'KindleComics-Update-Feed/1' },
      redirect: 'follow',
      signal: AbortSignal.timeout(4000),
    });
    if (!upstream.ok) {
      return new Response(null, {
        status: upstream.status === 404 ? 404 : 502,
        headers: { 'Cache-Control': 'no-store' },
      });
    }
    const body = method === 'HEAD' ? null : await upstream.arrayBuffer();
    return new Response(body, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=0, s-maxage=60',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response(null, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
