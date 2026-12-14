import { getCollection } from 'astro:content';

/** Blog posts, newest first. Drafts are only included while running `npm run dev`. */
export async function getPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Projects, featured ones first, then newest first. */
export async function getProjects() {
	const projects = await getCollection('projects');
	return projects.sort(
		(a, b) =>
			Number(b.data.featured) - Number(a.data.featured) ||
			b.data.date.valueOf() - a.data.date.valueOf(),
	);
}
