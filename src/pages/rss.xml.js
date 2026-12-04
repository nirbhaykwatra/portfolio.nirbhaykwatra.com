import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { getProjects } from '../lib/projects';

export async function GET(context) {
	const projects = await getProjects();
	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: projects.map(({ id, data }) => ({
			title: data.title,
			description: data.tagline,
			pubDate: data.date,
			link: `/projects/${id}/`,
		})),
	});
}
