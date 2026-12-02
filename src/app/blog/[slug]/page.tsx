import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentShell } from "../../_components/public-content/ContentShell";
import { MarkdownBody } from "../../_components/public-content/MarkdownBody";
import { JsonLd } from "../../_components/public-content/JsonLd";
import { ContentBreadcrumb } from "../../_components/public-content/ContentBreadcrumb";
import { ContentBanner } from "../../_components/public-content/ContentBanner";
import { ArticleHeader } from "../../_components/public-content/ArticleHeader";
import { ContextualStoreCta } from "../../_components/public-content/ContextualStoreCta";
import { RelatedArticles } from "../../_components/public-content/RelatedArticles";
import { ReadingProgress } from "../../_components/public-content/ReadingProgress";
import {
  formatDate,
  getAllBlogArticles,
  getBlogArticle,
  pickBlogBannerImage,
  textExcerpt,
} from "../../_lib/public-content";
import { faqPageJsonLd, splitContentAndFaq } from "../../_lib/faq";
import { contentSummary, detailEndAction } from "../../_lib/content-presentation";
import { recoverNaverTables } from "../../_lib/naver-table-recovery";
import { readingMinutes } from "../../_lib/reading-time";
import { pickRelatedArticles } from "../../_lib/related-articles";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "../../_lib/seo";
import { getBannerAlt, getBannerDimensions } from "../../_lib/banner-a11y";

type PageProps = {
  params: Promise<{ slug: string }>;
};

// GSC 28d low-CTR metadata overrides aligned with top actual search queries.
const BLOG_SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "yeonpick-vs-sometime": {
    title: "연픽 후기 vs 썸타임 비교 2026 — 지인 차단·학교 인증 차이",
    description:
      "연픽 후기와 썸타임의 핵심 차이를 2026년 기준으로 비교했어요. 블라인드 캐릭터 시작, 연락처 지인 차단, 같은 학교 제외, 한일 매칭까지 한눈에 확인해 보세요.",
  },
  "gwating-guide": {
    title: "과팅 뜻·진행 순서·애프터 멘트 총정리 (3:3·4:4 가이드)",
    description:
      "처음 나가는 과팅 뜻부터 3:3·4:4 인원·장소 정하기, 어색함 푸는 게임·대화 주제, 끝난 뒤 과팅 애프터 멘트까지 대학생 기준으로 정리했어요.",
  },
  "blind-date-aepteo-guide": {
    title: "소개팅 애프터 신청 멘트·타이밍 총정리 (당일·다음날·거절)",
    description:
      "소개팅 애프터 신청 멘트와 당일 밤·다음 날 타이밍을 상황별로 정리했어요. 바로 보낼 수 있는 신청 문장부터 수락·거절 표현, 연락 없을 때 기준까지 확인하세요.",
  },
  "sogaeting-no-contact": {
    title: "소개팅 후 마음에 안 들 때 연락·연락 없음 대처 기준",
    description:
      "소개팅 후 마음에 안 들 때 거절 연락 방법부터 다음날 연락 없을 때 기다릴 기한, 거절 후 재연락 기준까지 상황별로 정리했어요.",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBlogArticle(decodeURIComponent(slug));
  if (!article) return { robots: { index: false, follow: false } };

  const override = BLOG_SEO_OVERRIDES[article.slug];
  const title = override?.title ?? article.seo?.metaTitle ?? article.title;
  const description =
    override?.description ??
    article.seo?.metaDescription ??
    textExcerpt(article.excerpt ?? article.content);
  const image = pickBlogBannerImage(article);
  const path = `/blog/${encodeURIComponent(article.slug)}`;

  return buildPageMetadata({
    title,
    description,
    path,
    image,
    imageAlt: getBannerAlt(article.title),
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    keywords: article.seo?.keywords,
    authors: article.author?.name ? [article.author.name] : ["썸타임 에디터"],
    section: article.category,
    noIndex: article.slug.startsWith("jp-"),
  });
}

// 이어서 읽기는 보조 영역이다. 목록을 못 불러와도 글 본문은 보여 주되 원인은 로그로 남긴다.
async function loadRelatedArticles(article: { slug: string; category: string }) {
  try {
    return pickRelatedArticles(await getAllBlogArticles(), article);
  } catch (error) {
    console.error(`Related articles failed to load for /blog/${article.slug}`, error);
    return [];
  }
}

export default async function BlogArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = await getBlogArticle(decodeURIComponent(slug));
  if (!article) notFound();

  const image = pickBlogBannerImage(article);
  const description = textExcerpt(article.excerpt ?? article.content);
  const path = `/blog/${encodeURIComponent(article.slug)}`;
  const content = recoverNaverTables(article.slug, article.content);
  const { faqs: inlineFaqs } = splitContentAndFaq(content);
  const summary = contentSummary(article.excerpt || article.subtitle, content);
  const publishedDate = formatDate(article.publishedAt);
  const endAction = detailEndAction("story", article.title);
  const related = await loadRelatedArticles(article);

  return (
    <ContentShell>
      <ReadingProgress />
      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description,
            path,
            image,
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authorName: article.author?.name,
            section: article.category,
            keywords: article.seo?.keywords,
          }),
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: "스토리", path: "/blog" },
            { name: article.title, path },
          ]),
          ...(inlineFaqs.length > 0 ? [faqPageJsonLd(inlineFaqs)] : []),
        ]}
      />

      <article className="mx-auto w-full max-w-[728px] px-6 pb-28 pt-10 sm:pb-20 sm:pt-16">
        <ContentBreadcrumb
          items={[
            { href: "/", label: "홈" },
            { href: "/blog", label: "스토리" },
            { label: article.title },
          ]}
        />

        <ArticleHeader
          category={article.category}
          title={article.title}
          subtitle={summary || undefined}
          authorName={article.author?.name ?? "썸타임 에디터"}
          publishedAt={article.publishedAt}
          publishedLabel={publishedDate}
          readingMinutes={readingMinutes(content)}
        />

        {!content.includes(image) ? <ContentBanner
          {...getBannerDimensions(article.thumbnail?.url === image ? article.thumbnail : article.coverImage?.url === image ? article.coverImage : null)}
          src={image}
          title={article.title}
          seed={article.id}
          alt={article.thumbnail?.url === image ? article.thumbnail.alt : article.coverImage?.url === image ? article.coverImage.alt : undefined}
        /> : null}

        <MarkdownBody content={content} />

        <ContextualStoreCta
          title={article.title}
          category={article.category}
          keywords={article.seo?.keywords}
          description={description}
          contentKey={`blog-${article.slug}`}
          showMobileSticky
        />

        <RelatedArticles articles={related} />

        <nav aria-label="이 글 다음으로" className="mt-8">
          <a href={endAction.href} className="inline-flex min-h-11 items-center font-semibold text-[#5B35B5] underline underline-offset-4">{endAction.label}</a>
        </nav>
      </article>
    </ContentShell>
  );
}
