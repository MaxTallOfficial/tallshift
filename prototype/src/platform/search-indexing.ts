/**
 * BETA-14: the staging site stays out of search results. Only an explicit `SEARCH_INDEXING=off` in a Wrangler
 * config turns indexing off, so production — which does not set the variable — is never affected by its absence.
 */
export const searchIndexingOff = (value: string | undefined) => value === 'off';
export const noindexHeader = 'noindex, nofollow';
/** Body for /robots.txt when indexing is off; null keeps the previous 404 (Cloudflare's managed robots.txt answers). */
export const blockingRobotsTxt = (value: string | undefined) => searchIndexingOff(value) ? 'User-agent: *\nDisallow: /\n' : null;
