import { updateFeed } from '../../../update-feed.js';

export async function onRequest({ request }) {
  const url = new URL(request.url);
  const response = await updateFeed(url, request.method);
  if (response.status !== 502 || url.hostname !== 'kindlecomics.pages.dev'
      || url.pathname !== '/api/updates/windows.json') return response;

  try {
    return await fetch('https://kindlecomics.cc/api/updates/windows.json', {
      method: request.method,
      redirect: 'error',
      signal: AbortSignal.timeout(3000),
    });
  } catch {
    return response;
  }
}
