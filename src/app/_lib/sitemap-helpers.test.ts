import assert from "node:assert/strict";
import test from "node:test";
import {
  getStaticSitemapLastmod,
  isSitemapBlogSlug,
  maxLastmod,
  resolveContentLastmod,
  STATIC_SITEMAP_LASTMOD,
  UNIVERSITY_SITEMAP_LIMIT,
  UNIVERSITY_SITEMAP_MIN_VERIFIED_COUNT,
} from "./sitemap-helpers";

test("static sitemap dates are explicit stable content versions", () => {
  assert.equal(STATIC_SITEMAP_LASTMOD["/download"], "2026-09-08T00:00:00+09:00");
  assert.equal(STATIC_SITEMAP_LASTMOD["/stories"], "2026-09-08T00:00:00+09:00");
  for (const refreshedPath of [
    "/college-meeting",
    "/reviews",
    "/safety",
    "/verification",
    "/dating-lab",
    "/dating-lab/reply-gap-check",
    "/university",
  ] as const) {
    assert.equal(
      STATIC_SITEMAP_LASTMOD[refreshedPath],
      "2026-12-27T00:00:00+09:00",
      refreshedPath,
    );
  }
  assert.equal(UNIVERSITY_SITEMAP_LIMIT, 40);
  assert.equal(UNIVERSITY_SITEMAP_MIN_VERIFIED_COUNT, 20);
});

test("resolveContentLastmod prefers updatedAt over publishedAt", () => {
  const date = resolveContentLastmod({
    updatedAt: "2026-07-20T04:00:00.000Z",
    publishedAt: "2026-07-18T04:00:00.000Z",
    fallback: getStaticSitemapLastmod("/blog"),
  });

  assert.equal(date.toISOString(), "2026-07-20T04:00:00.000Z");
});

test("resolveContentLastmod falls back to publishedAt when updatedAt is missing", () => {
  const date = resolveContentLastmod({
    updatedAt: null,
    publishedAt: "2026-07-18T04:00:00.000Z",
    fallback: getStaticSitemapLastmod("/blog"),
  });

  assert.equal(date.toISOString(), "2026-07-18T04:00:00.000Z");
});

test("maxLastmod returns the latest valid candidate", () => {
  const latest = maxLastmod(
    "2026-07-18T04:00:00.000Z",
    null,
    "2026-07-19T04:00:00.000Z",
    "2026-07-21T12:30:00.000Z",
  );

  assert.ok(latest);
  assert.equal(latest?.toISOString(), "2026-07-21T12:30:00.000Z");
});

test("sitemap blog slugs exclude noindex naver mirrors, jp posts and empty slugs", () => {
  assert.equal(isSitemapBlogSlug("naver-224354328060"), false);
  assert.equal(isSitemapBlogSlug("jp-intro"), false);
  assert.equal(isSitemapBlogSlug(""), false);
  assert.equal(isSitemapBlogSlug(null), false);
  assert.equal(isSitemapBlogSlug("college-dating-guide"), true);
  assert.equal(isSitemapBlogSlug("my-naver-note"), true);
});

test("home lastmod reflects the 2026-10-08 keyword-first head rewrite", () => {
  assert.equal(getStaticSitemapLastmod("/").toISOString(), "2026-10-07T17:51:00.000Z");
});
