export type UniversityFaqItem = {
  question: string;
  answer: string;
};

export type UniversityLinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type UniversityRegionalContext = {
  shortRegion: string;
  heading: string;
  summary: string;
  highlights: string[];
  metaTitleSuffix: string;
  keywords: string[];
};

export const UNIVERSITY_PROOF_FACTS = [
  { label: "소속 인증(선택적 신뢰 배지)", value: "학생증·재학증명서·졸업증명서·직장 서류 제출" },
  { label: "지인 차단", value: "연락처 해시 차단 + 같은 학교·같은 학과 제외" },
  { label: "프로필 시작", value: "외모 점수 심사 없음 · 캐릭터 시작 및 선택 사진 공개" },
  { label: "1:1 첫 답장 속도", value: "채팅방 2,361개 기준 중앙값 11.7분 · 24시간 내 답장률 96.2%" },
] as const;

// campus.some-in-univ.com 은 some-in-univ.com/campus 로 301 통합됐다.
// /campus/* 는 Vercel rewrite 로 별도 앱이 서빙하므로 external: true(일반 <a>)를 유지한다.
const CAMPUS_HUB_BASE = "https://some-in-univ.com";

// 2026-12-27 sometimes-campus-seo campus-university-guide.ts(336개 국내 대학 전수 검증)의 대칭 역매핑.
// 키는 code.trim().toUpperCase() 기준이며, /campus/[slug] 및 /campus/[slug]/meal 과 1:1 대칭을 유지한다.
export const CAMPUS_SEO_SLUG_BY_CODE: Readonly<Record<string, string>> = {
  "51008000": "51008000",
  "53034000": "53034000",
  "73042000": "73042000",
  "73044000": "73044000",
  "73051000": "73051000",
  "73085000": "swnssc",
  "73096000": "aygysu",
  "73098000": "73098000",
  "73099000": "73099000",
  "73139000": "kygjhu",
  "73153000": "73153000",
  ADGCAU: "adgcau",
  ADGGNU: "adggnu",
  ASDWU: "asdwu",
  ASSMU: "assmu",
  BDDU: "bddu",
  BHU: "bhu",
  BKU: "bku",
  BNUE: "bnue",
  BST: "bst",
  BUFS: "bufs",
  BWU: "bwu",
  CABCU: "cabcu",
  CABU: "cabu",
  CADKU: "cadku",
  CAHU: "cahu",
  CAKNU: "caknu",
  CAKPAU: "cakpau",
  CAKUT: "cakut",
  CANSU: "cansu",
  CANU: "canu",
  CASCHU: "caschu",
  CAUU: "cauu",
  CAYU: "cayu",
  CBCCU: "cbccu",
  CBCHS: "cbchs",
  CBCJU: "cbcju",
  CBFDU: "cbfdu",
  CBKPC: "cbkpc",
  CBNU: "chungbuk-national-university",
  CBSWU: "cbswu",
  CCHKWU: "cchkwu",
  CCHLU: "cchlu",
  CGJKKUG: "cgjkkug",
  CJUE: "cjue",
  CNU: "chungnam-national-university",
  CPTU: "cptu",
  CUP: "cup",
  CWKNU: "cwknu",
  CWMSU: "cwmsu",
  CWNCWNU: "cwncwnu",
  DAU: "dau",
  DDDU: "dddu",
  DEU: "deu",
  DGCAU: "dgcau",
  DGDART: "dgdart",
  DGDAU: "dgdau",
  DGDGIST: "dgdgist",
  DGDHU: "dgdhu",
  DGDIT: "dgdit",
  DGDKU: "dgdku",
  DGDNUE: "dgdnue",
  DGDOU: "dgdou",
  DGDSC: "dgdsc",
  DGDSU: "dgdsu",
  DGGMU: "dggmu",
  DGHSU: "dghsu",
  DGKCU: "dgkcu",
  DGKHU: "dgkhu",
  DGKIT: "dgkit",
  DGKIU: "dgkiu",
  DGKMC: "dgkmc",
  DGKMU: "dgkmu",
  DGKNU: "dgknu",
  DGKPUD: "dgkpud",
  DGKPUG: "dgkpug",
  DGKPUY: "dgkpuy",
  DGKPUYJ: "dgkpuyj",
  DGKST: "dgkst",
  DGKWU: "dgkwu",
  DGRU: "dgru",
  DGSSU: "dgssu",
  DGYFU: "dgyfu",
  DGYIT: "dgyit",
  DGYJU: "dgyju",
  DGYNU: "dgynu",
  DGYTS: "dgyts",
  DHU: "dhu",
  DIT: "dit",
  DJTS: "djts",
  DJU: "daejeon-university",
  DKIU: "dkiu",
  DKJE: "gjue",
  DSU: "dsu",
  DUS: "dus",
  EJU: "eju",
  GAYA: "gaya",
  GGTWU: "ggtwu",
  GJODGUW: "gjodguw",
  GNCKU: "gncku",
  GNGGNGGNG: "gnggnggng",
  GSNGSU: "gsngsu",
  GSNHU: "gsnhu",
  GSNKJU: "gsnkju",
  GWJCAU: "gwjcau",
  GWJCC: "gwjcc",
  GWJCN: "gwjcn",
  GWJCST: "gwjcst",
  GWJDKU: "gwjdku",
  GWJDSU: "gwjdsu",
  GWJGHU: "gwjghu",
  GWJGIST: "gwjgist",
  GWJGNU: "gwjgnu",
  GWJGNUE: "gwjgnue",
  GWJGU: "gwjgu",
  GWJGWU: "gwjgwu",
  GWJHSTU: "gwjhstu",
  GWJHU: "gwjhu",
  GWJKPU: "gwjkpu",
  GWJKSU: "gwjksu",
  GWJNBU: "gwjnbu",
  GWJSWU: "gwjswu",
  GWJSYU: "gwjsyu",
  GYACU: "gyacu",
  HBU: "hanbat-university",
  HIU_SJ: "hiu-sj",
  HNU: "hnu",
  ICKTU: "icktu",
  ICNAYU: "icnayu",
  ICNCWU: "icncwu",
  ICNGMUK: "icngmuk",
  ICNGWU: "icngwu",
  ICNICCU: "icniccu",
  ICNINHA: "icninha",
  ICNINU: "icninu",
  ICNITC: "icnitc",
  ICNJEI: "icnjei",
  ICNKOPO: "icnkopo",
  ICNKOREATECH: "icnkoreatech",
  ICNUAC: "icnuac",
  "ICNYONSEI-IC": "icnyonsei-ic",
  ICNYUHAN: "icnyuhan",
  IKSWKU: "ikswku",
  INJE: "inje",
  JJEJNUE: "jjejnue",
  JJGNU: "jjgnu",
  JJJNU: "jjjnu",
  JJUCNU: "jjucnu",
  JJUHUST: "jjuhust",
  JJUJJU: "jjujju",
  JJUJKC: "jjujkc",
  JJUJNUE: "jjujnue",
  JJUJSU: "jjujsu",
  JJUWU: "jjuwu",
  JJUYAU: "jjuyau",
  JOBU: "jobu",
  KAIST: "kaist",
  KBTS: "kbts",
  KGOSU: "kgosu",
  KHU: "khu",
  KIT: "kit",
  KMOU: "kmou",
  KNUE: "knue",
  KOSIN: "kosin",
  KPTU: "kptu",
  KPUB: "kpub",
  KPUEB: "kpueb",
  KSU: "ksu",
  KU_SJ: "ku-sj",
  KYGACTS: "kygacts",
  KYGAJU: "kygaju",
  KYGCHA: "kygcha",
  KYGCUV: "kygcuv",
  KYGDUU: "kygduu",
  KYGDYU: "kygdyu",
  KYGGCU: "kyggcu",
  KYGGTEC: "kyggtec",
  KYGHAN: "kyghan",
  KYGHAU: "kyghau",
  KYGHKU: "kyghku",
  KYGHMU: "kyghmu",
  KYGHSU: "kyghsu",
  KYGHYEU: "kyghyeu",
  KYGHYU: "kyghyu",
  KYGJSU: "kygjsu",
  KYGKBU: "kygkbu",
  KYGKDU: "kygkdu",
  KYGKIE: "kygkie",
  KYGKNU: "kygknu",
  KYGKTU: "kygktu",
  KYGLTU: "kygltu",
  KYGPTK: "kygptk",
  KYGSGU: "kygsgu",
  KYGSHI: "kygshi",
  KYGSJU: "kygsju",
  KYGSKU: "kygsku",
  KYGSTU: "kygstu",
  KYGSUU: "kygsuu",
  KYGSWU: "kygswu",
  KYGSWWU: "kygswwu",
  KYGYIU: "kygyiu",
  KYU: "kyu",
  MGYMGY: "mgymgy",
  MWU: "mokwon-university",
  PHGPOSTECH: "phgpostech",
  PHU: "phu",
  PJU: "paichai-university",
  PKNU: "pknu",
  PNU: "pnu",
  PTKJU: "ptkju",
  SCHSCNU: "schscnu",
  SCKNU: "scknu",
  SELBAU: "selbau",
  SELBWU: "selbwu",
  SELCAU: "chung-ang-university",
  SELCSU: "selcsu",
  SELCUA: "selcua",
  SELCUK: "selcuk",
  SELDDW: "selddw",
  SELDGU: "dongguk-university",
  SELDMU: "seldmu",
  SELDSW: "seldsw",
  SELEWU: "selewu",
  SELHFS: "selhfs",
  SELHIU: "selhiu",
  SELHSU: "selhsu",
  SELHYU: "hanyang-university",
  SELHYW: "selhyw",
  SELIDU: "selidu",
  SELJAU: "seljau",
  SELKBU: "selkbu",
  SELKCU: "selkcu",
  SELKGU: "selkgu",
  SELKHU: "selkhu",
  SELKKU: "selkku",
  SELKMU: "kookmin-university",
  SELKNA: "selkna",
  SELKNS: "selkns",
  SELKOR: "korea-university",
  SELKPS: "selkps",
  SELKWU: "selkwu",
  SELMJC: "selmjc",
  SELMJU: "selmju",
  SELMTU: "selmtu",
  SELPUT: "selput",
  SELSCN: "selscn",
  SELSCU: "selscu",
  SELSEW: "selsew",
  SELSGU: "selsgu",
  SELSHU: "selshu",
  SELSHUJ: "selshuj",
  SELSIU: "selsiu",
  SELSJU: "selsju",
  SELSKH: "selskh",
  SELSKK: "sungkyunkwan-university",
  SELSKU: "selsku",
  SELSMU: "selsmu",
  SELSMW: "selsmw",
  SELSNE: "selsne",
  SELSNU: "seoul-national-university",
  SELSSU: "soongsil-university",
  SELSSW: "selssw",
  SELSTU: "seoultech",
  SELSWU: "selswu",
  SELSYU: "selsyu",
  SELUOS: "seluos",
  SELYSN: "yonsei-university",
  SNDSU: "sndsu",
  SSNHSU: "ssnhsu",
  STDFBAAJAAA: "stdfbaajaaa",
  STDFDABFAAA: "stdfdabfaaa",
  STDFDACIAAA: "stdfdaciaaa",
  STDFDAIEAAA: "stdfdaieaaa",
  STDFDAIJAAA: "stdfdaijaaa",
  STDFDBDIAAA: "stdfdbdiaaa",
  STDFDBDJAAA: "stdfdbdjaaa",
  STDFDBGEAAA: "stdfdbgeaaa",
  STDFDBGGAAA: "stdfdbggaaa",
  STDFDBGHAAA: "stdfdbghaaa",
  STDGBBBAAAA: "stdgbbbaaaa",
  STDGDGABAAA: "stdgdgabaaa",
  STDHCAABAAA: "stdhcaabaaa",
  STDHCAAIAAA: "stdhcaaiaaa",
  STDHDAACAAA: "stdhdaacaaa",
  STDHDAADAAA: "stdhdaadaaa",
  STDHDABHAAA: "stdhdabhaaa",
  STDHDACEAAA: "stdhdaceaaa",
  STDHDADAAAA: "stdhdadaaaa",
  STDHDADJAAA: "stdhdadjaaa",
  STDHDAEHAAA: "stdhdaehaaa",
  STDHDAFCAAA: "stdhdafcaaa",
  STDHDAGCAAA: "stdhdagcaaa",
  STDHDAGFAAA: "stdhdagfaaa",
  STDHDAHJAAA: "stdhdahjaaa",
  STDHDAIGAAA: "stdhdaigaaa",
  STDHDAIHAAA: "stdhdaihaaa",
  STDHDAJDAAA: "stdhdajdaaa",
  STDHDAJEAAA: "stdhdajeaaa",
  STDHDBACAAA: "stdhdbacaaa",
  STDHDBADAAA: "stdhdbadaaa",
  STDHDBAHAAA: "stdhdbahaaa",
  STDHDBAIAAA: "stdhdbaiaaa",
  STDHDBAJAAA: "stdhdbajaaa",
  STDHDBBGAAA: "stdhdbbgaaa",
  STDHDBBHAAA: "stdhdbbhaaa",
  STDHDBBIAAA: "stdhdbbiaaa",
  STDHDBBJAAA: "stdhdbbjaaa",
  STDHDBCGAAA: "stdhdbcgaaa",
  STDHDBCJAAA: "stdhdbcjaaa",
  STDHDBDBAAA: "stdhdbdbaaa",
  STDHDBDCAAA: "stdhdbdcaaa",
  STDHDBEAAAA: "cchsu",
  STDHDBECAAA: "stdhdbecaaa",
  STDHDBEDAAA: "stdhdbedaaa",
  STDHDBFAAAA: "stdhdbfaaaa",
  STDHDBFEAAA: "stdhdbfeaaa",
  STDHDBFGAAA: "stdhdbfgaaa",
  STDSIBACAAA: "stdsibacaaa",
  STDSIBADAAA: "stdsibadaaa",
  STDSIBAEAAA: "stdsibaeaaa",
  SU: "su",
  TYGNU: "tygnu",
  UJBKMU: "ujbkmu",
  USU: "usu",
  WJHLU: "wjhlu",
  WJKDU: "wjkdu",
  WJKNU: "wjknu",
  WJSJU: "wjsju",
  WJYSMU: "wjysmu",
  WSU: "wsu",
  YJAKBC: "yjakbc",
  YJSJU: "yjsju",
  YSU: "ysu",
  ZZKMA: "zzkma",
  ZZKOPOGANGNEUNG: "zzkopogangneung",
  ZZSUNLIN: "zzsunlin",
};

// 2026-12-27 HTTP 200 실응답 확인 완료된 17개 광역 /campus/region/[slug] 허브와
// solo-nestjs-api kr-region-expansion-path-builder.strategy.ts 69개 KR RegionCode 의 1:1 매핑.
const REGION_SEOUL = { slug: "seoul", label: "서울" } as const;
const REGION_BUSAN = { slug: "busan", label: "부산" } as const;
const REGION_DAEGU = { slug: "daegu", label: "대구" } as const;
const REGION_INCHEON = { slug: "incheon", label: "인천" } as const;
const REGION_GWANGJU = { slug: "gwangju", label: "광주" } as const;
const REGION_DAEJEON = { slug: "daejeon", label: "대전" } as const;
const REGION_ULSAN = { slug: "ulsan", label: "울산" } as const;
const REGION_SEJONG = { slug: "sejong", label: "세종" } as const;
const REGION_GYEONGGI = { slug: "gyeonggi", label: "경기" } as const;
const REGION_GANGWON = { slug: "gangwon", label: "강원" } as const;
const REGION_CHUNGBUK = { slug: "chungbuk", label: "충북" } as const;
const REGION_CHUNGNAM = { slug: "chungnam", label: "충남" } as const;
const REGION_JEONBUK = { slug: "jeonbuk", label: "전북" } as const;
const REGION_JEONNAM = { slug: "jeonnam", label: "전남" } as const;
const REGION_GYEONGBUK = { slug: "gyeongbuk", label: "경북" } as const;
const REGION_GYEONGNAM = { slug: "gyeongnam", label: "경남" } as const;
const REGION_JEJU = { slug: "jeju", label: "제주" } as const;

export const CAMPUS_REGION_SLUG_BY_CODE: Readonly<Record<string, { slug: string; label: string }>> = {
  // 특별·광역시·특별자치시
  SEL: REGION_SEOUL,
  BSN: REGION_BUSAN,
  DGU: REGION_DAEGU,
  ICN: REGION_INCHEON,
  GWJ: REGION_GWANGJU,
  DJN: REGION_DAEJEON,
  ULS: REGION_ULSAN,
  SJG: REGION_SEJONG,
  // 경기도
  KYG: REGION_GYEONGGI,
  SWN: REGION_GYEONGGI,
  YGN: REGION_GYEONGGI,
  SGN: REGION_GYEONGGI,
  AYG: REGION_GYEONGGI,
  ASN: REGION_GYEONGGI,
  BCN: REGION_GYEONGGI,
  GYG: REGION_GYEONGGI,
  GJU: REGION_GYEONGGI,
  HWS: REGION_GYEONGGI,
  PTK: REGION_GYEONGGI,
  UJB: REGION_GYEONGGI,
  ICH: REGION_GYEONGGI,
  POC: REGION_GYEONGGI,
  ANG: REGION_GYEONGGI,
  OSN: REGION_GYEONGGI,
  YJU: REGION_GYEONGGI,
  // 강원
  CCN: REGION_GANGWON,
  WJU: REGION_GANGWON,
  GNG: REGION_GANGWON,
  SCO: REGION_GANGWON,
  SCK: REGION_GANGWON,
  // 충북
  CJU: REGION_CHUNGBUK,
  CGJ: REGION_CHUNGBUK,
  JCN: REGION_CHUNGBUK,
  // 충남
  CAN: REGION_CHUNGNAM,
  GJJ: REGION_CHUNGNAM,
  ASA: REGION_CHUNGNAM,
  SSN: REGION_CHUNGNAM,
  NSN: REGION_CHUNGNAM,
  BRY: REGION_CHUNGNAM,
  // 전북
  JJU: REGION_JEONBUK,
  GSN: REGION_JEONBUK,
  IKS: REGION_JEONBUK,
  JEU: REGION_JEONBUK,
  NWN: REGION_JEONBUK,
  // 전남
  YSU: REGION_JEONNAM,
  SCH: REGION_JEONNAM,
  MKP: REGION_JEONNAM,
  GYY: REGION_JEONNAM,
  NJU: REGION_JEONNAM,
  // 경북
  PHG: REGION_GYEONGBUK,
  GMI: REGION_GYEONGBUK,
  GJO: REGION_GYEONGBUK,
  ADG: REGION_GYEONGBUK,
  GCN: REGION_GYEONGBUK,
  GSA: REGION_GYEONGBUK,
  YJA: REGION_GYEONGBUK,
  SJU: REGION_GYEONGBUK,
  YCN: REGION_GYEONGBUK,
  MGY: REGION_GYEONGBUK,
  // 경남
  CWN: REGION_GYEONGNAM,
  JJE: REGION_GYEONGNAM,
  GHE: REGION_GYEONGNAM,
  YSN: REGION_GYEONGNAM,
  GJE: REGION_GYEONGNAM,
  TYG: REGION_GYEONGNAM,
  SCN: REGION_GYEONGNAM,
  MYG: REGION_GYEONGNAM,
  // 제주
  JJA: REGION_JEJU,
  SGP: REGION_JEJU,
};

const CAPITAL_REGION_SLUGS = new Set(["seoul", "gyeonggi", "incheon"]);

function lookupRegionHub(region?: string | null): { slug: string; label: string } | undefined {
  const normalized = region?.trim().toUpperCase();
  if (!normalized || !Object.prototype.hasOwnProperty.call(CAMPUS_REGION_SLUG_BY_CODE, normalized)) {
    return undefined;
  }
  return CAMPUS_REGION_SLUG_BY_CODE[normalized];
}

export function buildUniversityCampusLinks({
  code,
  displayName,
  region,
}: {
  code: string;
  displayName: string;
  region?: string | null;
}): UniversityLinkItem[] {
  const normalizedCode = code.trim().toUpperCase();
  const slug =
    normalizedCode && Object.prototype.hasOwnProperty.call(CAMPUS_SEO_SLUG_BY_CODE, normalizedCode)
      ? CAMPUS_SEO_SLUG_BY_CODE[normalizedCode]
      : undefined;
  const regionInfo = lookupRegionHub(region);

  if (!slug) {
    const fallback: UniversityLinkItem[] = [];
    if (regionInfo) {
      fallback.push({
        label: `${regionInfo.label} 지역 대학 학식·캠퍼스 생활정보`,
        href: `${CAMPUS_HUB_BASE}/campus/region/${regionInfo.slug}`,
        external: true,
      });
    }
    fallback.push({
      label: "전국 대학 학식·공지·학사일정 허브 보기",
      href: `${CAMPUS_HUB_BASE}/campus`,
      external: true,
    });
    return fallback;
  }

  const links: UniversityLinkItem[] = [
    {
      label: `${displayName} 오늘 학식 보기`,
      href: `${CAMPUS_HUB_BASE}/campus/${slug}/meal`,
      external: true,
    },
    {
      label: `${displayName} 공지사항·학사일정`,
      href: `${CAMPUS_HUB_BASE}/campus/${slug}`,
      external: true,
    },
  ];
  if (regionInfo) {
    links.push({
      label: `${regionInfo.label} 지역 대학 캠퍼스 허브`,
      href: `${CAMPUS_HUB_BASE}/campus/region/${regionInfo.slug}`,
      external: true,
    });
  }
  return links;
}

export function buildUniversityRegionalContext({
  displayName,
  region,
  regionLabel,
}: {
  displayName: string;
  region?: string | null;
  regionLabel?: string;
}): UniversityRegionalContext {
  switch (region?.trim().toUpperCase()) {
    case "BSN":
      return {
        shortRegion: "부산",
        heading: `부산 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `부산 지역 대학생 소개팅 앱을 고를 때는 스와이프 위주 일반 앱보다 학교 인증과 같은 학교·학과 제외가 함께 되는지 먼저 보는 편이 좋아요. 썸타임은 ${displayName}를 비롯해 부산권 대학생·20대 또래가 같은 생활권 안에서 안심하고 1:1 매칭과 약속을 잡을 수 있도록 설계돼 있어요.`,
        highlights: [
          "부산권 대학(부산대·부경대·동아대·경성대 등) 생활권 중심의 20대 또래 1:1 매칭",
          "같은 학교 전체 제외·같은 학과 분리 제외와 연락처 해시 지인 차단으로 캠퍼스 노출 부담 감소",
          "부산대앞·서면·광안리·남포동 등 공개 장소에서 시간·활동을 먼저 정하는 1:1 약속 기능 지원",
          "외모 점수 심사 없이 캐릭터 프로필로 먼저 시작하고 대화가 통하는 상대에게 사진 공개 가능",
        ],
        metaTitleSuffix: "부산 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "부산 대학생 소개팅 앱 추천",
          "부산 대학생 소개팅",
          "부산 20대 소개팅 앱",
          `${displayName} 소개팅`,
        ],
      };
    case "SEL":
      return {
        shortRegion: "서울",
        heading: `서울 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `서울은 캠퍼스가 밀집해 있어 일반 소개팅 앱에서 동기나 같은 과 선후배를 마주치기 쉬워요. 썸타임은 학생증·재학·졸업증명서 인증(선택적 신뢰 배지)과 학교 정보를 바탕으로 ${displayName} 학생이 같은 학교·학과 제외와 지인 차단을 켠 채 서울권 인근 대학 또래와 1:1로 연결되도록 돕고 있어요.`,
        highlights: [
          "서울 주요 대학가 생활권(신촌·안암·왕십리·혜화·건대·관악 등) 인근 캠퍼스 20대 또래 매칭",
          "같은 학교 제외와 같은 학과 제외를 따로 설정해 아는 사람 마주침 부담 완화",
          "지하철 접근성이 좋은 공개 카페·전시·식사 장소 기준으로 시간 먼저 정하는 1:1 약속",
          "외모 점수 컷 없이 학교 인증과 기본 프로필 검수만으로 부담 없이 시작",
        ],
        metaTitleSuffix: "서울 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "서울 대학생 소개팅 앱 추천",
          "서울 대학생 소개팅",
          "20대 소개팅 앱 추천 2026",
          `${displayName} 소개팅`,
        ],
      };
    case "KYG":
      return {
        shortRegion: "경기",
        heading: `경기권 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `경기도 캠퍼스는 통학 거리와 생활권이 넓어 동네 기반 앱만으로는 또래 대학생을 찾기 어려울 때가 있어요. 썸타임은 ${displayName} 등 경기권 대학과 수도권 생활권의 인증된 20대 또래를 연결하고, 같은 학교·학과 제외로 캠퍼스 지인 부담을 줄여줘요.`,
        highlights: [
          "수원·성남·용인 등 경기권 캠퍼스와 수도권 통학 생활권 기반 20대 또래 매칭",
          "연락처 해시 지인 차단과 같은 학교·학과 분리 제외로 학과·동아리 노출 우려 감소",
          "역세권·캠퍼스 인근 공개 장소에서 시간과 활동을 먼저 맞추는 1:1 약속 지원",
          "무료 시작 가능 · 캐릭터 프로필 선택 시작과 앱 캡처 차단·사진 워터마크 적용",
        ],
        metaTitleSuffix: "경기 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "경기 대학생 소개팅 앱 추천",
          "경기도 대학생 소개팅",
          "수도권 대학생 소개팅 앱",
          `${displayName} 소개팅`,
        ],
      };
    case "ICN":
      return {
        shortRegion: "인천",
        heading: `인천 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `인천권 대학생은 송도·미추홀·부평 생활권과 수도권 인접 지역까지 함께 만날 상대를 찾는 경우가 많아요. 썸타임은 ${displayName} 학생이 학교 인증과 지인 차단을 바탕으로 인천·수도권 20대 또래와 부담 없이 1:1 대화를 시작할 수 있게 해요.`,
        highlights: [
          "인하대·인천대 등 인천권 캠퍼스와 인접 수도권 생활권의 인증된 20대 또래 매칭",
          "같은 학교·같은 학과 제외 및 연락처 해시 지인 차단으로 캠퍼스 내 마주침 방지",
          "송도·구월·부평 등 공개 장소에서 시간·장소를 먼저 정해 만나는 1:1 약속 지원",
          "외모 점수 심사 없음 · 승인 전 프로필 비노출로 안심하고 가입",
        ],
        metaTitleSuffix: "인천 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "인천 대학생 소개팅 앱 추천",
          "인천 대학생 소개팅",
          `${displayName} 소개팅`,
        ],
      };
    case "DJN":
      return {
        shortRegion: "대전",
        heading: `대전 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `썸타임은 대전권 대학(충남대·KAIST·한밭대·대전대·목원대·배재대 등)에서 시작해 전국으로 확장한 20대·대학생 소개팅 앱이에요. ${displayName} 학생은 앱 내 1:1 매칭·약속은 물론 대전 지역 오프라인 로테이션 소개팅도 함께 이용할 수 있어요.`,
        highlights: [
          "충남대·KAIST·한밭대 등 대전권 캠퍼스 밀도가 높아 인근 대학 또래 1:1 연결에 유리",
          "앱 1:1 매칭·약속 외에 대전 지역 학교 인증 대학생 오프라인 로테이션 소개팅 정기 운영",
          "연락처 해시 지인 차단과 같은 학교·학과 제외로 대전 캠퍼스 지인 노출 부담 감소",
          "유성·둔산 등 사람 많은 공개 장소 기준 1:1 약속 및 캐릭터 시작 모드 지원",
        ],
        metaTitleSuffix: "대전 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "대전 대학생 소개팅 앱 추천",
          "대전 대학생 소개팅",
          "대전 로테이션 소개팅",
          `${displayName} 소개팅`,
        ],
      };
    case "DGU":
      return {
        shortRegion: "대구",
        heading: `대구 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `대구·경북권 대학생이 일반 전국 앱을 쓰면 수도권 위주 추천이나 신원 불명 프로필 때문에 피로감을 느끼기 쉬워요. 썸타임은 ${displayName} 등 대구권 대학생이 학교 인증과 같은 학교·학과 제외를 바탕으로 같은 생활권 또래와 1:1로 만나도록 설계됐어요.`,
        highlights: [
          "대구·경북권 캠퍼스 생활권 중심의 학교 인증 20대 또래 1:1 매칭",
          "연락처 지인 차단과 같은 학교·학과 분리 제외로 지역 캠퍼스 내 지인 마주침 부담 감소",
          "동성로·수성못·캠퍼스 인근 공개 장소에서 시간·장소를 먼저 맞추는 1:1 약속 지원",
          "외모 점수 심사 없이 학교 인증과 기본 프로필 검수만으로 안전하게 시작",
        ],
        metaTitleSuffix: "대구 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "대구 대학생 소개팅 앱 추천",
          "대구 대학생 소개팅",
          `${displayName} 소개팅`,
        ],
      };
    case "GWJ":
      return {
        shortRegion: "광주",
        heading: `광주 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `광주권 캠퍼스는 학생 커뮤니티가 촘촘해 아는 사람에게 프로필이 보일까 걱정하는 경우가 많아요. 썸타임은 ${displayName} 학생이 연락처 해시 지인 차단과 같은 학교·학과 제외를 켠 채 광주 생활권의 인증된 20대 또래와 1:1로 대화할 수 있게 해요.`,
        highlights: [
          "전남대·GIST·조선대 등 광주권 대학 생활권 중심의 학교 인증 20대 또래 매칭",
          "같은 학교·학과 분리 제외 + 1:1 약속 같은 학교 자동 비노출로 노출 부담 완화",
          "캐릭터 프로필로 시작해 대화가 통하는 상대에게만 사진을 공개하는 선택 기능 지원",
          "충장로·상무지구·캠퍼스 인근 공개 장소 기준 1:1 약속으로 안전한 첫 만남",
        ],
        metaTitleSuffix: "광주 대학생 소개팅 앱 추천·학교 인증",
        keywords: [
          "광주 대학생 소개팅 앱 추천",
          "광주 대학생 소개팅",
          `${displayName} 소개팅`,
        ],
      };
    default: {
      const shortRegion = regionLabel
        ? regionLabel.replace(/(특별자치시|특별자치도|특별시|광역시|시|도)$/, "")
        : "전국";
      return {
        shortRegion,
        heading: `${shortRegion} 대학생 소개팅, ${displayName} 생활권에서 만나는 기준`,
        summary: `${displayName} 학생이 20대·대학생 소개팅 앱을 고를 때는 학교·직장 인증으로 신원이 확인되는지, 같은 학교·학과 제외와 연락처 지인 차단을 지원하는지 함께 확인하는 것이 좋아요. 썸타임은 외모 점수 심사 없이 같은 생활권 또래와 1:1로 연결되도록 돕고 있어요.`,
        highlights: [
          `${regionLabel ?? "인근 지역"} 생활권과 가까운 캠퍼스의 인증된 20대 또래 중심 1:1 매칭`,
          "연락처 해시 지인 차단과 같은 학교·같은 학과 분리 제외로 캠퍼스 노출 부담 감소",
          "시간과 공개 장소를 먼저 정해 1:1로 만나는 약속 기능과 캐릭터 시작 모드 지원",
          "프로필 심사 승인 전 비노출 및 앱 캡처 차단·사진 워터마크 적용",
        ],
        metaTitleSuffix: `${shortRegion} 대학생 소개팅 앱 추천·학교 인증`,
        keywords: [
          `${shortRegion} 대학생 소개팅 앱 추천`,
          `${shortRegion} 대학생 소개팅`,
          `${displayName} 소개팅`,
        ],
      };
    }
  }
}

export function buildUniversityFaqs({
  displayName,
  region,
  regionLabel,
}: {
  displayName: string;
  region?: string | null;
  regionLabel?: string;
}): UniversityFaqItem[] {
  const regionAnswer =
    region === "DJN"
      ? "네. 썸타임은 대전권(충남대·KAIST·한밭대 등)에서 시작해 전국 대학으로 확장한 서비스로, 같은 생활권 인근 대학 또래와 1:1 매칭은 물론 대전 지역 오프라인 로테이션 소개팅도 정기적으로 운영하고 있어요."
      : region === "BSN"
        ? "네. 부산광역시 생활권(부산대·부경대·동아대·경성대 등)의 학교 인증 20대 또래를 중심으로 1:1 매칭과 공개 장소 1:1 약속이 연결되며, 앱 설정에서 같은 학교·같은 학과 제외 범위를 직접 조정할 수 있어요."
        : region === "DGU"
          ? "네. 대구광역시와 인근 대학 생활권의 학교 인증 20대 또래를 중심으로 1:1 매칭이 연결되며, 같은 학교·같은 학과 제외와 연락처 지인 차단을 함께 켜고 이용할 수 있어요."
          : region === "GWJ"
            ? "네. 광주광역시와 인근 대학 생활권의 학교 인증 20대 또래를 중심으로 1:1 매칭이 연결되며, 같은 학교·같은 학과 제외와 캐릭터 프로필 시작으로 노출 부담을 줄일 수 있어요."
            : regionLabel
              ? `네. ${regionLabel} 생활권과 인근 대학의 인증된 20대 또래를 중심으로 1:1 매칭이 연결되며, 앱 설정에서 같은 학교·같은 학과 제외 범위를 직접 조정할 수 있어요.`
              : "네. 가까운 생활권과 인근 대학의 인증된 20대 또래를 중심으로 1:1 매칭이 연결되며, 앱 설정에서 같은 학교·같은 학과 제외 범위를 직접 조정할 수 있어요.";

  return [
    {
      question: `${displayName} 학생은 썸타임 학교 인증을 어떻게 진행하나요?`,
      answer:
        "학생증·재학증명서·졸업증명서·직장 서류 등 소속 확인 자료를 제출해 선택적 신뢰 배지 인증을 받을 수 있어요. 서류 인증은 필수가 아닌 선택 절차이며, 프로필 심사 승인이 끝나기 전에는 프로필이 다른 이용자에게 보이지 않아요.",
    },
    {
      question: `${displayName} 같은 학교나 같은 학과 사람을 피할 수 있나요?`,
      answer:
        "네. 앱 안에서 '같은 학교 제외'와 '같은 학과 제외' 설정을 각각 켜고 끌 수 있고, 모바일 앱에서는 연락처 해시 기반 지인 차단도 선택해 이용할 수 있어요.",
    },
    {
      question: `${displayName} 학생은 외모 점수 심사(3점컷) 없이 시작할 수 있나요?`,
      answer:
        "네. 썸타임은 타인이 점수를 매기는 외모 컷 심사가 없어요. 기본 프로필 검수와 학교 인증만 거치며, 캐릭터 프로필로 먼저 시작해 대화가 통하는 상대에게만 사진을 공개할 수 있어요.",
    },
    {
      question: `${displayName} 주변${regionLabel ? `(${regionLabel})` : ""} 인근 대학 또래와도 매칭되나요?`,
      answer: regionAnswer,
    },
    {
      question: `${displayName} 학생도 무료로 시작할 수 있나요?`,
      answer:
        "네. 무료로 가입해 시작할 수 있고 일부 기능은 유료예요. 필요한 조건과 비용은 앱에서 사용 전에 안내해요.",
    },
  ];
}

export function buildUniversityRelatedLinks({
  region,
}: {
  region?: string | null;
}): UniversityLinkItem[] {
  const normalizedRegion = region?.trim().toUpperCase();
  const regionHub = lookupRegionHub(normalizedRegion);
  const isNonCapital = Boolean(
    normalizedRegion && (!regionHub || !CAPITAL_REGION_SLUGS.has(regionHub.slug)),
  );

  return [
    { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
    { label: "지인 차단·같은 학교 제외 7곳 비교", href: "/block-acquaintances" },
    { label: "위피 vs 썸타임 비교 (2026)", href: "/blog/wippy-vs-sometime" },
    { label: "아만다 vs 썸타임 비교 (2026)", href: "/blog/amanda-vs-sometime" },
    ...(isNonCapital
      ? [{ label: "지방·거점 국립대 소개팅 앱 선택 기준", href: "/blog/regional-univ-dating-app-guide" }]
      : [{ label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" }]),
    ...(region === "DJN"
      ? [{ label: "대전 오프라인 로테이션 소개팅 일정", href: "/rotation" }]
      : [{ label: "한일 매칭·자동 번역 채팅", href: "/korea-japan-matching" }]),
    { label: "소개팅 후 연락 텀 30초 호감도 자가진단", href: "/dating-lab/reply-gap-check" },
    { label: "썸타임 실제 사용 후기", href: "/reviews" },
    { label: "시간·장소 먼저 정하는 1:1 약속", href: "/college-meeting" },
    { label: "전체 학교별 안내 보기", href: "/university" },
  ];
}
