const assert = require("node:assert/strict");
const { readFileSync, existsSync, readdirSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const readOutput = (relativePath) =>
  readFileSync(path.join(output, relativePath), "utf8");

function findHtmlFiles(directory = output) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return findHtmlFiles(fullPath);
    }
    return entry.name.endsWith(".html") ? [fullPath] : [];
  });
}

test("builds the requested pages at their stable public URLs", () => {
  const pages = [
    "index.html",
    "blog/index.html",
    "blog/types/index.html",
    "blog/love-compatibility/index.html",
    "blog/relationships/index.html",
    "blog/mbti-guide/index.html",
    "blog/relationship-conversation-start/index.html",
    "blog/mbti-preferences-four-pairs/index.html",
    "about/index.html",
    "privacy-policy/index.html",
    "terms/index.html",
    "contact/index.html",
  ];

  for (const page of pages) {
    assert.ok(existsSync(path.join(output, page)), `missing ${page}`);
  }

  assert.ok(
    !existsSync(
      path.join(output, "en/blog/relationship-conversation-start/index.html"),
    ),
    "unreviewed translation drafts must not be published",
  );
});

test("emits canonical metadata and keeps unfinished policy pages out of indexing", () => {
  const article = readOutput("blog/relationship-conversation-start/index.html");
  const privacy = readOutput("privacy-policy/index.html");
  const terms = readOutput("terms/index.html");
  const contact = readOutput("contact/index.html");

  assert.match(
    article,
    /<link rel="canonical" href="https:\/\/mbtimatchtest\.com\/blog\/relationship-conversation-start\/">/,
  );
  assert.match(privacy, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(terms, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(contact, /<meta name="robots" content="noindex, nofollow">/);
  assert.doesNotMatch(article, /rel="alternate" hreflang=/);
});

test("sitemap lists indexable pages and only published Korean articles", () => {
  const sitemap = readOutput("sitemap.xml");

  for (const path of [
    "/",
    "/blog/",
    "/blog/types/",
    "/blog/love-compatibility/",
    "/blog/relationships/",
    "/blog/mbti-guide/",
    "/blog/relationship-conversation-start/",
    "/blog/mbti-preferences-four-pairs/",
    "/about/",
  ]) {
    assert.ok(sitemap.includes(`https://mbtimatchtest.com${path}`));
  }

  assert.doesNotMatch(sitemap, /privacy-policy|\/terms\/|\/contact\/|\/en\//);
});

test("copies the existing calculator and advertising files unchanged", () => {
  for (const file of ["script.js", "style.css", "ads.txt", "robots.txt"]) {
    assert.equal(
      readOutput(file),
      readFileSync(path.join(root, file), "utf8"),
      `${file} should be passed through without modification`,
    );
  }
});

test("all generated HTML pages have unique titles, descriptions, and canonicals", () => {
  const pages = findHtmlFiles();
  const titles = new Set();
  const canonicals = new Set();

  for (const file of pages) {
    const html = readFileSync(file, "utf8");
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(
      /<meta\b(?=[^>]*\bname="description")(?=[^>]*\bcontent="([^"]*)")[^>]*>/s,
    )?.[1];
    const canonical = html.match(/<link rel="canonical" href="(.*?)">/)?.[1];

    assert.ok(title, `missing title in ${path.relative(output, file)}`);
    assert.ok(description, `missing description in ${path.relative(output, file)}`);
    assert.ok(canonical, `missing canonical in ${path.relative(output, file)}`);
    assert.ok(!titles.has(title), `duplicate title: ${title}`);
    assert.ok(!canonicals.has(canonical), `duplicate canonical: ${canonical}`);
    titles.add(title);
    canonicals.add(canonical);
  }
});

test("internal links in generated pages resolve to built files", () => {
  for (const file of findHtmlFiles()) {
    const html = readFileSync(file, "utf8");
    const links = html.matchAll(/href="([^"]+)"/g);

    for (const [, href] of links) {
      if (!href.startsWith("/")) {
        continue;
      }

      const pathname = href.split(/[?#]/, 1)[0];
      const target = pathname.endsWith("/")
        ? path.join(output, pathname, "index.html")
        : path.join(output, pathname);
      assert.ok(
        existsSync(target),
        `broken internal link ${href} in ${path.relative(output, file)}`,
      );
    }
  }
});

test("renders article navigation, reading metadata, and internal links", () => {
  const article = readOutput("blog/relationship-conversation-start/index.html");

  assert.match(article, /<h1>MBTI를 관계를 이해하는 대화의 출발점으로 활용하는 법<\/h1>/);
  assert.match(article, /aria-label="목차"/);
  assert.match(article, /읽는 시간 약 \d+분/);
  assert.match(article, /href="\/blog\/mbti-preferences-four-pairs\/"/);
  assert.match(article, /href="\/#selection-screen"/);
  assert.equal((article.match(/class="article-summary"/g) || []).length, 1);
  assert.match(readOutput("blog/index.html"), /최신 칼럼/);
  assert.match(readOutput("index.html"), />칼럼<\/a>/);
});

test("accepts valid language tags and assigns right-to-left direction", () => {
  const collections = {};
  const filters = {};
  require("../.eleventy.js")({
    addPassthroughCopy() {},
    addCollection(name, callback) {
      collections[name] = callback;
    },
    addFilter(name, callback) {
      filters[name] = callback;
    },
  });

  assert.deepEqual(
    collections.publishedArticles({
      getFilteredByGlob: () => [
        {
          inputPath: "src/content/articles/test.md",
          data: {
            articleId: "test",
            language: "bn-IN",
            slug: "test",
            title: "Test",
            description: "Test article",
            summary: "Summary",
            category: "relationships",
            date: "2026-01-01",
            status: "draft",
            author: "Test",
            image: "",
          },
        },
      ],
    }),
    [],
  );
  assert.equal(filters.textDirection("ar-EG"), "rtl");
  assert.equal(filters.textDirection("fa"), "rtl");
  assert.equal(filters.textDirection("ja"), "ltr");
  for (const locale of [
    "ko",
    "en",
    "ja",
    "zh-CN",
    "zh-TW",
    "es",
    "fr",
    "de",
    "ar",
    "hi",
    "bn-IN",
  ]) {
    assert.ok(filters.formatDate("2026-10-25", locale), `date locale ${locale}`);
  }
});
