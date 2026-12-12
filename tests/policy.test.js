const assert = require("node:assert/strict");
const { existsSync, readFileSync, readdirSync, statSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const editorial = require("../src/_data/editorial");
const operator = require("../src/_data/operator");
const policyPages = require("../src/_data/policyPages");
const policyMessages = require("../src/_data/policyMessages");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const read = (file) => readFileSync(path.join(root, file), "utf8");
const readDist = (file) => readFileSync(path.join(dist, file), "utf8");
const pages = { contact: "contact/index.html", privacy: "privacy-policy/index.html", terms: "terms/index.html" };
const languages = ["ko", "en", "ja"];
const hangul = /[\uac00-\ud7a3]/;

const htmlFiles = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    return entry.name.endsWith(".html") ? [full] : [];
  });

function keysOf(sections) {
  return sections.flatMap((section) => [
    section.title,
    ...section.blocks.flatMap((block) => [
      ...(block.p ? [block.p] : []),
      ...(block.ul || []),
      ...(block.links || []).map((link) => link.key),
    ]),
  ]);
}

test("every policy page key exists, is non-empty, and is translated in ko/en/ja", () => {
  const shared = [
    "policyTocLabel", "policyUpdatedTitle", "policyUpdatedLabel", "policyOperatorNameLabel",
    "policyContactEmailLabel", "policyOperatorPending", "policyReviewTitle", "policyReviewBody",
  ];
  for (const [name, sections] of [["contact", policyPages.contact], ["privacy", policyPages.privacy], ["terms", policyPages.terms]]) {
    const keys = [...keysOf(sections), ...shared, `${name}PageTitle`, `${name}PageDescription`, `${name}Title`, `${name}Lead`];
    for (const language of languages) {
      for (const key of keys) {
        const message = editorial.messages[language][key];
        assert.equal(typeof message, "string", `${language}.${key} missing`);
        assert.ok(message.trim(), `${language}.${key} empty`);
        if (language !== "ko") {
          assert.ok(!hangul.test(message), `${language}.${key} contains Korean`);
          assert.notEqual(message, editorial.messages.ko[key], `${language}.${key} is untranslated`);
        }
      }
    }
  }
});

test("policy messages have the same keys in every language and no unused keys", () => {
  const koKeys = Object.keys(policyMessages.ko).sort();
  for (const language of ["en", "ja"]) {
    assert.deepEqual(Object.keys(policyMessages[language]).sort(), koKeys, `${language} keys differ from ko`);
  }
  const used = new Set([
    ...keysOf(policyPages.contact), ...keysOf(policyPages.privacy), ...keysOf(policyPages.terms),
    ...["contact", "privacy", "terms"].flatMap((n) => [`${n}PageTitle`, `${n}PageDescription`, `${n}Title`, `${n}Lead`]),
    "policyTocLabel", "policyUpdatedTitle", "policyUpdatedLabel", "policyOperatorNameLabel",
    "policyContactEmailLabel", "policyOperatorPending", "policyReviewTitle", "policyReviewBody",
  ]);
  assert.deepEqual(koKeys.filter((key) => !used.has(key)), [], "unused policy message keys");
});

test("policy copy contains no placeholders, example addresses, or draft markers", () => {
  const forbidden = /_REQUIRED|\[[A-Z_]{4,}\]|example\.(com|org|net)|lorem ipsum|TODO|TBD/i;
  for (const language of languages) {
    for (const [key, message] of Object.entries(policyMessages[language])) {
      assert.doesNotMatch(message, forbidden, `${language}.${key}`);
    }
  }
  for (const page of Object.values(pages)) {
    assert.doesNotMatch(readDist(page), forbidden, `${page} output`);
  }
  for (const value of [operator.legalName, operator.contactEmail]) {
    if (value !== null) assert.doesNotMatch(value, /example\.|_REQUIRED|\[|\]/, "operator values must be real");
  }
});

test("page output uses the structure: every section has a heading and content", () => {
  for (const [name, file] of Object.entries(pages)) {
    const html = readDist(file);
    const sections = [...html.matchAll(/<section id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
    assert.equal(sections.length, policyPages[name].length, `${name} section count`);
    for (const [, id, body] of sections) {
      assert.match(body, /<h2 [^>]*data-i18n="[^"]+">[^<]+<\/h2>/, `${name}#${id} heading`);
      assert.ok(/<(p|ul|time)\b/.test(body), `${name}#${id} is empty`);
    }
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${name} must have one h1`);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${name} has duplicate ids`);
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(ids.includes(target), `${name}: table of contents link #${target} has no target`);
    }
  }
  assert.match(readDist(pages.privacy), /class="policy-toc"/);
  assert.match(readDist(pages.terms), /class="policy-toc"/);
});

test("operator details are published only when verified, and indexing follows them", () => {
  for (const file of Object.values(pages)) {
    const html = readDist(file);
    const robots = html.match(/<meta name="robots" content="([^"]+)"/)[1];
    assert.equal(robots, operator.ready ? "index, follow" : "noindex, nofollow", `${file} robots`);
    assert.equal(/mailto:/.test(html), operator.ready, `${file} mailto only with a verified address`);
    assert.equal(html.includes("data-i18n=\"policyOperatorPending\""), !operator.ready, `${file} pending notice`);
    assert.equal(html.includes("editorial-review-notice"), !operator.ready, `${file} review notice`);
    if (operator.ready) {
      assert.ok(html.includes(`href="mailto:${operator.contactEmail}"`));
      assert.ok(html.includes(operator.legalName));
    }
  }
  const sitemap = readDist("sitemap.xml");
  for (const route of ["/contact/", "/privacy-policy/", "/terms/"]) {
    assert.equal(sitemap.includes(`https://mbtimatchtest.com${route}`), operator.ready, `sitemap ${route}`);
  }
});

test("every page links to Contact, Privacy Policy and Terms in its footer", () => {
  const files = htmlFiles(dist);
  assert.ok(files.length > 40);
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    for (const href of ["/contact/", "/privacy-policy/", "/terms/"]) {
      assert.ok(html.includes(`href="${href}"`), `${path.relative(dist, file)} has no link to ${href}`);
    }
  }
});

// The policy text states what the site does. These checks fail when the code drifts from that text,
// so update src/_data/policyMessages.js (and the report) when one of them needs to change.
test("privacy claims match the code: no cookies, one localStorage key, no analytics, no forms", () => {
  const clientCode = [read("script.js"), read("src/assets/editorial-language.js")].join("\n");
  assert.doesNotMatch(clientCode, /document\.cookie/);
  assert.doesNotMatch(clientCode, /sessionStorage|indexedDB|sendBeacon|XMLHttpRequest|WebSocket/);

  const storageKeys = new Set([
    ...[...clientCode.matchAll(/(?:localStorage\.(?:get|set|remove)Item\(\s*)"([^"]+)"/g)].map((m) => m[1]),
    ...[...clientCode.matchAll(/storageKey\s*=\s*"([^"]+)"/g)].map((m) => m[1]),
  ]);
  assert.deepEqual([...storageKeys], ["mbti-match-language"]);
  assert.ok(policyMessages.en.pvCookiesL1.includes("mbti-match-language"));

  const fetches = [...clientCode.matchAll(/fetch\(\s*([^)]*)\)/g)].map((m) => m[1].trim());
  assert.deepEqual(fetches, ['"/assets/editorial-locales.json"'], "the only network request is the locale file");

  for (const file of htmlFiles(dist)) {
    const html = readFileSync(file, "utf8");
    const name = path.relative(dist, file);
    assert.doesNotMatch(html, /<form\b|<textarea\b|type="(email|tel|password|text)"/i, `${name} has a data entry control`);
    assert.doesNotMatch(
      html,
      /gtag\(|googletagmanager|google-analytics|clarity\.ms|hotjar|connect\.facebook|fbq\(|doubleclick|_gaq/i,
      `${name} loads analytics or tracking code`,
    );
    const externalScripts = [...html.matchAll(/<script[^>]*\ssrc="(https?:[^"]+)"/g)].map((m) => new URL(m[1]).hostname);
    for (const host of externalScripts) assert.equal(host, "pagead2.googlesyndication.com", `${name} loads ${host}`);
  }
});

test("advertising claims match the code: AdSense loads on the main page only, with no ad slots", () => {
  const withAds = htmlFiles(dist)
    .filter((file) => readFileSync(file, "utf8").includes("googlesyndication.com"))
    .map((file) => path.relative(dist, file));
  assert.deepEqual(withAds, ["index.html"]);

  const sources = [read("index.html"), read("script.js"), ...htmlFiles(path.join(root, "src")).map((f) => readFileSync(f, "utf8"))];
  for (const source of sources) {
    assert.doesNotMatch(source, /class="[^"]*adsbygoogle|adsbygoogle\s*=|\(adsbygoogle/, "ad slots would make the policy text inaccurate");
  }
  // There is no consent-management tool, which the privacy policy says explicitly.
  assert.doesNotMatch(read("index.html") + read("script.js"), /__tcfapi|googlefc|fundingchoices|cookieconsent|onetrust/i);
});

test("hosting claim matches the configuration: static assets only, no server code", () => {
  const wrangler = read("wrangler.jsonc");
  assert.match(wrangler, /"assets"\s*:/);
  assert.doesNotMatch(wrangler, /"main"\s*:|"kv_namespaces"|"d1_databases"|"r2_buckets"|"durable_objects"/);
  assert.ok(!existsSync(path.join(root, "functions")), "a functions/ directory would mean server code");
  assert.ok(statSync(path.join(dist, "index.html")).isFile());
});

test("policy pages state the same last-updated date in every language", () => {
  assert.match(policyPages.lastUpdated, /^\d{4}-\d{2}-\d{2}$/);
  for (const file of Object.values(pages)) {
    const html = readDist(file);
    if (/data-i18n="policyUpdatedLabel"/.test(html)) {
      assert.ok(html.includes(`<time datetime="${policyPages.lastUpdated}">${policyPages.lastUpdated}</time>`), file);
    }
  }
});
