module.exports = {
  layout: "layouts/article.njk",
  eleventyComputed: {
    permalink: (data) => {
      if (data.status !== "published") {
        return false;
      }

      const prefix = data.language === "ko" ? "" : `/${data.language}`;
      return `${prefix}/blog/${data.slug}/index.html`;
    },
    eleventyExcludeFromCollections: (data) => data.status !== "published",
  },
};
