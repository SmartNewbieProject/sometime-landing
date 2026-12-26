import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "../../_components/public-content/ContentShell";
import { JsonLd } from "../../_components/public-content/JsonLd";
import { OneTapStoreBar } from "../../_components/public-content/OneTapStoreBar";
import {
  READING_BODY,
  READING_H2,
  READING_SHELL,
} from "../../_components/public-content/reading-styles";
import { StoreInstallCta } from "../../_components/public-content/StoreInstallCta";
import { isOtherAppPath } from "../../_lib/other-app-paths";
import {
  REPLY_GAP_BENCHMARK,
  REPLY_GAP_FAQS,
  REPLY_GAP_RELATED_GUIDES,
  REPLY_GAP_RESULTS,
  REPLY_GAP_TIME_BANDS,
} from "../../_lib/reply-gap-check";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  organizationRef,
  websiteRef,
} from "../../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../../_lib/sitemap-helpers";
import { ReplyGapQuiz } from "./ReplyGapQuiz";

const PATH = "/dating-lab/reply-gap-check";
const PAGE_TITLE = "소개팅 후 연락 텀·답장 속도 호감도 자가진단 (30초 체크) | 썸타임";
const PAGE_DESCRIPTION =
  "소개팅 후 연락 텀과 답장 속도가 헷갈릴 때 30초 만에 확인하는 무료 자가진단. 3~6시간·12시간·하루 기준 해석표와 7가지 신호로 현재 호감도 구간과 다음 행동을 정리해 드려요.";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "소개팅 후 연락 텀 답장 속도",
    "소개팅 후 연락 텀",
    "소개팅 답장 속도",
    "소개팅 연락 텀 테스트",
    "소개팅 호감도 테스트",
    "소개팅 답장 12시간",
    "소개팅 답장 하루",
    "연애심리테스트",
  ],
});

export default function ReplyGapCheckPage() {
  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": `${absoluteUrl(PATH)}#app`,
            name: "소개팅 후 연락 텀·답장 속도 호감도 자가진단",
            description: PAGE_DESCRIPTION,
            url: absoluteUrl(PATH),
            applicationCategory: "LifestyleApplication",
            operatingSystem: "Web",
            inLanguage: "ko-KR",
            dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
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
            mainEntity: REPLY_GAP_FAQS.map((faq) => ({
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
            { name: "연애 실험실", path: "/dating-lab" },
            { name: "소개팅 후 연락 텀·답장 속도 자가진단", path: PATH },
          ]),
        ]}
      />

      <article className={READING_SHELL}>
        <nav aria-label="breadcrumb" className="mb-4 text-xs font-semibold text-[#4E5968]">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          /{" "}
          <Link href="/dating-lab" className="hover:underline">
            연애 실험실
          </Link>{" "}
          / <span className="text-[#191F28]">소개팅 후 연락 텀·답장 속도 자가진단</span>
        </nav>

        <span className="inline-block rounded-full bg-[#F2F4F6] px-3 py-1 text-xs font-bold text-[#191F28]">
          30초 무료 자가진단 · 2026
        </span>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-[#191F28] sm:text-4xl">
          소개팅 후 연락 텀·답장 속도 호감도 자가진단
        </h1>

        {/* Answer-first direct summary for search & AI grounding */}
        <section
          aria-labelledby="reply-gap-direct-answer"
          className="mt-5 rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5"
        >
          <h2 id="reply-gap-direct-answer" className="text-sm font-extrabold text-[#191F28]">
            결론부터: 소개팅 후 답장 속도는 이렇게 읽어요
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#333D4B]">
            소개팅 후 연락 텀은 시간 숫자 하나보다{" "}
            <strong className="text-[#191F28]">
              ① 답장 내용의 밀도, ② 되돌아오는 질문, ③ 다음 약속 반응
            </strong>
            을 함께 볼 때 가장 정확해요. 3~6시간은 강의·알바 변수, 12시간 안팎은 수면·시험 일정이
            겹칠 수 있고, 하루(24시간)를 넘겼다면 추궁 대신 답하기 쉬운 새 주제로 딱 한 번만
            건네 보는 편이 좋아요.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#4E5968]">{REPLY_GAP_BENCHMARK}</p>
          <p className="mt-3 text-sm font-bold text-[#191F28]">
            상황별 카톡 멘트 5가지와 상세 해석은{" "}
            <Link
              href="/blog/sogaeting-reply-gap"
              className="underline decoration-1 underline-offset-4 hover:text-[#4E5968]"
            >
              소개팅 후 연락 텀, 12시간·하루 기준과 대처 가이드
            </Link>
            에서 바로 볼 수 있어요.
          </p>
        </section>

        <p className={`mt-6 ${READING_BODY}`}>
          아래 7개 문항을 체크하면 현재 연락 흐름이 긍정 신호인지, 일정 변수인지, 온도 확인이
          필요한 구간인지 30초 안에 확인할 수 있어요.
        </p>

        <ReplyGapQuiz />

        <div className="mt-8">
          <OneTapStoreBar
            eyebrow="SOMETIME VERIFIED CHAT"
            heading="신원과 학교가 확인된 20대 또래와 부담 없이 대화해 보세요"
            description="학교·직장 인증과 연락처 지인 차단·같은 학교 제외로 캠퍼스 노출 걱정 없이 시작할 수 있어요."
            surface="landing_content_detail"
            contentKey="dating-lab-reply-gap-check"
            placement="reply-gap-mid"
            tone="primary"
          />
        </div>

        {/* Time-window reference table for "소개팅 후 연락 텀 답장 속도" */}
        <section aria-labelledby="reply-gap-time-table" className="mt-14">
          <h2 id="reply-gap-time-table" className={`mb-4 ${READING_H2}`}>
            시간대별 소개팅 연락 텀·답장 속도 해석표
          </h2>
          <p className="mb-2 text-[13px] text-[#6B7684] sm:hidden">
            표가 화면보다 넓으면 좌우로 스크롤해 확인하세요.
          </p>
          <div
            className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
            role="region"
            aria-label="시간대별 소개팅 연락 텀 해석표 — 좌우 스크롤"
            tabIndex={0}
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-xs font-extrabold text-[#191F28]">
                <tr>
                  <th scope="col" className="px-4 py-3 whitespace-nowrap">
                    경과 시간
                  </th>
                  <th scope="col" className="px-4 py-3">
                    먼저 확인할 변수
                  </th>
                  <th scope="col" className="px-4 py-3">
                    추천 행동
                  </th>
                  <th scope="col" className="px-4 py-3">
                    피해야 할 행동
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6]">
                {REPLY_GAP_TIME_BANDS.map((row) => (
                  <tr key={row.window}>
                    <th scope="row" className="whitespace-nowrap px-4 py-3 font-bold text-[#191F28]">
                      {row.window}
                    </th>
                    <td className="px-4 py-3 text-[#333D4B]">{row.variables}</td>
                    <td className="px-4 py-3 font-medium text-[#191F28]">{row.recommended}</td>
                    <td className="px-4 py-3 text-[#4E5968]">{row.avoid}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Static SSR score reference table */}
        <section aria-labelledby="score-bands" className="mt-14">
          <h2 id="score-bands" className={`mb-4 ${READING_H2}`}>
            점수 구간별 호감도 해석 기준표
          </h2>
          <div
            className="overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white"
            role="region"
            aria-label="점수 구간별 호감도 해석 기준표 — 좌우 스크롤"
            tabIndex={0}
          >
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="border-b border-[#E5E8EB] bg-[#F8F9FA] text-xs font-extrabold text-[#191F28]">
                <tr>
                  <th scope="col" className="px-4 py-3 whitespace-nowrap">
                    점수 구간
                  </th>
                  <th scope="col" className="px-4 py-3 whitespace-nowrap">
                    진단 유형
                  </th>
                  <th scope="col" className="px-4 py-3">
                    핵심 해석
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6]">
                {REPLY_GAP_RESULTS.map((band) => (
                  <tr key={band.id}>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-[#191F28]">
                      {band.minScore}~{band.maxScore}점
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-bold text-[#191F28]">
                      {band.title}
                    </td>
                    <td className="px-4 py-3 text-[#333D4B]">{band.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Visible FAQ matching FAQPage JSON-LD */}
        <section aria-labelledby="reply-gap-faq" className="mt-14">
          <h2 id="reply-gap-faq" className={`mb-5 ${READING_H2}`}>
            자주 묻는 질문
          </h2>
          <dl className="space-y-4">
            {REPLY_GAP_FAQS.map((faq) => (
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

        {/* Bidirectional internal links visible in SSR HTML */}
        <section aria-labelledby="reply-gap-guides" className="mt-14 border-t border-[#E5E8EB] pt-8">
          <h2 id="reply-gap-guides" className="mb-3 text-[15px] font-bold text-[#4E5968]">
            소개팅 연락·매칭 관련 가이드 함께 보기
          </h2>
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
            {REPLY_GAP_RELATED_GUIDES.map((guide) => {
              const cls =
                "inline-flex min-h-11 items-center py-2 text-[15.5px] font-semibold leading-6 text-[#191F28] underline decoration-[#D1D6DB] underline-offset-4 hover:decoration-[#191F28]";
              if (isOtherAppPath(guide.href)) {
                return (
                  <li key={guide.href}>
                    <a href={guide.href} className={cls}>
                      {guide.label}
                    </a>
                  </li>
                );
              }
              return (
                <li key={guide.href}>
                  <Link href={guide.href} className={cls}>
                    {guide.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/dating-lab"
                className="inline-flex min-h-11 items-center py-2 text-[15.5px] font-semibold leading-6 text-[#191F28] underline decoration-[#D1D6DB] underline-offset-4 hover:decoration-[#191F28]"
              >
                썸타임 연애 실험실 전체 테스트 보기
              </Link>
            </li>
          </ul>
        </section>

        <div className="mt-12">
          <StoreInstallCta
            surface="landing_content_detail"
            contentKey="dating-lab-reply-gap-check"
            heading="소개팅 연락 고민을 줄이고 싶다면 썸타임에서 시작하세요"
            description="학교·직장 인증과 연락처 지인 차단, 같은 학교·학과 제외로 안심하고 1:1 대화를 이어갈 수 있어요."
            showMobileSticky
          />
        </div>
      </article>
    </ContentShell>
  );
}
