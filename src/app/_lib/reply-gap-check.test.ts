import test from "node:test";
import assert from "node:assert/strict";
import {
  REPLY_GAP_BENCHMARK,
  REPLY_GAP_FAQS,
  REPLY_GAP_QUESTIONS,
  REPLY_GAP_RELATED_GUIDES,
  REPLY_GAP_TIME_BANDS,
  scoreReplyGapCheck,
} from "./reply-gap-check";

test("reply-gap-check has 7 questions, 6 FAQs, 3 time bands, and links to reply-gap blog", () => {
  assert.equal(REPLY_GAP_QUESTIONS.length, 7);
  assert.equal(REPLY_GAP_FAQS.length, 6);
  assert.equal(REPLY_GAP_TIME_BANDS.length, 3);
  assert.match(REPLY_GAP_BENCHMARK, /2,361개/);
  assert.ok(REPLY_GAP_RELATED_GUIDES.some((g) => g.href === "/blog/sogaeting-reply-gap"));
});

test("scoreReplyGapCheck maps boundary scores to the right result band", () => {
  assert.equal(scoreReplyGapCheck([0, 0, 0, 0, 0, 0, 0]).band.id, "reset");
  assert.equal(scoreReplyGapCheck([1, 1, 1, 0, 0, 0, 0]).band.id, "reset");
  assert.equal(scoreReplyGapCheck([2, 2, 0, 0, 0, 0, 0]).band.id, "check");
  assert.equal(scoreReplyGapCheck([2, 2, 2, 0, 0, 0, 0]).band.id, "check");
  assert.equal(scoreReplyGapCheck([2, 2, 2, 1, 0, 0, 0]).band.id, "schedule");
  assert.equal(scoreReplyGapCheck([2, 2, 2, 2, 2, 0, 0]).band.id, "schedule");
  assert.equal(scoreReplyGapCheck([2, 2, 2, 2, 2, 1, 0]).band.id, "strong");
  assert.equal(scoreReplyGapCheck([2, 2, 2, 2, 2, 2, 2]).band.id, "strong");
});
