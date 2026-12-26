import type { Metadata } from "next";
import { ContentShell } from "../_components/public-content/ContentShell";
import { InfoPageBody } from "../_components/public-content/InfoPageBody";
import { JsonLd } from "../_components/public-content/JsonLd";
import {
  READING_BODY,
  READING_H2,
} from "../_components/public-content/reading-styles";
import {
  VERIFICATION_AS_OF,
  VERIFICATION_FAQS as FAQS,
  VERIFICATION_PAGE as PAGE,
  VERIFICATION_PATH_ROWS,
} from "../_lib/public-info-pages";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/verification";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE.metaTitle,
  description: PAGE.description,
  path: PATH,
  keywords: PAGE.keywords,
});

export default function VerificationPage() {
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
          <section aria-labelledby="verification-paths">
            <h2 id="verification-paths" className={`mb-3 ${READING_H2}`}>
              2026 소속 유형별 인증 경로 한눈에 보기 ({VERIFICATION_AS_OF} 기준)
            </h2>
            <p className={`mb-4 ${READING_BODY}`}>
              대학 재학생뿐 아니라 대학원생·졸업생·20대 직장인도 본인 상황에 맞는 서류로 소속
              인증을 진행할 수 있어요.
            </p>
            <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
              표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
            </p>
            <div
              className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
              role="region"
              aria-label="소속 유형별 인증 경로 비교표 — 좌우 스크롤"
              tabIndex={0}
            >
              <table className="w-full min-w-[680px] border-collapse text-left text-[14.5px] leading-6">
                <caption className="sr-only">
                  {VERIFICATION_AS_OF} 기준 썸타임 소속 유형별 인증 경로와 서류 처리 원칙
                </caption>
                <thead>
                  <tr className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-[#191F28]">
                    <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                      대상
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      인증 경로·제출 자료
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      프로필 노출 시점
                    </th>
                    <th scope="col" className="px-4 py-3 font-bold">
                      서류 보관 원칙
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2F4F6] text-[#333D4B]">
                  {VERIFICATION_PATH_ROWS.map((row) => (
                    <tr key={row.group} className="bg-white">
                      <th
                        scope="row"
                        className="px-4 py-3.5 font-bold whitespace-nowrap text-[#191F28]"
                      >
                        {row.group}
                      </th>
                      <td className="px-4 py-3.5 text-[#191F28]">{row.documents}</td>
                      <td className="px-4 py-3.5 text-[#4E5968]">{row.visibility}</td>
                      <td className="px-4 py-3.5 text-[#4E5968]">{row.retention}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        }
        sections={PAGE.sections}
        afterSections={
          <section aria-labelledby="verification-faq">
            <h2 id="verification-faq" className={`mb-6 ${READING_H2}`}>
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
        }
        links={PAGE.links}
        breadcrumbLabel={PAGE.breadcrumbLabel}
        storeCtaSurface="landing_public_guide"
        showMobileSticky
      />
    </ContentShell>
  );
}
