import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site?: URL }) {
  const articles = (await getCollection('articles')).sort((a, b) =>
    b.data.updatedAt.localeCompare(a.data.updatedAt)
  );

  return rss({
    title: `${SITE.brandName}｜2027机场推荐与网络技术百科`,
    description: SITE.homeDescription,
    site: context.site ?? SITE.domain,
    items: articles.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.updatedAt),
      link: `/articles/${post.id}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
