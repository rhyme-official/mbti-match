const editorialLocales = require("./src/_data/editorial");

const supportedCategories = new Set([
  "types",
  "love-compatibility",
  "relationships",
  "mbti-guide",
]);

const getArticles = (collectionApi) =>
  collectionApi.getFilteredByGlob("src/content/articles/*.md");

const sortByDate = (articles) =>
  articles.sort((a, b) => new Date(b.data.date) - new Date(a.data.date));

const isValidLanguageTag = (language) => {
  if (typeof language !== "string") {
    return false;
  }
  try {
    return Intl.getCanonicalLocales(language).length === 1;
  } catch {
    return false;
  }
};

const textDirection = (language) => {
  const primaryLanguage = String(language || "ko").toLowerCase().split("-")[0];
  return ["ar", "ckb", "dv", "fa", "he", "ur", "ps", "sd", "ug", "yi"].includes(
    primaryLanguage,
  )
    ? "rtl"
    : "ltr";
};

module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData(
    "supportedLanguages",
    Object.keys(editorialLocales.languages),
  );

  eleventyConfig.addPassthroughCopy({
    "script.js": "script.js",
    "style.css": "style.css",
    "ads.txt": "ads.txt",
    "robots.txt": "robots.txt",
    "src/assets": "assets",
  });

  eleventyConfig.addCollection("publishedArticles", (collectionApi) => {
    const allArticles = getArticles(collectionApi);
    const articles = allArticles.filter(
      (article) => article.data.status === "published",
    );
    const seenTranslations = new Set();
    const seenSlugs = new Set();

    for (const article of allArticles) {
      const {
        articleId,
        language,
        slug,
        title,
        description,
        summary,
        category,
        date,
        status,
        author,
        image,
        imageAlt,
      } = article.data;
      const key = `${articleId}:${language}`;
      const slugKey = `${language}:${slug}`;

      if (
        !["draft", "published"].includes(status) ||
        !articleId ||
        !slug ||
        !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
        !title ||
        !description ||
        !summary ||
        !supportedCategories.has(category) ||
        !date ||
        Number.isNaN(new Date(date).valueOf()) ||
        !author ||
        (image && !imageAlt) ||
        !isValidLanguageTag(language)
      ) {
        throw new Error(
          `Article is missing required metadata or has an unsupported status, language, or category: ${article.inputPath}`,
        );
      }

      if (status !== "published") {
        continue;
      }

      if (seenTranslations.has(key)) {
        throw new Error(`Duplicate published article translation: ${key}`);
      }
      if (seenSlugs.has(slugKey)) {
        throw new Error(`Duplicate published article URL: ${slugKey}`);
      }
      seenTranslations.add(key);
      seenSlugs.add(slugKey);
    }

    return sortByDate(articles);
  });

  eleventyConfig.addCollection("koreanArticles", (collectionApi) =>
    sortByDate(
      getArticles(collectionApi).filter(
        (article) =>
          article.data.status === "published" &&
          article.data.language === "ko",
      ),
    ),
  );

  eleventyConfig.addCollection("featuredArticles", (collectionApi) =>
    getArticles(collectionApi)
      .filter(
        (article) =>
          article.data.status === "published" &&
          article.data.language === "ko" &&
          article.data.featured === true,
      )
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date)),
  );

  eleventyConfig.addCollection("latestArticles", (collectionApi) =>
    getArticles(collectionApi)
      .filter(
        (article) =>
          article.data.status === "published" &&
          article.data.language === "ko",
      )
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date))
      .slice(0, 3),
  );

  eleventyConfig.addFilter("articlesByCategory", (articles, category) =>
    articles.filter((article) => article.data.category === category),
  );

  eleventyConfig.addFilter(
    "articlesByIds",
    (articles, ids, currentId, language) =>
    articles.filter(
      (article) =>
        article.data.articleId !== currentId &&
        article.data.language === language &&
        Array.isArray(ids) &&
        ids.includes(article.data.articleId),
    ),
  );

  eleventyConfig.addFilter("translationsFor", (articles, articleId) =>
    articles.filter((article) => article.data.articleId === articleId),
  );

  eleventyConfig.addFilter("articleTranslation", (articles, articleId, language) =>
    articles.find(
      (article) =>
        article.data.articleId === articleId &&
        article.data.language === language,
    ),
  );

  eleventyConfig.addFilter("categoryBySlug", (categories, slug) =>
    categories.find((category) => category.slug === slug),
  );

  eleventyConfig.addFilter("textDirection", textDirection);

  eleventyConfig.addFilter("formatDate", (value, locale = "ko-KR") => {
    const date = new Date(`${value}T00:00:00Z`);
    if (Number.isNaN(date.valueOf())) {
      throw new Error(`Invalid article date: ${value}`);
    }
    return new Intl.DateTimeFormat(locale, {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(date);
  });

  eleventyConfig.addFilter("readingTime", (html) => {
    const plainText = String(html)
      .replace(/<[^>]*>/g, " ")
      .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, " ")
      .trim();
    return Math.max(1, Math.ceil(plainText.length / 500));
  });

  return {
    dir: {
      input: ".",
      includes: "src/_includes",
      data: "src/_data",
      output: "dist",
    },
    templateFormats: ["html", "md", "njk", "11ty.js"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    passthroughFileCopy: true,
  };
};
