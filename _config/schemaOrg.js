import { HtmlBasePlugin } from "@11ty/eleventy";

const constructID = (relative_url, base, fragment) => {
		if (fragment === undefined) { console.log(" ...", relative_url, base, fragment) }
		console.log("...", relative_url, base, fragment)
		try {
			console.log("... ..", typeof(relative_url), typeof(base), typeof(fragment))
			const u = HtmlBasePlugin.applyBaseToUrl(fragment, base, {
				// pathPrefix: eleventyConfig.pathPrefix || "",
				pageUrl: relative_url
			});
			console.log("========", u);
			return u;
		} catch (e) {
			console.log("constructID error: ", e);
			throw e;
		}
	};
	
export { constructID };