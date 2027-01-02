// Explicit first-time setup only. Never choose another database by position.
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env;
if (!account || !token) throw new Error("Cloudflare credentials are required");
const name = "kindlecomics-download-stats";
const endpoint = "https://api.cloudflare.com/client/v4/accounts/" + account + "/d1/database";

async function request(method, path) {
  const response = await fetch(endpoint + path, {
    method,
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: method === "POST" ? JSON.stringify({ name }) : undefined,
    signal: AbortSignal.timeout(30000),
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(`D1 ${method} failed (HTTP ${response.status}, codes ${data.errors?.map(e => e.code)}). Check D1 Edit permission.`);
  }
  return data.result;
}

const existing = await request("GET", "?name=" + name);
const db = existing.find(item => item.name === name) ?? await request("POST", "");
if (db.name !== name || !db.uuid) throw new Error("Unexpected D1 database");
console.log(db.uuid);
