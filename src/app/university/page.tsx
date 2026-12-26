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
  READING_LINK,
  READING_SHELL,
} from "../_components/public-content/reading-styles";
import { isOtherAppPath } from "../_lib/other-app-paths";
import { absoluteUrl, breadcrumbJsonLd, buildPageMetadata, websiteRef } from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";
import { UNIVERSITY_REGION_LABELS, universityDisplayName } from "../_lib/university-display";
import { getListedUniversities } from "../_lib/university-listing";

export const revalidate = 300;

const PATH = "/university";
const TITLE = "지역별·학교별 대학생 소개팅 안내 (서울·부산·대전·경기·대구·광주) | 썸타임";
const DESCRIPTION =
  "서울·부산·대전·경기·인천·대구·광주 등 전국 주요 대학별 학교 인증 소개팅 안내. 같은 학교·학과 제외와 지역 생활권 1:1 매칭 정보를 학교별로 확인하세요.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "학교별 소개팅",
    "부산 대학생 소개팅 앱 추천",
    "서울 대학생 소개팅 앱",
    "대전 대학생 소개팅 앱",
    "대구 대학생 소개팅 앱",
    "광주 대학생 소개팅 앱",
    "학교 인증 소개팅",
    "썸타임",
  ],
});

const REGIONAL_CAMPUS_HUBS = [
  { label: "부산 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/busan" },
  { label: "서울 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/seoul" },
  { label: "경기 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/gyeonggi" },
  { label: "대전 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/daejeon" },
  { label: "대구 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/daegu" },
  { label: "광주 대학 학식·캠퍼스 허브", href: "https://some-in-univ.com/campus/region/gwangju" },
] as const;

const UNIVERSITY_INDEX_LINKS = [
  { label: "학교 인증 방법 보기", href: "/verification" },
  { label: "2026 소개팅 어플 9종 비교", href: "/dating-app-ranking/all" },
  { label: "지인 차단·같은 학교 제외", href: "/block-acquaintances" },
  { label: "대학생 과팅·미팅 vs 1:1 약속", href: "/college-meeting" },
] as const;

const PRIORITY_REGION_GROUPS = [
  { code: "BSN", title: "부산권 대학" },
  { code: "DJN", title: "대전권 대학" },
  { code: "DGU", title: "대구권 대학" },
  { code: "GWJ", title: "광주권 대학" },
  { code: "SEL", title: "서울권 대학" },
  { code: "KYG", title: "경기권 대학" },
  { code: "ICN", title: "인천권 대학" },
] as const;

export default async function UniversityIndexPage() {
  const listed = await getListedUniversities();
  if (listed.length === 0) {
    // 빈 목록을 그대로 렌더하면 색인된 안내 페이지가 비어 버린다. 실패시켜 직전 정상본을 유지한다.
    throw new Error("University index has no listed universities");
  }

  const items = listed
    .map((university) => ({
      path: `/university/${encodeURIComponent(university.code)}`,
      label: `${universityDisplayName(university)} 소개팅`,
      region: university.region ?? null,
      regionLabel: university.region ? UNIVERSITY_REGION_LABELS[university.region] : undefined,
    }))
    .sort((a, b) => a.label.localeCompare(b.label, "ko"));

  const regionalHighlights = PRIORITY_REGION_GROUPS.map((group) => ({
    ...group,
    universities: items.filter((item) => item.region === group.code),
  })).filter((group) => group.universities.length > 0);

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
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: "학교별 안내", path: PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "학교별 대학생 소개팅 안내",
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.label,
              url: absoluteUrl(item.path),
            })),
          },
        ]}
      />
      <div className={READING_SHELL}>
        <ContentBreadcrumb items={[{ href: "/", label: "홈" }, { label: "학교별 안내" }]} />
        <PageHeader
          eyebrow="UNIVERSITY GUIDE · 2026"
          title="지역별·학교별 대학생 소개팅 안내"
          lead="서울·부산·대전·경기·인천·대구·광주 등 주요 캠퍼스별 학교 인증 소개팅 안내와 지역 생활권 매칭 기준을 확인하세요."
          className="mb-6"
        />

        <OneTapStoreBar
          eyebrow="SOMETIME CAMPUS"
          heading="내 학교 인증하고 같은 지역 20대 또래 만나기"
          description="같은 학교·학과 제외 · 연락처 해시 지인 차단 · 외모 점수 심사 없음"
          surface="landing_university"
          contentKey="university-index"
          placement="university-index-hero"
          tone="primary"
        />

        {regionalHighlights.length > 0 ? (
          <section aria-labelledby="regional-university-groups" className="mt-10">
            <h2 id="regional-university-groups" className={`mb-4 ${READING_H2}`}>
              권역별 대학생 소개팅 바로가기
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {regionalHighlights.map((group) => (
                <div
                  key={group.code}
                  className="rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5"
                >
                  <h3 className="text-base font-extrabold text-[#191F28]">{group.title}</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.universities.slice(0, 6).map((item) => (
                      <li key={item.path}>
                        <Link
                          href={item.path}
                          className="inline-flex min-h-9 items-center rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-sm font-semibold text-[#191F28] transition-colors hover:border-[#B0B8C1]"
                        >
                          {item.label.replace(/ 소개팅$/, "")}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {!regionalHighlights.some((g) => g.code === "GWJ") ? (
                <div className="rounded-2xl border border-[#E5E8EB] bg-[#F8F9FA] p-5">
                  <h3 className="text-base font-extrabold text-[#191F28]">광주권 대학</h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {[
                      { path: "/university/GWJGNU", label: "전남대학교" },
                      { path: "/university/GWJCAU", label: "조선대학교" },
                      { path: "/university/GWJGIST", label: "광주과학기술원" },
                    ].map((item) => (
                      <li key={item.path}>
                        <Link
                          href={item.path}
                          className="inline-flex min-h-9 items-center rounded-xl border border-[#E5E8EB] bg-white px-3 py-1.5 text-sm font-semibold text-[#191F28] transition-colors hover:border-[#B0B8C1]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        <nav aria-label="학교 목록" className="mt-10">
          <h2 className={`mb-4 ${READING_H2}`}>주요 학교별 안내</h2>
          <ul className="divide-y divide-[#E5E8EB] border-y border-[#E5E8EB]">
            {items.map((item) => (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className="flex min-h-12 items-center justify-between gap-3 py-4 text-lg font-bold tracking-[-0.02em] text-[#191F28] transition-colors duration-150 hover:text-[#4E5968]"
                >
                  <span>{item.label}</span>
                  {item.regionLabel ? (
                    <span className="shrink-0 rounded-full bg-[#F2F4F6] px-2.5 py-0.5 text-xs font-semibold text-[#4E5968]">
                      {item.regionLabel}
                    </span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="regional-campus-hubs" className="mt-12">
          <h2 id="regional-campus-hubs" className={`mb-3 ${READING_H2}`}>
            지역별 캠퍼스 학식·생활정보 허브
          </h2>
          <p className={`mb-4 ${READING_BODY}`}>
            부산·서울·경기·대전·대구·광주 등 권역별 대학 학식과 공지·학사일정도 썸타임 캠퍼스
            허브에서 함께 확인할 수 있어요.
          </p>
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-5">
            {REGIONAL_CAMPUS_HUBS.map((hub) => (
              <li key={hub.href}>
                <a
                  href={hub.href}
                  className={`inline-flex min-h-11 items-center py-2 text-[16px] leading-6 ${READING_LINK}`}
                >
                  {hub.label} →
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E5E8EB] pt-6">
          {UNIVERSITY_INDEX_LINKS.map((link) => {
            const Tag = isOtherAppPath(link.href) ? "a" : Link;
            return (
              <Tag
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-11 items-center ${READING_LINK}`}
              >
                {link.label}
              </Tag>
            );
          })}
        </div>
      </div>
    </ContentShell>
  );
}
