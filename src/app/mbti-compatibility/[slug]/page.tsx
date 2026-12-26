import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ContentShell } from "../../_components/public-content/ContentShell";
import { ContextualStoreCta } from "../../_components/public-content/ContextualStoreCta";
import { JsonLd } from "../../_components/public-content/JsonLd";
import {
  READING_BODY,
  READING_H2,
  READING_SHELL,
} from "../../_components/public-content/reading-styles";
import {
  axisAnalysis,
  bestMatches,
  buildPairFaqs,
  buildTypeFaqs,
  canonicalPairSlug,
  GRADE_META,
  gradeOf,
  matchesByGrade,
  MBTI_PROFILES,
  MBTI_TYPES,
  pairIllustration,
  parseMbtiSlug,
  type CompatGrade,
  type MbtiType,
} from "../../_lib/mbti-compatibility";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  buildPageMetadata,
} from "../../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../../_lib/sitemap-helpers";
import { MbtiCompatInteractive } from "../MbtiCompatInteractive";
import { MbtiResultStoreBar } from "../MbtiResultStoreBar";

const RELATED_MONEY_LINKS = [
  { href: "/dating-app-ranking/all", label: "2026 소개팅 어플 9종 비교" },
  { href: "/block-acquaintances", label: "소개팅 앱 지인 차단·같은 학교 제외 비교" },
  { href: "/sajuniv", label: "사주대학 — 무료 연애 사주 풀이" },
  { href: "/dating-lab/reply-gap-check", label: "소개팅 연락 텀 자가진단" },
] as const;

function MbtiRelatedGuidesSection({ headingId }: { headingId: string }) {
  return (
    <section aria-labelledby={headingId} className="mt-10 border-t border-[#E5E8EB] pt-8">
      <h2 id={headingId} className="text-base font-extrabold text-[#191F28]">
        함께 보면 좋은 소개팅·연애 가이드
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
        {RELATED_MONEY_LINKS.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3.5 py-2 text-[#191F28] hover:bg-[#F2F4F6]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export const revalidate = 86400;

const PUBLISHED_DATE = "2026-12-01";

export function generateStaticParams() {
  return MBTI_TYPES.map((type) => ({ slug: type.toLowerCase() }));
}

function gradeBadgeClass(grade: CompatGrade): string {
  if (grade === "perfect") return "bg-[#191F28] text-white";
  if (grade === "good") return "bg-[#F2F4F6] text-[#191F28]";
  return "border border-[#E5E8EB] bg-white text-[#4E5968]";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseMbtiSlug(slug);
  if (!parsed) return {};

  if (parsed.kind === "type") {
    const { type, canonicalSlug } = parsed;
    const best = bestMatches(type);
    const title = `${type} 궁합표·연애 스타일 — 찰떡궁합(${best.join("·")}) 16유형 전체 비교 | 썸타임`;
    const description = `${type}의 찰떡궁합은 ${best.join(", ")}예요. ${type} 연애 특징(${MBTI_PROFILES[type].title}), 16유형 전체 궁합표, 소개팅 대화 팁을 한눈에 정리했어요.`;
    const firstPair = pairIllustration(type, best[0]);
    return buildPageMetadata({
      title,
      description,
      path: `/mbti-compatibility/${canonicalSlug}`,
      image: firstPair.url,
      keywords: [
        `${type} 궁합`,
        `${type} 연애 궁합`,
        `${type} 찰떡궁합`,
        `${type} 연애 스타일`,
        "MBTI 궁합표",
      ],
    });
  }

  const { a, b, canonicalSlug } = parsed;
  const grade = gradeOf(a, b);
  const meta = GRADE_META[grade];
  const illus = pairIllustration(a, b);
  const title = `${a} ${b} 궁합 — ${meta.label} 등급·연애 4축 해석 | 썸타임`;
  const description = `${a}와 ${b}의 연애 궁합은 '${meta.label}'(${meta.description})이에요. 에너지·정보·결정·생활 4축 차이와 첫 만남 소개팅 팁을 확인하세요.`;
  return buildPageMetadata({
    title,
    description,
    path: `/mbti-compatibility/${canonicalSlug}`,
    image: illus.url,
    keywords: [
      `${a} ${b} 궁합`,
      `${b} ${a} 궁합`,
      `${a} 연애`,
      `${b} 연애`,
      "MBTI 궁합",
    ],
  });
}

function TypeDetailView({ type }: { type: MbtiType }) {
  const path = `/mbti-compatibility/${type.toLowerCase()}`;
  const dateModified = STATIC_SITEMAP_LASTMOD["/mbti-compatibility"].slice(0, 10);
  const profile = MBTI_PROFILES[type];
  const perfectList = bestMatches(type);
  const goodList = matchesByGrade(type, "good");
  const exploreList = matchesByGrade(type, "explore");
  const faqs = buildTypeFaqs(type);

  const pageTitle = `${type} 궁합표 · 연애 스타일`;
  const pageDescription = `${type}의 찰떡궁합은 ${perfectList.join(", ")}예요. ${profile.summary}`;

  return (
    <ContentShell>
      <JsonLd
        data={[
          articleJsonLd({
            title: pageTitle,
            description: pageDescription,
            path,
            publishedTime: PUBLISHED_DATE,
            modifiedTime: dateModified,
            image: pairIllustration(type, perfectList[0]).url,
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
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
            { name: "MBTI 궁합표", path: "/mbti-compatibility" },
            { name: `${type} 궁합`, path },
          ]),
        ]}
      />

      <article className={READING_SHELL}>
        <nav aria-label="breadcrumb" className="mb-4 text-xs font-semibold text-[#6B7684]">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          /{" "}
          <Link href="/mbti-compatibility" className="hover:underline">
            MBTI 궁합표
          </Link>{" "}
          / <span className="text-[#191F28]">{type} 궁합</span>
        </nav>

        <span className="inline-block rounded-full bg-[#F2F4F6] px-3 py-1 text-xs font-bold text-[#191F28]">
          {profile.title}
        </span>
        <h1 className="mt-3 font-wantedSans text-3xl font-black tracking-tight text-[#191F28] sm:text-4xl">
          {type} 궁합표 &amp; 연애 스타일
        </h1>
        <p className={`mt-4 ${READING_BODY}`}>
          <strong className="text-[#191F28]">
            {type}의 찰떡궁합은 {perfectList.join(" · ")}
          </strong>
          예요. {profile.summary}
        </p>

        {/* Dating tip card */}
        <section className="mt-6 rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5">
          <h2 className="text-sm font-extrabold text-[#191F28]">{type} 소개팅·연애 핵심 포인트</h2>
          <p className="mt-2 text-sm leading-6 text-[#333D4B]">{profile.datingTip}</p>
        </section>

        {/* Perfect match cards with real S3 illustrations */}
        <section aria-labelledby="perfect-matches-heading" className="mt-12">
          <h2 id="perfect-matches-heading" className={READING_H2}>
            {type} 찰떡궁합 조합 ({perfectList.length}유형)
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {perfectList.map((partner) => {
              const illus = pairIllustration(type, partner);
              const pairSlug = canonicalPairSlug(type, partner);
              return (
                <Link
                  key={partner}
                  href={`/mbti-compatibility/${pairSlug}`}
                  className="group flex flex-col rounded-2xl border border-[#E5E8EB] bg-white p-4 transition-colors hover:border-[#191F28]"
                >
                  <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#F8F9FA]">
                    <Image
                      src={illus.url}
                      alt={`${type}와 ${partner} 찰떡궁합 일러스트`}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className={`object-contain p-2 ${illus.flipped ? "-scale-x-100" : ""}`}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-wantedSans text-lg font-black text-[#191F28]">
                      {type} × {partner}
                    </span>
                    <span className="rounded-full bg-[#191F28] px-2.5 py-0.5 text-xs font-bold text-white">
                      찰떡
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-5 text-[#4E5968]">
                    {partner}({MBTI_PROFILES[partner].title}) · 4축 상세 해석 보기 →
                  </p>
                </Link>
              );
            })}
          </div>
          <div className="mt-6">
            <MbtiResultStoreBar
              placement="type"
              contentKey={`mbti-type-result-${type.toLowerCase()}`}
              heading={`${type}와 찰떡인 ${perfectList.slice(0, 2).join("·")} 대학생 만나보기`}
              description="학교 인증과 같은 학과 제외 기능으로 지인 걱정 없이 캠퍼스 소개팅을 시작할 수 있어요."
            />
          </div>
        </section>

        {/* 16-type full breakdown table */}
        <section aria-labelledby="type-table-heading" className="mt-12">
          <h2 id="type-table-heading" className={READING_H2}>
            {type} 기준 16유형 전체 궁합표
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#F8F9FA] text-xs font-extrabold text-[#4E5968]">
                <tr>
                  <th className="px-4 py-3">궁합 등급</th>
                  <th className="px-4 py-3">해당 MBTI 유형</th>
                  <th className="px-4 py-3">관계 특징</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6]">
                {(
                  [
                    ["perfect", perfectList],
                    ["good", goodList],
                    ["explore", exploreList],
                  ] as const
                ).map(([grade, list]) => (
                  <tr key={grade}>
                    <td className="whitespace-nowrap px-4 py-3.5 align-top">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${gradeBadgeClass(grade)}`}
                      >
                        {GRADE_META[grade].label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex flex-wrap gap-1.5">
                        {list.map((partner) => (
                          <Link
                            key={partner}
                            href={`/mbti-compatibility/${canonicalPairSlug(type, partner)}`}
                            className="rounded-lg border border-[#E5E8EB] bg-[#F8F9FA] px-2.5 py-1 text-xs font-bold text-[#191F28] hover:border-[#191F28]"
                          >
                            {partner}
                          </Link>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-5 text-[#4E5968]">
                      {GRADE_META[grade].description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <MbtiCompatInteractive initialMe={type} initialPartner={perfectList[0]} />

        <ContextualStoreCta
          title={`${type} MBTI 궁합 소개팅`}
          category="dating"
          keywords={[`${type} 궁합`, "MBTI 궁합", "대학생 소개팅"]}
          description={pageDescription}
          contentKey={`mbti-${type.toLowerCase()}`}
          showMobileSticky
        />

        {/* FAQ */}
        <section aria-labelledby="type-faq-heading" className="mt-14">
          <h2 id="type-faq-heading" className={`mb-5 ${READING_H2}`}>
            {type} 궁합 자주 묻는 질문
          </h2>
          <dl className="space-y-4">
            {faqs.map((faq) => (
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

        {/* Other 15 types quick navigation */}
        <section aria-labelledby="other-types-heading" className="mt-12 border-t border-[#E5E8EB] pt-8">
          <h2 id="other-types-heading" className="text-base font-extrabold text-[#191F28]">
            다른 MBTI 유형 궁합 보기
          </h2>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {MBTI_TYPES.filter((other) => other !== type).map((other) => (
              <Link
                key={other}
                href={`/mbti-compatibility/${other.toLowerCase()}`}
                className="rounded-xl border border-[#E5E8EB] bg-[#F8F9FA] px-3 py-1.5 text-xs font-bold text-[#191F28] hover:border-[#191F28]"
              >
                {other}
              </Link>
            ))}
          </div>
        </section>

        <MbtiRelatedGuidesSection headingId="type-related-guides-heading" />
      </article>
    </ContentShell>
  );
}

function PairDetailView({ a, b, canonicalSlug }: { a: MbtiType; b: MbtiType; canonicalSlug: string }) {
  const path = `/mbti-compatibility/${canonicalSlug}`;
  const dateModified = STATIC_SITEMAP_LASTMOD["/mbti-compatibility"].slice(0, 10);
  const grade = gradeOf(a, b);
  const meta = GRADE_META[grade];
  const axes = axisAnalysis(a, b);
  const illus = pairIllustration(a, b);
  const faqs = buildPairFaqs(a, b);

  const pageTitle = `${a} × ${b} MBTI 연애 궁합`;
  const pageDescription = `${a}와 ${b}의 연애 궁합은 '${meta.label}'(${meta.description})이에요.`;

  return (
    <ContentShell>
      <JsonLd
        data={[
          articleJsonLd({
            title: pageTitle,
            description: pageDescription,
            path,
            publishedTime: PUBLISHED_DATE,
            modifiedTime: dateModified,
            image: illus.url,
          }),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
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
            { name: "MBTI 궁합표", path: "/mbti-compatibility" },
            { name: `${a} × ${b} 궁합`, path },
          ]),
        ]}
      />

      <article className={READING_SHELL}>
        <nav aria-label="breadcrumb" className="mb-4 text-xs font-semibold text-[#6B7684]">
          <Link href="/" className="hover:underline">
            홈
          </Link>{" "}
          /{" "}
          <Link href="/mbti-compatibility" className="hover:underline">
            MBTI 궁합표
          </Link>{" "}
          / <span className="text-[#191F28]">{a} × {b}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${gradeBadgeClass(grade)}`}
          >
            {meta.label}
          </span>
          <span className="text-xs font-semibold text-[#6B7684]">{meta.description}</span>
        </div>

        <h1 className="mt-3 font-wantedSans text-3xl font-black tracking-tight text-[#191F28] sm:text-4xl">
          {a} × {b} MBTI 연애 궁합
        </h1>
        <p className={`mt-4 ${READING_BODY}`}>
          <strong className="text-[#191F28]">
            {a}와 {b} 조합은 &lsquo;{meta.label}&rsquo; 등급
          </strong>
          으로, {meta.description}이에요. 아래 에너지·정보·결정·생활 4축 해석에서 잘 통하는 지점과 미리 조율할 포인트를 확인해 보세요.
        </p>

        {/* Hero S3 pair illustration */}
        <div className="mt-8 flex justify-center rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-6">
          <div className="relative h-56 w-full max-w-[360px]">
            <Image
              src={illus.url}
              alt={`${a}와 ${b} MBTI 연애 궁합 일러스트`}
              fill
              sizes="(max-width: 640px) 100vw, 360px"
              priority
              className="object-contain"
            />
          </div>
        </div>

        {/* 4-axis breakdown */}
        <section aria-labelledby="pair-axes-heading" className="mt-10">
          <h2 id="pair-axes-heading" className={READING_H2}>
            {a} × {b} 4축 상세 궁합 해석
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {axes.map((item) => (
              <div
                key={item.axis}
                className="rounded-2xl border border-[#E5E8EB] bg-white p-5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-[#191F28]">
                    {item.label} 축 · {item.code}
                  </span>
                  <span className="rounded-full bg-[#F2F4F6] px-2.5 py-0.5 font-bold text-[#333D4B]">
                    {item.shared ? "같은 결" : "서로 다른 결"}
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-[#4E5968]">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <MbtiResultStoreBar
              placement="pair"
              contentKey={`mbti-pair-result-${canonicalSlug}`}
              heading={`${a} × ${b} 연애 궁합, 실제 캠퍼스 소개팅에서 만나볼까요?`}
              description="학교 인증과 관심사 프로필을 보고 대화가 통하는 대학생에게 먼저 인사를 건네 보세요."
            />
          </div>
        </section>

        {/* Side-by-side comparison table */}
        <section aria-labelledby="pair-compare-heading" className="mt-12">
          <h2 id="pair-compare-heading" className={READING_H2}>
            {a} vs {b} 연애 스타일 비교
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E5E8EB] bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#F8F9FA] text-xs font-extrabold text-[#4E5968]">
                <tr>
                  <th className="px-4 py-3">유형</th>
                  <th className="px-4 py-3">연애 스타일</th>
                  <th className="px-4 py-3">첫 만남·소개팅 팁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F6]">
                {(a === b ? [a] : [a, b]).map((t) => (
                  <tr key={t}>
                    <th scope="row" className="whitespace-nowrap px-4 py-3.5 align-top font-black text-[#191F28]">
                      <Link href={`/mbti-compatibility/${t.toLowerCase()}`} className="hover:underline">
                        {t}
                      </Link>
                    </th>
                    <td className="px-4 py-3.5 align-top text-xs leading-5 text-[#333D4B]">
                      <strong className="block text-[#191F28]">{MBTI_PROFILES[t].title}</strong>
                      <span className="mt-1 block text-[#4E5968]">{MBTI_PROFILES[t].summary}</span>
                    </td>
                    <td className="px-4 py-3.5 align-top text-xs leading-5 text-[#4E5968]">
                      {MBTI_PROFILES[t].datingTip}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href={`/mbti-compatibility/${a.toLowerCase()}`}
              className="rounded-xl border border-[#D1D6DB] bg-white px-4 py-2 text-xs font-bold text-[#191F28] hover:bg-[#F2F4F6]"
            >
              {a} 전체 궁합표 보기
            </Link>
            {b !== a ? (
              <Link
                href={`/mbti-compatibility/${b.toLowerCase()}`}
                className="rounded-xl border border-[#D1D6DB] bg-white px-4 py-2 text-xs font-bold text-[#191F28] hover:bg-[#F2F4F6]"
              >
                {b} 전체 궁합표 보기
              </Link>
            ) : null}
            <Link
              href="/mbti-compatibility"
              className="rounded-xl bg-[#191F28] px-4 py-2 text-xs font-bold text-white hover:bg-[#333D4B]"
            >
              16×16 전체 궁합표로 돌아가기
            </Link>
          </div>
        </section>

        <ContextualStoreCta
          title={`${a} ${b} MBTI 궁합 소개팅`}
          category="dating"
          keywords={[`${a} ${b} 궁합`, "MBTI 궁합", "대학생 소개팅"]}
          description={pageDescription}
          contentKey={`mbti-${canonicalSlug}`}
          showMobileSticky
        />

        {/* FAQ */}
        <section aria-labelledby="pair-faq-heading" className="mt-14">
          <h2 id="pair-faq-heading" className={`mb-5 ${READING_H2}`}>
            {a} × {b} 자주 묻는 질문
          </h2>
          <dl className="space-y-4">
            {faqs.map((faq) => (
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

        <MbtiRelatedGuidesSection headingId="pair-related-guides-heading" />
      </article>
    </ContentShell>
  );
}

export default async function MbtiCompatibilitySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const parsed = parseMbtiSlug(slug);
  if (!parsed) {
    notFound();
  }
  if (parsed.needsRedirect) {
    permanentRedirect(`/mbti-compatibility/${parsed.canonicalSlug}`);
  }
  if (parsed.kind === "type") {
    return <TypeDetailView type={parsed.type} />;
  }
  return <PairDetailView a={parsed.a} b={parsed.b} canonicalSlug={parsed.canonicalSlug} />;
}
