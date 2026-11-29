import {blockingRobotsTxt} from '../../src/platform/search-indexing.ts';
export const dynamic = 'force-dynamic';
/** Staging forbids crawling; production keeps answering 404 here, as before, so Cloudflare's managed robots.txt stays as is. */
export function GET() {
  const body = blockingRobotsTxt(process.env.SEARCH_INDEXING);
  const headers = {'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store'};
  return body ? new Response(body, {headers}) : new Response('Not found\n', {status: 404, headers});
}
