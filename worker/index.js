// Every request except /api/* is a static file from build/ and never reaches
// this code (see run_worker_first in wrangler.jsonc).
export default {
	async fetch(req, env) {
		const url = new URL(req.url);
		if (url.pathname === '/api/log' && req.method === 'POST') return log(req, url);
		return env.ASSETS.fetch(req);
	}
};

// Page views land in Workers Logs (observability), not a database.
function log(req, url) {
	console.log(
		JSON.stringify({
			t: new Date().toISOString(),
			ip: req.headers.get('cf-connecting-ip'),
			path: url.searchParams.get('p'),
			ref: req.headers.get('referer'),
			ua: req.headers.get('user-agent')
		})
	);
	return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
