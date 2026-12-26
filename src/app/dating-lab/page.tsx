import type { Metadata } from "next";
import Link from "next/link";
import { ContentBreadcrumb } from "../_components/public-content/ContentBreadcrumb";
import { ContentShell } from "../_components/public-content/ContentShell";
import { JsonLd } from "../_components/public-content/JsonLd";
import { OneTapStoreBar } from "../_components/public-content/OneTapStoreBar";
import { PageHeader } from "../_components/public-content/PageHeader";
import {
  READING_BODY,
  READING_H2,
  READING_SHELL,
} from "../_components/public-content/reading-styles";
import { StoreInstallCta } from "../_components/public-content/StoreInstallCta";
import { isOtherAppPath } from "../_lib/other-app-paths";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  organizationRef,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";

const PATH = "/dating-lab";
const PAGE_TITLE = "썸타임 연애 실험실 | 무료 연애 테스트·소개팅 연락 텀 진단 (2026)";
const PAGE_DESCRIPTION =
  "썸타임 연애 실험실에서 소개팅 후 연락 텀·답장 속도 호감도 자가진단, 제1회 개강 연애 배치고사, 제2회 연애고자 테스트와 MBTI 연애 궁합표를 무료로 바로 해 보세요.";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  path: PATH,
  keywords: [
    "썸타임 연애 실험실",
    "연애 테스트",
    "연애심리테스트",
    "소개팅 연락 텀 테스트",
    "개강 연애 배치고사",
    "연애고자 테스트",
    "대학생 연애 테스트",
  ],
});

type DatingLabExperiment = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  externalApp: boolean;
};

const EXPERIMENTS: readonly DatingLabExperiment[] = [
  {
    slug: "reply-gap-check",
    tag: "30초 자가진단",
    title: "소개팅 후 연락 텀·답장 속도 호감도 자가진단",
    description:
      "3~6시간·12시간·하루 답장 텀이 헷갈릴 때 7가지 신호로 현재 호감도 구간과 다음 행동을 바로 확인해요.",
    meta: "7문항 · 약 30초 · 4유형 진단",
    href: "/dating-lab/reply-gap-check",
    externalApp: false,
  },
  {
    slug: "gaegang-yeonae-baechigosa",
    tag: "제1회 배치고사",
    title: "제1회 개강 연애 배치고사",
    description:
      "새 학기 캠퍼스 연애 실력은 몇 반일까? 12개 실전 상황으로 내 연애 반과 성향 유형을 판정해요.",
    meta: "12문항 · 약 2분 · 12유형",
    href: "/dating-lab/gaegang-yeonae-baechigosa",
    externalApp: true,
  },
  {
    slug: "yeonae-goja",
    tag: "제2회 실전 테스트",
    title: "제2회 연애고자 테스트",
    description:
      "소개팅·썸 상황에서 내 실전 연애 점수는 몇 점일까? 100점 만점 기준과 유형별 포인트를 확인해요.",
    meta: "12문항 · 약 2분 · 12유형",
    href: "/dating-lab/yeonae-goja",
    externalApp: true,
  },
] as const;

const EXTRA_TOOLS = [
  {
    title: "MBTI 연애 궁합표 2026 (16×16)",
    description: "내 MBTI와 상대 유형의 궁합 점수, 4축 성향 차이, 연락 리듬을 한 번에 확인해요.",
    href: "/mbti-compatibility",
  },
  {
    title: "썸타임 사주대학 — 무료 연애 사주",
    description: "생년월일로 보는 20대 연애운과 나에게 맞는 연애 스타일을 가볍게 확인해요.",
    href: "/sajuniv",
  },
] as const;

const DATING_LAB_FAQS = [
  {
    question: "썸타임 연애 실험실 테스트는 회원가입 없이 무료로 이용할 수 있나요?",
    answer:
      "네. 소개팅 연락 텀 호감도 자가진단, 제1회 개강 연애 배치고사, 제2회 연애고자 테스트 모두 별도 로그인이나 결제 없이 웹에서 바로 무료로 해 볼 수 있어요.",
  },
  {
    question: "소개팅 후 답장 속도가 애매할 때 어떤 콘텐츠를 먼저 보면 좋나요?",
    answer:
      "먼저 30초 분량의 소개팅 후 연락 텀·답장 속도 호감도 자가진단으로 현재 점수를 확인하고, 상황별 카톡 멘트 5가지와 12시간·하루 기준 해설이 담긴 가이드 글(/blog/sogaeting-reply-gap)을 함께 보면 판단이 쉬워져요.",
  },
  {
    question: "연애 실험실은 어떤 서비스에서 운영하나요?",
    answer:
      "학교·졸업·직장 인증 기반 20대·대학생 소개팅 앱 썸타임(Sometime, 운영사 스마트뉴비)이 캠퍼스 연애 고민을 가볍게 점검할 수 있도록 운영하는 무료 테스트 허브예요.",
  },
] as const;

const RELATED_LINKS = [
  { label: "소개팅 후 연락 텀, 12시간·하루 기준과 대처", href: "/blog/sogaeting-reply-gap" },
  { label: "소개팅 첫 카톡·선톡 멘트 7가지", href: "/blog/sogaeting-first-kakao" },
  { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
  { label: "지인 차단·같은 학교 제외 7곳 비교", href: "/block-acquaintances" },
  { label: "대학생 과팅·미팅 vs 1:1 약속", href: "/college-meeting" },
  { label: "썸타임 실제 사용 후기", href: "/reviews" },
] as const;

export default function DatingLabHubPage() {
  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${absoluteUrl(PATH)}#webpage`,
            name: PAGE_TITLE,
            description: PAGE_DESCRIPTION,
            url: absoluteUrl(PATH),
            dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
            inLanguage: "ko-KR",
            publisher: organizationRef(),
            isPartOf: websiteRef(),
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "썸타임 연애 실험실 무료 테스트 목록",
            itemListElement: EXPERIMENTS.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              url: absoluteUrl(item.href),
            })),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: DATING_LAB_FAQS.map((faq) => ({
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
            { name: "연애 실험실", path: PATH },
          ]),
        ]}
      />

      <div className={READING_SHELL}>
        <ContentBreadcrumb items={[{ href: "/", label: "홈" }, { label: "연애 실험실" }]} />

        <PageHeader
          eyebrow="SOMETIME DATING LAB"
          title="썸타임 연애 실험실"
          lead="소개팅 후 답장 텀 진단부터 캠퍼스 연애 배치고사·연애고자 테스트까지, 20대 대학생 연애 고민을 로그인 없이 무료로 바로 확인해 보세요."
          className="mb-8"
        />

        <OneTapStoreBar
          eyebrow="SOMETIME CAMPUS"
          heading="테스트로 성향을 확인했다면 학교 인증 또래와 바로 만나 보세요"
          description="연락처 해시 지인 차단 · 같은 학교·학과 제외 · 무료 시작 지원"
          surface="landing_content_hub"
          contentKey="dating-lab-hub"
          placement="dating-lab-hero"
          tone="primary"
        />

        <section aria-labelledby="active-experiments" className="mt-10">
          <h2 id="active-experiments" className={`mb-4 ${READING_H2}`}>
            지금 바로 해 볼 수 있는 연애 실험
          </h2>
          <ul className="space-y-4">
            {EXPERIMENTS.map((item) => {
              const cardInner = (
                <div className="rounded-2xl border border-[#E5E8EB] bg-white p-5 transition-colors hover:border-[#B0B8C1]">
                  <span className="inline-block rounded-full bg-[#F2F4F6] px-2.5 py-0.5 text-xs font-bold text-[#191F28]">
                    {item.tag}
                  </span>
                  <h3 className="mt-2.5 text-xl font-extrabold tracking-[-0.02em] text-[#191F28]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-6 text-[#4E5968]">{item.description}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#F2F4F6] pt-3 text-xs font-bold text-[#191F28]">
                    <span className="text-[#6B7684]">{item.meta}</span>
                    <span>테스트 시작하기 →</span>
                  </div>
                </div>
              );

              return (
                <li key={item.slug}>
                  {item.externalApp ? (
                    <a href={item.href} className="block">
                      {cardInner}
                    </a>
                  ) : (
                    <Link href={item.href} className="block">
                      {cardInner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="extra-tools" className="mt-12">
          <h2 id="extra-tools" className={`mb-4 ${READING_H2}`}>
            같이 많이 찾는 궁합·연애운 도구
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2">
            {EXTRA_TOOLS.map((tool) => {
              const Tag = isOtherAppPath(tool.href) ? "a" : Link;
              return (
                <li key={tool.href}>
                  <Tag
                    href={tool.href}
                    className="block h-full rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5 transition-colors hover:border-[#B0B8C1]"
                  >
                    <h3 className="text-base font-extrabold text-[#191F28]">{tool.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[#4E5968]">{tool.description}</p>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="dating-lab-faq" className="mt-14 border-t border-[#E5E8EB] pt-10">
          <h2 id="dating-lab-faq" className={`mb-6 ${READING_H2}`}>
            자주 묻는 질문
          </h2>
          <dl className="space-y-6">
            {DATING_LAB_FAQS.map((faq) => (
              <div key={faq.question} className="border-b border-[#E5E8EB] pb-6">
                <dt className="text-lg font-bold text-[#191F28]">{faq.question}</dt>
                <dd className={`mt-2 ${READING_BODY}`}>{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="dating-lab-related" className="mt-12 border-t border-[#E5E8EB] pt-8">
          <h2 id="dating-lab-related" className="mb-3 text-[15px] font-bold text-[#4E5968]">
            연애 가이드와 앱 비교 함께 보기
          </h2>
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
            {RELATED_LINKS.map((link) => {
              const cls =
                "inline-flex min-h-11 items-center py-2 text-[15.5px] font-semibold leading-6 text-[#191F28] underline decoration-[#D1D6DB] underline-offset-4 hover:decoration-[#191F28]";
              return (
                <li key={link.href}>
                  {isOtherAppPath(link.href) ? (
                    <a href={link.href} className={cls}>
                      {link.label}
                    </a>
                  ) : (
                    <Link href={link.href} className={cls}>
                      {link.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-12">
          <StoreInstallCta
            surface="landing_content_hub"
            contentKey="dating-lab-hub"
            heading="썸타임 공식 앱에서 진짜 캠퍼스 인연을 만나 보세요"
            showMobileSticky
          />
        </div>
      </div>
    </ContentShell>
  );
}
