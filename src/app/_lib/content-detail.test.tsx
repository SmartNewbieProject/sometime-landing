import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import CardNewsPage, { generateMetadata } from "../card-news/[id]/page";
import CommunityPage from "../community/[id]/page";
import MbtiHub, { metadata as mbtiMetadata } from "../mbti-compatibility/page";
import MbtiSlugPage from "../mbti-compatibility/[slug]/page";
import BlockAcquaintancesPage, {
  metadata as blockMetadata,
} from "../block-acquaintances/page";
import BlogIndexPage from "../blog/page";
import BlogPage, { generateMetadata as blogMetadata } from "../blog/[slug]/page";
import { NAVER_TABLE_RECOVERIES } from "./naver-table-recovery";
import { ContentMedia } from "../_components/public-content/ContentMedia";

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
