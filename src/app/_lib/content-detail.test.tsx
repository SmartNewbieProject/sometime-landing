import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import CardNewsPage, { generateMetadata } from "../card-news/[id]/page";
import CommunityPage from "../community/[id]/page";
import MbtiHub, { metadata as mbtiMetadata } from "../mbti-compatibility/page";
import BlockAcquaintancesPage, {
  metadata as blockMetadata,
} from "../block-acquaintances/page";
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

test("MBTI hub links to the server-rendered table and the two-type picker", () => {
  const html = renderDetail(<MbtiHub />);
  assert.match(String(mbtiMetadata.title), /^MBTI 궁합표/);
  for (const id of ["mbti-matrix-heading", "mbti-interactive-heading"]) {
    assert.ok(html.includes(`href="#${id}"`));
    assert.ok(html.includes(`id="${id}"`));
  }
  assert.ok(html.includes("utm_content=landing_content_detail%3Ambti-compatibility-hub"));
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
    const props = node.props as { children?: unknown };
    if (props && "children" in props) {
      const children = await resolveAsync(props.children);
      return Array.isArray(children)
        ? cloneElement(node, undefined, ...(children as ReactNode[]))
        : cloneElement(node, undefined, children as ReactNode);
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
