module.exports = {
  data: {
    permalink: "/assets/editorial-locales.json",
    eleventyExcludeFromCollections: true,
  },
  render(data) {
    return JSON.stringify(data.editorial).replace(/</g, "\\u003c");
  },
};