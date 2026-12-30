import { getAllArticles } from '@/lib/server';
import { absoluteUrl } from '@/lib/schema';
import { SITE_NAME, SITE_URL } from '@/lib/constants';

export const dynamic = 'force-dynamic';
export const revalidate = 3600;

function escapeXml(input: unknown): string {
    return String(input ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

export async function GET() {
    const articles = await getAllArticles();

    const itemsXml = articles
        .map((article) => {
            const url = absoluteUrl(`/bai-viet/${article.slug}`);
            const pubDate = article.date ? new Date(article.date) : new Date();
            const rfcDate = isNaN(pubDate.getTime()) ? new Date().toUTCString() : pubDate.toUTCString();
            const title = escapeXml(article.title || 'Bài viết tiếng Trung');
            const desc = escapeXml(article.description || article.title || '');
            const author = escapeXml(article.author || 'Lê Nguyễn Hồng Yên');

            return `
    <item>
      <title>${title}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${rfcDate}</pubDate>
      <author>${author}</author>
      <description>${desc}</description>
    </item>`;
        })
        .join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${SITE_URL}</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml('Kinh nghiệm học tiếng Trung, trọn bộ New HSK 1, luyện thi HSK 1–3 và tiếng Trung công xưởng thực chiến.')}</description>
    <language>vi-VN</language>
    ${itemsXml}
  </channel>
</rss>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/rss+xml; charset=utf-8',
            'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
