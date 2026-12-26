import assert from "node:assert/strict";
import test from "node:test";
import {
  buildUniversityCampusLinks,
  buildUniversityFaqs,
  buildUniversityRegionalContext,
  buildUniversityRelatedLinks,
  CAMPUS_REGION_SLUG_BY_CODE,
  CAMPUS_SEO_SLUG_BY_CODE,
  UNIVERSITY_PROOF_FACTS,
} from "./university-aeo";
import { UNIVERSITY_REGION_LABELS } from "./university-display";

test("buildUniversityCampusLinks maps flagship university codes to canonical some-in-univ.com/campus", () => {
  const kaist = buildUniversityCampusLinks({ code: "KAIST", displayName: "KAIST" });
  assert.equal(kaist.length, 2);
  assert.equal(kaist[0].href, "https://some-in-univ.com/campus/kaist/meal");
  assert.equal(kaist[1].href, "https://some-in-univ.com/campus/kaist");
  assert.equal(kaist[0].external, true);

  const pnu = buildUniversityCampusLinks({ code: "PNU", displayName: "부산대학교", region: "BSN" });
  assert.equal(pnu.length, 3);
  assert.equal(pnu[0].href, "https://some-in-univ.com/campus/pnu/meal");
  assert.equal(pnu[1].href, "https://some-in-univ.com/campus/pnu");
  assert.equal(pnu[2].href, "https://some-in-univ.com/campus/region/busan");

  for (const [code, slug, regionSlug] of [
    ["PKNU", "pknu", "busan"],
    ["DAU", "dau", "busan"],
    ["DEU", "deu", "busan"],
    ["DGKNU", "dgknu", "daegu"],
    ["GWJGNU", "gwjgnu", "gwangju"],
    ["HNU", "hnu", "daejeon"],
  ] as const) {
    const regionCode =
      regionSlug === "busan"
        ? "BSN"
        : regionSlug === "daegu"
          ? "DGU"
          : regionSlug === "gwangju"
            ? "GWJ"
            : "DJN";
    const links = buildUniversityCampusLinks({ code, displayName: code, region: regionCode });
    assert.equal(links[0].href, `https://some-in-univ.com/campus/${slug}/meal`, code);
    assert.equal(links[1].href, `https://some-in-univ.com/campus/${slug}`, code);
    assert.equal(links[2].href, `https://some-in-univ.com/campus/region/${regionSlug}`, code);
  }

  const missingWithRegion = buildUniversityCampusLinks({
    code: "KYGDKU",
    displayName: "단국대학교(경기도)",
    region: "KYG",
  });
  assert.equal(missingWithRegion.length, 2);
  assert.equal(missingWithRegion[0].href, "https://some-in-univ.com/campus/region/gyeonggi");
  assert.equal(missingWithRegion[1].href, "https://some-in-univ.com/campus");

  const other = buildUniversityCampusLinks({ code: "UNKNOWN", displayName: "테스트대학교" });
  assert.equal(other.length, 1);
  assert.equal(other[0].href, "https://some-in-univ.com/campus");
  assert.equal(other[0].external, true);
});

test("buildUniversityRegionalContext provides region-specific dating context for Busan and major metros", () => {
  const busan = buildUniversityRegionalContext({
    displayName: "부산대학교",
    region: "BSN",
    regionLabel: "부산광역시",
  });
  assert.equal(busan.shortRegion, "부산");
  assert.match(busan.heading, /부산 대학생 소개팅/);
  assert.ok(busan.keywords.includes("부산 대학생 소개팅 앱 추천"));
  assert.equal(busan.highlights.length, 4);

  for (const [region, shortRegion] of [
    ["SEL", "서울"],
    ["KYG", "경기"],
    ["ICN", "인천"],
    ["DJN", "대전"],
    ["DGU", "대구"],
    ["GWJ", "광주"],
  ] as const) {
    const ctx = buildUniversityRegionalContext({ displayName: "테스트대", region });
    assert.equal(ctx.shortRegion, shortRegion);
    assert.ok(ctx.highlights.length >= 4);
  }
});

test("buildUniversityFaqs includes 5 tailored FAQs including no-score-cut and regional matching", () => {
  const djnFaqs = buildUniversityFaqs({
    displayName: "충남대학교",
    region: "DJN",
    regionLabel: "대전광역시",
  });
  assert.equal(djnFaqs.length, 5);
  assert.match(djnFaqs[2].question, /외모 점수 심사/);
  assert.match(djnFaqs[3].answer, /대전 지역 오프라인 로테이션 소개팅/);

  const bsnFaqs = buildUniversityFaqs({
    displayName: "부산대학교",
    region: "BSN",
    regionLabel: "부산광역시",
  });
  assert.equal(bsnFaqs.length, 5);
  assert.match(bsnFaqs[3].answer, /부산광역시/);
});

test("buildUniversityRelatedLinks links new AEO comparison and regional guide articles", () => {
  const regional = buildUniversityRelatedLinks({ region: "BSN" });
  assert.ok(regional.some((l) => l.href === "/dating-app-ranking/all"));
  assert.ok(regional.some((l) => l.href === "/blog/wippy-vs-sometime"));
  assert.ok(regional.some((l) => l.href === "/blog/amanda-vs-sometime"));
  assert.ok(regional.some((l) => l.href === "/blog/regional-univ-dating-app-guide"));
  assert.ok(regional.some((l) => l.href === "/dating-lab/reply-gap-check"));

  assert.equal(UNIVERSITY_PROOF_FACTS.length, 4);
});

test("CAMPUS_SEO_SLUG_BY_CODE covers all 336 verified Korean universities with unique uppercase keys and slugs", () => {
  const entries = Object.entries(CAMPUS_SEO_SLUG_BY_CODE);
  assert.equal(entries.length, 336);
  const slugs = new Set<string>();
  for (const [code, slug] of entries) {
    assert.equal(code, code.trim().toUpperCase(), `key must be normalized uppercase: ${code}`);
    assert.ok(code.length > 0 && slug.length > 0);
    assert.equal(slug, slug.trim().toLowerCase(), `slug must be normalized lowercase: ${slug}`);
    assert.ok(!slugs.has(slug), `duplicate campus slug: ${slug}`);
    slugs.add(slug);
  }
});

test("buildUniversityCampusLinks resolves expanded nationwide universities, overrides, mixed-case codes, and guards prototype keys", () => {
  for (const [code, slug, region, regionSlug] of [
    ["JJUCNU", "jjucnu", "JJU", "jeonbuk"],
    ["JJJNU", "jjjnu", "JJA", "jeju"],
    ["CCHKWU", "cchkwu", "CCN", "gangwon"],
    ["KYGHYEU", "kyghyeu", "KYG", "gyeonggi"],
    ["73096000", "aygysu", "AYG", "gyeonggi"],
    ["stdhdbeaaaa", "cchsu", "CCN", "gangwon"],
    ["ICNYonsei-IC", "icnyonsei-ic", "ICN", "incheon"],
    ["DKJE", "gjue", "DJN", "daejeon"],
    ["zzkma", "zzkma", "SEL", "seoul"],
    ["JJGNU", "jjgnu", "JJE", "gyeongnam"],
    ["SCHSCNU", "schscnu", "SCH", "jeonnam"],
    ["stdfbaajaaa", "stdfbaajaaa", "MKP", "jeonnam"],
    ["GNGGNGGNG", "gnggnggng", "GNG", "gangwon"],
    ["WJYSMU", "wjysmu", "WJU", "gangwon"],
    ["GJODGUW", "gjodguw", "GJO", "gyeongbuk"],
    ["IKSWKU", "ikswku", "IKS", "jeonbuk"],
    ["CGJKKUG", "cgjkkug", "CGJ", "chungbuk"],
    ["SSNHSU", "ssnhsu", "SSN", "chungnam"],
    ["73085000", "swnssc", "HWS", "gyeonggi"],
    ["HIU_SJ", "hiu-sj", "sjg", "sejong"],
  ] as const) {
    const links = buildUniversityCampusLinks({ code, displayName: code, region });
    assert.equal(links.length, 3, code);
    assert.equal(links[0].href, `https://some-in-univ.com/campus/${slug}/meal`, code);
    assert.equal(links[1].href, `https://some-in-univ.com/campus/${slug}`, code);
    assert.equal(links[2].href, `https://some-in-univ.com/campus/region/${regionSlug}`, code);
  }

  for (const unsafe of ["", "   ", "constructor", "toString", "__proto__"]) {
    const fallback = buildUniversityCampusLinks({ code: unsafe, displayName: "테스트대", region: unsafe });
    assert.equal(fallback.length, 1, unsafe);
    assert.equal(fallback[0].href, "https://some-in-univ.com/campus", unsafe);
  }
});

test("CAMPUS_REGION_SLUG_BY_CODE and UNIVERSITY_REGION_LABELS cover all 69 canonical KR region codes across 17 verified hubs", () => {
  const verifiedRegionHubs = new Set([
    "seoul",
    "busan",
    "daegu",
    "incheon",
    "gwangju",
    "daejeon",
    "ulsan",
    "sejong",
    "gyeonggi",
    "gangwon",
    "chungbuk",
    "chungnam",
    "jeonbuk",
    "jeonnam",
    "gyeongbuk",
    "gyeongnam",
    "jeju",
  ]);
  const aeoCodes = Object.keys(CAMPUS_REGION_SLUG_BY_CODE).sort();
  const displayCodes = Object.keys(UNIVERSITY_REGION_LABELS).sort();
  assert.equal(aeoCodes.length, 69);
  assert.deepEqual(aeoCodes, displayCodes);

  const coveredHubs = new Set<string>();
  for (const code of aeoCodes) {
    const info = CAMPUS_REGION_SLUG_BY_CODE[code];
    assert.ok(verifiedRegionHubs.has(info.slug), `unexpected region hub slug for ${code}: ${info.slug}`);
    coveredHubs.add(info.slug);
  }
  assert.equal(coveredHubs.size, 17);
});

test("buildUniversityRegionalContext strips 특별자치시/특별자치도 cleanly and buildUniversityRelatedLinks treats Gyeonggi city codes as capital area", () => {
  const sejong = buildUniversityRegionalContext({
    displayName: "홍익대학교 세종캠퍼스",
    region: "SJG",
    regionLabel: UNIVERSITY_REGION_LABELS.SJG,
  });
  assert.equal(sejong.shortRegion, "세종");
  assert.equal(sejong.metaTitleSuffix, "세종 대학생 소개팅 앱 추천·학교 인증");
  assert.doesNotMatch(sejong.heading, /세종특별자치/);

  const anyang = buildUniversityRegionalContext({
    displayName: "연성대학교",
    region: "AYG",
    regionLabel: UNIVERSITY_REGION_LABELS.AYG,
  });
  assert.equal(anyang.shortRegion, "안양");

  for (const capitalCity of ["SEL", "KYG", "ICN", "AYG", "SWN", "HWS", "SGN", "YGN", "UJB"]) {
    const links = buildUniversityRelatedLinks({ region: capitalCity });
    assert.ok(
      links.some((l) => l.href === "/dating-app-ranking"),
      `capital city ${capitalCity} should link to /dating-app-ranking`,
    );
    assert.ok(
      !links.some((l) => l.href === "/blog/regional-univ-dating-app-guide"),
      `capital city ${capitalCity} should not be classified as non-capital`,
    );
  }

  for (const regionalCity of ["JJE", "SCH", "MKP", "GNG", "WJU", "GJO", "IKS", "SJG"]) {
    const links = buildUniversityRelatedLinks({ region: regionalCity });
    assert.ok(
      links.some((l) => l.href === "/blog/regional-univ-dating-app-guide"),
      `regional city ${regionalCity} should link to regional guide`,
    );
  }
});
