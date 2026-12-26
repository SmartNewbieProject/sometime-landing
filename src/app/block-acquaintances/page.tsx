import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "../_components/public-content/ContentShell";
import { InfoPageBody } from "../_components/public-content/InfoPageBody";
import { JsonLd } from "../_components/public-content/JsonLd";
import { PublicProofStrip } from "../_components/public-content/PublicProofStrip";
import {
  READING_BODY,
  READING_H2,
  READING_LINK,
} from "../_components/public-content/reading-styles";
import { isOtherAppPath } from "../_lib/other-app-paths";
import {
  BLOCK_ACQUAINTANCES_FAQS as FAQS,
  BLOCK_ACQUAINTANCES_PAGE as PAGE,
  BLOCK_COMPETITOR_AS_OF,
  BLOCK_COMPETITOR_ROWS,
} from "../_lib/public-info-pages";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/block-acquaintances";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE.metaTitle,
  description: PAGE.description,
  path: PATH,
  keywords: PAGE.keywords,
});

export default function BlockAcquaintancesPage() {
  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${absoluteUrl(PATH)}#webpage`,
            name: PAGE.metaTitle,
            description: PAGE.description,
            url: absoluteUrl(PATH),
            dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
            inLanguage: "ko-KR",
            isPartOf: websiteRef(),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: PAGE.breadcrumbLabel, path: PATH },
          ]),
        ]}
      />
      <InfoPageBody
        badge={PAGE.badge}
        title={PAGE.title}
        answer={PAGE.answer}
        beforeSections={
          <section aria-labelledby="block-comparison">
            <h2 id="block-comparison" className={`mb-3 ${READING_H2}`}>
              지인 차단 소개팅 앱 7곳 비교표 ({BLOCK_COMPETITOR_AS_OF} 기준)
            </h2>
            <p className={`mb-4 ${READING_BODY}`}>
              지인 차단 소개팅 앱을 고를 때는 주소록 연락처 차단뿐 아니라 같은 학교·학과나
              회사 동료 단위 제외, 사진 노출 보호 기능까지 함께 비교하는 것이 좋아요.
            </p>
            <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
              표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
            </p>
            <div
              className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
              role="region"
              aria-label="지인 차단 소개팅 앱 7곳 비교표 — 좌우 스크롤"
              tabIndex={0}
            >
              <table className="w-full min-w-[760px] border-collapse text-left text-[14.5px] leading-6">
                <caption className="sr-only">
                  {BLOCK_COMPETITOR_AS_OF} 한국 App Store·Google Play 공식 설명 및 썸타임 앱
                  실제 기능 기준 비교표
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-[#191F28]">
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      앱 이름
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      연락처 지인 차단
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      학교·직장 단위 제외
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      사진 노출 보호
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      주요 대상
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      상세 비교
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] text-[#333D4B]">
                  {BLOCK_COMPETITOR_ROWS.map((row) => {
                    const isSometime = row.app.startsWith("썸타임");
                    return (
                      <tr
                        key={row.app}
                        className={isSometime ? "bg-[#F8F9FA]" : "bg-white"}
                      >
                        <th
                          scope="row"
                          className="px-4 py-3.5 font-bold whitespace-nowrap text-[#191F28]"
                        >
                          {row.app}
                        </th>
                        <td className="px-4 py-3.5 text-[#191F28]">{row.contactBlock}</td>
                        <td
                          className={
                            isSometime
                              ? "px-4 py-3.5 font-semibold text-[#191F28]"
                              : "px-4 py-3.5 text-[#4E5968]"
                          }
                        >
                          {row.groupExclude}
                        </td>
                        <td className="px-4 py-3.5 text-[#4E5968]">{row.photoProtection}</td>
                        <td className="px-4 py-3.5 text-[#4E5968]">{row.audience}</td>
                        <td className="px-4 py-3.5 whitespace-nowrap">
                          {isOtherAppPath(row.detailHref) ? (
                            <a href={row.detailHref} className={READING_LINK}>
                              {row.detailLabel}
                            </a>
                          ) : (
                            <Link href={row.detailHref} className={READING_LINK}>
                              {row.detailLabel}
                            </Link>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[13px] leading-5 text-[#6B7684]">
              {BLOCK_COMPETITOR_AS_OF} 한국 App Store·Google Play 공식 설명 및 썸타임 앱 실제
              기능 기준이에요. 썸타임 운영사 스마트뉴비가 정리했으며, 각 앱의 세부 정책은
              업데이트에 따라 달라질 수 있어요.
            </p>
          </section>
        }
        sections={PAGE.sections}
        afterSections={
          <>
            <PublicProofStrip headingId="block-real-proof" embedded />
            <section aria-labelledby="block-faq">
              <h2 id="block-faq" className={`mb-6 ${READING_H2}`}>
                자주 묻는 질문
              </h2>
              <dl className="space-y-6">
                {FAQS.map((faq) => (
                  <div key={faq.question} className="border-b border-[#E5E8EB] pb-6">
                    <dt className="text-lg font-bold text-[#191F28]">{faq.question}</dt>
                    <dd className={`mt-2 ${READING_BODY}`}>{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </>
        }
        links={PAGE.links}
        breadcrumbLabel={PAGE.breadcrumbLabel}
        storeCtaSurface="landing_public_guide"
        showMobileSticky
      />
    </ContentShell>
  );
}
