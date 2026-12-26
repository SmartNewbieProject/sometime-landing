import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ContentBreadcrumb } from "../../_components/public-content/ContentBreadcrumb";
import { ContentShell } from "../../_components/public-content/ContentShell";
import { JsonLd } from "../../_components/public-content/JsonLd";
import { OneTapStoreBar } from "../../_components/public-content/OneTapStoreBar";
import { PageHeader } from "../../_components/public-content/PageHeader";
import {
  READING_BODY,
  READING_H2,
  READING_LINK,
  READING_SHELL,
} from "../../_components/public-content/reading-styles";
import { StoreInstallCta } from "../../_components/public-content/StoreInstallCta";
import { isOtherAppPath } from "../../_lib/other-app-paths";
import { getUniversityPage } from "../../_lib/public-content";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, websiteRef } from "../../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../../_lib/sitemap-helpers";
import {
  buildUniversityCampusLinks,
  buildUniversityFaqs,
  buildUniversityRegionalContext,
  buildUniversityRelatedLinks,
  UNIVERSITY_PROOF_FACTS,
} from "../../_lib/university-aeo";
import { canonicalUniversityPath } from "../../_lib/university-canonical";
import { UNIVERSITY_REGION_LABELS, universityDisplayName } from "../../_lib/university-display";

type PageProps = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  const data = await getUniversityPage(code);
  if (!data) return { robots: { index: false, follow: false } };
  const canonicalPath = canonicalUniversityPath(code, data);
  if (canonicalPath) return { alternates: { canonical: canonicalPath }, robots: { index: false, follow: true } };

  const displayName = universityDisplayName(data.university);
  const regionLabel = data.university.region ? UNIVERSITY_REGION_LABELS[data.university.region] : undefined;
  const regional = buildUniversityRegionalContext({
    displayName,
    region: data.university.region,
    regionLabel,
  });

  return buildPageMetadata({
    title: `${displayName} 소개팅 — ${regional.metaTitleSuffix} | 썸타임`,
    description: `${displayName} 학생을 위한 ${regional.shortRegion} 대학생 소개팅 앱 추천 기준, 학교 인증 방법, 같은 학교·학과 제외와 인근 캠퍼스 1:1 매칭 정보를 확인하세요.`,
    path: `/university/${encodeURIComponent(data.university.code)}`,
    keywords: [
      `${displayName} 소개팅`,
      `${displayName} 대학생 소개팅`,
      ...regional.keywords,
      "학교 인증 소개팅",
      "썸타임",
    ],
  });
}

export default async function UniversityPage({ params }: PageProps) {
  const { code } = await params;
  const data = await getUniversityPage(code);
  if (!data) notFound();
  const canonicalPath = canonicalUniversityPath(code, data);
  if (canonicalPath) permanentRedirect(canonicalPath);

  const { university } = data;
  const path = `/university/${encodeURIComponent(university.code)}`;
  const regionLabel = university.region ? UNIVERSITY_REGION_LABELS[university.region] : undefined;
  const displayName = universityDisplayName(university);
  const regional = buildUniversityRegionalContext({
    displayName,
    region: university.region,
    regionLabel,
  });
  const faqs = buildUniversityFaqs({
    displayName,
    region: university.region,
    regionLabel,
  });
  const campusLinks = buildUniversityCampusLinks({
    code: university.code,
    displayName,
    region: university.region,
  });
  const relatedLinks = buildUniversityRelatedLinks({
    region: university.region,
  });
  const contentKey = `univ-${university.code.toLowerCase()}`;

  return (
    <ContentShell>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: "학교별 안내", path: "/university" },
            { name: `${displayName} 소개팅`, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${absoluteUrl(path)}#webpage`,
            name: `${displayName} 소개팅 — ${regional.metaTitleSuffix}`,
            url: absoluteUrl(path),
            dateModified: STATIC_SITEMAP_LASTMOD["/university"].slice(0, 10),
            inLanguage: "ko-KR",
            isPartOf: websiteRef(),
            about: { "@type": "CollegeOrUniversity", name: displayName },
            description: `${displayName} 학생을 위한 ${regional.shortRegion} 지역 학교 인증 대학생 소개팅과 캠퍼스 매칭 안내`,
          },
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
        ]}
      />
      <div className={READING_SHELL}>
        <ContentBreadcrumb
          items={[
            { href: "/", label: "홈" },
            { href: "/university", label: "학교별 안내" },
            { label: `${displayName} 소개팅` },
          ]}
        />
        <PageHeader
          eyebrow={`UNIVERSITY MATCHING · ${regional.shortRegion}`}
          title={`${displayName} 소개팅`}
          lead={`${displayName} 학생을 위한 ${regional.shortRegion} 생활권 학교 인증 대학생 소개팅 기준과 공식 앱 이용 경로를 안내해요.`}
          className="mb-6"
        />

        {/* Hero-adjacent 1-tap OS-aware OneLink CTA */}
        <OneTapStoreBar
          eyebrow={`${regional.shortRegion} CAMPUS MATCHING`}
          heading={`${displayName} 학생이라면 1탭으로 썸타임 시작하기`}
          description="학생증·재학·졸업 서류 신뢰 배지 · 같은 학교·학과 제외 · 연락처 지인 차단 지원"
          surface="landing_university"
          contentKey={contentKey}
          placement="university-hero"
          tone="primary"
          ariaLabel={`${displayName} 썸타임 앱 바로 시작`}
        />

        <section aria-labelledby="regional-dating-context" className="mt-10">
          <h2 id="regional-dating-context" className={READING_H2}>
            {regional.heading}
          </h2>
          <p className={`mt-4 break-keep ${READING_BODY}`}>{regional.summary}</p>
          <ul className="mt-4 list-disc space-y-2 pl-6">
            {regional.highlights.map((item) => (
              <li key={item} className={`break-keep ${READING_BODY}`}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="school-information" className="mt-10">
          <h2 id="school-information" className={READING_H2}>
            등록된 학교 정보
          </h2>
          <dl className="mt-4 divide-y divide-[#E5E8EB] border-y border-[#E5E8EB]">
            <div className="py-4">
              <dt className="text-sm font-semibold text-[#4E5968]">학교</dt>
              <dd className="mt-1 break-keep text-xl font-bold tracking-[-0.02em] text-[#191F28]">{university.name}</dd>
            </div>
            {regionLabel ? (
              <div className="py-4">
                <dt className="text-sm font-semibold text-[#4E5968]">서비스 학교 데이터 등록 지역</dt>
                <dd className="mt-1 break-keep text-xl font-bold tracking-[-0.02em] text-[#191F28]">{regionLabel}</dd>
              </div>
            ) : null}
          </dl>
        </section>

        <section className="mt-10" aria-labelledby="sometime-matching-facts">
          <h2 id="sometime-matching-facts" className={READING_H2}>
            {displayName} 학생이 확인하는 썸타임 핵심 기준
          </h2>
          <dl className="mt-4 divide-y divide-[#E5E8EB] border-y border-[#E5E8EB]">
            {UNIVERSITY_PROOF_FACTS.map((fact) => (
              <div key={fact.label} className="py-4">
                <dt className="text-sm font-semibold text-[#4E5968]">{fact.label}</dt>
                <dd className="mt-1 break-keep text-[16px] font-semibold leading-6 text-[#191F28]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-10" aria-labelledby="campus-life-links">
          <h2 id="campus-life-links" className={READING_H2}>
            {displayName} 캠퍼스 생활정보 함께 보기
          </h2>
          <p className={`mt-3 break-keep ${READING_BODY}`}>
            썸타임 캠퍼스 생활정보에서 {displayName}의 최신 학식·공지사항·학사일정과{" "}
            {regional.shortRegion} 지역 대학 정보도 바로 확인할 수 있어요.
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            {campusLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`inline-flex min-h-11 items-center py-2 text-[16px] leading-6 ${READING_LINK}`}
                >
                  {link.label} →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10" aria-labelledby="before-starting">
          <h2 id="before-starting" className={READING_H2}>
            시작하기 전에 확인하세요
          </h2>
          <p className={`mt-4 break-keep ${READING_BODY}`}>
            실제 이용 가능 여부, 추천 범위와 매칭 결과는 시점과 앱 설정에 따라 달라질 수 있으므로
            앱의 현재 안내를 확인해 주세요.
          </p>
          <Link href="/verification" className={`mt-3 inline-flex min-h-11 items-center ${READING_LINK}`}>
            학교 인증 방법 보기
          </Link>
        </section>

        <section className="mt-12 border-t border-[#E5E8EB] pt-8" aria-labelledby="university-faq">
          <h2 id="university-faq" className={`mb-6 ${READING_H2}`}>
            자주 묻는 질문
          </h2>
          <dl className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-[#E5E8EB] pb-6">
                <dt className="text-lg font-bold text-[#191F28]">{faq.question}</dt>
                <dd className={`mt-2 ${READING_BODY}`}>{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-10">
          <StoreInstallCta
            surface="landing_university"
            contentKey={contentKey}
            heading={`${displayName} 학생이라면 공식 앱에서 확인하세요`}
            description="학교 인증을 진행한 뒤 현재 이용 가능한 매칭 기능과 지역 범위를 앱에서 확인할 수 있어요."
            showMobileSticky
          />
        </div>

        <section className="mt-10 border-t border-[#E5E8EB] pt-8" aria-labelledby="university-related">
          <h2 id="university-related" className="mb-3 text-[15px] font-bold text-[#4E5968]">
            관련 안내 바로가기
          </h2>
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
            {relatedLinks.map((link) => {
              const cls = `inline-flex min-h-11 items-center py-2 text-[16px] leading-6 ${READING_LINK}`;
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
      </div>
    </ContentShell>
  );
}
