module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("admin");

  // "(903) 555-0123" -> "+19035550123" for tel: links. Falls back to a
  // placeholder until a real number is set in site.json.
  eleventyConfig.addFilter("telHref", (phone) => {
    const digits = String(phone || "").replace(/\D/g, "");
    if (!digits) return "+10000000000";
    return "+" + (digits.length === 10 ? "1" + digits : digits);
  });

  eleventyConfig.addCollection("pages", (collectionApi) =>
    collectionApi.getFilteredByGlob("src/pages/*.md").sort((a, b) => {
      const aOrder = a.data.order ?? 0;
      const bOrder = b.data.order ?? 0;
      return aOrder - bOrder;
    })
  );

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
  };
};
