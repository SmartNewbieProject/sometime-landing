import { isSitemapBlogSlug } from "./sitemap-helpers";
import type { SometimeArticleListItem } from "./public-content";

/**
 * 글 끝 "이어서 읽기" 후보. 첫 만남 관련 글은 질문 목록을 먼저, 나머지는 같은 분류와 최신 글로 채운다.
 * 현재 글과 본문에서 이미 연결한 글, 사이트맵에 올리지 않는 글(naver- 미러·jp-), 발행일 없는 글은 뺀다.
 */
export function pickRelatedArticles(
  articles: SometimeArticleListItem[],
  current: Pick<SometimeArticleListItem, "slug" | "category"> & { content?: string },
  limit = 3,
): SometimeArticleListItem[] {
  const newestFirst = articles
    .filter((a) => a.slug !== current.slug && isSitemapBlogSlug(a.slug) && a.publishedAt)
    .filter((a) => !current.content?.includes(`/blog/${encodeURIComponent(a.slug)})`))
    .sort((a, b) => Date.parse(b.publishedAt as string) - Date.parse(a.publishedAt as string));
  const sameCategory = newestFirst.filter((a) => a.category === current.category);
  const others = newestFirst.filter((a) => a.category !== current.category);
  const ranked = [...sameCategory, ...others];
  if (current.slug === "first-date-conversation") {
    const index = ranked.findIndex((a) => a.slug === "sogaeting-question-list");
    if (index > 0) ranked.unshift(...ranked.splice(index, 1));
  }
  return ranked.slice(0, limit);
}
