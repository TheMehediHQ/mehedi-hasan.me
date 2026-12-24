import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
	);
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => {
			const isBn = post.id.startsWith('bn/');
			const slug = post.id.replace(/^bn\//, '');
			return {
				...post.data,
				link: isBn ? `/bn/blog/${slug}/` : `/blog/${slug}/`,
			};
		}),
	});
}
