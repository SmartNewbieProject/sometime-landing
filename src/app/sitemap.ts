import type { MetadataRoute } from "next";
import { allCanonicalMbtiPairSlugs, MBTI_TYPES } from "./_lib/mbti-compatibility";
import { getCardNewsLifecycle } from "./_lib/public-content-lifecycle";
import {
  getAllBlogArticles,
  getAllCardNews,
  SITE_URL,
} from "./_lib/public-content";
import { getListedUniversities } from "./_lib/university-listing";
import {
  getStaticSitemapLastmod,
  isOperationalNoticeTitle,
  isSitemapBlogSlug,
  maxLastmod,
  resolveContentLastmod,
} from "./_lib/sitemap-helpers";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, cardNews, listedUniversities] = await Promise.all([
    getAllBlogArticles(),
    getAllCardNews(),
    getListedUniversities(),
  ]);

  const sitemapArticles = articles.filter((article) => isSitemapBlogSlug(article.slug));

  const latestBlogLastmod =
    maxLastmod(
      getStaticSitemapLastmod("/blog"),
      ...sitemapArticles.map((article) =>
        resolveContentLastmod({
          updatedAt: article.updatedAt,
          publishedAt: article.publishedAt,
          fallback: getStaticSitemapLastmod("/blog"),
        }),
      ),
    ) ?? getStaticSitemapLastmod("/blog");

  const latestCardNewsLastmod =
    maxLastmod(
      getStaticSitemapLastmod("/card-news"),
      ...cardNews.map((item) =>
        resolveContentLastmod({
          updatedAt: item.updatedAt,
          publishedAt: item.publishedAt,
          fallback: getStaticSitemapLastmod("/card-news"),
        }),
      ),
    ) ?? getStaticSitemapLastmod("/card-news");

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: getStaticSitemapLastmod("/"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogLastmod,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/card-news`,
      lastModified: latestCardNewsLastmod,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/stories`,
      lastModified: getStaticSitemapLastmod("/stories"),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: getStaticSitemapLastmod("/faq"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/safety`,
      lastModified: getStaticSitemapLastmod("/safety"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/verification`,
      lastModified: getStaticSitemapLastmod("/verification"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy/easy`,
      lastModified: getStaticSitemapLastmod("/privacy/easy"),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/community-guidelines`,
      lastModified: getStaticSitemapLastmod("/community-guidelines"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/press`,
      lastModified: getStaticSitemapLastmod("/press"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${SITE_URL}/dating-app-ranking`,
      lastModified: getStaticSitemapLastmod("/dating-app-ranking"),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/dating-app-ranking/all`,
      lastModified: getStaticSitemapLastmod("/dating-app-ranking/all"),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/rotation`,
      lastModified: getStaticSitemapLastmod("/rotation"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/sajuniv`,
      lastModified: getStaticSitemapLastmod("/sajuniv"),
      changeFrequency: "weekly",
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/dating-lab`,
      lastModified: getStaticSitemapLastmod("/dating-lab"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/dating-lab/reply-gap-check`,
      lastModified: getStaticSitemapLastmod("/dating-lab/reply-gap-check"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/mbti-compatibility`,
      lastModified: getStaticSitemapLastmod("/mbti-compatibility"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ja`,
      lastModified: getStaticSitemapLastmod("/ja"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/ja/korean-language-exchange`,
      lastModified: getStaticSitemapLastmod("/ja/korean-language-exchange"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/ja/safety`,
      lastModified: getStaticSitemapLastmod("/ja/safety"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/college-meeting`,
      lastModified: getStaticSitemapLastmod("/college-meeting"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/korea-japan-matching`,
      lastModified: getStaticSitemapLastmod("/korea-japan-matching"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/block-acquaintances`,
      lastModified: getStaticSitemapLastmod("/block-acquaintances"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/reviews`,
      lastModified: getStaticSitemapLastmod("/reviews"),
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: getStaticSitemapLastmod("/about"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/smartnewb`,
      lastModified: getStaticSitemapLastmod("/smartnewb"),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/download`,
      lastModified: getStaticSitemapLastmod("/download"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/university`,
      lastModified: getStaticSitemapLastmod("/university"),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  const blogEntries: MetadataRoute.Sitemap = sitemapArticles.map((article) => ({
      url: `${SITE_URL}/blog/${encodeURIComponent(article.slug)}`,
      lastModified: resolveContentLastmod({
        updatedAt: article.updatedAt,
        publishedAt: article.publishedAt,
        fallback: getStaticSitemapLastmod("/blog"),
      }),
      changeFrequency: "weekly" as const,
      priority: 0.75,
    }));

  const cardNewsEntries: MetadataRoute.Sitemap = cardNews
    .filter((item) => {
      if (!item.id) return false;
      const lifecycle = getCardNewsLifecycle(item.id);
      if (lifecycle.canonicalId || lifecycle.canonicalPath || lifecycle.intent !== "editorial") return false;
      return !isOperationalNoticeTitle(item.title);
    })
    .map((item) => ({
      url: `${SITE_URL}/card-news/${item.id}`,
      lastModified: resolveContentLastmod({
        updatedAt: item.updatedAt,
        publishedAt: item.publishedAt,
        fallback: getStaticSitemapLastmod("/card-news"),
      }),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }));

  const universityEntries: MetadataRoute.Sitemap = listedUniversities.map((university) => ({
    url: `${SITE_URL}/university/${encodeURIComponent(university.code)}`,
    lastModified: getStaticSitemapLastmod("/university"),
    changeFrequency: "weekly" as const,
    priority: 0.65,
  }));

  const mbtiTypeEntries: MetadataRoute.Sitemap = MBTI_TYPES.map((type) => ({
    url: `${SITE_URL}/mbti-compatibility/${type.toLowerCase()}`,
    lastModified: getStaticSitemapLastmod("/mbti-compatibility"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const mbtiPairEntries: MetadataRoute.Sitemap = allCanonicalMbtiPairSlugs().map((slug) => ({
    url: `${SITE_URL}/mbti-compatibility/${slug}`,
    lastModified: getStaticSitemapLastmod("/mbti-compatibility"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...mbtiTypeEntries,
    ...mbtiPairEntries,
    ...blogEntries,
    ...cardNewsEntries,
    ...universityEntries,
  ];
}
