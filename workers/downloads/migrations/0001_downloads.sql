CREATE TABLE download_daily (
  day TEXT NOT NULL,
  platform TEXT NOT NULL CHECK (platform IN ('windows', 'macos', 'docker')),
  version TEXT NOT NULL,
  source TEXT NOT NULL,
  downloads INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY(day, platform, version, source)
) WITHOUT ROWID;

-- Random per-action IDs last only until the next sweep after expiry.
CREATE TABLE download_receipts (
  id TEXT PRIMARY KEY NOT NULL,
  expires INTEGER NOT NULL,
  day TEXT NOT NULL,
  platform TEXT NOT NULL,
  version TEXT NOT NULL,
  source TEXT NOT NULL
) WITHOUT ROWID;
CREATE INDEX download_expiry ON download_receipts(expires);

-- A duplicate insert cannot fire the trigger, even across concurrent requests.
CREATE TRIGGER count_download AFTER INSERT ON download_receipts
BEGIN
  INSERT INTO download_daily(day, platform, version, source)
    VALUES(NEW.day, NEW.platform, NEW.version, NEW.source)
    ON CONFLICT(day, platform, version, source)
    DO UPDATE SET downloads = downloads + 1;
END;
