import { updateFeed } from '../../promo/prototypes/manga-desk/update-feed.js';

export default {
  fetch(request) {
    return updateFeed(new URL(request.url), request.method);
  },
};
