export default function (eleventyConfig) {
    eleventyConfig.setInputDirectory('src');
    eleventyConfig.setOutputDirectory('public');

    // Copy assets
    eleventyConfig.addPassthroughCopy("./src/assets/");

    // Returns headernav items, sorted by order
	eleventyConfig.addCollection('headernav', (collection) => {
        return collection
            .getFilteredByTags("headernav")
			.sort((a, b) => (Number(a.data.order) > Number(b.data.order) ? 1 : -1));
	});
}