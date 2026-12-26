import type { Metadata } from "next";
import Link from "next/link";
import { isOtherAppPath } from "../_lib/other-app-paths";
import { ContentBreadcrumb } from "../_components/public-content/ContentBreadcrumb";
import { ContentShell } from "../_components/public-content/ContentShell";
import { JsonLd } from "../_components/public-content/JsonLd";
import { PageHeader } from "../_components/public-content/PageHeader";
import {
  READING_BODY,
  READING_H2,
  READING_LINK,
  READING_MUTED,
  READING_SHELL,
} from "../_components/public-content/reading-styles";
import { StoreInstallCta } from "../_components/public-content/StoreInstallCta";
import {
  buildReviewsAggregateRating,
  formatFoundPartnerLine,
  formatStoreRatingLine,
  formatStoreReviewMeta,
  getPublicReviewsPage,
  selectFeaturedStoreReviews,
} from "../_lib/public-reviews";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  softwareApplicationJsonLd,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/reviews";
const TITLE = "썸타임 후기 2026 | 20대·대학생 소개팅 앱 실제 평점과 사용 후기";
const DESCRIPTION =
  "2026년 20대·대학생 소개팅 앱 썸타임 실제 후기와 App Store·Google Play 공식 평점 요약. 학교 인증, 지인 차단, 실제 커플 후기와 이용 비용까지 가입 전에 확인해 보세요.";

// 서버 후기 목록은 하루에도 몇 번 바뀐다. 한 시간마다 다시 그리고, 실패하면 이전 페이지를 유지한다.
export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "썸타임 후기",
    "썸타임 어플 후기",
    "20대 소개팅 앱 추천 2026",
    "대학생 소개팅 앱 후기",
    "소개팅 앱 후기 추천 대학생",
    "대학생 소개팅앱 후기",
    "썸타임",
  ],
});

const REVIEWS_2026_CRITERIA_ROWS = [
  {
    criterion: "신원·소속 신뢰",
    sometimeFact: "휴대폰 본인확인 + 선택적 신뢰 배지(학생증·재학·졸업·직장 서류 인증)",
    whyInReviews: "익명 스와이프 앱 대비 또래 대학생·20대 중심 환경으로 자주 언급돼요.",
  },
  {
    criterion: "지인·캠퍼스 노출 방지",
    sometimeFact: "연락처 해시 지인 차단 + 같은 학교·같은 학과 분리 제외 + 캐릭터 시작 선택",
    whyInReviews: "같은 과·동기 마주침 부담을 줄이는 설정이 가입 결정 요인으로 꼽혀요.",
  },
  {
    criterion: "1:1 대화 응답 속도",
    sometimeFact: "1:1 채팅방 2,361개 기준 첫 답장 중앙값 11.7분 · 24시간 내 답장률 96.2%",
    whyInReviews: "매칭 후 대화가 실제로 이어지는지와 미응답 시 구슬 환급 구조가 주요 비교 기준이에요.",
  },
  {
    criterion: "만남 방식 선택",
    sometimeFact: "정기 1:1 매칭 + 시간·공개 장소를 먼저 정하는 1:1 약속 + 선택형 한일 매칭",
    whyInReviews: "부담 없이 대화로 시작하거나 바로 1:1 약속으로 이어 갈 수 있어요.",
  },
] as const;

const REVIEWS_FAQS = [
  {
    question: "2026년 20대·대학생 소개팅 앱을 고를 때 후기에서 어떤 점을 먼저 봐야 하나요?",
    answer:
      "실제 평점 수와 최근 후기 내용에서 ① 학교·직장 같은 소속 인증이 제대로 작동하는지, ② 연락처 차단 외에 같은 학교·학과 제외가 가능한지, ③ 매칭 후 첫 답장이 실제로 오는지와 유료 기능 사전 안내가 투명한지를 함께 확인하는 것이 좋아요.",
  },
  {
    question: "썸타임(Sometime)은 무료로도 이용할 수 있나요?",
    answer:
      "가입, 학교 인증, 정기 매칭 프로필 확인 등 기본 이용은 무료로 시작할 수 있어요. 추가 매칭이나 선택 기능에는 구슬을 사용하며, 필요한 조건과 구슬 수는 사용 전에 앱 화면에서 미리 안내해요.",
  },
  {
    question: "썸타임 실제 이용자 평점과 후기는 어디서 확인할 수 있나요?",
    answer:
      "App Store와 Google Play 공식 평점 요약, 썸타임에서 인연을 만난 커플 후기, 평점 4점 이상 대표 스토어 후기를 이 페이지에서 투명하게 확인할 수 있어요.",
  },
  {
    question: "썸타임 후기에서 많이 언급되는 장점은 무엇인가요?",
    answer:
      "학생증·재학·졸업·직장 서류 인증(선택적 신뢰 배지)과 프로필 심사를 거친 또래 20대·대학생 중심 환경, 같은 지역·인근 캠퍼스 매칭, 연락처 해시 기반 지인 차단과 같은 학교·학과 제외 기능이 자주 언급돼요.",
  },
] as const;

const RELATED_LINKS = [
  { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
  { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
  { label: "지인 차단·같은 학교 제외 7곳 비교", href: "/block-acquaintances" },
  { label: "대학생 과팅·미팅 vs 1:1 약속", href: "/college-meeting" },
  { label: "학교·직장 인증 방식", href: "/verification" },
  { label: "썸타임 안전 안내", href: "/safety" },
  { label: "자주 묻는 질문", href: "/faq" },
  { label: "앱 다운로드", href: "/download" },
];

export default async function ReviewsPage() {
  const { summary, coupleReviews, storeReviews } = await getPublicReviewsPage();
  const featuredStoreReviews = selectFeaturedStoreReviews(storeReviews);
  const aggregateRating = buildReviewsAggregateRating(summary);

  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${absoluteUrl(PATH)}#webpage`,
            name: TITLE,
            description: DESCRIPTION,
            url: absoluteUrl(PATH),
            dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
            inLanguage: "ko-KR",
            isPartOf: websiteRef(),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: REVIEWS_FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
          ...(aggregateRating ? [softwareApplicationJsonLd(aggregateRating)] : []),
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: "후기", path: PATH },
          ]),
        ]}
      />
      <div className={READING_SHELL}>
        <ContentBreadcrumb items={[{ href: "/", label: "홈" }, { label: "후기" }]} />

        <PageHeader
          eyebrow="REVIEWS · 2026 VERIFIED"
          title="20대·대학생 소개팅 앱 썸타임, 실제 사용 후기와 평점"
          lead={
            <div className="space-y-2">
              <p>{formatStoreRatingLine(summary)}</p>
              {summary.foundPartnerCount !== null && (
                <p>{formatFoundPartnerLine(summary.foundPartnerCount)}</p>
              )}
              <p>
                2026년 20대·대학생 소개팅 앱을 비교할 때 가장 많이 확인하는 인증 신뢰, 지인 차단,
                실제 만남 후기를 원문 그대로 정리했어요.
              </p>
            </div>
          }
        />

        <div className="space-y-14">
          <section aria-labelledby="reviews-2026-summary">
            <h2 id="reviews-2026-summary" className={`mb-3 ${READING_H2}`}>
              2026년 20대 소개팅 앱 선택 기준과 썸타임 핵심 지표
            </h2>
            <p className={`mb-4 ${READING_BODY}`}>
              단순한 별점 하나보다 가입 전 꼭 확인해야 할 4가지 기준별로 썸타임의 실제 기능과
              이용자 후기에서 자주 언급되는 포인트를 정리했어요.
            </p>
            <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
              표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
            </p>
            <div
              className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
              role="region"
              aria-label="2026 20대 소개팅 앱 선택 기준과 썸타임 핵심 지표 — 좌우 스크롤"
              tabIndex={0}
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-[14.5px] leading-6">
                <caption className="sr-only">
                  2026년 20대·대학생 소개팅 앱 선택 기준별 썸타임 실제 기능 및 후기 요약
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-[#191F28]">
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      비교 기준
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      썸타임 실제 기준
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      후기에서 확인되는 포인트
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] text-[#333D4B]">
                  {REVIEWS_2026_CRITERIA_ROWS.map((row) => (
                    <tr key={row.criterion} className="bg-white">
                      <th
                        scope="row"
                        className="px-4 py-3.5 font-bold whitespace-nowrap text-[#191F28]"
                      >
                        {row.criterion}
                      </th>
                      <td className="px-4 py-3.5 font-medium text-[#191F28]">{row.sometimeFact}</td>
                      <td className="px-4 py-3.5 text-[#4E5968]">{row.whyInReviews}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {coupleReviews.length > 0 && (
            <section aria-labelledby="couple-reviews">
              <h2 id="couple-reviews" className={`mb-5 ${READING_H2}`}>
                썸타임에서 만난 사람들
              </h2>
              <ul className="space-y-6">
                {coupleReviews.map((review) => (
                  <li key={review.id} className="border-l-2 border-[#E5E8EB] pl-5">
                    <blockquote className={READING_BODY}>{review.body}</blockquote>
                    <p className={`mt-2 text-[14px] ${READING_MUTED}`}>
                      {review.authorUniversity} · {review.partnerUniversity} 학생과 만났어요
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {summary.keywords.length > 0 && (
            <section aria-labelledby="review-keywords">
              <h2 id="review-keywords" className={`mb-5 ${READING_H2}`}>
                후기에서 많이 나온 말
              </h2>
              {summary.keywordBase > 0 && (
                <p className={`mb-4 text-[15px] ${READING_MUTED}`}>
                  후기 {summary.keywordBase}개를 읽고 주제별로 셌어요.
                </p>
              )}
              <ul className="divide-y divide-[#F2F4F6]">
                {summary.keywords.map((keyword) => (
                  <li key={keyword.key} className="flex items-center justify-between py-3">
                    <span className="text-[17px] font-semibold text-[#191F28]">{keyword.label}</span>
                    <span className={`text-[15px] ${READING_MUTED}`}>{keyword.count}개</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="store-reviews">
            <h2 id="store-reviews" className={`mb-2 ${READING_H2}`}>
              App Store·Google Play 후기
            </h2>
            <p className={`mb-6 text-[15px] ${READING_MUTED}`}>
              {/* 서버 대표 후기 풀은 평점 4점 이상만 고른다(solo-nestjs-api app-review-featuring.repository.ts). 고른 후기라는 사실을 밝힌다. */}
              평점 4점 이상 후기 가운데 운영팀이 고른 대표 후기예요. 글은 고치지 않았어요. 전체 평점은 맨 위 숫자를 봐 주세요.
            </p>
            <ul className="divide-y divide-[#F2F4F6]">
              {featuredStoreReviews.map((review) => (
                <li key={review.id} className="py-5">
                  {review.title && (
                    <h3 className="mb-1 text-[17px] font-bold text-[#191F28]">{review.title}</h3>
                  )}
                  <blockquote className="whitespace-pre-line text-[17px] leading-[1.75] text-[#2A2330]">
                    {review.body}
                  </blockquote>
                  <p className={`mt-2 text-[13px] ${READING_MUTED}`}>{formatStoreReviewMeta(review)}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="reviews-faq">
            <h2 id="reviews-faq" className={`mb-6 ${READING_H2}`}>
              후기에서 자주 묻는 이용·비용 안내
            </h2>
            <dl className="space-y-6">
              {REVIEWS_FAQS.map((faq) => (
                <div key={faq.question} className="border-b border-[#E5E8EB] pb-6">
                  <dt className="text-lg font-bold text-[#191F28]">{faq.question}</dt>
                  <dd className={`mt-2 ${READING_BODY}`}>{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div>
            <StoreInstallCta
              surface="landing_public_guide"
              heading="후기를 읽었다면, 직접 써 보세요"
              showMobileSticky
            />
          </div>

          <section className="border-t border-[#E5E8EB] pt-8">
            <h2 className="mb-3 text-[15px] font-bold text-[#4E5968]">가입 전에 같이 보면 좋은 안내</h2>
            <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
              {RELATED_LINKS.map((link) => {
                const Tag = isOtherAppPath(link.href) ? "a" : Link;
                return (
                  <li key={link.href}>
                    <Tag
                      href={link.href}
                      className={`inline-flex min-h-11 items-center py-2 text-[16px] leading-6 ${READING_LINK}`}
                    >
                      {link.label}
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      </div>
    </ContentShell>
  );
}
