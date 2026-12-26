import assert from "node:assert/strict";
import test from "node:test";
import { resolveContentStoreCta } from "./content-store-cta";

test("comparison intent wins for competitor and app-comparison content", () => {
  assert.equal(resolveContentStoreCta({ title: "연픽과 썸타임 비교" }).kind, "comparison");
  assert.equal(resolveContentStoreCta({ title: "대학생 소개팅 앱 추천" }).kind, "comparison");
});

test("trust and campus content receive distinct install copy", () => {
  assert.equal(resolveContentStoreCta({ title: "학교 인증과 지인 차단 안내" }).kind, "trust");
  assert.equal(resolveContentStoreCta({ title: "대전 캠퍼스 과팅 가이드" }).kind, "campus");
});

test("relationship content falls back to the relationship CTA", () => {
  assert.equal(resolveContentStoreCta({ title: "첫 만남 대화가 어색할 때" }).kind, "relationship");
});

test("seasonal freshman and cost pillar posts resolve crisp contextual CTAs", () => {
  const freshman = resolveContentStoreCta({
    title: "2027 새내기·개강 대학생 소개팅 가이드",
    contentKey: "blog-2027-freshman-college-dating-guide",
  });
  assert.equal(freshman.kind, "campus");
  assert.equal(freshman.action?.href, "/block-acquaintances#block-faq");
  assert.match(freshman.description, /선택적 신뢰 배지/);

  const cost = resolveContentStoreCta({
    title: "대학생 소개팅 앱 비용·무료 이용 총정리 2027",
    contentKey: "blog-college-dating-app-cost-free-guide-2027",
  });
  assert.equal(cost.kind, "comparison");
  assert.equal(cost.action?.href, "/college-meeting");
  assert.match(cost.description, /1:1 약속 올리기·신청 무료/);
});

test("new competitor -vs-sometime pillar slugs resolve automatic comparison CTA", () => {
  for (const slug of [
    "blog-bumble-vs-sometime",
    "blog-hinge-vs-sometime",
    "blog-campusting-vs-sometime",
    "blog-univting-vs-sometime",
    "blog-diamatch-vs-sometime",
  ]) {
    const resolved = resolveContentStoreCta({
      title: "앱 비교",
      contentKey: slug,
    });
    assert.equal(resolved.kind, "comparison", slug);
    assert.equal(resolved.action?.href, "/block-acquaintances#block-faq", slug);
  }

  for (const title of ["범블 후기", "힌지 한국", "유니브팅 소개", "다이아매치 인증"]) {
    assert.equal(resolveContentStoreCta({ title }).kind, "comparison", title);
  }
});
