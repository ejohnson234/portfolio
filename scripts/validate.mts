import { projects, repository, profile } from "../content/data.ts";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const seen = new Set();
for (const p of projects) {
  assert(
    /^https:\/\/github\.com\/ejohnson234\/[a-z0-9]+(-[a-z0-9]+)*$/.test(
      repository(p),
    ) && !seen.has(p.slug),
    p.slug,
  );
  seen.add(p.slug);
  assert(
    /^[a-f0-9]{40}$/.test(p.revision) &&
      new Date(p.verified).toISOString().slice(0, 10) === p.verified,
    p.name,
  );
  assert(
    p.features.length &&
      p.flow.length &&
      p.summary &&
      p.milestone &&
      p.alt &&
      p.caption &&
      p.image === "/" + p.slug + ".png",
    p.name,
  );
  const image = readFileSync("public" + p.image);
  assert(
    image.readUInt32BE(16) === 1440 && image.readUInt32BE(20) === p.imageHeight,
    p.name,
  );
}
for (const path of [profile.pdf, profile.portrait])
  if (path)
    assert(/^\/[\w.-]+$/.test(path) && readFileSync("public" + path).length);
