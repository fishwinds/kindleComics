import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export const STORAGE_LIMIT = 900_000_000;
const tagPattern = /^v\d+\.\d+\.\d+$/;
const managedPath = /^kindlecomics\/v(\d+\.\d+\.\d+)\/KindleComics-\1-(?:Windows-x64-Setup\.(?:exe|SHA256\.json)|macOS-arm64\.zip(?:\.sha256)?)$/;

export function planMirror(index, existing) {
  if (!tagPattern.test(index.tag)) throw new Error('Invalid release tag');
  const desired = new Map();
  for (const [name, entry] of Object.entries(index.assets)) {
    const pathname = `kindlecomics/${index.tag}/${name}`;
    if (!managedPath.test(pathname) || !Number.isSafeInteger(entry.size) || entry.size < 1) {
      throw new Error(`Invalid mirror asset: ${name}`);
    }
    desired.set(pathname, { name, size: entry.size, pathname });
  }
  if (!desired.size) throw new Error('No installers to mirror');

  const remove = [];
  let retained = 0;
  for (const blob of existing) {
    if (managedPath.test(blob.pathname) && !desired.has(blob.pathname)) {
      remove.push(blob);
      continue;
    }
    const asset = desired.get(blob.pathname);
    if (asset && asset.size !== blob.size) {
      throw new Error(`Existing mirror has a different size for ${blob.pathname}. Use a new release tag.`);
    }
    desired.delete(blob.pathname);
    retained += blob.size;
  }
  const upload = [...desired.values()];
  const projected = retained + upload.reduce((sum, asset) => sum + asset.size, 0);
  if (projected > STORAGE_LIMIT) {
    throw new Error(`Blob storage would reach ${projected} bytes, above the ${STORAGE_LIMIT} byte limit.`);
  }
  return { remove, upload, projected };
}

async function listStore(list) {
  let cursor;
  const existing = [];
  do {
    const page = await list({ cursor });
    existing.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return existing;
}

async function mirror(folder) {
  const { del, head, list, put } = await import('@vercel/blob');
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error('Configure BLOB_READ_WRITE_TOKEN for the public mirror store');
  const index = JSON.parse(await readFile(join(folder, 'active.json'), 'utf8'));
  let plan = planMirror(index, await listStore(list));
  for (const asset of plan.upload) {
    const file = await stat(join(folder, asset.name));
    if (!file.isFile() || file.size !== asset.size) throw new Error(`Asset changed after verification: ${asset.name}`);
  }

  if (plan.remove.length) {
    // Retire the previous mirror before uploading to avoid funding two full
    // release copies at once. GitHub and Cloudflare are independent sources.
    await del(plan.remove.map(blob => blob.url));
    plan = planMirror(index, await listStore(list));
    if (plan.remove.length) throw new Error('Previous mirror objects are still present. Retry before uploading.');
  }
  for (const asset of plan.upload) {
    const upload = await put(asset.pathname, createReadStream(join(folder, asset.name)), {
      access: 'public',
      addRandomSuffix: false,
      allowOverwrite: false,
      multipart: asset.size >= 64 * 1024 * 1024,
      contentType: asset.name.endsWith('.json') ? 'application/json' : 'application/octet-stream',
    });
    const stored = await head(upload.url);
    if (stored.size !== asset.size) {
      await del(upload.url);
      throw new Error(`Uploaded file size does not match: ${asset.name}`);
    }
  }
  console.log(`Vercel Blob mirror ${index.tag}: ${plan.projected} / ${STORAGE_LIMIT} bytes in this store`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  mirror(process.argv[2]).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
