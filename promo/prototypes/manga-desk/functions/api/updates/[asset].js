import { updateFeed } from '../../../update-feed.js';

export function onRequest({ request }) {
  return updateFeed(new URL(request.url), request.method);
}
