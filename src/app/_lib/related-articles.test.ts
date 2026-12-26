import assert from "node:assert/strict";
import test from "node:test";
import { pickRelatedArticles } from "./related-articles";
import type { SometimeArticleListItem } from "./public-content";

const article = (slug: string, category: string, publishedAt: string | null) =>
  ({ id: slug, slug, category, publishedAt }) as SometimeArticleListItem;

test("related articles prefer the same category, then newest, and exclude self, naver- mirrors, jp- and undated posts", () => {
  const list = [
    article("current", "tips", "2026-10-01T00:00:00Z"),
    article("naver-1", "tips", "2026-10-09T00:00:00Z"),
    article("jp-1", "tips", "2026-10-09T00:00:00Z"),
    article("draft", "tips", null),
    article("tips-old", "tips", "2026-08-01T00:00:00Z"),
    article("tips-new", "tips", "2026-09-01T00:00:00Z"),
    article("safety-new", "safety", "2026-10-05T00:00:00Z"),
    article("safety-old", "safety", "2026-07-01T00:00:00Z"),
  ];
  const slugs = pickRelatedArticles(list, { slug: "current", category: "tips" }).map((a) => a.slug);
  assert.deepEqual(slugs, ["tips-new", "tips-old", "safety-new"]);
});

test("related articles are empty when nothing else is published", () => {
  assert.deepEqual(pickRelatedArticles([article("only", "tips", "2026-10-01T00:00:00Z")], { slug: "only", category: "tips" }), []);
});

test("first meeting guides recommend the question list once and only after publication", () => {
  const current = { slug: "first-date-conversation", category: "tips" };
  const latest = article("latest", "tips", "2026-12-12T00:00:00Z");
  const questions = article("sogaeting-question-list", "story", null);
  assert.deepEqual(pickRelatedArticles([latest, questions], current), [latest]);
  questions.publishedAt = "2026-12-10T00:00:00Z";
  assert.deepEqual(pickRelatedArticles([latest, questions], current), [questions, latest]);
  assert.deepEqual(pickRelatedArticles([latest, questions], current, 1), [questions]);
  const linked = { ...current, content: "[첫 만남 질문](/blog/sogaeting-question-list)" };
  assert.deepEqual(pickRelatedArticles([latest, questions], linked), [latest]);
});
