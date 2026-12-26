import { getTopKrUniversities, getUniversityPage } from "./public-content";
import { UNIVERSITY_SITEMAP_LIMIT, UNIVERSITY_SITEMAP_MIN_VERIFIED_COUNT } from "./sitemap-helpers";

export type ListedUniversity = {
  code: string;
  name: string;
  region: string | null;
  verifiedCount: number;
};

// The top endpoint currently returns 30 mostly Seoul/capital-area universities, which cut off
// major regional campuses (e.g. HBU, CNU, WSU, CBNU, DGKNU, DEU, DAU, PKNU, GWJGNU).
// Merge /universities/top with verified regional anchor codes so the 40 sitemap slots reflect
// nationwide verified-user rank rather than capital-area order.
const CANDIDATE_POOL_SIZE = 50;

export const REGIONAL_CANDIDATE_CODES = [
  // 부산 (BSN)
  "PNU", "DEU", "DAU", "PKNU", "KSU", "KMOU", "DSU", "BUFS",
  // 대구 (DGU)
  "DGKNU", "DGYNU", "DGKMU", "DGDAU", "DGCAU", "DGYIT", "DGDOU", "DGDHU",
  // 광주 (GWJ)
  "GWJGNU", "GWJCAU",
  // 대전 (DJN)
  "HBU", "CNU", "WSU", "KAIST", "HNU", "DJU", "PJU", "KYU", "MWU",
  // 충북·충남·울산 (CJU / CAN / ULS)
  "CBNU", "CBCJU", "CBSWU", "CADKU", "CABU", "CANSU", "CASCHU", "CAHU", "CASMU", "CAKUT", "CAKNU", "CABCU", "USU",
] as const;

/** sitemap 과 /university 목록이 같은 학교 집합을 보도록 선정 기준을 한곳에 둔다. */
export async function getListedUniversities(): Promise<ListedUniversity[]> {
  const candidates = await getTopKrUniversities(CANDIDATE_POOL_SIZE);
  const candidateCodes = Array.from(
    new Set([...candidates.map((university) => university.code), ...REGIONAL_CANDIDATE_CODES]),
  );
  const pages = await Promise.all(candidateCodes.map((code) => getUniversityPage(code)));

  const seenCodes = new Set<string>();
  const listed: ListedUniversity[] = [];
  for (const page of pages) {
    const verifiedCount = page?.stats.verifiedCount ?? 0;
    if (!page || verifiedCount < UNIVERSITY_SITEMAP_MIN_VERIFIED_COUNT) continue;
    if (seenCodes.has(page.university.code)) continue;
    seenCodes.add(page.university.code);
    listed.push({
      code: page.university.code,
      name: page.university.name,
      region: page.university.region ?? null,
      verifiedCount,
    });
  }
  return listed
    .sort((a, b) => b.verifiedCount - a.verifiedCount)
    .slice(0, UNIVERSITY_SITEMAP_LIMIT);
}
