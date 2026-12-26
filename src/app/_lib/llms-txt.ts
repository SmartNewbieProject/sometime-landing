import { allFaqItems } from "./faq";
import { getCardNewsLifecycle } from "./public-content-lifecycle";
import { blogArticleUrl, SITE_URL } from "./public-content";
import type { CardNews, SometimeArticleListItem } from "./public-content";
import {
  ABOUT_PAGE,
  BLOCK_ACQUAINTANCES_FAQS,
  BLOCK_ACQUAINTANCES_PAGE,
  BLOCK_COMPETITOR_AS_OF,
  BLOCK_COMPETITOR_ROWS,
  COLLEGE_MEETING_AS_OF,
  COLLEGE_MEETING_COMPARISON_ROWS,
  COLLEGE_MEETING_FAQS,
  COLLEGE_MEETING_PAGE,
  KOREA_JAPAN_MATCHING_FAQS,
  KOREA_JAPAN_MATCHING_PAGE,
  PRIVACY_EASY_PAGE,
  VERIFICATION_FAQS,
  VERIFICATION_PAGE,
  type PublicInfoFaq,
  type PublicInfoPage,
} from "./public-info-pages";
import {
  REPLY_GAP_BENCHMARK,
  REPLY_GAP_FAQS,
  REPLY_GAP_TIME_BANDS,
} from "./reply-gap-check";
import {
  SAFETY_ANSWER,
  SAFETY_AS_OF,
  SAFETY_CHECKLIST_ROWS,
  SAFETY_FAQS,
} from "./safety";
import { isOperationalNoticeTitle, isSitemapBlogSlug } from "./sitemap-helpers";

// Facts here are the ones already stated on /about, /faq and /verification.
// Counts that change daily (verified users, schools) stay on /about, where they carry a date.
const HEADER = `# 썸타임

> 썸타임은 한국 기준 연 나이 19세~만 29세의 대학 재학생·대학원생·졸업생·직장인·인턴을 연결하는 20대 소개팅 앱입니다. 학생증·재학증명서·졸업증명서·직장 서류 제출로 선택적 신뢰 배지 인증을 지원하고, 같은 학교·학과 제외와 연락처 기반 지인 차단으로 아는 사람에게 노출되는 부담을 줄입니다. 운영사는 스마트뉴비입니다. iOS와 Android를 지원합니다.

- 프로필 심사 승인이 끝나기 전에는 프로필이 다른 이용자에게 보이지 않습니다.
- 무료로 시작할 수 있고 일부 기능은 유료입니다. 비용과 조건은 앱에서 사용 전에 안내합니다.
- 실제 매칭 범위와 이용 가능한 기능은 앱의 현재 안내를 기준으로 합니다.

## 서비스 안내

- [썸타임이란](${SITE_URL}/about): 서비스 소개, 이용 흐름, 운영사 정보, 인증 현황
- [스마트뉴비 공식 개발자 페이지](${SITE_URL}/smartnewb): 썸타임 개발사 스마트뉴비 공식 허브 — 서비스 라인업, 신뢰·안전 원칙, 스토어 평점 및 핵심 가이드 모음
- [자주 묻는 질문](${SITE_URL}/faq): 이용 대상, 학교 인증, 요금, 사진 공개, 신고·차단
- [소개팅 어플 순위](${SITE_URL}/dating-app-ranking): 썸타임·연픽·클럽트웬티·하루야 20대·대학생 소개팅 앱 4곳을 App Store 순위·평점과 함께 비교
- [소개팅 어플 추천 순위 2026](${SITE_URL}/dating-app-ranking/all): 20대·대학생·무료 소개팅 어플 추천 9종(틴더·위피·글램·스카이피플·정오의데이트·연픽·하루야·클럽트웬티·썸타임) 무료 범위·지인 차단·유형별 비교
- [대학생 미팅](${SITE_URL}/college-meeting): 2:2 미팅 대신 시간·장소를 먼저 정해 1:1로 만나는 썸타임 약속 안내(올리는 법, 비용, 규칙)
- [한일 매칭 안내](${SITE_URL}/korea-japan-matching): 일본 대학생·20대 회원과 자동 번역 프로필·편지·채팅으로 만나는 한일 매칭 기능 안내
- [지인 차단 소개팅 앱 추천·7곳 비교](${SITE_URL}/block-acquaintances): 썸타임·클럽트웬티·블릿·스카이피플·글램·틴더·위피 지인 차단 비교표와 연락처 해시 차단·같은 학교·학과 분리 제외 안내
- [썸타임 로테이션 소개팅](${SITE_URL}/rotation): 대학생 오프라인 로테이션 소개팅 일정과 신청 안내
- [썸타임 사주대학](${SITE_URL}/sajuniv): 연애 사주와 연애운 풀이 서비스
- [썸타임 연애 실험실](${SITE_URL}/dating-lab): 연애 성향 테스트와 캠퍼스 연애 콘텐츠
- [소개팅 연락 텀 호감도 자가진단](${SITE_URL}/dating-lab/reply-gap-check): 7개 신호로 30초 만에 확인하는 무료 소개팅 호감도·연락 텀 테스트
- [MBTI 연애 궁합표](${SITE_URL}/mbti-compatibility): 16×16 MBTI 연애 궁합표, 16유형별 찰떡궁합과 에너지·정보·결정·생활 4축 해석
- [썸타임 후기](${SITE_URL}/reviews): App Store·Google Play 평점과 대표 후기
- [학교 인증 안내](${SITE_URL}/verification): 인증 경로와 제출 자료 처리 원칙
- [안전 안내](${SITE_URL}/safety): 신고·차단, 위반 조치, 미성년자 보호, 위급 연락처
- [쉬운 개인정보 안내](${SITE_URL}/privacy/easy): 개인정보 처리 원칙 요약
- [커뮤니티 가이드라인](${SITE_URL}/community-guidelines): 기본 이용 규칙
- [앱 다운로드](${SITE_URL}/download): App Store와 Google Play 공식 링크
- [학교별 안내](${SITE_URL}/university): 학교별 인증과 이용 경로
`;

const FOOTER = `
## 문의

- [프레스 안내](${SITE_URL}/press): 공식 소개와 언론 문의
- 고객센터: notify@smartnewb.com

## Optional

- [전체 안내 (llms-full.txt)](${SITE_URL}/llms-full.txt)
- [일본어 안내 (ja/llms.txt)](${SITE_URL}/ja/llms.txt)
- [일본어 공식 페이지 (Sometime JP)](${SITE_URL}/ja)
- [블로그 RSS](${SITE_URL}/feed.xml)
- [사이트맵](${SITE_URL}/sitemap.xml)
`;

function oneLine(value?: string | null): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

function entry(title: string, url: string, summary?: string | null): string {
  const text = oneLine(summary);
  return text ? `- [${oneLine(title)}](${url}): ${text}` : `- [${oneLine(title)}](${url})`;
}

function byNewest<T extends { publishedAt?: string | null }>(a: T, b: T): number {
  return new Date(b.publishedAt ?? 0).valueOf() - new Date(a.publishedAt ?? 0).valueOf();
}

/**
 * llms.txt lists only what the sitemap submits for indexing: Naver mirrors and jp- posts are
 * noindex elsewhere, and card-news notices, campaigns and duplicates are not reading material.
 */
export function buildLlmsTxt(input: {
  articles: SometimeArticleListItem[];
  cardNews: CardNews[];
}): string {
  const articles = input.articles
    .filter((article) => isSitemapBlogSlug(article.slug) && article.publishedAt)
    .sort(byNewest)
    .map((article) =>
      entry(article.title, blogArticleUrl(article.slug), article.excerpt ?? article.subtitle),
    );

  const cardNews = input.cardNews
    .filter((item) => {
      const lifecycle = getCardNewsLifecycle(item.id);
      return (
        item.publishedAt &&
        lifecycle.intent === "editorial" &&
        !lifecycle.canonicalId &&
        !lifecycle.canonicalPath &&
        !isOperationalNoticeTitle(item.title)
      );
    })
    .sort(byNewest)
    .map((item) =>
      entry(item.title, `${SITE_URL}/card-news/${item.id}`, item.description ?? item.subtitle),
    );

  const sections = [HEADER];
  if (articles.length) sections.push(`## 블로그\n\n${articles.join("\n")}\n`);
  if (cardNews.length) sections.push(`## 카드뉴스\n\n${cardNews.join("\n")}\n`);
  sections.push(FOOTER);
  return sections.join("\n");
}

function renderInfoPageSection(
  path: string,
  page: PublicInfoPage,
  faqs?: PublicInfoFaq[],
): string {
  const lines: string[] = [
    `## ${page.title} (${SITE_URL}${path})`,
    "",
    ...page.answer.map((line) => `> ${line}`),
    "",
  ];
  for (const section of page.sections) {
    lines.push(`### ${section.heading}`, "");
    if (section.body) {
      for (const p of section.body) lines.push(p, "");
    }
    if (section.items) {
      for (const item of section.items) lines.push(`- ${item}`);
      lines.push("");
    }
  }
  if (faqs?.length) {
    lines.push("### 자주 묻는 질문", "");
    for (const faq of faqs) {
      lines.push(`- **Q. ${faq.question}** ${faq.answer}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function renderBlockCompetitorTable(): string {
  const header = [
    `### 지인 차단 소개팅 앱 7곳 비교 (${BLOCK_COMPETITOR_AS_OF} 한국 App Store·Google Play 공식 설명 및 썸타임 앱 실제 기능 기준)`,
    "",
    "| 앱 이름 | 연락처 지인 차단 | 학교·직장 단위 제외 | 사진 노출 보호 | 주요 대상 |",
    "|---|---|---|---|---|",
  ];
  const rows = BLOCK_COMPETITOR_ROWS.map(
    (row) =>
      `| ${row.app} | ${row.contactBlock} | ${row.groupExclude} | ${row.photoProtection} | ${row.audience} |`,
  );
  return [...header, ...rows, ""].join("\n");
}

function renderCollegeMeetingTable(): string {
  const header = [
    `### 2026 대학생 과팅·미팅 앱 비교 (${COLLEGE_MEETING_AS_OF} 기준)`,
    "",
    "| 서비스 | 만남 방식 | 인증·프로필 | 지인·노출 방지 | 추천 대상 |",
    "|---|---|---|---|---|",
  ];
  const rows = COLLEGE_MEETING_COMPARISON_ROWS.map(
    (row) =>
      `| ${row.app} | ${row.format} | ${row.verification} | ${row.privacy} | ${row.bestFor} |`,
  );
  return [...header, ...rows, ""].join("\n");
}

function renderSafetyFullSection(): string {
  const lines = [
    `## 썸타임 안전 안내 (${SITE_URL}/safety)`,
    "",
    ...SAFETY_ANSWER.map((line) => `> ${line}`),
    "",
    `### 2026 안전한 20대·대학생 소개팅 앱 체크리스트 (${SAFETY_AS_OF} 기준)`,
    "",
    "| 안전 항목 | 썸타임 적용 장치 | 앱 선택 시 확인할 점 |",
    "|---|---|---|",
    ...SAFETY_CHECKLIST_ROWS.map(
      (row) => `| ${row.item} | ${row.sometime} | ${row.checkBeforeUse} |`,
    ),
    "",
    "### 자주 묻는 질문",
    "",
    ...SAFETY_FAQS.map((faq) => `- **Q. ${faq.question}** ${faq.answer}`),
    "",
  ];
  return lines.join("\n");
}

function renderReplyGapFullSection(): string {
  const lines = [
    `## 소개팅 후 연락 텀·답장 속도 호감도 자가진단 (${SITE_URL}/dating-lab/reply-gap-check)`,
    "",
    `> ${REPLY_GAP_BENCHMARK}`,
    "",
    "### 시간대별 소개팅 연락 텀·답장 속도 해석표",
    "",
    "| 경과 시간 | 먼저 확인할 변수 | 추천 행동 | 피해야 할 행동 |",
    "|---|---|---|---|",
    ...REPLY_GAP_TIME_BANDS.map(
      (row) => `| ${row.window} | ${row.variables} | ${row.recommended} | ${row.avoid} |`,
    ),
    "",
    "### 자주 묻는 질문",
    "",
    ...REPLY_GAP_FAQS.map((faq) => `- **Q. ${faq.question}** ${faq.answer}`),
    "",
  ];
  return lines.join("\n");
}

export function buildLlmsFullTxt(input: {
  articles: SometimeArticleListItem[];
  cardNews: CardNews[];
}): string {
  const base = buildLlmsTxt(input);
  const fullPages = [
    renderInfoPageSection("/about", ABOUT_PAGE),
    renderInfoPageSection("/korea-japan-matching", KOREA_JAPAN_MATCHING_PAGE, KOREA_JAPAN_MATCHING_FAQS),
    `${renderInfoPageSection("/block-acquaintances", BLOCK_ACQUAINTANCES_PAGE, BLOCK_ACQUAINTANCES_FAQS)}\n${renderBlockCompetitorTable()}`,
    `${renderInfoPageSection("/college-meeting", COLLEGE_MEETING_PAGE, COLLEGE_MEETING_FAQS)}\n${renderCollegeMeetingTable()}`,
    renderInfoPageSection("/verification", VERIFICATION_PAGE, VERIFICATION_FAQS),
    renderSafetyFullSection(),
    renderReplyGapFullSection(),
    renderInfoPageSection("/privacy/easy", PRIVACY_EASY_PAGE),
  ];
  const faqSection = [
    `## 자주 묻는 질문 (${SITE_URL}/faq)`,
    "",
    ...allFaqItems().map((item) => `- **Q. ${oneLine(item.question)}** ${oneLine(item.answer)}`),
    "",
  ].join("\n");
  return `${base}\n---\n\n# 주요 서비스 상세 안내 (Full Context)\n\n${fullPages.join("\n")}\n${faqSection}`;
}
