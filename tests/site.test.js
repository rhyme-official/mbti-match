const assert = require("node:assert/strict");
const { readFileSync, existsSync, readdirSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const editorialLocales = require("../src/_data/editorial");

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
  assert.equal(
    readOutput("assets/editorial-language.js"),
    readFileSync(path.join(root, "src/assets/editorial-language.js"), "utf8"),
  );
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

  assert.match(article, /<h1 lang="ko" dir="ltr">MBTI를 관계를 이해하는 대화의 출발점으로 활용하는 법<\/h1>/);
  assert.match(article, /aria-label="목차"/);
  assert.match(article, /data-i18n="readTime" data-i18n-minutes="\d+"/);
  assert.match(article, /class="article-body" lang="ko" dir="ltr"/);
  assert.match(article, /data-source-language="ko"/);
  assert.match(article, /href="\/blog\/mbti-preferences-four-pairs\/"/);
  assert.match(article, /href="\/#selection-screen"/);
  assert.equal((article.match(/class="article-summary"/g) || []).length, 1);
  assert.match(readOutput("blog/index.html"), /최신 칼럼/);
  assert.match(readOutput("index.html"), /data-editorial-i18n="columns">칼럼<\/a>/);
});

test("accepts valid language tags and assigns right-to-left direction", () => {
  const collections = {};
  const filters = {};
  require("../.eleventy.js")({
    addGlobalData() {},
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

test("shares all homepage languages with the editorial UI translations", () => {
  const homepage = readOutput("index.html");
  const blog = readOutput("blog/index.html");
  const localeData = JSON.parse(readOutput("assets/editorial-locales.json"));
  const homepageLanguages = Array.from(
    homepage.matchAll(/<option value="([^"]+)">/g),
    (match) => match[1],
  );

  assert.deepEqual(localeData, editorialLocales);
  assert.deepEqual(Object.keys(localeData.languages), homepageLanguages);
  assert.deepEqual(Object.keys(localeData.messages), homepageLanguages);
  const koreanKeys = Object.keys(localeData.messages.ko).sort();
  for (const [language, messages] of Object.entries(localeData.messages)) {
    assert.deepEqual(
      Object.keys(messages).sort(),
      koreanKeys,
      `editorial UI strings should be complete for ${language}`,
    );
  }
  assert.equal(localeData.languages.ar.dir, "rtl");
  assert.match(homepage, /data-editorial-i18n="columns"/);
  assert.match(blog, /id="language-selector"/);
  assert.doesNotMatch(homepage, /id="editorial-locale-data"/);
});

test("restores the selected editorial language and applies RTL without changing routes", async () => {
  const localeData = JSON.parse(readOutput("assets/editorial-locales.json"));
  const source = readFileSync(
    path.join(root, "src/assets/editorial-language.js"),
    "utf8",
  );

  async function loadEditorialPage(savedLanguage, editorialSite = true) {
    const storedValues = new Map(savedLanguage ? [["mbti-match-language", savedLanguage]] : []);
    const heading = editorialSite
      ? { dataset: { i18n: "calculator" }, textContent: "궁합 계산기" }
      : { dataset: { editorialI18n: "editorPick" }, textContent: "편집자 추천" };
    const notice = {
      dataset: { sourceLanguage: "ko" },
      hidden: false,
      textContent: "",
    };
    const localizedDate = {
      dateTime: "2026-10-25",
      textContent: "original date",
    };
    const listeners = {};
    const languageSelector = {
      value: "",
      addEventListener(eventName, listener) {
        listeners[eventName] = listener;
      },
    };
    const document = {
      body: { classList: { contains: () => editorialSite } },
      documentElement: { lang: "ko", dir: "ltr" },
      getElementById(id) {
        return languageSelector;
      },
      querySelectorAll(selector) {
        if (
          selector === "[data-i18n], [data-editorial-i18n]" ||
          selector === "[data-editorial-i18n]"
        ) return [heading];
        if (selector === "[data-source-language]") return [notice];
        if (selector === "time[data-localized-date]") return [localizedDate];
        return [];
      },
    };
    const localStorage = {
      getItem: (key) => storedValues.get(key) || null,
      setItem: (key, value) => storedValues.set(key, value),
    };

    const fetch = async () => ({ ok: true, json: async () => localeData });
    vm.runInNewContext(source, { document, localStorage, fetch });
    await new Promise((resolve) => setImmediate(resolve));
    return {
      document,
      heading,
      languageSelector,
      listeners,
      localStorage,
      localizedDate,
      notice,
    };
  }

  for (const language of [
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
  ]) {
    const page = await loadEditorialPage(language);
    const locale = localeData.languages[language];
    const expectedDate = new Intl.DateTimeFormat(locale.locale, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date("2026-10-25T00:00:00Z"));

    assert.equal(page.languageSelector.value, language);
    assert.equal(page.document.documentElement.lang, locale.locale);
    assert.equal(page.document.documentElement.dir, locale.dir);
    assert.equal(page.heading.textContent, localeData.messages[language].calculator);
    assert.equal(page.localizedDate.textContent, expectedDate);
    assert.equal(page.notice.hidden, language === "ko");
  }

  const page = await loadEditorialPage("en");
  assert.equal(page.languageSelector.value, "en");
  assert.equal(page.document.documentElement.lang, "en-US");
  assert.equal(page.heading.textContent, "Compatibility calculator");
  assert.equal(page.notice.hidden, false);

  page.languageSelector.value = "ar";
  page.listeners.change();
  assert.equal(page.document.documentElement.dir, "rtl");
  assert.equal(page.localStorage.getItem("mbti-match-language"), "ar");

  const restoredPage = await loadEditorialPage(
    page.localStorage.getItem("mbti-match-language"),
  );
  assert.equal(restoredPage.languageSelector.value, "ar");
  assert.equal(restoredPage.document.documentElement.dir, "rtl");
  assert.equal(restoredPage.heading.textContent, "حاسبة التوافق");

  const homepage = await loadEditorialPage("en", false);
  assert.equal(homepage.document.documentElement.lang, "en-US");
  assert.equal(homepage.heading.textContent, "Editor's picks");
});
