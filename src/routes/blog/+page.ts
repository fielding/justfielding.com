import { getAllPosts } from '$lib/posts';

const description =
	'Writing by Fielding Johnston on software engineering, crypto wallet security, AI tooling and the projects behind justfielding.com.';

export async function load() {
	// `meta` makes the layout skip its homepage defaults for this page.
	return { posts: getAllPosts(), meta: { title: 'Blog | Fielding Johnston', description } };
}
