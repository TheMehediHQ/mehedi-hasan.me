export const prerender = false;

import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { fetchDevToArticles } from '../lib/devto';

export async function GET(context) {
	const { articles } = await fetchDevToArticles();

	return rss({
		title: SITE_TITLE,
		description: `${SITE_DESCRIPTION} Synced from DEV.to.`,
		site: context.site,
		items: articles.map((article) => ({
			title: article.title,
			description: article.description,
			pubDate: article.publishedAt,
			link: article.url,
		})),
	});
}
