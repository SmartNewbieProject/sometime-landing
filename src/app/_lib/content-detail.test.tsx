import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import CardNewsPage, { generateMetadata } from "../card-news/[id]/page";
import CommunityPage from "../community/[id]/page";
import DownloadPage from "../download/page";
import FaqPage from "../faq/page";
import MbtiHub, { metadata as mbtiMetadata } from "../mbti-compatibility/page";
import MbtiSlugPage from "../mbti-compatibility/[slug]/page";
import BlockAcquaintancesPage, {
  metadata as blockMetadata,
} from "../block-acquaintances/page";
import BlogIndexPage from "../blog/page";
import BlogPage, { generateMetadata as blogMetadata } from "../blog/[slug]/page";
import CollegeMeetingPage, { metadata as collegeMeetingMetadata } from "../college-meeting/page";
import DatingLabHubPage from "../dating-lab/page";
import ReplyGapCheckPage from "../dating-lab/reply-gap-check/page";
import ReviewsPage from "../reviews/page";
import SafetyPage from "../safety/page";
import UniversityPage, { generateMetadata as universityMetadata } from "../university/[code]/page";
import VerificationPage from "../verification/page";
import { NAVER_TABLE_RECOVERIES } from "./naver-table-recovery";
import { ContentMedia } from "../_components/public-content/ContentMedia";
import { deeplinkToApp, resolveDeeplinkStore } from "./utils";
import { InfoPageBody } from "../_components/public-content/InfoPageBody";
import { ABOUT_PAGE } from "./public-info-pages";
import DownloadSection from "../_components/desktop/DownloadSection";
import Seventh from "../_components/mobile/section/Seventh";

function renderDetail(element: ReactNode) {
  return renderToStaticMarkup(<PathnameContext.Provider value="/card-news">{element}</PathnameContext.Provider>);
}

test("confirmed duplicate has a permanent canonical redirect", async () => {
  await assert.rejects(CardNewsPage({ params: Promise.resolve({ id: "518873ef-fe1e-4f6c-994c-f1b542544a82" }) }), (error: unknown) => {
    assert.ok(error instanceof Error);
    assert.ok("digest" in error);
    assert.ok(String(error.digest).includes("/card-news/019fef4b-e4d8-7f40-aa12-00d7fb0b649f;308;"));
    return true;
  });
});

test("detail media reserves supplied proportions or a stable contain frame, never zero dimensions", () => {
  const known = renderDetail(<ContentMedia src="https://example.test/image.png" fill={false} width={320} height={640} />);
  const unknown = renderDetail(<ContentMedia src="https://example.test/image.png" fill={false} />);
  assert.ok(known.includes("aspect-ratio:320 / 640"));
  assert.ok(unknown.includes("aspect-ratio:3 / 4"));
  for (const html of [known, unknown]) {
    assert.ok(html.includes("object-fit:contain"));
    assert.ok(!html.includes('width="0"'));
    assert.ok(!html.includes('height="0"'));
  }
});

test("actual detail pages retain all source blocks, archive dates and uncropped media", async (t) => {
  let payload: Record<string, unknown> = {};
  const requests: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    requests.push(String(input));
    return Response.json(String(input).includes("/sometime-articles?limit=") ? { items: [] } : payload);
  });

  payload = {
    id: "01a06231-88c0-78c6-845c-f1806bb15ebb", title: "TITLE_SENTINEL", layoutMode: "longform", publishedAt: null,
    body: "# TITLE_SENTINEL\n\nBODY_SENTINEL\n\n## FAQ\n\n### QUESTION_SENTINEL\n\nANSWER_SENTINEL\n\n## TAIL_SENTINEL\n\n[button:ACTION_SENTINEL](/profile/photo-management)",
    sections: [{ order: 0, content: "SECTION_SENTINEL", imageUrl: "https://example.test/portrait.png" }],
  };
  const card = renderDetail(await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }));
  assert.equal((card.match(/<h1\b/g) ?? []).length, 1);
  assert.ok(card.includes('data-content-archive="true"'));
  assert.ok(card.includes('dateTime="2026-09-05"'));
  for (const sentinel of ["BODY_SENTINEL", "ANSWER_SENTINEL", "TAIL_SENTINEL", "SECTION_SENTINEL"]) assert.ok(card.includes(sentinel));
  assert.ok(card.includes('href="/profile/photo-management"'));
  assert.ok(card.includes('href="https://example.test/portrait.png"'));
  assert.ok(card.includes("object-fit:contain"));
  assert.ok(card.includes("aspect-ratio:3 / 4"));
  assert.ok(!card.includes("landing_content_detail"));

  payload = { id: "019fef4b-e4d8-7f40-aa12-00d7fb0b649f", title: "TITLE_SENTINEL", body: "BODY_SENTINEL" };
  const metadata = await generateMetadata({ params: Promise.resolve({ id: "518873ef-fe1e-4f6c-994c-f1b542544a82" }) });
  assert.ok(String(metadata.alternates?.canonical).endsWith(`/card-news/${payload.id}`));
  assert.ok(new URL(requests.at(-1)!).pathname.endsWith(`/card-news/${payload.id}`));

  payload = { id: "COMMUNITY_SENTINEL", title: "TITLE_SENTINEL", content: "BODY_SENTINEL", publishedAt: null, images: [{ imageUrl: "https://example.test/portrait.png" }] };
  const community = renderDetail(await CommunityPage({ params: Promise.resolve({ id: String(payload.id) }) }));
  assert.ok(!community.includes("<time"));
  assert.ok(community.includes('alt="TITLE_SENTINEL'));
  assert.ok(community.includes('href="/stories"'));

  const slug = "naver-224335480066";
  payload = { id: "BLOG_SENTINEL", slug, title: "TITLE_SENTINEL", category: "tips", content: `${NAVER_TABLE_RECOVERIES[slug].tables[0].heading}\n\n## TAIL_SENTINEL\nBODY_SENTINEL`, publishedAt: null };
  const blog = renderDetail(await BlogPage({ params: Promise.resolve({ slug }) }));
  assert.ok(blog.includes("<table>"));
  assert.ok(blog.includes("TAIL_SENTINEL"));
  assert.ok(!blog.includes("<time"));
});

test("guide actions follow the slug, preserve store attribution, and use editorial metadata", async (t) => {
  for (const [slug, expected] of [
    ["gwating-guide", "과팅에 나갈 친구"],
    ["yeonpick-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["sogaeting-question-list", "첫 대화의 힌트"],
    ["blind-date-aepteo-guide", "두 번째 만남"],
    ["sogaeting-no-contact", "먼저 좋아요"],
    ["sogaeting-reply-gap", "먼저 좋아요"],
    ["college-rotation-blind-date", 'href="/rotation/schedule"'],
    ["rotation-sogaeting", 'href="/rotation/schedule"'],
    ["bumble-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["hinge-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["campusting-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["univting-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["diamatch-vs-sometime", 'href="/block-acquaintances#block-faq"'],
    ["2027-freshman-college-dating-guide", 'href="/block-acquaintances#block-faq"'],
    ["college-dating-app-cost-free-guide-2027", 'href="/college-meeting"'],
  ]) {
    const article = {
      id: "blog", slug, title: "대학생 소개팅 앱 추천", category: "tips", content: "본문",
      seo: { metaTitle: "편집 제목", metaDescription: "편집 설명" },
    };
    const mock = t.mock.method(globalThis, "fetch", async (input: string | URL | Request) =>
      Response.json(String(input).includes("?limit=") ? { items: [] } : article));
    const params = Promise.resolve({ slug });
    const html = renderDetail(await BlogPage({ params }));
    assert.ok(html.includes(expected), slug);
    assert.equal((html.match(/data-cta-intent=/g) ?? []).length, 1);
    assert.equal((html.match(/data-mobile-store-sticky=/g) ?? []).length, 1);
    for (const surface of ["detail", "sticky"]) {
      assert.ok(html.includes(`utm_content=landing_content_${surface}%3Ablog-${slug}`), slug);
    }
    if (slug !== "sogaeting-no-contact") {
      const metadata = await blogMetadata({ params });
      assert.equal(metadata.title, article.seo.metaTitle);
      assert.equal(metadata.description, article.seo.metaDescription);
    }
    mock.mock.restore();
  }
});

test("MBTI hub links to the server-rendered table, two-type picker, interactive result CTA, and money guides", () => {
  const html = renderDetail(<MbtiHub />);
  assert.match(String(mbtiMetadata.title), /^MBTI 궁합표/);
  assert.ok(String(mbtiMetadata.title).includes("2026"));
  for (const id of ["mbti-matrix-heading", "mbti-interactive-heading"]) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`id="${id}"`));
  }
  assert.ok(html.includes('data-mbti-result-cta="interactive"'));
  assert.ok(html.includes("utm_content=landing_content_detail%3Ambti-interactive-enfp-infj"));
  assert.ok(html.includes("utm_content=landing_content_detail%3Ambti-compatibility-hub"));
  for (const href of [
    'href="/dating-app-ranking/all"',
    'href="/block-acquaintances"',
    'href="/sajuniv"',
  ]) {
    assert.ok(html.includes(href), `missing hub cross-link ${href}`);
  }
});

test("MBTI type and pair pages render result-context 1-tap OneLink CTA and money-page cross-links", async () => {
  const typeHtml = renderDetail(
    await MbtiSlugPage({ params: Promise.resolve({ slug: "infp" }) }),
  );
  assert.ok(typeHtml.includes('data-mbti-result-cta="type"'));
  assert.ok(typeHtml.includes("utm_content=landing_content_detail%3Ambti-type-result-infp"));
  assert.ok(typeHtml.includes('href="/block-acquaintances"'));
  assert.ok(typeHtml.includes('href="/sajuniv"'));
  assert.ok(typeHtml.includes('href="/dating-app-ranking/all"'));

  const pairHtml = renderDetail(
    await MbtiSlugPage({ params: Promise.resolve({ slug: "enfp-infj" }) }),
  );
  assert.ok(pairHtml.includes('data-mbti-result-cta="pair"'));
  assert.ok(pairHtml.includes("utm_content=landing_content_detail%3Ambti-pair-result-enfp-infj"));
  assert.ok(pairHtml.includes('href="/block-acquaintances"'));
  assert.ok(pairHtml.includes('href="/sajuniv"'));
  assert.ok(pairHtml.includes('href="/dating-app-ranking/all"'));
});

test("block-acquaintances renders direct answer, 7-app comparison table, comparison links, and FAQPage schema", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json({}, { status: 404 }));
  const { isValidElement, cloneElement } = await import("react");
  async function resolveAsync(node: unknown): Promise<unknown> {
    if (Array.isArray(node)) return Promise.all(node.map(resolveAsync));
    if (!isValidElement(node)) return node;
    if (
      typeof node.type === "function" &&
      node.type.constructor?.name === "AsyncFunction"
    ) {
      const rendered = await (node.type as (props: unknown) => Promise<unknown>)(node.props);
      return resolveAsync(rendered);
    }
    const props = node.props as Record<string, unknown>;
    if (props && typeof props === "object") {
      const nextProps: Record<string, unknown> = {};
      let changed = false;
      for (const [k, v] of Object.entries(props)) {
        if (k === "children") continue;
        if (isValidElement(v) || Array.isArray(v)) {
          nextProps[k] = await resolveAsync(v);
          changed = true;
        }
      }
      if ("children" in props) {
        const children = await resolveAsync(props.children);
        return Array.isArray(children)
          ? cloneElement(node, changed ? nextProps : undefined, ...(children as ReactNode[]))
          : cloneElement(node, changed ? nextProps : undefined, children as ReactNode);
      }
      if (changed) {
        return cloneElement(node, nextProps);
      }
    }
    return node;
  }

  const resolved = (await resolveAsync(BlockAcquaintancesPage())) as ReactNode;
  const html = renderDetail(resolved);
  const titleText =
    typeof blockMetadata.title === "string"
      ? blockMetadata.title
      : (blockMetadata.title as { absolute?: string })?.absolute ?? "";
  assert.match(titleText, /지인 차단 소개팅 앱 추천/);
  assert.ok(html.includes('id="block-comparison"'));
  assert.ok(html.includes('id="block-faq"'));
  assert.ok(html.includes('"@type":"FAQPage"'));
  assert.ok(html.includes('role="region"'));
  assert.ok(html.includes('tabindex="0"'));
  assert.ok(html.includes("App Store·Google Play 공식 설명"));
  // AEO & UX hierarchy: comparison table sits directly after direct answer (before sections, links, and store CTA)
  const tableIdx = html.indexOf('id="block-comparison"');
  const sectionIdx = html.indexOf('id="contact-block"');
  const faqIdx = html.indexOf('id="block-faq"');
  const linksIdx = html.indexOf("바로가기와 관련 안내");
  const ctaIdx = html.indexOf("공식 스토어에서 썸타임을 시작하세요");
  assert.ok(tableIdx > 0 && tableIdx < sectionIdx, "comparison table must precede how-to sections");
  assert.ok(sectionIdx < faqIdx && faqIdx < linksIdx && linksIdx < ctaIdx, "FAQ must precede related links and store CTA");
  for (const appName of [
    "썸타임 (Sometime)",
    "클럽트웬티",
    "블릿 (Bleet)",
    "스카이피플",
    "글램 (GLAM)",
    "틴더 (Tinder)",
    "위피 (WIPPY)",
  ]) {
    assert.ok(html.includes(appName), `missing ${appName}`);
  }
  for (const href of [
    'href="/dating-app-ranking/all"',
    'href="/blog/tinder-vs-sometime"',
    'href="/blog/glam-vs-sometime"',
    'href="/blog/bullet-vs-sometime"',
    'href="/blog/skypeople-vs-sometime"',
  ]) {
    assert.ok(html.includes(href), `missing link ${href}`);
  }
});

test("BlogPage FAQPage JSON-LD strips inline markdown links to match visible text", async (t) => {
  const article = {
    id: "blog-faq-md",
    slug: "tinder-vs-sometime",
    title: "틴더 vs 썸타임 비교",
    category: "tips",
    publishedAt: "2026-12-26T18:03:27.632Z",
    content:
      "본문 요약이에요.\n\n## 자주 묻는 질문\n\n### 지인 차단은 어떻게 다른가요?\n세부 기준은 [지인 차단 안내](/block-acquaintances)에서 볼 수 있어요.",
    seo: { metaTitle: "틴더 vs 썸타임 비교", metaDescription: "비교 설명" },
  };
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) =>
    Response.json(String(input).includes("?limit=") ? { items: [] } : article),
  );
  const html = renderDetail(
    await BlogPage({ params: Promise.resolve({ slug: article.slug }) }),
  );
  assert.ok(html.includes('"@type":"FAQPage"'));
  assert.ok(html.includes("세부 기준은 지인 차단 안내에서 볼 수 있어요."));
  assert.ok(!html.includes("[지인 차단 안내](/block-acquaintances)"));
  assert.ok(html.includes("2026년 12월 27일"));
});

test("BlogIndexPage sorts dated posts newest-first ahead of undated articles", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      items: [
        { id: "u1", slug: "undated-1", title: "UNDATED_ONE", category: "tips", publishedAt: null },
        { id: "d1", slug: "older", title: "OLDER_POST", category: "tips", publishedAt: "2026-11-23T09:12:06.000Z" },
        { id: "d2", slug: "newest", title: "NEWEST_POST", category: "tips", publishedAt: "2026-12-26T18:03:27.000Z" },
      ],
    }),
  );
  const html = renderDetail(
    await BlogIndexPage({ searchParams: Promise.resolve({}) }),
  );
  const newestIdx = html.indexOf("NEWEST_POST");
  const olderIdx = html.indexOf("OLDER_POST");
  const undatedIdx = html.indexOf("UNDATED_ONE");
  assert.ok(newestIdx > 0 && olderIdx > newestIdx && undatedIdx > olderIdx);
});

async function resolveAsyncTree(node: unknown): Promise<unknown> {
  const { isValidElement, cloneElement } = await import("react");
  if (Array.isArray(node)) return Promise.all(node.map(resolveAsyncTree));
  if (!isValidElement(node)) return node;
  if (typeof node.type === "function" && node.type.constructor?.name === "AsyncFunction") {
    const rendered = await (node.type as (props: unknown) => Promise<unknown>)(node.props);
    return resolveAsyncTree(rendered);
  }
  const props = node.props as Record<string, unknown>;
  if (props && typeof props === "object") {
    const nextProps: Record<string, unknown> = {};
    let changed = false;
    for (const [k, v] of Object.entries(props)) {
      if (k === "children") continue;
      if (isValidElement(v) || Array.isArray(v)) {
        nextProps[k] = await resolveAsyncTree(v);
        changed = true;
      }
    }
    if ("children" in props) {
      const children = await resolveAsyncTree(props.children);
      return Array.isArray(children)
        ? cloneElement(node, changed ? nextProps : undefined, ...(children as ReactNode[]))
        : cloneElement(node, changed ? nextProps : undefined, children as ReactNode);
    }
    if (changed) return cloneElement(node, nextProps);
  }
  return node;
}

function metadataTitleText(title: unknown): string {
  if (typeof title === "string") return title;
  if (title && typeof title === "object" && "absolute" in title) {
    return String((title as { absolute?: unknown }).absolute ?? "");
  }
  return "";
}

test("refreshed 2026 commercial hubs (/college-meeting, /reviews, /safety, /verification) render comparison tables and FAQPage JSON-LD", async (t) => {
  t.mock.method(globalThis, "fetch", async (input: string | URL | Request) => {
    const url = String(input);
    if (url.includes("/public-reviews/summary")) {
      return Response.json({
        data: {
          stores: { appStore: { average: 4.4, count: 508 }, playStore: { average: 4.2, count: 282 } },
          keywords: [{ key: "peers", label: "또래 대학생", count: 39 }],
          keywordBase: 279,
          foundPartner: { count: 1031 },
        },
      });
    }
    if (url.includes("type=couple")) {
      return Response.json({
        items: [
          {
            id: "c1",
            body: "학교 인증으로 안심하고 만나서 좋은 인연이 되었어요.",
            author: { university: { name: "부산대학교" } },
            partnerUniversity: { name: "부경대학교" },
          },
        ],
      });
    }
    if (url.includes("type=store_review")) {
      return Response.json({
        items: [
          {
            id: "s1",
            source: "APP_STORE",
            rating: 5,
            title: "학교 인증 신뢰돼요",
            body: "대학생 인증 덕분에 또래 위주로 안심하고 대화할 수 있어서 좋았습니다.",
            createdAt: "2026-12-20T00:00:00Z",
          },
        ],
      });
    }
    return Response.json({}, { status: 404 });
  });

  const meetingHtml = renderDetail((await resolveAsyncTree(CollegeMeetingPage())) as ReactNode);
  assert.match(metadataTitleText(collegeMeetingMetadata.title), /대학생 과팅·미팅 앱 추천 2026/);
  assert.ok(meetingHtml.includes('id="meeting-comparison"'));
  assert.ok(meetingHtml.includes('id="meeting-faq"'));
  assert.ok(meetingHtml.includes('"@type":"FAQPage"'));
  assert.ok(meetingHtml.includes("클럽트웬티"));
  assert.ok(meetingHtml.includes('href="/dating-app-ranking/all"'));
  assert.ok(meetingHtml.includes('href="/rotation"'));

  const reviewsHtml = renderDetail((await resolveAsyncTree(await ReviewsPage())) as ReactNode);
  assert.ok(reviewsHtml.includes('id="reviews-2026-summary"'));
  assert.ok(reviewsHtml.includes('"@type":"FAQPage"'));
  assert.ok(reviewsHtml.includes('"@type":"AggregateRating"'));
  assert.ok(reviewsHtml.includes('href="/dating-app-ranking/all"'));

  const safetyHtml = renderDetail(<SafetyPage />);
  const safetyVisibleText = safetyHtml.replace(/<[^>]+>/g, " ");
  assert.ok(safetyHtml.includes('id="safety-checklist"'));
  assert.ok(safetyHtml.includes('id="safety-faq"'));
  assert.ok(safetyHtml.includes('"@type":"FAQPage"'));
  assert.ok(safetyHtml.includes('"dateModified":"2026-12-27"'));
  // Policy guard parity with solo-nestjs-api public-pages.guard.spec.ts
  assert.ok(!safetyVisibleText.includes("학교 이메일"), "/safety must not mention retired school email");
  assert.ok(!safetyVisibleText.includes("100%"), "/safety must not contain forbidden 100% claim");
  assert.ok(!safetyVisibleText.includes("무관용"), "/safety must not contain forbidden literal");
  assert.ok(!safetyVisibleText.includes("보장해요"), "/safety must not contain overclaim literal");
  assert.ok(!safetyHtml.includes("from-[#FCFAFF]"), "/safety TrialChatCta must not use purple gradient card");

  const verificationHtml = renderDetail(<VerificationPage />);
  const verificationVisibleText = verificationHtml.replace(/<[^>]+>/g, " ");
  assert.ok(verificationHtml.includes('id="verification-paths"'));
  assert.ok(verificationHtml.includes('id="verification-faq"'));
  assert.ok(verificationHtml.includes('"@type":"FAQPage"'));
  assert.ok(verificationHtml.includes('"dateModified":"2026-12-27"'));
  assert.ok(verificationVisibleText.includes("선택적 신뢰 배지"), "/verification must state optional trust badge policy");
  assert.ok(!verificationVisibleText.includes("학교 이메일"), "/verification must not mention retired school email");
  assert.ok(!verificationVisibleText.includes("010-8465-2476"), "/verification contact channel must be email only");
  assert.ok(!verificationHtml.includes("text-[#5B35B5]"), "refreshed pages must not use purple text");
});

test("/dating-lab hub and /dating-lab/reply-gap-check render answer-first summary, bidirectional links, and 1-tap OneLink CTA", () => {
  const replyGapHtml = renderDetail(<ReplyGapCheckPage />);
  assert.ok(replyGapHtml.includes('id="reply-gap-direct-answer"'));
  assert.ok(replyGapHtml.includes('id="reply-gap-time-table"'));
  assert.ok(replyGapHtml.includes('href="/blog/sogaeting-reply-gap"'));
  assert.ok(replyGapHtml.includes('href="/dating-lab"'));
  assert.ok(replyGapHtml.includes('"@type":"FAQPage"'));
  assert.ok(replyGapHtml.includes('data-onetap-cta="reply-gap-mid"'));
  assert.ok(replyGapHtml.includes("utm_content=landing_content_detail%3Adating-lab-reply-gap-check"));

  const hubHtml = renderDetail(<DatingLabHubPage />);
  assert.ok(hubHtml.includes('"@type":"CollectionPage"'));
  assert.ok(hubHtml.includes('"@type":"ItemList"'));
  assert.ok(hubHtml.includes('"@type":"FAQPage"'));
  assert.ok(hubHtml.includes('href="/dating-lab/reply-gap-check"'));
  assert.ok(hubHtml.includes('href="/dating-lab/gaegang-yeonae-baechigosa"'));
  assert.ok(hubHtml.includes('href="/dating-lab/yeonae-goja"'));
  assert.ok(hubHtml.includes('data-onetap-cta="dating-lab-hero"'));
});

test("/university/[code] renders regional dating context, verified /campus links, and hero-adjacent 1-tap OneLink CTA", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      university: { name: "부산대학교", code: "PNU", region: "BSN" },
      stats: { verifiedCount: 120 },
    }),
  );

  const meta = await universityMetadata({ params: Promise.resolve({ code: "PNU" }) });
  assert.match(metadataTitleText(meta.title), /부산 대학생 소개팅 앱 추천/);

  const html = renderDetail(await UniversityPage({ params: Promise.resolve({ code: "PNU" }) }));
  assert.ok(html.includes('data-onetap-cta="university-hero"'));
  assert.ok(html.includes("utm_content=landing_university%3Auniv-pnu"));
  assert.ok(html.includes('id="regional-dating-context"'));
  assert.ok(html.includes("부산 대학생 소개팅"));
  assert.ok(html.includes('href="https://some-in-univ.com/campus/pnu/meal"'));
  assert.ok(html.includes('href="https://some-in-univ.com/campus/pnu"'));
  assert.ok(html.includes('href="https://some-in-univ.com/campus/region/busan"'));
  assert.ok(html.includes('"@type":"FAQPage"'));
});

test("/university/[code] renders direct /campus/[slug] and /meal links for expanded nationwide universities", async (t) => {
  for (const sample of [
    { code: "JJUCNU", name: "전북대학교", region: "JJU", slug: "jjucnu", regionSlug: "jeonbuk", regionLabel: "전주시", shortRegion: "전주" },
    { code: "JJJNU", name: "제주대학교", region: "JJA", slug: "jjjnu", regionSlug: "jeju", regionLabel: "제주시", shortRegion: "제주" },
    { code: "CCHKWU", name: "강원대학교 춘천캠퍼스", region: "CCN", slug: "cchkwu", regionSlug: "gangwon", regionLabel: "춘천시", shortRegion: "춘천" },
    { code: "KYGHYEU", name: "한양대학교(ERICA)", region: "KYG", slug: "kyghyeu", regionSlug: "gyeonggi", regionLabel: "경기도", shortRegion: "경기" },
    { code: "JJGNU", name: "경상국립대학교", region: "JJE", slug: "jjgnu", regionSlug: "gyeongnam", regionLabel: "진주시", shortRegion: "진주" },
    { code: "SCHSCNU", name: "국립순천대학교", region: "SCH", slug: "schscnu", regionSlug: "jeonnam", regionLabel: "순천시", shortRegion: "순천" },
    { code: "HIU_SJ", name: "홍익대학교 세종캠퍼스", region: "SJG", slug: "hiu-sj", regionSlug: "sejong", regionLabel: "세종특별자치시", shortRegion: "세종" },
    { code: "73096000", name: "연성대학교", region: "AYG", slug: "aygysu", regionSlug: "gyeonggi", regionLabel: "안양시", shortRegion: "안양" },
  ]) {
    const mock = t.mock.method(globalThis, "fetch", async () =>
      Response.json({
        university: { name: sample.name, code: sample.code, region: sample.region },
        stats: { verifiedCount: 40 },
      }),
    );
    const meta = await universityMetadata({ params: Promise.resolve({ code: sample.code }) });
    assert.match(metadataTitleText(meta.title), new RegExp(`${sample.shortRegion} 대학생 소개팅 앱 추천`), sample.code);
    assert.doesNotMatch(metadataTitleText(meta.title), /세종특별자치\s+대학생/, sample.code);
    const html = renderDetail(
      await UniversityPage({ params: Promise.resolve({ code: sample.code }) }),
    );
    assert.ok(html.includes(`href="https://some-in-univ.com/campus/${sample.slug}/meal"`), sample.code);
    assert.ok(html.includes(`href="https://some-in-univ.com/campus/${sample.slug}"`), sample.code);
    assert.ok(html.includes(`href="https://some-in-univ.com/campus/region/${sample.regionSlug}"`), sample.code);
    assert.ok(html.includes(sample.regionLabel), sample.code);
    mock.mock.restore();
  }
});

test("/card-news/[id] suppresses CTA on operational notices and shows ContextualStoreCta on noticeHtml editorial articles", async (t) => {
  let payload: Record<string, unknown> = {};
  t.mock.method(globalThis, "fetch", async () => Response.json(payload));

  // 1) Operational policy notice (markdown, no noticeHtml) must NEVER render acquisition CTA
  payload = {
    id: "01a26495-2310-78e4-9a23-b7bf97e86178",
    title: "신고·제재 기록 보관 기간을 바꿨어요",
    layoutMode: "longform",
    publishedAt: "2026-12-11T10:10:30.293Z",
    body: "운영 정책 변경 안내 본문입니다.",
    noticeHtml: null,
  };
  const noticeHtml = renderDetail(
    await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }),
  );
  assert.ok(!noticeHtml.includes("data-cta-intent="), "policy notice must not render ContextualStoreCta");
  assert.ok(!noticeHtml.includes("data-mobile-store-sticky="), "policy notice must not render mobile sticky CTA");
  assert.ok(!noticeHtml.includes("/go/store-"), "policy notice must not render /go/store-* links");
  assert.ok(noticeHtml.includes('href="mailto:notify@smartnewb.com"'), "policy notice end action routes to support");

  // 2) Unlisted operational notice caught by title pattern must also suppress CTA
  payload = {
    id: "unlisted-privacy-notice-id",
    title: "개인정보처리방침에 종교 항목 안내를 추가했어요",
    layoutMode: "longform",
    publishedAt: "2026-12-12T00:00:00.000Z",
    body: "개인정보처리방침 개정 안내입니다.",
    noticeHtml: null,
  };
  const unlistedNoticeHtml = renderDetail(
    await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }),
  );
  assert.ok(!unlistedNoticeHtml.includes("data-cta-intent="), "unlisted privacy notice must not render CTA");
  assert.ok(!unlistedNoticeHtml.includes("/go/store-"), "unlisted privacy notice must not render /go/store-* links");

  // 3) High-intent commercial/editorial article using rich noticeHtml MUST show ContextualStoreCta + sticky + utm_content
  payload = {
    id: "01a1772e-e16f-7eaf-8127-d7bcf99d3d26",
    title: "한일 매칭·일본인 소개팅, 자동 번역으로 시작하는 방법",
    layoutMode: "longform",
    publishedAt: "2026-10-26T07:56:44.412Z",
    body: "한일 매칭 자동 번역 가이드 본문입니다.",
    noticeHtml: {
      safeHtml: "<section><h2>한일 매칭 시작하기</h2><p>자동 번역으로 편하게 대화해요.</p></section>",
      safeCss: "",
      revision: 6,
      policyVersion: 1,
      country: "kr",
      allowedImagePrefixes: ["https://dtdm4q9j639e3.cloudfront.net/card-news/notices/"],
    },
  };
  const commercialHtml = renderDetail(
    await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }),
  );
  assert.ok(commercialHtml.includes("<iframe"), "noticeHtml article still renders NoticeHtmlFrame");
  assert.equal((commercialHtml.match(/data-cta-intent=/g) ?? []).length, 1);
  assert.equal((commercialHtml.match(/data-mobile-store-sticky=/g) ?? []).length, 1);
  assert.ok(
    commercialHtml.includes("utm_content=landing_content_detail%3Acard-news-01a1772e-e16f-7eaf-8127-d7bcf99d3d26"),
  );
  assert.ok(
    commercialHtml.includes("utm_content=landing_content_sticky%3Acard-news-01a1772e-e16f-7eaf-8127-d7bcf99d3d26"),
  );
  assert.ok(!commercialHtml.includes("text-[#5B35B5]"), "card-news header must not use purple text");
  assert.ok(!commercialHtml.includes("bg-[#F4F0FF]"), "card-news header must not use purple circles");

  // 4) Ended campus festival campaign (2026-10-08) must render archive banner and suppress CTA
  payload = {
    id: "01a1059c-d2ed-7419-ab68-c0f60753a586",
    title: "[썸타임X한밭대] 축제 메이트",
    layoutMode: "longform",
    publishedAt: "2026-10-04T06:32:09.552Z",
    body: "10월 6일(화) ~ 10월 8일(목) 한밭대 축제 안내입니다.",
    noticeHtml: null,
  };
  const endedFestivalHtml = renderDetail(
    await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }),
  );
  assert.ok(endedFestivalHtml.includes("data-content-archive"), "ended festival must show archive notice");
  assert.ok(!endedFestivalHtml.includes("data-cta-intent="), "ended festival must not show acquisition CTA");
  assert.ok(!endedFestivalHtml.includes("/go/store-"), "ended festival must not render /go/store-* links");

  // 5) Scope-reviewed campaign with redacted instructions must also suppress CTA
  payload = {
    id: "6b21fae4-26e1-4c85-a72a-0768a633ddce",
    title: "에타 공유하면 구슬 10개, 약 1만원 혜택",
    layoutMode: "longform",
    publishedAt: "2026-06-01T13:51:37.774Z",
    body: "소개 안내 본문입니다.",
    noticeHtml: null,
  };
  const scopeReviewedHtml = renderDetail(
    await CardNewsPage({ params: Promise.resolve({ id: String(payload.id) }) }),
  );
  assert.ok(!scopeReviewedHtml.includes("data-cta-intent="), "scope-reviewed campaign must not render CTA");
  assert.ok(!scopeReviewedHtml.includes("/go/store-"), "scope-reviewed campaign must not render /go/store-* links");
});

test("/faq renders neutral contextual StoreInstallCta with mobile sticky bar, optional-badge policy, and no purple surfaces/text", () => {
  const html = renderDetail(<FaqPage />);
  assert.ok(html.includes('"@type":"FAQPage"'));
  assert.ok(html.includes("utm_content=landing_public_guide%3Afaq-hub"));
  assert.ok(html.includes("utm_content=landing_content_sticky%3Afaq-hub"));
  assert.equal((html.match(/data-mobile-store-sticky=/g) ?? []).length, 1);
  assert.ok(!html.includes("text-[#5B35B5]"), "/faq must not use purple text");
  assert.ok(!html.includes("bg-[#F4F0FF]"), "/faq must not use purple card/chip surfaces");
  assert.ok(!html.includes("학교 이메일"), "/faq must not mention retired school email");
  assert.ok(!html.includes("인증을 완료한"), "/faq Q1 must not imply verification is mandatory");
  assert.ok(html.includes("필수가 아닌 선택적 신뢰 배지"), "/faq must state optional trust badge policy");
});

test("/about uses optional trust badge policy without mandatory-verification contradiction", () => {
  const html = renderDetail(
    <InfoPageBody
      badge={ABOUT_PAGE.badge}
      title={ABOUT_PAGE.title}
      answer={ABOUT_PAGE.answer}
      sections={ABOUT_PAGE.sections}
      links={ABOUT_PAGE.links}
      breadcrumbLabel={ABOUT_PAGE.breadcrumbLabel}
    />,
  );
  assert.ok(!html.includes("인증을 완료한"), "/about must not imply verification is mandatory");
  assert.ok(!html.includes("학교 이메일"), "/about must not mention retired school email");
  assert.ok(!html.includes("학교 메일"), "/about must not mention retired school email");
  assert.ok(html.includes("필수가 아닌 선택적 신뢰 배지"), "/about must state optional trust badge policy");
});

test("/download uses official verification policy copy with zero retired 학교 이메일, no purple cards/text, and /go/store-* attribution", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json({
      results: [
        {
          averageUserRating: 4.5,
          userRatingCount: 600,
          trackViewUrl: "https://apps.apple.com/kr/app/id6746120889",
        },
      ],
    }),
  );
  const html = renderDetail(await DownloadPage());
  assert.ok(!html.includes("학교 이메일"), "/download must not contain retired 학교 이메일");
  assert.ok(!html.includes("학교 메일"), "/download must not contain retired 학교 메일");
  assert.ok(!html.includes("bg-[#F4F0FF]"), "/download must not use purple-tinted card/section backgrounds");
  assert.ok(!html.includes("text-[#5B35B5]"), "/download must not use purple text (#5B35B5)");
  assert.ok(!html.includes("text-[#7A4AE2]"), "/download must not use purple text (#7A4AE2)");
  assert.ok(
    html.includes("학생증·재학증명서·졸업증명서·직장 서류 인증(선택적 신뢰 배지)"),
    "/download must state official verification policy",
  );
  assert.ok(html.includes("utm_content=landing_download_hub"));
  assert.ok(html.includes("utm_content=landing_download_final"));
});

test("home store CTA sections and deeplinkToApp route immediately once through /go/store-* attribution", () => {
  const desktopFooter = renderDetail(<DownloadSection />);
  assert.ok(desktopFooter.includes("/go/store-ios"));
  assert.ok(desktopFooter.includes("/go/store-android"));
  assert.ok(desktopFooter.includes("utm_content=landing_home_footer"));

  const mobileBottom = renderDetail(<Seventh />);
  assert.ok(mobileBottom.includes("/go/store-ios"));
  assert.ok(mobileBottom.includes("/go/store-android"));
  assert.ok(mobileBottom.includes("utm_content=landing_home_mobile"));

  assert.equal(resolveDeeplinkStore("Mozilla/5.0 (Linux; Android 14)"), "android");
  assert.equal(resolveDeeplinkStore("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0)"), "ios");
  assert.equal(resolveDeeplinkStore("Mozilla/5.0 (Macintosh; Intel Mac OS X)"), "ios");

  // Verify deeplinkToApp navigates immediately once on iOS, Android, and Desktop with zero timer leaks
  const iosNav: string[] = [];
  deeplinkToApp("", "landing_home_mobile", {
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)",
    navigate: (url) => iosNav.push(url),
    alertFn: () => { throw new Error("iOS must not alert"); },
    trackFn: (() => ({ promise: Promise.resolve() })) as never,
    fireXFn: () => null,
  });
  assert.equal(iosNav.length, 1);
  assert.ok(iosNav[0].includes("/go/store-ios"));
  assert.ok(iosNav[0].includes("utm_content=landing_home_mobile"));

  const androidNav: string[] = [];
  deeplinkToApp("", "landing_home_floating", {
    userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8)",
    navigate: (url) => androidNav.push(url),
    alertFn: () => { throw new Error("Android must not alert"); },
    trackFn: (() => ({ promise: Promise.resolve() })) as never,
    fireXFn: () => null,
  });
  assert.equal(androidNav.length, 1);
  assert.ok(androidNav[0].includes("/go/store-android"));
  assert.ok(androidNav[0].includes("utm_content=landing_home_floating"));

  const desktopNav: string[] = [];
  const alerts: string[] = [];
  deeplinkToApp("", "landing_home_header", {
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
    navigate: (url) => desktopNav.push(url),
    alertFn: (msg) => alerts.push(msg),
    trackFn: (() => ({ promise: Promise.resolve() })) as never,
    fireXFn: () => null,
  });
  assert.equal(alerts.length, 1);
  assert.equal(desktopNav.length, 1);
  assert.ok(desktopNav[0].includes("/go/store-ios"));
  assert.ok(desktopNav[0].includes("utm_content=landing_home_header"));
});
