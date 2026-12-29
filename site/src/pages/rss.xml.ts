import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const escape = (s: string): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const site = import.meta.env.SITE.replace(/\/$/, '');
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const home = `${site}${base}/`;

  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

  const items = posts
    .map(
      (post) => `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${home}posts/${post.id}/</link>
      <guid isPermaLink="true">${home}posts/${post.id}/</guid>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
${post.data.summary ? `      <description>${escape(post.data.summary)}</description>\n` : ''}    </item>`,
    )
    .join('\n');

  const body = `<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0">
  <channel>
    <title>omabang</title>
    <link>${home}</link>
    <description>A lean Omarchy live ISO with an installer.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
