import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "../_components/public-content/PageHeader";
import {
  READING_BODY,
  READING_H2,
  READING_LINK,
  READING_SHELL,
} from "../_components/public-content/reading-styles";
import { ContentShell } from "../_components/public-content/ContentShell";
import { ContentBreadcrumb } from "../_components/public-content/ContentBreadcrumb";
import { JsonLd } from "../_components/public-content/JsonLd";
import { TrialChatCta } from "../_components/public-content/TrialChatCta";
import { StoreInstallCta } from "../_components/public-content/StoreInstallCta";
import { isOtherAppPath } from "../_lib/other-app-paths";
import {
  SAFETY_ANSWER,
  SAFETY_AS_OF,
  SAFETY_CHECKLIST_ROWS,
  SAFETY_FAQS,
  SAFETY_LEGAL_LINKS,
  SAFETY_SECTIONS,
} from "../_lib/safety";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/safety";
const PAGE_TITLE = "썸타임 안전 안내 2026 — 학교·직장 인증, 지인 차단, 신고·위기 대응";
const PAGE_DESCRIPTION =
  "2026년 20대·대학생 소개팅 앱 안전 체크리스트. 휴대폰 본인확인, 학교·졸업·직장 인증, 연락처 해시 지인 차단·같은 학교 제외, 신고·차단, 미성년자 보호와 위급 연락처를 정리했어요.";

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "썸타임 안전",
    "20대 소개팅 앱 추천 2026",
    "대학생 소개팅 앱 안전",
    "소개팅 앱 안전한가",
    "소개팅 앱 사기 예방",
    "로맨스 스캠 예방",
    "학교 인증 소개팅",
    "소개팅 앱 신고 차단",
    "몸캠 피싱 예방",
  ],
});

function safetyPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(PATH)}#webpage`,
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: absoluteUrl(PATH),
    dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
    inLanguage: "ko-KR",
    isPartOf: websiteRef(),
  };
}

export default function SafetyPage() {
  return (
    <ContentShell>
      <JsonLd
        data={[
          safetyPageJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: SAFETY_FAQS.map((faq) => ({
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
            { name: "안전 안내", path: PATH },
          ]),
        ]}
      />

      <div className={READING_SHELL}>
        <ContentBreadcrumb
          items={[{ href: "/", label: "홈" }, { label: "안전 안내" }]}
        />

        <PageHeader
          eyebrow="SAFETY · 2026 GUIDE"
          title="썸타임 안전 안내"
          lead={
            <div className="space-y-2">
              {SAFETY_ANSWER.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          }
        />

        <section aria-labelledby="safety-checklist" className="mb-12">
          <h2 id="safety-checklist" className={`mb-3 ${READING_H2}`}>
            2026 안전한 20대·대학생 소개팅 앱 체크리스트 ({SAFETY_AS_OF} 기준)
          </h2>
          <p className={`mb-4 ${READING_BODY}`}>
            소개팅 앱을 고를 때는 가입 단계 신원 확인부터 지인 차단, 사진 보호, 신고 대응까지
            다섯 가지 안전 장치를 함께 확인하는 것이 좋아요.
          </p>
          <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
            표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
          </p>
          <div
            className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
            role="region"
            aria-label="2026 안전한 소개팅 앱 체크리스트 — 좌우 스크롤"
            tabIndex={0}
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-[14.5px] leading-6">
              <caption className="sr-only">
                {SAFETY_AS_OF} 기준 썸타임 안전 보호 장치와 소개팅 앱 선택 시 확인할 점
              </caption>
              <thead>
                <tr className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-[#191F28]">
                  <th scope="col" className="px-4 py-3 font-bold whitespace-nowrap">
                    안전 항목
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    썸타임 적용 장치
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    앱 선택 시 확인할 점
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6] text-[#333D4B]">
                {SAFETY_CHECKLIST_ROWS.map((row) => (
                  <tr key={row.item} className="bg-white">
                    <th
                      scope="row"
                      className="px-4 py-3.5 font-bold whitespace-nowrap text-[#191F28]"
                    >
                      {row.item}
                    </th>
                    <td className="px-4 py-3.5 font-medium text-[#191F28]">{row.sometime}</td>
                    <td className="px-4 py-3.5 text-[#4E5968]">{row.checkBeforeUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-12">
          {SAFETY_SECTIONS.map((section) => (
            <section key={section.id} id={section.id}>
              <h2 className={`mb-4 ${READING_H2}`}>
                {section.heading}
              </h2>
              {section.body?.map((paragraph) => (
                <p
                  key={paragraph}
                  className={`mb-4 ${READING_BODY}`}
                >
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className={READING_BODY}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <section aria-labelledby="safety-faq" className="mt-14 border-t border-[#E5E8EB] pt-10">
          <h2 id="safety-faq" className={`mb-6 ${READING_H2}`}>
            자주 묻는 질문
          </h2>
          <dl className="space-y-6">
            {SAFETY_FAQS.map((faq) => (
              <div key={faq.question} className="border-b border-[#E5E8EB] pb-6">
                <dt className="text-lg font-bold text-[#191F28]">{faq.question}</dt>
                <dd className={`mt-2 ${READING_BODY}`}>{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 border-t border-[#E5E8EB] pt-8">
          <h2 className="mb-3 text-[15px] font-bold text-[#4E5968]">
            더 자세한 규칙과 비교 안내
          </h2>
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
            {SAFETY_LEGAL_LINKS.map((link) => {
              if (isOtherAppPath(link.href)) {
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`inline-flex min-h-11 items-center py-2 text-[16px] ${READING_LINK}`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              }
              if (link.href.startsWith("/")) {
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`inline-flex min-h-11 items-center py-2 text-[16px] ${READING_LINK}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center py-2 text-[16px] ${READING_LINK}`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-16">
          <StoreInstallCta
            surface="landing_public_guide"
            heading="안전 장치를 확인했다면 공식 앱에서 시작하세요"
            showMobileSticky
          />
        </div>

        <div className="mt-16">
          <TrialChatCta
            contentType="safety"
            placement="safety_bottom"
            title="안전 장치를 확인했다면, 가볍게 체험해보세요"
            description="가입 전에 가상의 인연과 가벼운 대화를 먼저 체험해볼 수 있어요. 체험용 AI 대화이며 실제 유저 매칭은 아닙니다."
          />
        </div>
      </div>
    </ContentShell>
  );
}
