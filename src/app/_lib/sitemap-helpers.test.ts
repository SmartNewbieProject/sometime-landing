import assert from "node:assert/strict";
import test from "node:test";
import {
  getStaticSitemapLastmod,
  isOperationalNoticeTitle,
  isSitemapBlogSlug,
  maxLastmod,
  resolveContentLastmod,
  STATIC_SITEMAP_LASTMOD,
  UNIVERSITY_SITEMAP_LIMIT,
  UNIVERSITY_SITEMAP_MIN_VERIFIED_COUNT,
} from "./sitemap-helpers";

test("static sitemap dates are explicit stable content versions", () => {
  assert.equal(STATIC_SITEMAP_LASTMOD["/stories"], "2026-09-08T00:00:00+09:00");
  for (const refreshedPath of [
    "/about",
    "/smartnewb",
    "/faq",
    "/download",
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

test("isOperationalNoticeTitle flags policy/retention/error notices without blocking editorial articles", () => {
  assert.equal(isOperationalNoticeTitle("신고·제재 기록 보관 기간을 바꿨어요"), true);
  assert.equal(isOperationalNoticeTitle("개인정보처리방침에 종교 항목 안내를 추가했어요"), true);
  assert.equal(isOperationalNoticeTitle("1:1 약속이 생겼어요 · 이용약관·환불 정책 개정 안내"), true);
  assert.equal(isOperationalNoticeTitle("썸타임 구슬 정책 변경 안내"), true);
  assert.equal(isOperationalNoticeTitle("무료 좋아요 차감 오류 및 보상 안내"), true);
  assert.equal(isOperationalNoticeTitle("한일 매칭·일본인 소개팅, 자동 번역으로 시작하는 방법"), false);
  assert.equal(isOperationalNoticeTitle("소개팅 앱 프로필 사진, 자연스럽게 준비하는 법 (사진메이커)"), false);
  assert.equal(
    isOperationalNoticeTitle("[운영진 레터] 성비, 과금 구조, 재도전권 기준까지—썸타임이 모두 솔직하게 답변드립니다."),
    false,
  );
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
