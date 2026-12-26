// 서버 지역 코드의 한글 표기(solo-nestjs-api kr-region-expansion-path-builder.strategy.ts 69개 KR RegionCode)와 동일하게 유지한다.
export const UNIVERSITY_REGION_LABELS: Readonly<Record<string, string>> = {
  // 특별·광역시·특별자치시
  SEL: "서울특별시",
  BSN: "부산광역시",
  DGU: "대구광역시",
  ICN: "인천광역시",
  GWJ: "광주광역시",
  DJN: "대전광역시",
  ULS: "울산광역시",
  SJG: "세종특별자치시",
  // 경기도
  KYG: "경기도",
  SWN: "수원시",
  YGN: "용인시",
  SGN: "성남시",
  AYG: "안양시",
  ASN: "안산시",
  BCN: "부천시",
  GYG: "고양시",
  GJU: "광주시",
  HWS: "화성시",
  PTK: "평택시",
  UJB: "의정부시",
  ICH: "이천시",
  POC: "포천시",
  ANG: "안성시",
  OSN: "오산시",
  YJU: "양주시",
  // 강원
  CCN: "춘천시",
  WJU: "원주시",
  GNG: "강릉시",
  SCO: "속초시",
  SCK: "삼척시",
  // 충북
  CJU: "청주시",
  CGJ: "충주시",
  JCN: "제천시",
  // 충남
  CAN: "천안시",
  GJJ: "공주시",
  ASA: "아산시",
  SSN: "서산시",
  NSN: "논산시",
  BRY: "보령시",
  // 전북
  JJU: "전주시",
  GSN: "군산시",
  IKS: "익산시",
  JEU: "정읍시",
  NWN: "남원시",
  // 전남
  YSU: "여수시",
  SCH: "순천시",
  MKP: "목포시",
  GYY: "광양시",
  NJU: "나주시",
  // 경북
  PHG: "포항시",
  GMI: "구미시",
  GJO: "경주시",
  ADG: "안동시",
  GCN: "김천시",
  GSA: "경산시",
  YJA: "영주시",
  SJU: "상주시",
  YCN: "영천시",
  MGY: "문경시",
  // 경남
  CWN: "창원시",
  JJE: "진주시",
  GHE: "김해시",
  YSN: "양산시",
  GJE: "거제시",
  TYG: "통영시",
  SCN: "사천시",
  MYG: "밀양시",
  // 제주
  JJA: "제주시",
  SGP: "서귀포시",
};

export function getUniversityRegionLabel(region?: string | null): string | undefined {
  const normalized = region?.trim().toUpperCase();
  if (!normalized || !Object.prototype.hasOwnProperty.call(UNIVERSITY_REGION_LABELS, normalized)) {
    return undefined;
  }
  return UNIVERSITY_REGION_LABELS[normalized];
}

// 같은 학교명이 지역별 별도 코드(캠퍼스)로 등록돼 있고 canonical 별칭으로 합쳐지지 않은 쌍.
// 새 쌍이 생기면 여기에 추가한다. 별칭으로 합치는 쪽은 seo-canary-policy.ts 의 UNIVERSITY_CANONICAL_ALIASES.
const SHARED_NAME_UNIVERSITY_CODES = new Set([
  "KYGDKU",
  "CADKU",
  "KYGGCU",
  "ICNGCU",
  "SELSMU",
  "CASMU",
]);

type UniversityIdentity = {
  name: string;
  code: string;
  region?: string | null;
};

/** 제목·h1·구조화 데이터에 쓰는 학교 표시명. 동명 학교 쌍은 지역을 붙여 구분한다. */
export function universityDisplayName({ name, code, region }: UniversityIdentity): string {
  if (!SHARED_NAME_UNIVERSITY_CODES.has(code)) return name;

  const label = getUniversityRegionLabel(region);
  if (!label) {
    throw new Error(
      `University ${code} (${name}) shares its name with another campus but region "${region ?? ""}" has no label`,
    );
  }
  return `${name}(${label})`;
}
