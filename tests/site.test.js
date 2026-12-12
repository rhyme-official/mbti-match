const assert = require("node:assert/strict");
const { readFileSync, existsSync, readdirSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const editorialLocales = require("../src/_data/editorial");
const operator = require("../src/_data/operator");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "dist");
const newArticleSlugs = [
  "reconnect-after-conflict",
  "contact-frequency-expectations",
  "alone-time-together-time",
  "date-planning-differences",
  "comfort-or-solutions",
  "money-conversations-together",
  "household-tasks-fairly",
  "long-distance-relationship-rhythm",
  "first-conversation-questions",
  "when-mbti-result-feels-wrong",
];
const newArticleCategories = {
  types: [],
  "love-compatibility": [
    "date-planning-differences",
    "money-conversations-together",
    "long-distance-relationship-rhythm",
  ],
  relationships: [
    "reconnect-after-conflict",
    "contact-frequency-expectations",
    "alone-time-together-time",
    "comfort-or-solutions",
    "household-tasks-fairly",
    "first-conversation-questions",
  ],
  "mbti-guide": ["when-mbti-result-feels-wrong"],
};
const publishedTranslationLanguages = (slug) =>
  Object.keys(editorialLocales.languages);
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
    "methodology/index.html",
  ];

  for (const page of pages) {
    assert.ok(existsSync(path.join(output, page)), `missing ${page}`);
  }

  for (const language of ["en", "ja"]) {
    for (const slug of [
      "relationship-conversation-start",
      "mbti-preferences-four-pairs",
    ]) {
      assert.equal(
        existsSync(path.join(output, language, "blog", slug, "index.html")),
        publishedTranslationLanguages(slug).includes(language),
        `unexpected ${language} translation state for ${slug}`,
      );
    }
  }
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
  // Policy pages stay noindex until verified operator details exist (src/_data/operator.js).
  const policyRobots = operator.ready ? "index, follow" : "noindex, nofollow";
  for (const html of [privacy, terms, contact]) {
    assert.match(html, new RegExp(`<meta name="robots" content="${policyRobots}">`));
  }
  assert.deepEqual(
    Array.from(article.matchAll(/rel="alternate" hreflang="([^"]+)"/g), (m) => m[1]).sort(),
    ["en", "ja", "ko", "x-default"],
  );
  assert.match(article, /rel="alternate" hreflang="x-default"/);
  assert.match(article, /name="twitter:card" content="summary"/);
});

test("sitemap lists indexable pages and all published article translations", () => {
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
    "/methodology/",
  ]) {
    assert.ok(sitemap.includes(`https://mbtimatchtest.com${path}`));
  }

  assert.equal(
    /privacy-policy|\/terms\/|\/contact\//.test(sitemap),
    operator.ready,
    "policy pages are in the sitemap only when they are indexable",
  );
  for (const language of ["en", "ja"]) {
    assert.ok(sitemap.includes(`https://mbtimatchtest.com/${language}/blog/`));
  }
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

test("homepage category cards bind title and description to the ko/en/ja dictionaries", () => {
  const categories = require("../src/_data/categories");
  const home = readOutput("index.html");
  const cards = [...home.matchAll(/<a class="editorial-category-card"[^>]*>([\s\S]*?)<\/a>/g)];
  assert.equal(cards.length, categories.length);

  categories.forEach((category, index) => {
    const card = cards[index][1];
    const titleKey = category.translationKey;
    const descriptionKey = `${titleKey}Description`;
    assert.match(card, new RegExp(`<h3 data-editorial-i18n="${titleKey}">`));
    assert.match(card, new RegExp(`<p data-editorial-i18n="${descriptionKey}">`));

    // The Korean source markup matches the ko dictionary; en/ja differ from it and are non-empty.
    assert.equal(editorialLocales.messages.ko[titleKey], category.title);
    assert.equal(editorialLocales.messages.ko[descriptionKey], category.description);
    for (const language of ["en", "ja"]) {
      for (const key of [titleKey, descriptionKey]) {
        const message = editorialLocales.messages[language][key];
        assert.ok(message && message.trim(), `${language} ${key} is empty`);
        assert.ok(!/[\uac00-\ud7a3]/.test(message), `${language} ${key} contains Hangul`);
      }
    }
  });
});

test("localizes category descriptions and intros in every editorial locale", () => {
  const categoryKeys = [
    "categoryTypesDescription",
    "categoryTypesIntro",
    "categoryLoveDescription",
    "categoryLoveIntro",
    "categoryRelationshipsDescription",
    "categoryRelationshipsIntro",
    "categoryGuideDescription",
    "categoryGuideIntro",
  ];

  for (const language of Object.keys(editorialLocales.languages)) {
    for (const key of categoryKeys) {
      assert.equal(
        typeof editorialLocales.messages[language][key],
        "string",
        `missing ${key} for ${language}`,
      );
      assert.ok(editorialLocales.messages[language][key].trim(), `empty ${key} for ${language}`);
    }
  }

  const hub = readOutput("blog/index.html");
  for (const key of [
    "categoryTypesDescription",
    "categoryLoveDescription",
    "categoryRelationshipsDescription",
    "categoryGuideDescription",
  ]) {
    assert.ok(hub.includes(`data-i18n="${key}"`), `category card missing ${key}`);
  }

  for (const [page, key] of [
    ["blog/types/index.html", "categoryTypesIntro"],
    ["blog/love-compatibility/index.html", "categoryLoveIntro"],
    ["blog/relationships/index.html", "categoryRelationshipsIntro"],
    ["blog/mbti-guide/index.html", "categoryGuideIntro"],
  ]) {
    assert.ok(
      readOutput(page).includes(`data-i18n="${key}"`),
      `${page} missing localized intro key ${key}`,
    );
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

  assert.match(article, /<h1 lang="ko" dir="ltr">MBTI로 상대를 짐작하기 전에: 추측을 질문으로 바꾸는 대화법<\/h1>/);
  assert.match(readFileSync(path.join(root, "style.css"), "utf8"), /grid-template-columns: minmax\(0, var\(--reading-width\)\) minmax\(0, 240px\)/);
  assert.match(readFileSync(path.join(root, "style.css"), "utf8"), /radial-gradient\(ellipse at 50% 20%/);
  assert.match(article, /aria-label="목차"/);
  assert.match(article, /data-i18n="readTime" data-i18n-minutes="\d+"/);
  assert.match(article, /class="article-body" lang="ko" dir="ltr"/);
  assert.match(article, /data-source-language="ko"/);
  assert.match(article, /href="\/blog\/mbti-preferences-four-pairs\/"/);
  assert.match(article, /href="\/#selection-screen"/);
  assert.equal((article.match(/class="article-summary"/g) || []).length, 1);
  assert.match(readOutput("blog/index.html"), /data-article-translation="en"/);
  assert.match(readOutput("blog/index.html"), /최신 칼럼/);
  assert.match(readOutput("index.html"), /data-editorial-i18n="columns">칼럼<\/a>/);
});

test("preserves the homepage lower-section content and structure", () => {
  const homepage = readOutput("index.html");

  for (const section of [
    'class="content-section relationship-section"',
    'class="content-section editorial-home-section"',
    'class="content-section editorial-home-section editorial-featured-section"',
    'class="content-section editorial-home-section editorial-faq-section"',
    'class="editorial-methodology-link"',
    'class="editorial-category-grid"',
    'class="editorial-faq-list"',
  ]) {
    assert.ok(homepage.includes(section), `missing homepage section: ${section}`);
  }

  for (const text of [
    "자연스럽게 맞는 부분",
    "서로 다른 성향",
    "함께 조율해볼 부분",
    "궁합 점수 계산 방법과 해석의 한계 보기",
    "궁합 점수는 두 사람의 관계를 예측하나요?",
    "칼럼은 어떤 언어로 제공되나요?",
    "EDITORIAL",
    "EDITOR'S PICK",
    "LATEST COLUMNS",
  ]) {
    assert.ok(homepage.includes(text), `missing preserved homepage content: ${text}`);
  }

  assert.match(homepage, /href="\/blog\/"/);
  assert.match(homepage, /href="\/methodology\/"/);
});

test("keeps editorial spacing and responsive layout rules in the stylesheet", () => {
  const stylesheet = readFileSync(path.join(root, "style.css"), "utf8");

  assert.match(
    stylesheet,
    /\.relationship-section \.content-card-grid\s*\{[\s\S]*grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/,
  );
  assert.match(
    stylesheet,
    /\.article-body h2\s*\{[\s\S]*border-top: 1px solid var\(--border\)/,
  );
  assert.match(
    stylesheet,
    /\.article-body h3\s*\{[\s\S]*border-inline-start: 2px solid var\(--accent\)/,
  );
  assert.match(
    stylesheet,
    /\.article-body table\s*\{[\s\S]*overflow-x: auto/,
  );
  assert.match(
    stylesheet,
    /@media \(max-width: 800px\)[\s\S]*\.relationship-section \.content-card-grid/,
  );
  assert.match(
    stylesheet,
    /@media \(max-width: 600px\)[\s\S]*\.relationship-section \.content-card-grid/,
  );
  assert.match(stylesheet, /\.editorial-page > section \+ section\s*\{[\s\S]*margin-top: clamp/);
  assert.match(stylesheet, /\.editorial-section-heading\s*\{[\s\S]*text-align: center/);
  assert.match(stylesheet, /\.editorial-section-heading > \.editorial-text-link/);
  assert.match(stylesheet, /--font-japanese:[^;]*Noto Sans JP/);
  assert.match(stylesheet, /html:lang\(ja\) body\s*\{\s*font-family: var\(--font-japanese\)/);
  assert.doesNotMatch(stylesheet, /html:lang\((?:zh|hi|ar)/);
  assert.doesNotMatch(stylesheet, /--font-(?:simplified-chinese|traditional-chinese|devanagari|arabic)/);
  assert.match(stylesheet, /--font-latin:[^;]+system-ui/);
  assert.match(stylesheet, /overflow-wrap: anywhere/);
  assert.match(stylesheet, /word-break: normal/);
});

test("keeps all supported languages represented in the editorial locale data", () => {
  const editorial = require(path.join(root, "src/_data/editorial.js"));
  const expectedLanguages = ["ko", "en", "ja"];

  assert.deepEqual(Object.keys(editorial.languages), expectedLanguages);
  for (const language of expectedLanguages) {
    assert.ok(editorial.messages[language], `missing editorial messages: ${language}`);
    for (const key of [
      "hubTitle",
      "hubIntro",
      "categoryHeading",
      "editorPick",
      "latest",
      "faqTitle",
      "faqScoreQuestion",
      "faqScoreAnswer",
      "faqSameTypeQuestion",
      "faqSameTypeAnswer",
      "faqUnknownTypeQuestion",
      "faqUnknownTypeAnswer",
      "faqLanguageQuestion",
      "faqLanguageAnswer",
      "methodology",
    ]) {
      assert.equal(typeof editorial.messages[language][key], "string");
      assert.ok(editorial.messages[language][key].trim(), `empty ${key} for ${language}`);
    }
  }
});

test("keeps generated red small labels English-only", () => {
  for (const file of findHtmlFiles()) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(
      /<(?:p|span)[^>]*class="[^"]*(?:eyebrow|content-section-label)[^"]*"[^>]*>/g,
    )) {
      assert.match(match[0], /data-language-lock="en"/, `unlocked label in ${path.relative(output, file)}`);
      assert.match(match[0], /\blang="en"/);
      assert.match(match[0], /\bdir="ltr"/);
    }
  }
});

test("generates the locale JSON from source data with localized FAQ content", () => {
  const localeData = JSON.parse(readOutput("assets/editorial-locales.json"));
  const homepage = readOutput("index.html");

  assert.deepEqual(localeData, editorialLocales);
  for (const language of Object.keys(editorialLocales.languages)) {
    for (const key of [
      "faqTitle",
      "faqScoreQuestion",
      "faqScoreAnswer",
      "faqSameTypeQuestion",
      "faqSameTypeAnswer",
      "faqUnknownTypeQuestion",
      "faqUnknownTypeAnswer",
      "faqLanguageQuestion",
      "faqLanguageAnswer",
    ]) {
      assert.equal(typeof localeData.messages[language][key], "string");
      assert.ok(localeData.messages[language][key].trim());
    }
  }
  for (const key of [
    "faqTitle",
    "faqScoreQuestion",
    "faqScoreAnswer",
    "faqSameTypeQuestion",
    "faqSameTypeAnswer",
    "faqUnknownTypeQuestion",
    "faqUnknownTypeAnswer",
    "faqLanguageQuestion",
    "faqLanguageAnswer",
  ]) {
    assert.match(homepage, new RegExp(`data-editorial-i18n="${key}"`));
  }
});

test("keeps the calculator language selector aligned with the locale registry", () => {
  const homepage = readFileSync(path.join(root, "index.html"), "utf8");
  const optionLanguages = [...homepage.matchAll(/<option value="([^"]+)">/g)].map(
    ([, language]) => language,
  );

  assert.deepEqual(optionLanguages, Object.keys(editorialLocales.languages));
  assert.doesNotMatch(homepage, /<(?:p|section|a)[^>]*lang="ko" dir="ltr"/);
  assert.match(
    readFileSync(path.join(root, "src/assets/editorial-language.js"), "utf8"),
    /\[data-i18n\], \[data-editorial-i18n\], \[data-source-language\]/,
  );
});

test("preserves the published and draft editorial statuses", () => {
  const readKoreanArticle = (slug) =>
    readFileSync(
      path.join(root, "src/content/articles", `${slug}.md`),
      "utf8",
    );

  for (const slug of [
    "communication-misunderstandings",
    "sixteen-types-without-stereotypes",
  ]) {
    assert.match(readKoreanArticle(slug), /^status: published$/m);
  }
  assert.match(
    readFileSync(
      path.join(
        root,
        "src/content/articles/relationship-conversation-start-en-draft.md",
      ),
      "utf8",
    ),
    /^status: draft$/m,
  );
});

test("publishes fully localized article pages with translated body language", () => {
  for (const language of ["en", "ja"]) {
    for (const slug of [
      "relationship-conversation-start",
      "mbti-preferences-four-pairs",
    ]) {
      if (!publishedTranslationLanguages(slug).includes(language)) continue;
      const article = readOutput(`${language}/blog/${slug}/index.html`);
      const body = article.match(/<div class="article-body"[^>]*>([\s\S]*?)<\/div>/)?.[1];
      assert.ok(body, `missing article body for ${language}/${slug}`);
      assert.doesNotMatch(body, /[\uAC00-\uD7AF]/, `untranslated Korean in ${language}/${slug}`);
      assert.match(
        article,
        new RegExp(`<html lang="${language.replace("-", "\\-")}" dir="${editorialLocales.languages[language].dir}"`),
      );
      assert.match(article, new RegExp(`<h1 lang="${language.replace("-", "\\-")}"`));
      assert.match(article, new RegExp(`class="article-body" lang="${language.replace("-", "\\-")}"`));
      assert.match(
        article,
        new RegExp(`rel="alternate" hreflang="${language.replace("-", "\\-")}"`),
      );
    }
  }
});

test("publishes all ten new columns at stable URLs in every supported language", () => {
  for (const slug of newArticleSlugs) {
    const koreanArticle = readOutput(`blog/${slug}/index.html`);
    assert.match(koreanArticle, /<html lang="ko"/);

    for (const language of Object.keys(editorialLocales.languages)) {
      const pathPrefix = language === "ko" ? "" : `${language}/`;
      const article = readOutput(`${pathPrefix}blog/${slug}/index.html`);
      const body = article.match(
        /<div class="article-body"[^>]*>([\s\S]*?)<\/div>/,
      )?.[1];
      assert.ok(body, `missing article body for ${language}/${slug}`);
      if (language !== "ko") {
        assert.doesNotMatch(
          body,
          /[\uAC00-\uD7AF]/,
          `untranslated Korean in ${language}/${slug}`,
        );
      }
      assert.match(article, /<meta name="description" content="[^"]+">/);
      assert.equal(
        (article.match(/rel="alternate" hreflang=/g) || []).length,
        Object.keys(editorialLocales.languages).length + 1,
        `missing language alternates for ${language}/${slug}`,
      );
    }
  }
});

test("lists every new column in its matching category", () => {
  for (const [category, slugs] of Object.entries(newArticleCategories)) {
    const page = readOutput(`blog/${category}/index.html`);
    for (const slug of slugs) {
      assert.ok(
        page.includes(`href="/blog/${slug}/"`),
        `missing ${slug} from ${category}`,
      );
    }
  }
});

test("keeps every indexable category page useful", () => {
  for (const category of [
    "types",
    "love-compatibility",
    "relationships",
    "mbti-guide",
  ]) {
    const page = readOutput(`blog/${category}/index.html`);
    assert.match(
      page,
      /class="editorial-article-grid"/,
      `${category} should list published editorial content`,
    );
    assert.doesNotMatch(
      page,
      /class="editorial-empty"/,
      `${category} should not be an empty indexable page`,
    );
  }
});

test("rejects unsupported languages and keeps date formatting for the supported ones", () => {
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

  const article = (overrides) => ({
    inputPath: `src/content/articles/${overrides.articleId}.${overrides.language}.md`,
    data: {
      articleId: "test",
      language: "ko",
      contentVersion: 2,
      slug: "test",
      title: "Test",
      description: "Test article",
      summary: "Summary",
      category: "relationships",
      date: "2026-01-01",
      status: "published",
      author: "Test",
      image: "",
      ...overrides,
    },
  });
  const publish = (...articles) =>
    collections.publishedArticles({ getFilteredByGlob: () => articles });
  const source = article({ articleId: "test", language: "ko" });
  const translation = (overrides) =>
    article({
      articleId: "test",
      language: "en",
      contentVersion: undefined,
      sourceVersion: 2,
      translationStatus: "reviewed",
      ...overrides,
    });

  // Only Korean, English, and Japanese are accepted.
  for (const language of ["bn-IN", "de", "zh-CN", "ar"]) {
    assert.throws(
      () => publish(translation({ language, status: "draft" })),
      /unsupported status, language, or category/,
      `unsupported language ${language}`,
    );
  }

  // Translation status is separate from publication status.
  assert.equal(publish(source, translation({})).length, 2);
  assert.deepEqual(
    publish(source, translation({ status: "draft", translationStatus: "draft" })).map(
      (item) => item.data.language,
    ),
    ["ko"],
  );
  for (const translationStatus of ["draft", "review"]) {
    assert.throws(
      () => publish(source, translation({ translationStatus })),
      /Only reviewed translations can be published/,
    );
  }
  assert.throws(
    () => publish(source, translation({ sourceVersion: 1 })),
    /out of date with the Korean source/,
  );
  assert.throws(
    () => publish(translation({})),
    /no published Korean source/,
  );
  assert.throws(
    () => publish(translation({ sourceVersion: undefined })),
    /needs sourceVersion and translationStatus/,
  );
  assert.throws(
    () => publish(article({ articleId: "test", language: "ko", contentVersion: undefined })),
    /needs a positive integer contentVersion/,
  );

  assert.equal(filters.textDirection("ja"), "ltr");
  for (const locale of ["ko", "en", "ja"]) {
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
  assert.deepEqual(homepageLanguages, ["ko", "en", "ja"]);
  assert.match(homepage, /data-editorial-i18n="columns"/);
  assert.match(blog, /id="language-selector"/);
  assert.doesNotMatch(homepage, /id="editorial-locale-data"/);
});

test("restores language, selects translated articles, and falls back to Korean for removed languages", async () => {
  const localeData = JSON.parse(readOutput("assets/editorial-locales.json"));
  const source = readFileSync(
    path.join(root, "src/assets/editorial-language.js"),
    "utf8",
  );

  async function loadEditorialPage(
    savedLanguage,
    editorialSite = true,
    articleTranslation = null,
    cardTranslation = null,
  ) {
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
    const cardTitle = { textContent: "Korean title", lang: "ko", dir: "ltr" };
    const cardSummary = { textContent: "Korean summary", lang: "ko", dir: "ltr" };
    const cardDate = { dateTime: "2026-10-25", textContent: "original date" };
    const cardAuthor = { lang: "ko" };
    const card = cardTranslation
      ? {
          href: "/blog/relationship-conversation-start/",
          querySelector(selector) {
            if (selector.startsWith("[data-article-translation=")) {
              return { dataset: cardTranslation };
            }
            if (selector === "h3") return cardTitle;
            if (selector === "p") return cardSummary;
            if (selector === "time[data-localized-date]") return cardDate;
            if (selector === "[data-article-author]") return cardAuthor;
            return null;
          },
        }
      : null;
    const listeners = {};
    let navigatedTo = "";
    const languageSelector = {
      value: "",
      addEventListener(eventName, listener) {
        listeners[eventName] = listener;
      },
    };
    const document = {
      body: { classList: { contains: () => editorialSite } },
      documentElement: { lang: "ko", dir: "ltr", dataset: { pageLanguage: "ko" } },
      getElementById(id) {
        return languageSelector;
      },
      querySelector() {
        return null;
      },
      querySelectorAll(selector) {
        if (selector === 'link[rel="alternate"][hreflang]') {
          return articleTranslation ? [articleTranslation] : [];
        }
        if (selector === "[data-article-card]") return card ? [card] : [];
        if (
          selector ===
            "[data-i18n]:not([data-language-lock]), [data-editorial-i18n]:not([data-language-lock])" ||
          selector === "[data-editorial-i18n]:not([data-language-lock])"
        ) return [heading];
        if (selector === "[data-source-language]") return [notice];
        if (selector === "time[data-localized-date]") {
          return card ? [localizedDate, cardDate] : [localizedDate];
        }
        return [];
      },
    };
    const localStorage = {
      getItem: (key) => storedValues.get(key) || null,
      setItem: (key, value) => storedValues.set(key, value),
    };

    const fetch = async () => ({ ok: true, json: async () => localeData });
    const window = {
      location: {
        href: "https://mbtimatchtest.com/blog/relationship-conversation-start/",
        assign(url) {
          navigatedTo = url;
        },
      },
    };
    vm.runInNewContext(source, { document, localStorage, fetch, window });
    await new Promise((resolve) => setImmediate(resolve));
    return {
      document,
      heading,
      languageSelector,
      listeners,
      localStorage,
      localizedDate,
      card,
      cardTitle,
      cardSummary,
      cardDate,
      cardAuthor,
      navigatedTo,
      notice,
    };
  }

  for (const language of ["ko", "en", "ja"]) {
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

  page.languageSelector.value = "ja";
  page.listeners.change();
  assert.equal(page.document.documentElement.lang, "ja-JP");
  assert.equal(page.localStorage.getItem("mbti-match-language"), "ja");

  const restoredPage = await loadEditorialPage(
    page.localStorage.getItem("mbti-match-language"),
  );
  assert.equal(restoredPage.languageSelector.value, "ja");
  assert.equal(restoredPage.document.documentElement.dir, "ltr");
  assert.equal(restoredPage.heading.textContent, localeData.messages.ja.calculator);

  for (const removedLanguage of ["ar", "de", "zh-CN", "pt-BR"]) {
    const fallbackPage = await loadEditorialPage(removedLanguage);
    assert.equal(fallbackPage.languageSelector.value, "ko");
    assert.equal(fallbackPage.document.documentElement.lang, "ko-KR");
    assert.equal(fallbackPage.heading.textContent, localeData.messages.ko.calculator);
  }

  const translatedArticle = await loadEditorialPage("en", true, {
    hreflang: "en",
    href: "https://mbtimatchtest.com/en/blog/relationship-conversation-start/",
  });
  assert.equal(
    translatedArticle.navigatedTo,
    "https://mbtimatchtest.com/en/blog/relationship-conversation-start/",
  );
  assert.equal(
    translatedArticle.localStorage.getItem("mbti-match-language"),
    "en",
  );

  const translatedCard = await loadEditorialPage("ja", true, null, {
    url: "/ja/blog/relationship-conversation-start/",
    title: "日本語のタイトル",
    summary: "日本語の概要",
    date: "2026-10-25",
  });
  assert.equal(translatedCard.card.href, "/ja/blog/relationship-conversation-start/");
  assert.equal(translatedCard.cardTitle.textContent, "日本語のタイトル");
  assert.equal(translatedCard.cardSummary.textContent, "日本語の概要");
  assert.equal(translatedCard.cardTitle.lang, "ja");

  const homepage = await loadEditorialPage("en", false);
  assert.equal(homepage.document.documentElement.lang, "en-US");
  assert.equal(homepage.heading.textContent, "Editor's picks");
});

test("every published translation matches its Korean source version and is reviewed", () => {
  const dir = path.join(root, "src/content/articles");
  const frontMatter = (file) => {
    const text = readFileSync(path.join(dir, file), "utf8");
    return Object.fromEntries(
      Array.from(text.split(/^---\r?\n/m)[1].matchAll(/^([A-Za-z]+): (.*?)\r?$/gm), (m) => [
        m[1],
        m[2].replace(/^"|"$/g, ""),
      ]),
    );
  };
  const articles = readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({ file, ...frontMatter(file) }));
  const sources = new Map(
    articles.filter((a) => a.language === "ko").map((a) => [a.articleId, a]),
  );

  assert.deepEqual(
    [...new Set(articles.map((a) => a.language))].sort(),
    ["en", "ja", "ko"],
  );
  for (const article of articles.filter((a) => a.language !== "ko")) {
    const source = sources.get(article.articleId);
    assert.ok(source, `${article.file} has no Korean source`);
    if (article.status === "published") {
      assert.equal(article.translationStatus, "reviewed", article.file);
      assert.equal(article.sourceVersion, source.contentVersion, article.file);
    }
  }
});

test("every published article is available in all supported languages", () => {
  const dir = path.join(root, "src/content/articles");
  const articles = readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => ({
      file,
      text: readFileSync(path.join(dir, file), "utf8"),
    }))
    .map(({ file, text }) => ({
      file,
      articleId: text.match(/^articleId:\s*(.+)$/m)?.[1].trim(),
      language: text.match(/^language:\s*(.+)$/m)?.[1].trim(),
      status: text.match(/^status:\s*(.+)$/m)?.[1].trim(),
    }));
  const publishedIds = new Set(
    articles
      .filter((article) => article.status === "published")
      .map((article) => article.articleId),
  );

  for (const articleId of publishedIds) {
    for (const language of Object.keys(editorialLocales.languages)) {
      assert.ok(
        articles.some(
          (article) =>
            article.articleId === articleId &&
            article.language === language &&
            article.status === "published",
        ),
        `${articleId} is missing a published ${language} translation`,
      );
    }
  }
});

test("removed languages are gone from the output and permanently redirected", () => {
  const entries = readdirSync(output);
  for (const language of ["ar", "de", "es", "fr", "hi", "id", "it", "nl", "pl", "pt-BR", "ru", "tr", "vi", "zh-CN", "zh-TW"]) {
    assert.ok(!entries.includes(language), `${language} output must be removed`);
  }

  const redirects = new Map(
    readOutput("_redirects")
      .split("\n")
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        const [from, to, status] = line.split(" ");
        assert.equal(status, "301", line);
        return [from, to];
      }),
  );
  const slugs = readdirSync(path.join(root, "src/content/articles"))
    .filter((file) => file.endsWith(".en.md"))
    .map((file) => file.replace(/\.en\.md$/, ""))
    .filter((slug) => slug !== "relationship-conversation-start-en-draft");

  for (const language of ["ar", "de", "es", "fr", "hi", "id", "it", "nl", "pl", "pt-BR", "ru", "tr", "vi", "zh-CN", "zh-TW"]) {
    for (const slug of slugs) {
      for (const from of [`/${language}/blog/${slug}/`, `/${language}/blog/${slug}`]) {
        const to = redirects.get(from);
        assert.ok(to, `missing redirect for ${from}`);
        assert.notEqual(to, "/", `${from} must not redirect to the homepage`);
        assert.ok(
          existsSync(path.join(output, to, "index.html")),
          `${from} redirects to missing page ${to}`,
        );
      }
    }
  }
  for (const [from, to] of redirects) {
    assert.ok(!redirects.has(to), `redirect chain ${from} -> ${to}`);
  }
});

test("hreflang alternates only point at published pages that exist", () => {
  for (const file of findHtmlFiles()) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/mbtimatchtest\.com([^"]+)">/g)) {
      assert.ok(
        ["ko", "en", "ja", "x-default"].includes(match[1]),
        `${file}: unexpected hreflang ${match[1]}`,
      );
      assert.ok(
        existsSync(path.join(output, match[2], "index.html")),
        `${file}: hreflang target ${match[2]} is not built`,
      );
    }
  }
});

test("static pages expose every Korean text node through the en/ja UI dictionary", () => {
  const pages = [
    "about/index.html",
    "methodology/index.html",
    "contact/index.html",
    "privacy-policy/index.html",
    "terms/index.html",
  ];

  for (const page of pages) {
    const html = readOutput(page);
    const article = html.match(/<article[\s\S]*<\/article>/)?.[0];
    assert.ok(article, `${page} has no article`);

    const titleKey = html.match(/data-page-title-key="([^"]+)"/)?.[1];
    const descriptionKey = html.match(/data-page-description-key="([^"]+)"/)?.[1];
    assert.ok(titleKey && descriptionKey, `${page} needs localized title and description keys`);

    const keys = new Set([titleKey, descriptionKey]);
    for (const match of article.matchAll(/<(h1|h2|p|li|strong|span|a)\b([^>]*)>([^<]*[가-힣][^<]*)<\/\1>/g)) {
      if (/data-operator=/.test(match[2])) continue; // verified operator name/email are proper nouns
      const key = match[2].match(/data-i18n="([^"]+)"/)?.[1];
      assert.ok(key, `${page}: Korean text is not translatable: ${match[3].slice(0, 40)}`);
      keys.add(key);
    }

    for (const language of ["en", "ja"]) {
      for (const key of keys) {
        const message = editorialLocales.messages[language][key];
        assert.equal(typeof message, "string", `${page}: missing ${language}.${key}`);
        assert.doesNotMatch(message, /[가-힣]/, `${page}: Korean text in ${language}.${key}`);
        if (!(language === "en" && key === titleKey)) {
        assert.notEqual(message, editorialLocales.messages.ko[key], `${page}: ${language}.${key} is untranslated`);
        }
      }
    }
  }
});

test("homepage links with Korean text are translatable", () => {
  const homepage = readOutput("index.html");
  for (const href of ["/blog/", "/methodology/", "/privacy-policy/", "/terms/"]) {
    for (const match of homepage.matchAll(new RegExp(`<a [^>]*href="${href}"[^>]*>[\\s\\S]*?</a>`, "g"))) {
      assert.match(match[0], /data-editorial-i18n="[^"]+"/, `${href} link is not translatable: ${match[0]}`);
    }
  }
  for (const language of ["en", "ja"]) {
    assert.ok(editorialLocales.messages[language].homeMethodologyLink);
  }
});
