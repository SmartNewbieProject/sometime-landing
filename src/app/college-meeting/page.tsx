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
  COLLEGE_MEETING_AS_OF,
  COLLEGE_MEETING_COMPARISON_ROWS,
  COLLEGE_MEETING_FAQS as FAQS,
  COLLEGE_MEETING_PAGE as PAGE,
} from "../_lib/public-info-pages";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/college-meeting";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE.metaTitle,
  description: PAGE.description,
  path: PATH,
  keywords: PAGE.keywords,
});

export default function CollegeMeetingPage() {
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
          <section aria-labelledby="meeting-comparison">
            <h2 id="meeting-comparison" className={`mb-3 ${READING_H2}`}>
              2026 대학생 과팅·미팅 앱 비교표 ({COLLEGE_MEETING_AS_OF} 기준)
            </h2>
            <p className={`mb-4 ${READING_BODY}`}>
              여럿이 모이는 오픈 미팅을 원하는지, 친구를 모으지 않고 학교 인증된 상대와 1:1 약속으로
              만나고 싶은지에 따라 잘 맞는 앱이 달라져요.
            </p>
            <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
              표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
            </p>
            <div
              className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
              role="region"
              aria-label="2026 대학생 과팅·미팅 앱 비교표 — 좌우 스크롤"
              tabIndex={0}
            >
              <table className="w-full min-w-[760px] border-collapse text-left text-[14.5px] leading-6">
                <caption className="sr-only">
                  {COLLEGE_MEETING_AS_OF} 한국 App Store 공식 설명 및 썸타임 앱 실제 기능 기준
                  대학생 과팅·미팅 앱 비교표
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-[#191F28]">
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      서비스
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      만남 방식
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      인증·프로필
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      지인·노출 방지
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      추천 대상
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      상세 보기
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] text-[#333D4B]">
                  {COLLEGE_MEETING_COMPARISON_ROWS.map((row) => {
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
                        <td className="px-4 py-3.5 text-[#191F28]">{row.format}</td>
                        <td className="px-4 py-3.5 text-[#4E5968]">{row.verification}</td>
                        <td
                          className={
                            isSometime
                              ? "px-4 py-3.5 font-semibold text-[#191F28]"
                              : "px-4 py-3.5 text-[#4E5968]"
                          }
                        >
                          {row.privacy}
                        </td>
                        <td className="px-4 py-3.5 text-[#4E5968]">{row.bestFor}</td>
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
              {COLLEGE_MEETING_AS_OF} 한국 App Store 공식 설명 및 썸타임 앱 실제 기능 기준이에요.
              썸타임 운영사 스마트뉴비가 정리했으며, 각 앱의 세부 운영 방식은 업데이트에 따라 달라질
              수 있어요.
            </p>
          </section>
        }
        sections={PAGE.sections}
        afterSections={
          <>
            <PublicProofStrip headingId="meeting-real-proof" embedded />
            <section aria-labelledby="meeting-faq">
              <h2 id="meeting-faq" className={`mb-6 ${READING_H2}`}>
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
