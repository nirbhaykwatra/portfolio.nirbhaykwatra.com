import { getCollection } from 'astro:content';

/** Newest first. Drafts show under `npm run dev` and are left out of the built site. */
export async function getProjects() {
	const projects = await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft);
	return projects.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const teamLabel = (size: number) => (size === 1 ? 'Solo' : `${size} people`);
