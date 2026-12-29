module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("admin");
  // GitHub Pages custom domain (hawtylogistics.com) — must ship in _site.
  eleventyConfig.addPassthroughCopy({ CNAME: "CNAME" });

  // "One. Two. Three." -> ["One.", "Two.", "Three."] so each sentence of a
  // headline can sit on its own line.
  eleventyConfig.addFilter("sentences", (text) =>
    String(text || "").split(/(?<=[.!?])\s+/).filter(Boolean)
  );

  // Visible homepage sections, each tagged with a theme that alternates
  // dark/light. "Band" sections (e.g. the credentials strip) have their own
  // fixed look and don't count toward the alternation.
  const BAND_TYPES = ["credentials"];
  eleventyConfig.addFilter("themedSections", (sections) => {
    let i = 0;
    return (sections || [])
      .filter((s) => s.visible)
      .map((s) => {
        if (BAND_TYPES.includes(s.type)) return { ...s, theme: "band" };
        return { ...s, theme: i++ % 2 === 0 ? "dark" : "light" };
      });
  });

  // Public FMCSA SAFER company snapshot for a USDOT number.
  eleventyConfig.addFilter("saferUrl", (dot) =>
    "https://safer.fmcsa.dot.gov/query.asp?searchtype=ANY&query_type=queryCarrierSnapshot&query_param=USDOT&query_string=" +
    encodeURIComponent(String(dot || "").replace(/\D/g, ""))
  );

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
