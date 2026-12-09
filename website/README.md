# KindleComics promotional website

This branch contains only the public static promotional website. It is deployed to Cloudflare Pages from the `promo-site` branch.

## Cloudflare Pages settings

- Framework preset: None
- Production branch: `promo-site`
- Root directory: `website`
- Build command: leave empty
- Build output directory: `.`

Each push to `promo-site` triggers a new static deployment. The Windows, macOS, Docker, and AI plugin links on `download.html` show an explanatory preview until real release files are published.
