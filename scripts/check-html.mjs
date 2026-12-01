import fs from "node:fs";
import assert from "node:assert/strict";
const root = ".next/server/app";
const raw = fs.readFileSync(`${root}/index.html`, "utf8");
const p = JSON.parse(
  fs.readFileSync("src/data/portfolio.json", "utf8").replace(/^﻿/, ""),
);
const escapeHtml = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&#x27;")
    .replace(/"/g, "&quot;");
const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
assert.equal((html.match(/<h1\b/g) || []).length, 1, "Exactly one h1");
assert.match(html, /<html[^>]*lang="en"/, "English document");
assert.ok(
  html.match(/<title>([^<]*)<\/title>/)?.[1].includes(escapeHtml(p.role.en)),
  "Role in title",
);
assert.match(html, /name="description"/, "Meta description");
assert.match(raw, /application\/ld\+json/, "Person structured data");
const jsonld = JSON.parse(
  raw.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
);
assert.equal(jsonld["@type"], "Person");
assert.equal(jsonld.jobTitle, p.role.en);
let previous = -1;
for (const id of [
  "evidence-heading",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
]) {
  const index = html.indexOf(`id="${id}"`);
  assert.ok(
    index > previous,
    `${id} exists in requested order without JavaScript`,
  );
  previous = index;
}
assert.doesNotMatch(
  html,
  /example\.com|CV placeholder|Coming soon|github\.com\/(?:"|<)/i,
  "No placeholder links/content",
);
const markdown = fs.readFileSync(`${root}/portfolio.md.body`, "utf8");
const llms = fs.readFileSync(`${root}/llms.txt.body`, "utf8");
assert.ok(markdown.includes(p.name));
assert.ok(llms.includes("/portfolio.md"));
for (const project of p.projects) {
  const detail = fs
    .readFileSync(`${root}/projects/${project.slug}.html`, "utf8")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  assert.equal((detail.match(/<h1\b/g) || []).length, 1);
  for (const text of Object.values(project.writeup).map((value) => value.en)) {
    assert.ok(detail.includes(escapeHtml(text)), `${project.slug} write-up`);
    assert.ok(markdown.includes(text), `${project.slug} write-up in Markdown`);
  }
}
console.log(
  "Verified initial HTML, section order, h1, language, metadata, JSON-LD, Markdown and llms.txt.",
);
