import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All posts, newest first */
export async function getSortedPosts(): Promise<Post[]> {
	const posts = await getCollection('blog');
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Posts grouped by publication year, newest year first */
export function groupPostsByYear(posts: Post[]): { year: number; posts: Post[] }[] {
	const map = new Map<number, Post[]>();
	for (const post of posts) {
		const year = post.data.pubDate.getFullYear();
		map.set(year, [...(map.get(year) ?? []), post]);
	}
	return [...map.entries()]
		.sort(([a], [b]) => b - a)
		.map(([year, posts]) => ({ year, posts }));
}
