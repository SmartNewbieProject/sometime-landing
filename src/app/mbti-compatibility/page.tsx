import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "../_components/public-content/ContentShell";
import { ContextualStoreCta } from "../_components/public-content/ContextualStoreCta";
import { JsonLd } from "../_components/public-content/JsonLd";
import {
  READING_BODY,
  READING_H2,
  READING_SHELL,
} from "../_components/public-content/reading-styles";
import {
  bestMatches,
  canonicalPairSlug,
  COMPAT_MATRIX,
  GRADE_META,
  HUB_FAQS,
  MBTI_PROFILES,
  MBTI_TYPES,
  type CompatGrade,
} from "../_lib/mbti-compatibility";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  organizationRef,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";
import { MbtiCompatInteractive } from "./MbtiCompatInteractive";

const PATH = "/mbti-compatibility";
const PAGE_TITLE = "MBTI 궁합표 2026 — 16×16 연애 궁합·찰떡궁합 무료 확인";
const PAGE_DESCRIPTION =
  "MBTI 궁합표에서 나와 상대 유형을 선택해 연애 궁합 등급(찰떡·좋음·탐색)과 에너지·정보·결정·생활 4축 차이를 무료로 확인하세요. 16유형 전체 궁합표와 136개 조합 해석을 한눈에 볼 수 있어요.";

export const revalidate = 86400;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "MBTI 궁합",
    "MBTI 궁합표",
    "MBTI 연애 궁합",
    "MBTI 찰떡궁합",
    "대학생 MBTI 궁합",
    "소개팅 MBTI 궁합",
    "16유형 궁합표",
  ],
});

function matrixCellStyle(grade: CompatGrade): string {
  if (grade === "perfect") return "bg-[#191F28] text-white font-extrabold";
  if (grade === "good") return "bg-[#F2F4F6] text-[#191F28] font-bold";
  return "bg-white text-[#6B7684] font-medium";
}

export default function MbtiCompatibilityHubPage() {
  const dateModified = STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10);

  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": `${absoluteUrl(PATH)}#app`,
            name: "썸타임 MBTI 연애 궁합표",
            description: PAGE_DESCRIPTION,
            url: absoluteUrl(PATH),
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            inLanguage: "ko-KR",
            dateModified,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "KRW",
            },
            publisher: organizationRef(),
            isPartOf: websiteRef(),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HUB_FAQS.map((faq) => ({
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
            { name: "MBTI 궁합표", path: PATH },
          ]),
        ]}
      />

      <article className={READING_SHELL}>
        <nav aria-label="breadcrumb" className="mb-4 text-xs font-semibold text-[#6B7684]">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          / <span className="text-[#191F28]">MBTI 궁합표</span>
        </nav>

        <span className="inline-block rounded-full bg-[#F2F4F6] px-3 py-1 text-xs font-bold text-[#191F28]">
          16×16 연애 궁합 가이드
        </span>
        <h1 className="mt-3 font-wantedSans text-3xl font-black tracking-tight text-[#191F28] sm:text-4xl">
          MBTI 궁합표로 두 사람의 연애 궁합 비교하기
        </h1>
        <p className={`mt-4 ${READING_BODY}`}>
          내 MBTI와 상대의 MBTI를 고르면 두 사람이 잘 맞는 점과 서로 맞춰 갈 점을 볼 수 있어요.
          궁합은 대화를 시작할 때 가볍게 참고해 주세요.
        </p>
        <a href="#mbti-matrix-heading" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-[#191F28] underline underline-offset-4">
          16유형 전체 궁합표 바로 보기
        </a>

        <MbtiCompatInteractive initialMe="ENFP" initialPartner="INFJ" />

        {/* Full SSR 16x16 Matrix Table */}
        <section aria-labelledby="mbti-matrix-heading" className="mt-14">
          <h2 id="mbti-matrix-heading" className={READING_H2}>
            MBTI 16×16 전체 궁합표
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#4E5968]">
            왼쪽에서 내 유형을, 위에서 상대 유형을 찾아보세요. 두 유형이 만나는 칸을 누르면 자세한 설명과 그림이 나와요.
          </p>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#191F28] px-3 py-1 font-bold text-white">
              찰떡 · {GRADE_META.perfect.description}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2F4F6] px-3 py-1 font-bold text-[#191F28]">
              좋음 · {GRADE_META.good.description}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E8EB] bg-white px-3 py-1 font-medium text-[#4E5968]">
              탐색 · {GRADE_META.explore.description}
            </span>
          </div>

          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-center text-[11px]">
              <thead className="bg-[#F8F9FA]">
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 z-10 border-b border-r border-[#E5E8EB] bg-[#F8F9FA] px-2 py-2.5 text-left font-extrabold text-[#191F28]"
                  >
                    유형
                  </th>
                  {MBTI_TYPES.map((col) => (
                    <th
                      key={col}
                      scope="col"
                      className="border-b border-[#E5E8EB] px-1 py-2.5 font-extrabold text-[#191F28]"
                    >
                      <Link
                        href={`/mbti-compatibility/${col.toLowerCase()}`}
                        className="hover:underline"
                      >
                        {col}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6]">
                {MBTI_TYPES.map((row) => (
                  <tr key={row}>
                    <th
                      scope="row"
                      className="sticky left-0 z-10 border-r border-[#E5E8EB] bg-[#F8F9FA] px-2 py-2 text-left font-extrabold text-[#191F28]"
                    >
                      <Link
                        href={`/mbti-compatibility/${row.toLowerCase()}`}
                        className="hover:underline"
                      >
                        {row}
                      </Link>
                    </th>
                    {MBTI_TYPES.map((col) => {
                      const grade = COMPAT_MATRIX[row][col];
                      const slug = canonicalPairSlug(row, col);
                      return (
                        <td key={col} className="p-0.5">
                          <Link
                            href={`/mbti-compatibility/${slug}`}
                            title={`${row} × ${col}: ${GRADE_META[grade].label}`}
                            className={`block rounded-md py-1.5 transition-opacity hover:opacity-80 ${matrixCellStyle(grade)}`}
                          >
                            {GRADE_META[grade].shortLabel}
                          </Link>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 16 Type Directory Cards */}
        <section aria-labelledby="mbti-types-heading" className="mt-14">
          <h2 id="mbti-types-heading" className={READING_H2}>
            MBTI 16유형별 찰떡궁합 모아보기
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#4E5968]">
            내 유형을 고르면 연애 스타일, 찰떡궁합 일러스트, 16유형 전체 궁합표를 한 페이지에서 볼 수 있어요.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {MBTI_TYPES.map((type) => {
              const best = bestMatches(type);
              const profile = MBTI_PROFILES[type];
              return (
                <Link
                  key={type}
                  href={`/mbti-compatibility/${type.toLowerCase()}`}
                  className="group rounded-2xl border border-[#E5E8EB] bg-white p-4 transition-colors hover:border-[#191F28]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-wantedSans text-lg font-black text-[#191F28]">
                      {type} 궁합
                    </span>
                    <span className="rounded-full bg-[#F2F4F6] px-2.5 py-1 text-xs font-bold text-[#191F28]">
                      찰떡 {best.join(" · ")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-[#333D4B]">{profile.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#4E5968]">
                    {profile.summary}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <ContextualStoreCta
          title="MBTI 궁합표 연애 궁합"
          category="dating"
          keywords={["MBTI 궁합", "대학생 소개팅"]}
          description={PAGE_DESCRIPTION}
          contentKey="mbti-compatibility-hub"
          showMobileSticky
        />

        {/* Visible FAQ matching FAQPage JSON-LD */}
        <section aria-labelledby="mbti-faq-heading" className="mt-14">
          <h2 id="mbti-faq-heading" className={`mb-5 ${READING_H2}`}>
            MBTI 궁합 자주 묻는 질문
          </h2>
          <dl className="space-y-4">
            {HUB_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#E5E8EB] bg-white p-5"
              >
                <dt className="text-[15.5px] font-bold text-[#191F28]">{faq.question}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-[#4E5968]">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="mbti-related-heading" className="mt-12 border-t border-[#E5E8EB] pt-8">
          <h2 id="mbti-related-heading" className="text-base font-extrabold text-[#191F28]">
            함께 읽으면 좋은 소개팅 가이드
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
            <li>
              <Link
                href="/dating-app-ranking/all"
                className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
              >
                2026 소개팅 어플 9종 비교
              </Link>
            </li>
            <li>
              <Link
                href="/block-acquaintances"
                className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
              >
                소개팅 앱 지인 차단·같은 학교 제외 비교
              </Link>
            </li>
            <li>
              <Link
                href="/sajuniv"
                className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
              >
                사주대학 — 무료 연애 사주 풀이
              </Link>
            </li>
            <li>
              <Link
                href="/blog/first-date-conversation"
                className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
              >
                첫 만남 대화 주제 가이드
              </Link>
            </li>
            <li>
              <Link
                href="/dating-lab/reply-gap-check"
                className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
              >
                소개팅 연락 텀 자가진단
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </ContentShell>
  );
}
