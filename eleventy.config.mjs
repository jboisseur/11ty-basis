export default function (eleventyConfig) {
    eleventyConfig.setInputDirectory('src');
    eleventyConfig.setOutputDirectory('public');

    // Copy assets
    eleventyConfig.addPassthroughCopy("./src/assets/");
    eleventyConfig.addPassthroughCopy("./src/robots.txt");

    // Returns main nav items, sorted by order
	eleventyConfig.addCollection('mainnav', (collection) => {
        return collection
            .getFilteredByTags("mainnav")
			.sort((a, b) => (Number(a.data.order) > Number(b.data.order) ? 1 : -1));
	});
}