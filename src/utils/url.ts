export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	if (!path.startsWith('/')) return path;
	if (base && (path === base || path.startsWith(`${base}/`))) return path;
	return `${base}${path}`;
}
