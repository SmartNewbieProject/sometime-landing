import assert from "node:assert/strict";
import test from "node:test";
import {
  allCanonicalMbtiPairSlugs,
  axisAnalysis,
  bestMatches,
  buildPairFaqs,
  buildTypeFaqs,
  canonicalPairSlug,
  COMPAT_MATRIX,
  gradeOf,
  MBTI_PAIR_BASE_URL,
  MBTI_PROFILES,
  MBTI_TYPES,
  pairIllustration,
  parseMbtiSlug,
} from "./mbti-compatibility";

test("16x16 compatibility matrix is symmetric and every type has at least 1 perfect match", () => {
  assert.equal(MBTI_TYPES.length, 16);
  for (const a of MBTI_TYPES) {
    assert.ok(MBTI_PROFILES[a].title.length > 0);
    assert.ok(bestMatches(a).length >= 1, `${a} should have at least 1 perfect match`);
    for (const b of MBTI_TYPES) {
      assert.equal(COMPAT_MATRIX[a][b], COMPAT_MATRIX[b][a], `asymmetry at ${a}-${b}`);
    }
  }
  assert.equal(gradeOf("ENFP", "INFJ"), "perfect");
  assert.equal(gradeOf("INFP", "ENFJ"), "perfect");
  assert.equal(gradeOf("INTJ", "INTP"), "good");
  assert.equal(gradeOf("ESTJ", "ISFJ"), "good");
});

test("pairIllustration normalizes alphabetical order and flips only when me > other", () => {
  const forward = pairIllustration("ENFP", "INFJ");
  const reverse = pairIllustration("INFJ", "ENFP");
  assert.equal(forward.url, `${MBTI_PAIR_BASE_URL}/enfp-infj.webp`);
  assert.equal(forward.flipped, false);
  assert.equal(reverse.url, forward.url);
  assert.equal(reverse.flipped, true);
  assert.equal(canonicalPairSlug("INFJ", "ENFP"), "enfp-infj");
});

test("parseMbtiSlug handles single types, canonical/non-canonical pairs, and invalid inputs", () => {
  assert.deepEqual(parseMbtiSlug("infp"), {
    kind: "type",
    type: "INFP",
    canonicalSlug: "infp",
    needsRedirect: false,
  });
  assert.deepEqual(parseMbtiSlug("INFP"), {
    kind: "type",
    type: "INFP",
    canonicalSlug: "infp",
    needsRedirect: true,
  });
  assert.deepEqual(parseMbtiSlug("enfp-infj"), {
    kind: "pair",
    a: "ENFP",
    b: "INFJ",
    canonicalSlug: "enfp-infj",
    needsRedirect: false,
  });
  assert.deepEqual(parseMbtiSlug("infj-enfp"), {
    kind: "pair",
    a: "ENFP",
    b: "INFJ",
    canonicalSlug: "enfp-infj",
    needsRedirect: true,
  });
  assert.equal(parseMbtiSlug("invalid"), null);
  assert.equal(parseMbtiSlug("enfp-xxxx"), null);
});

test("axisAnalysis and FAQ builders return complete non-empty content", () => {
  const axes = axisAnalysis("ENFP", "INFJ");
  assert.equal(axes.length, 4);
  assert.equal(axes[0].shared, false);
  assert.equal(axes[1].shared, true);
  assert.equal(axes[2].shared, true);
  assert.equal(axes[3].shared, false);
  assert.equal(buildTypeFaqs("INFP").length, 4);
  assert.equal(buildPairFaqs("ENFP", "INFJ").length, 3);
});

test("allCanonicalMbtiPairSlugs produces 136 unique canonical non-redirect pair slugs", () => {
  const slugs = allCanonicalMbtiPairSlugs();
  assert.equal(slugs.length, 136);
  assert.equal(new Set(slugs).size, 136);
  assert.ok(slugs.includes("enfp-infj"));
  assert.ok(slugs.includes("intp-istp"));
  assert.ok(slugs.includes("enfp-enfp"));
  for (const slug of slugs) {
    const parsed = parseMbtiSlug(slug);
    assert.equal(parsed?.kind, "pair", `expected pair for ${slug}`);
    assert.equal(parsed?.needsRedirect, false, `expected canonical slug for ${slug}`);
  }
});
