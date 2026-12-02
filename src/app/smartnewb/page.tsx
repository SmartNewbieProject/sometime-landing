import type { Metadata } from "next";
import Link from "next/link";
import { ContentShell } from "../_components/public-content/ContentShell";
import { HomeProofSection } from "../_components/public-content/HomeProofSection";
import { JsonLd } from "../_components/public-content/JsonLd";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  buildPageMetadata,
  websiteRef,
} from "../_lib/seo";
import { STATIC_SITEMAP_LASTMOD } from "../_lib/sitemap-helpers";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../_lib/store-links";

const PATH = "/smartnewb";

export const metadata: Metadata = buildPageMetadata({
  title: "스마트뉴비(SmartNewb) 공식 개발자 페이지 · 썸타임 전 서비스 허브",
  description:
    "20대 대학생·졸업생·직장인 소개팅 앱 썸타임(Sometime) 운영사 스마트뉴비 공식 개발자 페이지입니다. 대표 앱 안내, 캠퍼스·사주·MBTI·로테이션 등 전 서비스 디렉토리와 공식 연락처를 확인하세요.",
  path: PATH,
  keywords: [
    "스마트뉴비",
    "SmartNewb",
    "썸타임 개발사",
    "썸타임 운영사",
    "대학생 소개팅 앱",
    "20대 소개팅 앱",
    "썸타임 서비스 안내",
  ],
});

const HERO_STATS = [
  { value: "320곳+", label: "인증 참여 대학", sub: "전국 캠퍼스" },
  { value: "6,000명+", label: "누적 학교 인증", sub: "서류 검토 완료" },
  { value: "4.4", label: "App Store 평점", sub: "Google Play 4.2" },
  { value: "20+", label: "공식 웹 · SEO 허브", sub: "캠퍼스 · 사주 · MBTI" },
];

const TRUST_CARDS = [
  {
    quote: "“아는 사람한테 보일까 봐 망설였다면”",
    title: "같은 학교 · 지인은 마주치지 않게",
    body: "같은 학교·학과 제외 설정과 연락처 기반 지인 차단으로 캠퍼스 안에서의 노출 부담을 줄였어요.",
    chips: ["같은 학교 제외", "연락처 지인 차단", "신고 · 즉시 차단"],
    href: "/block-acquaintances",
    cta: "지인 차단 자세히 보기",
  },
  {
    quote: "“신뢰할 수 있는 사람인지 궁금했다면”",
    title: "프로필 심사 필수, 학교 서류 인증 선택",
    body: "모든 가입자는 운영팀 프로필 심사를 거치고, 학생증·재학증명서 인증을 마치면 프로필에 인증 표시가 붙어요.",
    chips: ["프로필 심사 필수", "24시간 서류 검토", "인증 배지 투명 공개"],
    href: "/verification",
    cta: "학교 인증 기준 보기",
  },
  {
    quote: "“가볍지 않은 또래를 만나고 싶다면”",
    title: "20대 대학생 · 졸업생 · 직장인 중심",
    body: "같은 생활권의 20대 또래를 중심으로 1:1 매칭부터 대학생 미팅, 한일 매칭까지 자연스럽게 이어집니다.",
    chips: ["지역 · 생활권 매칭", "1:1 대학생 미팅", "한일 번역 채팅"],
    href: "/about",
    cta: "썸타임 소개 보기",
  },
];

const SATELLITE_SERVICES = [
  {
    eyebrow: "CAMPUS LIFE",
    title: "캠퍼스 생활정보 · 학식 · 학점계산기",
    desc: "주요 대학교 오늘의 학식 메뉴, 학사일정, 시험 기간 필수 도구인 학점계산기를 한곳에서 제공합니다.",
    href: "/campus",
    chips: ["오늘의 학식", "학사일정", "학점계산기"],
  },
  {
    eyebrow: "SAJU ARCHIVE",
    title: "사주대학 — 20대 연애 사주",
    desc: "사주 오행과 계절 흐름으로 나의 연애 기질과 올해 다가올 인연의 결을 쉽고 정확하게 풀어봅니다.",
    href: "/sajuniv",
    chips: ["오행 연애운", "올해의 인연", "무료 사주 풀이"],
  },
  {
    eyebrow: "OFFLINE MEETING",
    title: "로테이션 소개팅",
    desc: "온라인 텍스트보다 직접 얼굴을 보고 대화하는 게 편한 분들을 위한 20대 오프라인 로테이션 미팅입니다.",
    href: "/rotation",
    chips: ["오프라인 모임", "대학생 · 20대", "사전 신청"],
  },
  {
    eyebrow: "DATING LAB",
    title: "연애 실험실 · 연락 텀 진단",
    desc: "소개팅 후 애매한 답장 간격과 호감 신호를 실제 데이터 기준으로 빠르게 점검해 볼 수 있습니다.",
    href: "/dating-lab/reply-gap-check",
    chips: ["연락 텀 체크", "호감 신호", "1분 진단"],
  },
];

type DirectoryRow = {
  category: string;
  title: string;
  desc: string;
  href: string;
  external?: boolean;
};

const CORE_DIRECTORY: DirectoryRow[] = [
  {
    category: "소개",
    title: "썸타임 서비스 소개",
    desc: "20대 대학생·졸업생·직장인을 위한 매칭 방식과 이용 대상",
    href: "/about",
  },
  {
    category: "인증",
    title: "학교 인증 안내",
    desc: "서류 인증(선택)과 프로필 심사(필수) 기준 상세 안내",
    href: "/verification",
  },
  {
    category: "안전",
    title: "안전 안내",
    desc: "신고·차단·모니터링 등 안전한 만남을 위한 보호 장치",
    href: "/safety",
  },
  {
    category: "기능",
    title: "지인 차단 · 같은 학교 제외",
    desc: "연락처 차단과 같은 학교·학과 제외 설정 방법",
    href: "/block-acquaintances",
  },
  {
    category: "미팅",
    title: "대학생 미팅 (1:1 약속)",
    desc: "캠퍼스 주변에서 자연스럽게 만나는 대학생 미팅 안내",
    href: "/college-meeting",
  },
  {
    category: "글로벌",
    title: "한일 매칭 · 번역 채팅",
    desc: "한국·일본 대학생을 잇는 글로벌 매칭과 자동 번역 대화",
    href: "/korea-japan-matching",
  },
  {
    category: "후기",
    title: "실제 유저 후기",
    desc: "App Store · Google Play 실제 평점과 이용 후기",
    href: "/reviews",
  },
  {
    category: "FAQ",
    title: "자주 묻는 질문",
    desc: "가입 조건, 무료 매칭, 구슬 이용, 탈퇴 등 핵심 Q&A",
    href: "/faq",
  },
];

const CONTENT_DIRECTORY: DirectoryRow[] = [
  {
    category: "비교",
    title: "20대 소개팅 앱 비교 랭킹",
    desc: "주요 소개팅 앱 4종·9종의 인증 방식과 안전장치 객관 비교",
    href: "/dating-app-ranking",
  },
  {
    category: "MBTI",
    title: "MBTI 궁합표 · 16유형 연애 궁합",
    desc: "16가지 MBTI 연애 스타일과 136쌍 궁합 해설",
    href: "/mbti-compatibility",
  },
  {
    category: "대학",
    title: "전국 대학별 썸타임 안내",
    desc: "주요 대학교별 캠퍼스 소개팅 현황과 안내 페이지",
    href: "/university",
  },
  {
    category: "블로그",
    title: "썸타임 스토리 (공식 블로그)",
    desc: "과팅·애프터·연락 텀·캠퍼스 연애 리포트 심층 가이드",
    href: "/blog",
  },
  {
    category: "카드뉴스",
    title: "카드뉴스",
    desc: "짧고 쉽게 읽는 소개팅 팁과 서비스 업데이트 소식",
    href: "/card-news",
  },
  {
    category: "커뮤니티",
    title: "대학생 연애 이야기",
    desc: "캠퍼스 연애 고민과 실제 사연 아카이브",
    href: "/stories",
  },
  {
    category: "JP",
    title: "일본어 공식 안내 (日本語)",
    desc: "일본 대학생을 위한 썸타임 공식 일본어 소개 페이지",
    href: "/ja",
  },
  {
    category: "네이버",
    title: "네이버 공식 블로그",
    desc: "소개팅 실전 가이드와 대학생 연애 칼럼 연재",
    href: "https://blog.naver.com/smartnewb",
    external: true,
  },
];

const BUSINESS_ROWS = [
  { label: "개발사 · 운영사", value: "스마트뉴비 (SmartNewb)" },
  { label: "대표자", value: "전준영" },
  { label: "사업자등록번호", value: "498-05-02914" },
  { label: "통신판매업신고", value: "제2026-대전유성-0328호" },
  {
    label: "사업장 주소",
    value: "대전광역시 유성구 동서대로 125, S9동 한밭인큐베이터타운 405호",
  },
  { label: "고객지원 이메일", value: "notify@smartnewb.com" },
];

export default function SmartNewbDeveloperHubPage() {
  return (
    <ContentShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${absoluteUrl(PATH)}#webpage`,
            name: "스마트뉴비(SmartNewb) 공식 개발자 페이지 · 썸타임 전 서비스 허브",
            description:
              "20대 대학생·졸업생·직장인 소개팅 앱 썸타임 운영사 스마트뉴비 공식 개발자 페이지와 전 서비스 디렉토리.",
            url: absoluteUrl(PATH),
            dateModified: STATIC_SITEMAP_LASTMOD[PATH].slice(0, 10),
            inLanguage: "ko-KR",
            isPartOf: websiteRef(),
            about: {
              "@id": "https://some-in-univ.com/#organization",
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": "https://some-in-univ.com/#organization",
            name: "스마트뉴비",
            alternateName: ["SmartNewb", "썸타임", "Sometime", "some-in-univ"],
            url: "https://some-in-univ.com",
            logo: "https://some-in-univ.com/icons/icon-512.png",
            brand: {
              "@type": "Brand",
              name: "썸타임",
            },
            address: {
              "@type": "PostalAddress",
              streetAddress: "동서대로 125, S9동 한밭인큐베이터타운 405호",
              addressLocality: "유성구",
              addressRegion: "대전광역시",
              addressCountry: "KR",
            },
            contactPoint: {
              "@type": "ContactPoint",
              email: "notify@smartnewb.com",
              url: "https://some-in-univ.com/faq",
              contactType: "customer support",
              availableLanguage: ["ko"],
            },
            sameAs: [
              APP_STORE_URL,
              GOOGLE_PLAY_URL,
              "https://www.instagram.com/sometime.in.univ/",
              "https://blog.naver.com/smartnewb",
              "https://www.youtube.com/@sometime_in_univ",
              "https://namu.wiki/w/%EC%8D%B8%ED%83%80%EC%9E%84(%EC%96%B4%ED%94%8C)",
              "https://www.wikidata.org/wiki/Q142258923",
            ],
          },
          breadcrumbJsonLd([
            { name: "홈", path: "/" },
            { name: "스마트뉴비 개발자 페이지", path: PATH },
          ]),
        ]}
      />

      <div className="bg-white text-[#191F28]">
        {/* 1. Full-bleed Brand Hero (Matches dating-app-ranking #5B2FD0 signature) */}
        <section className="relative overflow-hidden bg-[#5B2FD0] pb-24 pt-12 text-white sm:pb-28 sm:pt-16">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            {/* Top Pill + Breadcrumb */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-white/75">
              <nav aria-label="경로" className="flex items-center gap-2">
                <Link href="/" className="hover:text-white">
                  썸타임 홈
                </Link>
                <span>/</span>
                <span className="font-bold text-white">
                  스마트뉴비 개발자 페이지
                </span>
              </nav>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wider text-white">
                SMARTNEWB · OFFICIAL DEVELOPER HUB
              </span>
            </div>

            <div className="grid items-center gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                <h1 className="text-4xl font-black leading-[1.16] tracking-tight text-white sm:text-[52px]">
                  스마트뉴비가 만드는
                  <br />
                  20대의 안심 소개팅
                </h1>
                <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-white/85 sm:text-lg">
                  대학생 · 졸업생 · 20대 직장인을 위한 학교 인증 소개팅 앱{" "}
                  <strong className="font-extrabold text-white">썸타임</strong>과
                  캠퍼스 생활·연애 웹 서비스를 한곳에서 확인하세요.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-[#191F28] shadow-sm transition hover:bg-[#F2F4F6]"
                  >
                    Google Play 다운로드
                  </a>
                  <a
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#191F28] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-black"
                  >
                    App Store 다운로드
                  </a>
                </div>
              </div>

              {/* Hero Right: Floating Yeoho Visual Card */}
              <div className="md:col-span-5">
                <div className="rounded-[24px] bg-white p-4 shadow-[0_24px_60px_rgba(17,12,46,0.28)]">
                  <img
                    src="/images/yeoho/landing-hero-sketch.webp"
                    alt="스마트뉴비 썸타임 여호 스타일 캠퍼스 커플 일러스트"
                    className="h-auto w-full rounded-2xl object-contain"
                  />
                  <div className="mt-3 flex items-center justify-between border-t border-[#F2F4F6] px-1 pt-3 text-xs">
                    <span className="font-extrabold text-[#191F28]">
                      썸타임 (Sometime)
                    </span>
                    <span className="font-semibold text-[#4E5968]">
                      iOS · Android 공식 앱
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Floating White KPI Bar (Overlapping Hero, dating-app-ranking style) */}
        <section className="relative z-10 mx-auto -mt-12 max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-4 rounded-[24px] bg-white p-6 shadow-[0_18px_50px_rgba(25,31,40,0.10)] ring-1 ring-[#F2F4F6] sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-[#E5E8EB] sm:p-7">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="sm:px-6 sm:first:pl-2 sm:last:pr-2">
                <div className="text-2xl font-black tracking-tight text-[#191F28] sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-bold text-[#191F28]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[#6B7684]">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Satellite Web Services (Toss/dating-app-ranking 24px #F2F4F6 cards) */}
        <section
          className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
          aria-labelledby="ecosystem-heading"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold tracking-wider text-[#6B7684]">
                SMARTNEWB ECOSYSTEM
              </p>
              <h2
                id="ecosystem-heading"
                className="mt-2 text-3xl font-black leading-tight tracking-tight text-[#191F28] sm:text-4xl"
              >
                썸타임과 함께 운영하는
                <br />
                캠퍼스 · 연애 웹 서비스
              </h2>
            </div>
            <p className="text-sm font-medium text-[#4E5968]">
              앱 설치 전에도 누구나 바로 써볼 수 있어요
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SATELLITE_SERVICES.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="group flex flex-col justify-between rounded-[24px] bg-[#F2F4F6] p-7 transition duration-200 hover:-translate-y-0.5 hover:bg-[#EAECEF]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold tracking-widest text-[#6B7684]">
                      {svc.eyebrow}
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-[#191F28] shadow-xs transition group-hover:bg-[#191F28] group-hover:text-white">
                      →
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#191F28]">
                    {svc.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4E5968]">
                    {svc.desc}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {svc.chips.map((chip) => (
                    <span
                      key={chip}
                      className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#333D4B]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. Dark Night Spotlight Band (Matches dating-app-ranking #16142A section) */}
        <section className="bg-[#16142A] py-16 text-white sm:py-22">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-xs font-extrabold tracking-widest text-white/60">
                SOMETIME TRUST STANDARD
              </p>
              <h2 className="mt-2 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">
                학교 밖에서, 확인된 또래를
              </h2>
            </div>

            <div className="grid items-start gap-8 md:grid-cols-12">
              <div className="space-y-4 md:col-span-7">
                {TRUST_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[24px] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-xs transition hover:bg-white/[0.09]"
                  >
                    <p className="text-xs font-semibold text-white/65">
                      {card.quote}
                    </p>
                    <h3 className="mt-1.5 text-lg font-extrabold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {card.body}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {card.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold text-white/90"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                      >
                        {card.cta} →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              {/* Sticky Right Yeoho Trust Illustration */}
              <div className="md:sticky md:top-8 md:col-span-5">
                <div className="rounded-[24px] bg-white p-5 shadow-2xl">
                  <img
                    src="/images/yeoho/trust-safety-overview-yeoho.webp"
                    alt="학교 인증 표시와 지인 차단, 프로필 심사 과정을 담은 여호 일러스트"
                    className="h-auto w-full rounded-xl object-contain"
                  />
                  <div className="mt-4 rounded-xl bg-[#F2F4F6] p-4">
                    <div className="text-xs font-extrabold text-[#191F28]">
                      서류 인증은 선택, 프로필 심사는 필수
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4E5968]">
                      웹과 앱, Google Play · App Store 모두 동일한 기준으로
                      투명하게 안내합니다.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Live Verified Proof & Store Reviews */}
        <section className="mx-auto max-w-5xl px-5 pt-16 sm:px-8 sm:pt-20">
          <div className="mb-4">
            <p className="text-xs font-extrabold tracking-wider text-[#6B7684]">
              VERIFIED PROOF
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight text-[#191F28] sm:text-3xl">
              가입 전에 숫자와 후기로 확인하세요
            </h2>
          </div>
          <div className="rounded-[24px] bg-[#F8F9FA] px-4 py-6 sm:px-6">
            <HomeProofSection />
          </div>
        </section>

        {/* 6. Complete SEO & Official Pages Directory (Clean structured index) */}
        <section
          className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20"
          aria-labelledby="directory-heading"
        >
          <div className="mb-8">
            <p className="text-xs font-extrabold tracking-wider text-[#6B7684]">
              ALL OFFICIAL PAGES
            </p>
            <h2
              id="directory-heading"
              className="mt-1.5 text-3xl font-black tracking-tight text-[#191F28]"
            >
              공식 안내 · 콘텐츠 한눈에 보기
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Core Guides */}
            <div className="rounded-[24px] border border-[#E5E8EB] bg-white p-6">
              <h3 className="mb-4 text-sm font-extrabold text-[#191F28]">
                썸타임 핵심 안내
              </h3>
              <ul className="divide-y divide-[#F2F4F6]">
                {CORE_DIRECTORY.map((row) => (
                  <li key={row.href}>
                    <Link
                      href={row.href}
                      className="group flex items-center justify-between gap-4 py-3.5"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="shrink-0 rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-bold text-[#4E5968]">
                            {row.category}
                          </span>
                          <span className="truncate text-sm font-bold text-[#191F28] group-hover:underline">
                            {row.title}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-[#6B7684]">
                          {row.desc}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#8B95A1] transition group-hover:translate-x-0.5 group-hover:text-[#191F28]">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Content & Comparison Hub */}
            <div className="rounded-[24px] border border-[#E5E8EB] bg-white p-6">
              <h3 className="mb-4 text-sm font-extrabold text-[#191F28]">
                비교 · 궁합 · 스토리 아카이브
              </h3>
              <ul className="divide-y divide-[#F2F4F6]">
                {CONTENT_DIRECTORY.map((row) => {
                  const content = (
                    <>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="shrink-0 rounded-md bg-[#F2F4F6] px-2 py-0.5 text-[11px] font-bold text-[#4E5968]">
                            {row.category}
                          </span>
                          <span className="truncate text-sm font-bold text-[#191F28] group-hover:underline">
                            {row.title}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-[#6B7684]">
                          {row.desc}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#8B95A1] transition group-hover:translate-x-0.5 group-hover:text-[#191F28]">
                        {row.external ? "↗" : "→"}
                      </span>
                    </>
                  );

                  return (
                    <li key={row.href}>
                      {row.external ? (
                        <a
                          href={row.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-4 py-3.5"
                        >
                          {content}
                        </a>
                      ) : (
                        <Link
                          href={row.href}
                          className="group flex items-center justify-between gap-4 py-3.5"
                        >
                          {content}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Official Developer & Business Card (Dark #191F28) */}
        <section
          className="mx-auto max-w-5xl px-5 pb-20 sm:px-8"
          aria-labelledby="developer-info-heading"
        >
          <div className="rounded-[24px] bg-[#191F28] p-7 text-white sm:p-10">
            <div className="grid items-start gap-8 md:grid-cols-12">
              <div className="md:col-span-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/yeoho/gentle-wave.webp"
                    alt="인사하는 여호"
                    className="h-14 w-14 rounded-2xl bg-white p-1.5 object-contain"
                  />
                  <div>
                    <p className="text-[11px] font-extrabold tracking-widest text-white/55">
                      OFFICIAL DEVELOPER
                    </p>
                    <h2
                      id="developer-info-heading"
                      className="text-xl font-black text-white"
                    >
                      스마트뉴비
                    </h2>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-white/70">
                  서비스 문의, 제휴, 보도자료 요청은 공식 고객지원 이메일로
                  보내주세요.
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-xs font-bold text-white/85">
                  <a
                    href="https://www.instagram.com/sometime.in.univ/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Instagram ↗
                  </a>
                  <a
                    href="https://www.youtube.com/@sometime_in_univ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    YouTube ↗
                  </a>
                  <Link
                    href="/press"
                    className="underline underline-offset-4 hover:text-white"
                  >
                    Press
                  </Link>
                </div>
              </div>

              <div className="md:col-span-8">
                <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                  {BUSINESS_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="border-b border-white/10 pb-3"
                    >
                      <dt className="text-[11px] font-semibold text-white/55">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-white">
                        {row.label === "고객지원 이메일" ? (
                          <a
                            href={`mailto:${row.value}`}
                            className="underline decoration-white/30 underline-offset-4 hover:decoration-white"
                          >
                            {row.value}
                          </a>
                        ) : (
                          row.value
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-white/70">
                  <a
                    href="https://ruby-composer-6d2.notion.site/1cd1bbec5ba180a3a4bbdf9301683145"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    개인정보처리방침 전문 ↗
                  </a>
                  <span>·</span>
                  <Link href="/privacy/easy" className="hover:text-white">
                    쉬운 개인정보 안내
                  </Link>
                  <span>·</span>
                  <Link
                    href="/community-guidelines"
                    className="hover:text-white"
                  >
                    커뮤니티 가이드라인
                  </Link>
                  <span>·</span>
                  <a
                    href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=4980502914"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    사업자정보 확인 ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </ContentShell>
  );
}
