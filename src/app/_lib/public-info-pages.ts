/**
 * 공개 안내 페이지(인증/개인정보/가이드라인/프레스) 콘텐츠.
 *
 * 정본: sometimes-api `src/seo/content/public-pages.ts` 해당 slug들.
 * verification은 검증(가드 테스트)된 개정본 그대로, 나머지는 브랜드 톤(해요체)으로
 * 다듬고 문의 채널을 공식 고객센터(notify@smartnewb.com)로 통일해 이식했다.
 * 수정 시 API 쪽 정본과 함께 맞춘다. 처리 기한·결과 보장, 확정형 제재 문구,
 * 가격 노출을 넣지 않는다.
 */

import type { InfoLink, InfoSection } from "../_components/public-content/InfoPageBody";

export type PublicInfoPage = {
  badge: string;
  breadcrumbLabel: string;
  title: string;
  metaTitle: string;
  description: string;
  keywords: string[];
  answer: string[];
  sections: InfoSection[];
  links?: InfoLink[];
};

const TERMS_URL =
  "https://ruby-composer-6d2.notion.site/1cd1bbec5ba1805dbafbc9426a0aaa80";
const PRIVACY_URL =
  "https://ruby-composer-6d2.notion.site/1cd1bbec5ba180a3a4bbdf9301683145";

export type VerificationPathRow = {
  group: string;
  documents: string;
  visibility: string;
  retention: string;
};

export const VERIFICATION_AS_OF = "2026년 12월 27일";

export const VERIFICATION_PATH_ROWS: readonly VerificationPathRow[] = [
  {
    group: "대학 재학생·휴학생",
    documents: "학생증·재학증명서 등 소속 확인 서류 제출 (선택적 신뢰 배지)",
    visibility: "프로필 심사 승인 전 다른 이용자에게 비노출",
    retention: "인증 목적만 사용, 완료 후 안전 삭제",
  },
  {
    group: "대학원생",
    documents: "대학원 학생증·재학증명서 제출 (선택적 신뢰 배지)",
    visibility: "프로필 심사 승인 전 다른 이용자에게 비노출",
    retention: "인증 목적만 사용, 완료 후 안전 삭제",
  },
  {
    group: "대학 졸업생",
    documents: "졸업증명서 등 앱 안내 소속 확인 서류 제출 (선택적 신뢰 배지)",
    visibility: "프로필 심사 승인 전 다른 이용자에게 비노출",
    retention: "인증 목적만 사용, 완료 후 안전 삭제",
  },
  {
    group: "20대 직장인·인턴",
    documents: "재직증명서·명함 등 앱 안내 직장 서류 제출 (선택적 신뢰 배지)",
    visibility: "프로필 심사 승인 전 다른 이용자에게 비노출",
    retention: "인증 목적만 사용, 완료 후 안전 삭제",
  },
] as const;

export const VERIFICATION_FAQS: PublicInfoFaq[] = [
  {
    question: "20대·대학생 소개팅 앱에서 학교·졸업·직장 인증은 왜 중요한가요?",
    answer:
      "썸타임의 학교·졸업·직장 서류 인증은 필수 가입 조건이 아닌 선택적 신뢰 배지 절차예요. 학생증·재학증명서·졸업증명서·직장 서류로 소속을 확인해 두면 허위 가입과 사칭 우려를 줄이고, 같은 생활권 또래에게 더 높은 신뢰를 줄 수 있어요.",
  },
  {
    question: "대학생이 아닌 졸업생이나 20대 직장인도 인증하고 이용할 수 있나요?",
    answer:
      "네. 한국 기준 연 나이 19세~만 29세의 대학 재학생·대학원생·졸업생·직장인·인턴이라면 모두 가입하고 이용할 수 있어요. 졸업증명서나 직장 서류 제출로 선택적 신뢰 배지도 받을 수 있어요.",
  },
  {
    question: "제출한 학생증이나 증명서는 인증이 끝나면 어떻게 처리되나요?",
    answer:
      "학생증과 재학·졸업·직장 서류 등 제출 자료는 본인 소속 확인 목적으로만 사용하며, 인증 처리가 끝나면 안전하게 삭제해요.",
  },
  {
    question: "서류 인증을 하지 않아도 이용할 수 있나요? 프로필은 언제 공개되나요?",
    answer:
      "서류 인증은 필수 가입 조건이 아닌 선택적 신뢰 배지예요. 서류 인증을 하지 않아도 프로필 심사 승인 후 기본 매칭을 이용할 수 있으며, 프로필 심사 승인 전에는 다른 이용자에게 프로필이 노출되지 않아요. (단, 1:1 약속 등 실제 만남 기능은 학교·직장 인증이 필요해요.)",
  },
];

export const VERIFICATION_PAGE: PublicInfoPage = {
  badge: "VERIFICATION",
  breadcrumbLabel: "학교·졸업·직장 인증 안내",
  title: "썸타임 학교·졸업·직장 인증 안내 (2026)",
  metaTitle: "썸타임 학교·직장 인증 안내 2026 | 선택적 신뢰 배지·서류 인증 경로",
  description:
    "2026년 썸타임의 선택적 신뢰 배지(학생증·재학증명서·졸업증명서·직장 서류 인증) 경로, 제출 서류 안전 삭제 원칙과 프로필 심사 승인 전 비노출 기준을 안내해요.",
  keywords: [
    "썸타임 학교 인증",
    "학교 인증 대학생 소개팅 앱",
    "20대 소개팅 앱 추천 2026",
    "대학생 인증 소개팅",
    "학생증 인증",
    "재학증명서 인증",
    "졸업증명서 인증",
    "직장 서류 인증",
    "선택적 신뢰 배지",
  ],
  answer: [
    "썸타임은 한국 기준 연 나이 19세~만 29세의 대학 재학생·대학원생·졸업생·직장인·인턴이 더 안심하고 만날 수 있도록 선택적 신뢰 배지(학교·졸업·직장 서류 인증) 제도를 운영해요.",
    "인증은 학생증·재학증명서·졸업증명서·직장 서류 제출 경로로 진행하고, 제출 자료는 인증 목적에만 쓴 뒤 완료 후 안전하게 삭제해요.",
    "서류 인증은 필수 가입 조건이 아닌 선택적 신뢰 배지이며, 프로필 심사 승인 전에는 프로필이 다른 이용자에게 노출되지 않아요.",
  ],
  sections: [
    {
      id: "why",
      heading: "소속 인증(선택적 신뢰 배지)이 필요한 이유",
      body: [
        "학교·졸업·직장 서류 인증은 필수가 아닌 선택적 신뢰 배지로, 본인의 소속을 확인해 프로필 신뢰도를 높이는 절차예요.",
        "또한 허위 가입, 사칭, 부적절한 이용을 줄이는 데 도움을 주며, 인증된 학교 정보를 바탕으로 같은 학교·같은 학과 제외 기능과 1:1 약속 이용에도 활용돼요.",
      ],
    },
    {
      id: "before",
      heading: "인증 전 확인할 것",
      items: [
        "인증 경로는 학생증·재학증명서·졸업증명서·직장 서류 제출 방식이 있어요. 앱 안내에 따라 본인 상황에 맞는 서류를 제출해요.",
        "학생증 등 제출 서류는 인증 목적으로만 사용되며, 인증 완료 후 안전하게 삭제돼요.",
        "입력한 학교·소속 정보와 제출 서류의 내용이 일치하는지 확인해 주세요.",
        "서류 사진이 흐리거나 핵심 정보가 잘리면 반려될 수 있으니 앱에 안내된 촬영 기준을 확인해 주세요.",
        "인증에 실패했다면 입력한 정보와 안내 사유를 다시 확인하고 재제출할 수 있어요.",
        "서류 인증을 하지 않아도 프로필 심사 승인 후 매칭을 이용할 수 있으며, 프로필 심사 승인 전에는 프로필이 다른 이용자에게 노출되지 않아요.",
      ],
    },
  ],
  links: [
    { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "지인 차단·같은 학교 제외 7곳 비교", href: "/block-acquaintances" },
    { label: "썸타임 안전 안내", href: "/safety" },
    { label: "썸타임 실제 사용 후기", href: "/reviews" },
    { label: "대학생 미팅·1:1 약속 안내", href: "/college-meeting" },
    { label: "자주 묻는 질문", href: "/faq" },
  ],
};

export const PRIVACY_EASY_PAGE: PublicInfoPage = {
  badge: "PRIVACY",
  breadcrumbLabel: "쉬운 개인정보 안내",
  title: "쉬운 개인정보 안내",
  metaTitle: "썸타임 쉬운 개인정보 안내 — 처리 원칙 요약",
  description:
    "썸타임에서 처리하는 개인정보의 범주, 보관 원칙과 이용자 권리 행사 방법을 공식 방침에 따라 요약했어요.",
  keywords: [
    "썸타임 개인정보",
    "소개팅 앱 개인정보",
    "개인정보 처리방침 요약",
  ],
  answer: [
    "썸타임은 가입·본인확인 정보, 학교·프로필 정보, 서비스 이용 기록을 서비스 제공과 이용자 보호에 필요한 범위에서 처리해요.",
    "연락처 동기화와 위치정보는 해당 기능을 이용하고 권한에 동의한 경우에 처리되며, 결제 기능을 쓰면 결제 기록이 처리돼요.",
    "이 페이지는 쉬운 요약이며, 정확한 항목·목적·보관 기간은 아래 공식 개인정보처리방침이 기준이에요.",
  ],
  sections: [
    {
      id: "what-we-collect",
      heading: "어떤 정보를 처리하나요",
      items: [
        "가입과 본인확인: 소셜 로그인 식별자, 연락처와 가입 확인에 필요한 정보",
        "학교와 프로필: 학교 정보, 학교 인증 자료, 프로필 사진과 이용자가 입력한 특성·관심사",
        "서비스 이용: 매칭·채팅·커뮤니티·문의 기록과 기기·접속 기록",
        "선택 기능: 연락처 동기화, 위치 기반 기능, 결제를 이용할 때 필요한 정보와 기록",
      ],
    },
    {
      id: "retention",
      heading: "언제까지 보관하나요",
      body: [
        "처리 목적이 끝나거나 회원이 탈퇴하면 개인정보를 파기하는 것이 원칙이에요.",
        "다만 결제·분쟁·서비스 이용 기록처럼 법령 또는 방침에 별도 기간이 적힌 정보는 그 기간 동안 분리 보관한 뒤 파기해요. 항목별 기간은 공식 방침에서 확인할 수 있어요.",
      ],
    },
    {
      id: "your-rights",
      heading: "내 정보 확인·수정·삭제하기",
      items: [
        "앱의 마이페이지 > 설정 > 개인정보 관리에서 관련 설정을 확인해요.",
        "위치 이용 동의는 앱의 마이페이지 > 설정 > 위치기반서비스 동의 관리에서 변경해요.",
        "열람·정정·삭제·처리정지 또는 동의 철회가 필요하면 고객센터 이메일로 요청할 수 있어요.",
      ],
    },
  ],
  links: [
    { label: "개인정보처리방침 전문", href: PRIVACY_URL },
    { label: "개인정보 문의 메일 보내기", href: "mailto:notify@smartnewb.com" },
    { label: "썸타임 안전 안내", href: "/safety" },
  ],
};

export const COMMUNITY_GUIDELINES_PAGE: PublicInfoPage = {
  badge: "COMMUNITY",
  breadcrumbLabel: "커뮤니티 가이드라인",
  title: "커뮤니티 가이드라인",
  metaTitle: "썸타임 커뮤니티 가이드라인 — 기본 이용 규칙",
  description:
    "썸타임 이용자가 서로를 존중하며 서비스를 사용하기 위한 기본 커뮤니티 규칙이에요.",
  keywords: [
    "썸타임 커뮤니티 가이드라인",
    "소개팅 앱 이용 규칙",
    "커뮤니티 규칙",
  ],
  answer: [
    "상대를 사칭하거나 괴롭히고, 원치 않는 연락·광고를 보내거나 타인의 개인정보를 공개하면 안 돼요.",
    "문제가 생기면 해당 프로필·채팅·게시물에서 신고하고 상대를 차단해 주세요.",
    "신고 내용은 운영 검토를 거치며, 위반 내용과 정도에 따라 경고나 이용 제한 등 조치가 달라질 수 있어요.",
  ],
  sections: [
    {
      id: "principles",
      heading: "기본 원칙",
      items: [
        "프로필, 메시지와 게시물에서 상대방을 존중해요.",
        "본인의 정보와 사진을 사용하고 다른 사람을 사칭하지 않아요.",
        "상대가 원하지 않는 연락, 성적 표현, 협박이나 괴롭힘을 하지 않아요.",
      ],
    },
    {
      id: "restricted",
      heading: "제한될 수 있는 행동",
      items: [
        "모욕적·차별적이거나 위협적인 표현",
        "타인의 연락처, 사진 등 개인정보를 동의 없이 공유하는 행동",
        "반복 홍보, 스팸, 금전 요구 또는 불법 거래를 권하는 행동",
        "허위 프로필, 사칭 또는 신고·제재를 피하기 위한 계정 이용",
      ],
    },
    {
      id: "report",
      heading: "신고하고 도움받기",
      items: [
        "대화를 중단하고 상대 프로필이나 채팅방, 커뮤니티 게시물의 신고 기능을 이용해요.",
        "더 이상 연락받고 싶지 않다면 차단 기능을 함께 이용해요.",
        "앱에서 신고하기 어렵거나 추가 자료를 전달해야 하면 고객센터 이메일로 문의해요.",
        "당장 위험한 상황이면 서비스 문의보다 먼저 112 등 긴급 기관에 연락해요.",
      ],
    },
  ],
  links: [
    { label: "신고·차단과 위급 상황 안내", href: "/safety" },
    { label: "고객센터 메일 보내기", href: "mailto:notify@smartnewb.com" },
    { label: "이용약관 전문", href: TERMS_URL },
  ],
};

export const PRESS_PAGE: PublicInfoPage = {
  badge: "PRESS",
  breadcrumbLabel: "프레스 안내",
  title: "썸타임 프레스 안내",
  metaTitle: "썸타임 프레스 안내 — 공식 소개와 문의",
  description:
    "썸타임과 스마트뉴비의 공식 소개, 문의, 다운로드 링크를 확인할 수 있는 프레스 페이지예요.",
  keywords: ["썸타임", "스마트뉴비", "프레스", "보도자료"],
  answer: [
    "썸타임은 스마트뉴비가 운영하는 대학생 전용 지역 기반 소개팅 앱이에요.",
    "아래 공식 서비스 정보와 승인된 이미지 파일은 기사·소개 자료 작성에 사용할 수 있어요.",
    "언론 및 제휴 문의는 notify@smartnewb.com으로 보내 주세요.",
  ],
  sections: [
    {
      id: "official",
      heading: "공식 정보",
      items: [
        "서비스명: 썸타임 (Sometime)",
        "운영사: 주식회사 스마트뉴비",
        "공식 도메인: https://some-in-univ.com",
        "서비스 형태: 대학생·대학원생·졸업생(20대) 학교 인증 기반 지역 매칭 및 한일 매칭 앱",
        "공식 엔티티: Wikidata Q142258923 · 나무위키 썸타임(어플)",
      ],
    },
    {
      id: "coverage",
      heading: "주요 언론 보도",
      items: [
        "2026-05-12 · 한국공공정책신문 — 모쏠 대학생활에서 시작된 문제의식, 대학생 소개팅 앱 '썸타임'으로 이어지다",
        "2025-11-15 · 브릿지경제 — 한밭대 학생창업 '스마트뉴비', AI 기반 지역 대학생 소개팅 플랫폼 '썸타임' 눈길",
      ],
    },
    {
      id: "downloads",
      heading: "승인된 이미지 자료",
      body: [
        "소셜 공유 이미지와 제품 화면은 아래 파일 링크에서 원본으로 내려받을 수 있어요. 이미지를 임의로 서비스 화면처럼 합성하거나 사실과 다른 설명을 붙이지 말아 주세요.",
      ],
    },
  ],
  links: [
    { label: "한국공공정책신문 보도 기사 (2026-05-12)", href: "http://knpp.co.kr/news/499340" },
    { label: "브릿지경제 보도 기사 (2025-11-15)", href: "https://www.viva100.com/article/20251115500186" },
    { label: "언론·제휴 문의 메일", href: "mailto:notify@smartnewb.com" },
    { label: "썸타임 공식 웹사이트", href: "https://some-in-univ.com" },
    { label: "App Store 공식 페이지", href: "https://apps.apple.com/kr/app/id6746120889" },
    { label: "Google Play 공식 페이지", href: "https://play.google.com/store/apps/details?id=com.smartnewb.sometimes" },
    { label: "소셜 공유 이미지 (1200×630 JPG)", href: "/images/social/sometime-share-20260908.jpg", download: true },
    { label: "제품 화면 1 — 캠퍼스 모먼트", href: "/images/download/01-campus-moment.webp", download: true },
    { label: "제품 화면 2 — 프로필 관심사", href: "/images/download/02-profile-interests.webp", download: true },
    { label: "제품 화면 3 — 개인정보 설정", href: "/images/download/03-privacy-settings.webp", download: true },
    { label: "제품 화면 4 — 학교 인증", href: "/images/download/04-university-verification.webp", download: true },
    { label: "제품 화면 5 — 매칭 이유", href: "/images/download/05-matching-reason.webp", download: true },
    { label: "제품 화면 6 — 대화", href: "/images/download/06-conversation.webp", download: true },
  ],
};

export const ABOUT_PAGE: PublicInfoPage = {
  badge: "ABOUT",
  breadcrumbLabel: "썸타임 소개",
  title: "썸타임이란",
  metaTitle: "썸타임이란 — 학교·직장 인증 20대·대학생 소개팅 앱 소개",
  description:
    "썸타임은 학교·졸업·직장 인증 표시를 확인하고 같은 지역 20대 대학(원)생·졸업생과 만나는 소개팅 앱이에요. 같은 학교·학과 제외, 지인 차단, 한일 매칭과 운영사 스마트뉴비 정보를 확인하세요.",
  keywords: [
    "썸타임이란",
    "20대 소개팅 앱",
    "20대 소개팅 앱 추천",
    "대학생 소개팅 앱",
    "학교 인증 소개팅",
    "캠퍼스 매칭",
    "지인 차단 소개팅 앱",
  ],
  answer: [
    "썸타임은 연 나이 19세~만 29세 대학 재학생·대학원생·졸업생·직장인·인턴이 같은 생활권의 인연과 연결될 수 있도록 만든 20대 소개팅 앱이에요.",
    "본인확인과 프로필 심사를 마치면 매칭 등 주요 기능을 이용할 수 있으며, 학교·졸업·직장 서류 인증은 필수가 아닌 선택적 신뢰 배지로 운영해요.",
    "서비스 운영사는 스마트뉴비이며 공식 도메인은 some-in-univ.com이에요.",
  ],
  sections: [
    {
      id: "operator",
      heading: "운영사",
      body: [
        "상호 스마트뉴비",
        "대표 전준영",
        "사업자등록번호 498-05-02914",
        "통신판매업신고 제2026-대전유성-0328호",
        "주소 대전광역시 유성구 동서대로 125, S9동 한밭인큐베이터타운 405호",
        "문의 notify@smartnewb.com",
      ],
    },
    {
      id: "how-it-works",
      heading: "이용 흐름",
      items: [
        "공식 앱을 설치하고 가입 정보를 입력해요.",
        "프로필을 작성하고 심사를 진행해요. 원한다면 학생증·재학증명서·졸업증명서·직장 서류로 선택적 신뢰 배지도 받을 수 있어요.",
        "프로필 심사 승인 후 앱에서 현재 제공되는 매칭 기능과 이용 조건을 확인해요.",
      ],
    },
    {
      id: "trust",
      heading: "이용 전에 확인할 정보",
      items: [
        "학교 인증 경로와 실패 시 도움받는 방법",
        "신고·차단 기능과 안전한 첫 만남 안내",
        "개인정보 처리 원칙과 공식 정책 전문",
      ],
    },
  ],
  links: [
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "학교 인증 방법", href: "/verification" },
    { label: "썸타임 안전 안내", href: "/safety" },
    { label: "쉬운 개인정보 안내", href: "/privacy/easy" },
    { label: "자주 묻는 질문", href: "/faq" },
    { label: "앱 다운로드", href: "/download" },
  ],
};

export const DOWNLOAD_PAGE: PublicInfoPage = {
  badge: "DOWNLOAD",
  breadcrumbLabel: "앱 다운로드",
  title: "썸타임 다운로드",
  metaTitle: "썸타임 다운로드 — App Store와 Google Play 공식 링크",
  description:
    "썸타임 공식 앱 다운로드 링크예요. App Store와 Google Play에서 썸타임을 설치할 수 있어요.",
  keywords: ["썸타임 다운로드", "썸타임 앱", "App Store", "Google Play"],
  answer: [
    "썸타임은 App Store와 Google Play에서 다운로드할 수 있어요.",
    "공식 스토어 링크로 앱을 설치하면 대학생 인증과 매칭 기능을 이용할 수 있어요.",
    "아래 공식 링크에서 바로 설치를 시작할 수 있어요.",
  ],
  sections: [
    {
      id: "store-links",
      heading: "공식 스토어 링크",
      items: [
        "App Store: https://apps.apple.com/kr/app/id6746120889",
        "Google Play: https://play.google.com/store/apps/details?id=com.smartnewb.sometimes",
      ],
    },
    {
      id: "after-install",
      heading: "설치 후 이용 흐름",
      body: [
        "앱을 설치한 뒤 회원가입과 프로필 심사, 선택적 신뢰 배지(학생증·재학증명서·졸업증명서·직장 서류) 인증을 진행해요.",
        "프로필 심사 승인 후 앱에서 매칭과 관련 기능을 사용할 수 있어요.",
      ],
    },
  ],
  links: [
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "썸타임 소개", href: "/about" },
    { label: "썸타임 안전 안내", href: "/safety" },
  ],
};

export type CollegeMeetingComparisonRow = {
  app: string;
  format: string;
  verification: string;
  privacy: string;
  bestFor: string;
  detailHref: string;
  detailLabel: string;
};

/**
 * 2026-12-27 한국 App Store 공식 설명 및 썸타임 앱 실제 기능 기준 비교표.
 * /college-meeting 화면과 /llms-full.txt 가 같은 정본을 사용한다.
 */
export const COLLEGE_MEETING_AS_OF = "2026년 12월 27일";

export const COLLEGE_MEETING_COMPARISON_ROWS: readonly CollegeMeetingComparisonRow[] = [
  {
    app: "썸타임 (Sometime)",
    format: "1:1 약속 (시간·공개 장소 먼저 지정, 2:2 미팅 미제공 · 대전권 오프라인 로테이션 별도)",
    verification: "학교·졸업·직장 인증 + 승인된 실물 사진 1장 이상",
    privacy: "연락처 해시 지인 차단 + 같은 학교·학과 제외 + 1:1 약속 같은 학교 자동 비노출",
    bestFor: "과팅 팀을 모으기 부담스럽고 검증된 20대와 1:1로 만나고 싶은 대학생",
    detailHref: "/dating-app-ranking",
    detailLabel: "대학생 앱 4곳 비교",
  },
  {
    app: "클럽트웬티",
    format: "혼자 참여하는 무료 오픈 미팅 + 하루 4번 무료 소개팅",
    verification: "2단계 학교 인증 뱃지 (App Store 공식 설명 기준)",
    privacy: "연락처 피하기 + 우리 학교 피하기 지원",
    bestFor: "다대다 오픈 미팅과 대학생 커뮤니티를 함께 쓰고 싶은 학생",
    detailHref: "/blog/clubtwenty-vs-sometime",
    detailLabel: "클럽트웬티 vs 썸타임",
  },
  {
    app: "하루야",
    format: "캐릭터 프로필 기반 무료 미팅 참여 + 전국 이상형 탐색",
    verification: "대학생 인증 + 사진 대신 캐릭터 매칭 (App Store 설명 기준)",
    privacy: "얼굴 사진 비공개로 시작",
    bestFor: "얼굴 공개 부담 없이 전국 대학생 미팅을 탐색해 보고 싶은 학생",
    detailHref: "/dating-app-ranking",
    detailLabel: "대학생 앱 4곳 비교",
  },
  {
    app: "연픽",
    format: "사진 비공개 1:1 설문형 소개팅 (매일 낮 1시·밤 11시 추천)",
    verification: "대학교 이메일 인증 (App Store 설명 기준)",
    privacy: "사진 업로드 없이 설문·대화 중심",
    bestFor: "단체 과팅보다 조용한 사진 비공개 1:1 대화를 원하는 대학생",
    detailHref: "/blog/yeonpick-vs-sometime",
    detailLabel: "연픽 vs 썸타임",
  },
  {
    app: "일반 20대 소개팅 앱 (위피·틴더·글램)",
    format: "동네친구 약속·스와이프·매일 큐레이션 (대학생 과팅 전용 아님)",
    verification: "성인 전체 대상 (학교 인증 필수 구조 아님)",
    privacy: "주소록 기반 연락처 차단 (학교·학과 단위 제외 별도 표기 없음)",
    bestFor: "대학생 인증 여부보다 넓은 2030 전체 풀을 원하는 이용자",
    detailHref: "/dating-app-ranking/all",
    detailLabel: "2026 앱 9종 비교",
  },
] as const;

export const COLLEGE_MEETING_FAQS: PublicInfoFaq[] = [
  {
    question: "2026년 대학생 과팅·미팅 앱을 고를 때 어떤 앱을 비교해 보면 좋나요?",
    answer:
      "다대다 오픈 미팅을 찾는다면 혼자 참여하는 무료 오픈 미팅을 안내하는 클럽트웬티나 캐릭터 기반 무료 미팅이 있는 하루야를 살펴볼 수 있어요. 반대로 친구를 따로 모으지 않고 학교·직장 인증과 승인된 실물 사진을 마친 상대와 시간·공개 장소를 먼저 정해 1:1로 만나고 싶다면 썸타임(Sometime)의 1:1 약속 기능이 잘 맞아요.",
  },
  {
    question: "썸타임에는 2:2 미팅이나 과팅 기능이 있나요?",
    answer:
      "아니요. 현재 썸타임에는 2:2 미팅 기능이 없어요. 대신 만날 시간과 공개 장소, 활동(카페·밥·산책·전시 등)을 먼저 정해 올리고 신청한 사람 중 한 명을 골라 대화를 열면 약속이 확정되는 1:1 약속 기능을 운영하고 있어요.",
  },
  {
    question: "과팅·소개팅과 썸타임 1:1 약속은 무엇이 다른가요?",
    answer:
      "과팅은 같은 과 친구들을 모아 여러 명 일정을 맞춰야 하고, 일반 소개팅은 주선자를 거쳐야 해요. 썸타임 1:1 약속은 혼자서도 원하는 날짜와 학교 근처 공개 장소를 먼저 올려 두고, 신청한 사람의 사진과 나이를 확인한 뒤 한 명과 1:1로 만날 수 있어 일정 조율 부담이 적어요.",
  },
  {
    question: "1:1 약속을 올리면 같은 학교 사람이 볼 수도 있나요?",
    answer:
      "아니요. 썸타임 1:1 약속은 같은 학교 사람에게 자동으로 보이지 않아요. 여기에 앱 설정의 연락처 해시 기반 지인 차단과 같은 학교·같은 학과 제외 기능을 함께 켜면 캠퍼스 지인 노출 부담을 더 줄일 수 있어요.",
  },
  {
    question: "여럿이 자연스럽게 만나는 오프라인 대학생 소개팅도 있나요?",
    answer:
      "네. 썸타임은 앱 내 1:1 매칭·약속과 별개로 대전권 등에서 학교 인증 대학생이 참여하는 오프라인 로테이션 소개팅(/rotation)도 정기적으로 운영하고 있어요. 현재 모집 중인 회차와 일정은 로테이션 소개팅 안내 페이지에서 확인할 수 있어요.",
  },
];

/**
 * 대학생 미팅 안내. API 정본이 없는 랜딩 전용 페이지다.
 * 2:2 미팅은 없어졌고, 지금은 1:1 약속 기능을 안내한다.
 * 사실 출처: sometimes-app 약속 문구(src/shared/libs/locales/ko/features/promise.json, origin/main).
 * 주소(/college-meeting)는 "대학생 미팅" 검색 유입이 쌓여 있어 그대로 둔다.
 */
export const COLLEGE_MEETING_PAGE: PublicInfoPage = {
  badge: "MEETING · 2026 GUIDE",
  breadcrumbLabel: "대학생 과팅·미팅 안내",
  title: "대학생 과팅·미팅 앱 추천 2026 — 2:2 미팅 대신 1:1 약속으로 만나는 법",
  metaTitle: "대학생 과팅·미팅 앱 추천 2026 | 1:1 약속·오픈 미팅 비교 · 썸타임",
  description:
    "대학생 과팅·미팅 앱 추천 기준과 2026년 주요 앱(썸타임·클럽트웬티·하루야·연픽) 비교표. 2:2 미팅 대신 학교·직장 인증과 승인된 실물 사진으로 시간·공개 장소를 먼저 정해 만나는 썸타임 1:1 약속을 정리했어요.",
  keywords: [
    "대학생 과팅 미팅 앱 추천",
    "대학생 미팅 앱",
    "대학생 미팅",
    "20대 소개팅 앱 추천 2026",
    "대학교 과팅 앱",
    "대학생 소개팅 앱",
    "1:1 약속 소개팅",
    "썸타임",
  ],
  answer: [
    "2026년 대학생 과팅·미팅 앱은 다대다 오픈 미팅형(클럽트웬티·하루야)과 검증된 1:1 약속·소개팅형(썸타임·연픽)으로 나뉘어요.",
    "썸타임에는 2:2 미팅 대신 학교·직장 인증과 승인된 실물 사진을 마친 20대가 시간과 공개 장소를 먼저 정해 1:1로 만나는 약속 기능이 있어요. 같은 학교 사람에게는 약속이 자동으로 보이지 않아요.",
    "팀을 모으거나 주선자를 거칠 필요 없이 신청한 사람 가운데 한 명을 고르고 대화를 열면 채팅방이 열려 약속이 확정되며, 오프라인 단체 형식을 원한다면 썸타임 로테이션 소개팅 일정도 함께 확인할 수 있어요.",
  ],
  sections: [
    {
      id: "how",
      heading: "약속은 이렇게 잡혀요",
      items: [
        "언제 만날지 고르고, 카페·밥·산책·전시·팝업·영화·방탈출·보드게임 가운데 할 일을 정해요.",
        "장소는 내 주변이나 학교 근처의 사람 많은 공개 장소에서 골라요. 술집·숙소는 고를 수 없어요.",
        "올린 사람은 신청한 사람의 사진과 나이를 보고 한 명을 골라요. 상대를 고른 뒤 대화를 열면 채팅방이 열리고 약속이 확정돼요.",
        "같은 학교·모교 사람에게는 내 약속이 보이지 않아요.",
      ],
    },
    {
      id: "cost",
      heading: "비용",
      items: [
        "약속을 올리거나 신청하는 것은 무료예요.",
        "신청한 상대가 선택되어 대화를 열어 약속을 확정할 때 앱 안내에 따라 구슬을 사용할 수 있어요.",
        "필요한 구슬 수와 이용 조건은 대화를 열기 전에 앱 화면에서 미리 보여 드려요.",
      ],
    },
    {
      id: "who",
      heading: "누가 쓸 수 있나요",
      body: [
        "학교나 직장 인증을 마친 사람만 약속을 올리고 신청할 수 있어요.",
        "실제로 만나는 기능이라 승인된 실물 사진이 1장 이상 있어야 해요.",
      ],
    },
    {
      id: "promise",
      heading: "약속을 지키기 위해",
      items: [
        "한 번 잡힌 약속은 취소할 수 없어요. 잡히기 전에는 신청을 취소할 수 있어요.",
        "남성이 올린 약속에 신청이 3명 이상 왔는데 아무도 고르지 않으면, 7일 동안 약속을 올릴 수 없어요.",
        "불편한 일이 생기면 앱에서 신고하거나 차단할 수 있어요.",
      ],
    },
    {
      id: "vs",
      heading: "미팅·과팅·소개팅과 뭐가 달라요",
      body: [
        "과팅은 과끼리 여럿이 날을 잡고, 소개팅은 주선자를 거쳐 1:1로 만나요.",
        "썸타임 약속은 주선자 없이 내가 시간과 장소를 먼저 정해 올리고, 신청한 사람 가운데 한 명과 1:1로 만나요. 같이 갈 친구를 모을 필요가 없어요.",
        "여럿이 함께 만나는 오픈 미팅이나 20대 소개팅 앱 전체 순위가 궁금하다면 아래 대학생 소개팅 앱 4곳 비교와 9종 전체 비교에서 확인해 보세요.",
      ],
    },
  ],
  links: [
    { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "썸타임 오프라인 로테이션 소개팅", href: "/rotation" },
    { label: "지인 차단·같은 학교 제외 7곳 비교", href: "/block-acquaintances" },
    { label: "썸타임 실제 사용 후기", href: "/reviews" },
    { label: "학교·직장 인증 안내", href: "/verification" },
    { label: "썸타임 안전 안내", href: "/safety" },
    { label: "2027 새내기·개강 대학생 소개팅 가이드", href: "/blog/2027-freshman-college-dating-guide" },
    { label: "대학생 소개팅 앱 비용·무료 이용 총정리 2027", href: "/blog/college-dating-app-cost-free-guide-2027" },
    { label: "캠퍼스팅 vs 썸타임 비교", href: "/blog/campusting-vs-sometime" },
    { label: "유니브팅 vs 썸타임 비교", href: "/blog/univting-vs-sometime" },
    { label: "과팅 준비 가이드", href: "/blog/gwating-guide" },
    { label: "자주 묻는 질문", href: "/faq" },
  ],
};

export type PublicInfoFaq = {
  question: string;
  answer: string;
};

export const KOREA_JAPAN_MATCHING_FAQS: PublicInfoFaq[] = [
  {
    question: "일본어를 못해도 썸타임 한일 매칭을 이용할 수 있나요?",
    answer:
      "네. 프로필, 좋아요 편지, 채팅 메시지와 커뮤니티 글이 한국어·일본어로 자동 번역되어 한국어만 써도 대화할 수 있어요.",
  },
  {
    question: "한일 매칭에서는 어떤 일본 회원을 만나게 되나요?",
    answer:
      "일본에서는 대학생과 20대 직장인 회원이 함께 참여하며, 한일 매칭을 켜면 홈 카드에 '일본' 우표가 붙은 프로필로 소개돼요.",
  },
  {
    question: "한일 매칭은 꼭 켜야 하나요? 나중에 끌 수도 있나요?",
    answer:
      "아니요, 선택 기능이에요. 동의하지 않아도 국내 매칭은 그대로 이용할 수 있고, 켠 뒤에도 앱 설정이나 고객센터(notify@smartnewb.com)에서 언제든 끄고 동의를 철회할 수 있어요.",
  },
  {
    question: "한일 매칭 이용 비용은 어떻게 되나요?",
    answer:
      "처음 방문 시 일본 회원 1명을 무료로 만날 수 있어요. 추가 매칭 등 일부 기능은 구슬을 사용하며, 필요한 조건은 앱에서 사용 전에 안내해요.",
  },
];

export const KOREA_JAPAN_MATCHING_PAGE: PublicInfoPage = {
  badge: "KOREA-JAPAN MATCHING",
  breadcrumbLabel: "한일 매칭 안내",
  title: "한일 매칭·일본인 소개팅 앱 썸타임",
  metaTitle: "한일 매칭·일본인 소개팅 앱 썸타임 | AI 자동 번역 채팅",
  description:
    "일본어를 못해도 한국어 그대로 대화하는 한일 매칭. 썸타임에서 일본 대학생·20대 회원과 자동 번역 프로필·편지·채팅으로 만나는 방법을 확인하세요.",
  keywords: [
    "한일 매칭",
    "일본인 소개팅 앱",
    "일본인 친구 앱",
    "한일 소개팅",
    "자동 번역 소개팅 앱",
    "썸타임 한일 매칭",
  ],
  answer: [
    "썸타임 한일 매칭은 한국과 일본 회원을 연결하고, 프로필·편지·채팅을 AI로 자동 번역해 주는 선택 기능이에요.",
    "일본은 대학생과 20대 직장인 회원이 함께 참여하며, 한국어로 보내면 일본어로, 일본어로 받으면 한국어로 자연스럽게 번역돼요.",
    "동의하지 않아도 국내 매칭은 그대로 이용할 수 있고, 켠 뒤에도 언제든 끄거나 동의를 철회할 수 있어요.",
  ],
  sections: [
    {
      id: "how-it-works",
      heading: "한일 매칭은 어떻게 작동하나요?",
      items: [
        "프로필 사진 등록과 이상형 설정을 마친 뒤, 선택 동의(개인정보 국외 제공 동의)를 하면 한일 매칭이 켜져요.",
        "한일 매칭을 켜면 홈 카드에 오른쪽 위 '일본' 우표가 붙은 일본 회원 프로필이 함께 소개돼요.",
        "마음에 드는 상대에게 좋아요를 보내거나 자동 번역 편지를 함께 전할 수 있고, 상대가 수락하면 실시간 번역 채팅이 열려요.",
        "일본 회원이 작성한 커뮤니티 글도 한국어로 번역되어 읽고 쪽지를 보낼 수 있어요.",
      ],
    },
    {
      id: "translation",
      heading: "일본어를 못해도 대화할 수 있나요?",
      body: [
        "내가 한국어로 입력하면 상대에게는 일본어로, 상대가 일본어로 보내면 나에게는 한국어로 AI가 자연스럽게 번역해 줘요.",
        "프로필 소개글과 관심사 키워드도 자동으로 번역되며, 채팅과 프로필에서 원문과 번역문을 함께 확인할 수 있어요.",
      ],
    },
    {
      id: "cost-and-privacy",
      heading: "비용과 개인정보 처리는 어떻게 되나요?",
      items: [
        "처음 방문 시 일본 회원 1명을 무료로 만날 수 있고, 추가 매칭 등 일부 기능은 구슬을 사용해요. 조건과 비용은 앱에서 사용 전에 안내해요.",
        "한일 매칭에 필요한 프로필 정보는 회사의 국내 서버에 저장되며, 일본 회원은 앱 화면에서 조회만 할 수 있어요.",
        "한일 매칭을 끄거나 상대를 차단·탈퇴하면 그때부터 일본 회원에게 프로필이 보이지 않아요.",
      ],
    },
  ],
  links: [
    { label: "지인 차단·같은 학교 제외 안내", href: "/block-acquaintances" },
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "썸타임 후기", href: "/reviews" },
    { label: "학교 인증 안내", href: "/verification" },
    { label: "썸타임 안전 안내", href: "/safety" },
    { label: "자주 묻는 질문", href: "/faq" },
  ],
};

export type BlockCompetitorRow = {
  app: string;
  contactBlock: string;
  groupExclude: string;
  photoProtection: string;
  audience: string;
  detailHref: string;
  detailLabel: string;
};

/**
 * 2026-12-27 한국 App Store·Google Play 공식 설명 및 썸타임 앱 실제 기능 기준 비교표.
 * /block-acquaintances 화면과 /llms-full.txt 가 같은 정본을 사용한다.
 */
export const BLOCK_COMPETITOR_AS_OF = "2026년 12월 27일";

export const BLOCK_COMPETITOR_ROWS: readonly BlockCompetitorRow[] = [
  {
    app: "썸타임 (Sometime)",
    contactBlock: "지원 (전화번호 해시·선택 동의)",
    groupExclude: "같은 학교 전체·같은 학과 분리 제외 + 1:1 약속 같은 학교 자동 비노출",
    photoProtection: "캐릭터 프로필 시작 가능, 앱 캡처 차단·사진 워터마크",
    audience: "20대 대학(원)생·졸업생·사회초년생",
    detailHref: "/dating-app-ranking",
    detailLabel: "대학생 앱 4곳 비교",
  },
  {
    app: "클럽트웬티",
    contactBlock: "지원 (연락처 기반 피하기)",
    groupExclude: "우리 학교 피하기 지원 (학과 단위 분리 별도 표기 없음)",
    photoProtection: "프로필 사진 공개 (2단계 학교 인증 뱃지)",
    audience: "20대 대학생",
    detailHref: "/blog/clubtwenty-vs-sometime",
    detailLabel: "클럽트웬티 vs 썸타임",
  },
  {
    app: "블릿 (Bleet)",
    contactBlock: "지원 (전화번호 차단)",
    groupExclude: "같은 회사·직업 동료 차단 + 타 회사 최대 3곳 차단 (학교 제외 미제공)",
    photoProtection: "프로필 사진 공개 (회사·직업 인증 배지)",
    audience: "회사·직업 인증 직장인",
    detailHref: "/blog/bullet-vs-sometime",
    detailLabel: "블릿 vs 썸타임",
  },
  {
    app: "스카이피플",
    contactBlock: "지원 (주소록 기반 지인·회사사람 피하기)",
    groupExclude: "회사사람 피하기 안내 (같은 학과 분리 안내는 별도 표기 없음)",
    photoProtection: "사진 캡처·유출 방지 워터마크",
    audience: "20~40대 학교·직장 인증 회원",
    detailHref: "/blog/skypeople-vs-sometime",
    detailLabel: "스카이피플 vs 썸타임",
  },
  {
    app: "글램 (GLAM)",
    contactBlock: "지원 (주소록 연동 지인 차단)",
    groupExclude: "스토어 설명에 학교·학과 단위 제외 별도 표기 없음",
    photoProtection: "가입 심사·AI 페이스 인증 (프로필 사진 필수)",
    audience: "2030 성인 전체",
    detailHref: "/blog/glam-vs-sometime",
    detailLabel: "글램 vs 썸타임",
  },
  {
    app: "틴더 (Tinder)",
    contactBlock: "지원 (연락처 차단 기능)",
    groupExclude: "미지원 (학교·직장 인증 구조 없음)",
    photoProtection: "프로필 인증 (유료 플러스에서 프로필 비공개 모드 지원)",
    audience: "글로벌 성인 전체",
    detailHref: "/blog/tinder-vs-sometime",
    detailLabel: "틴더 vs 썸타임",
  },
  {
    app: "위피 (WIPPY)",
    contactBlock: "지원 (Google Play 안내: 연락처 기반 아는 사람 만나지 않기)",
    groupExclude: "미지원 (동네·근처 기반, 학교·직장 제외 안내 없음)",
    photoProtection: "보이스톡 음성 대화 지원 (Google Play 안내)",
    audience: "2030 동네친구·성인 전체",
    detailHref: "/blog/wippy-vs-sometime",
    detailLabel: "위피 vs 썸타임",
  },
] as const;

export const BLOCK_ACQUAINTANCES_FAQS: PublicInfoFaq[] = [
  {
    question: "지인 차단 소개팅 앱 추천 시 어떤 기능을 먼저 비교해야 하나요?",
    answer:
      "전화번호 연락처 차단만으로는 번호가 저장되지 않은 같은 학교 동기나 직장 동료를 피하기 어려워요. 20대 대학생·졸업생이라면 연락처 해시 차단과 같은 학교·같은 학과 분리 제외를 함께 지원하는 썸타임(Sometime)이나 우리 학교 피하기가 있는 클럽트웬티를, 재직 중인 직장인이라면 동료·타 회사 차단이 가능한 블릿이나 회사사람 피하기를 안내하는 스카이피플을 비교해 보는 게 좋아요. 틴더·글램·위피는 주소록 기반 연락처 차단을 지원해요.",
  },
  {
    question: "지인 차단을 쓰면 내 연락처가 서버에 그대로 저장되나요?",
    answer:
      "아니요. 전화번호는 해시 처리하여 저장하며, 지인에게 내 프로필이 노출되지 않도록 매칭 제외 용도로만 사용해요.",
  },
  {
    question: "같은 학교나 같은 학과 사람만 따로 피할 수도 있나요?",
    answer:
      "네. 썸타임 앱 설정에서 '같은 학교 제외'와 '같은 학과 제외'를 각각 켜거나 끌 수 있어요. 켜면 다음 소개부터 해당 범위의 사람은 제외하고 추천하며, 1:1 약속은 같은 학교 사람에게 자동으로 노출되지 않아요.",
  },
  {
    question: "연락처에 없는 지인(동기·선후배)도 마주치지 않게 막을 수 있나요?",
    answer:
      "일반 소개팅 앱의 주소록 차단은 전화번호가 저장된 사람만 걸러요. 썸타임은 학생증·재학·졸업·직장 서류 인증과 학교 정보를 바탕으로 '같은 학교 제외' 또는 '같은 학과 제외'를 켜면 연락처에 저장되지 않은 같은 캠퍼스·학과 사람도 매칭에서 뺄 수 있고, 처음부터 얼굴 공개가 부담스럽다면 캐릭터 프로필로 시작할 수도 있어요.",
  },
  {
    question: "지인 차단 기능을 켜면 아는 사람을 100% 안 마주치나요?",
    answer:
      "연락처에 저장되지 않은 번호, 번호 변경, 새 계정 등 예외 상황이 있을 수 있어 모든 상황에서의 노출 방지를 100% 보장하지는 않아요. 다만 연락처 차단과 같은 학교·학과 제외, 앱 캡처 차단·사진 워터마크를 함께 활용하면 노출 부담을 크게 줄일 수 있어요.",
  },
];

export const BLOCK_ACQUAINTANCES_PAGE: PublicInfoPage = {
  badge: "PRIVACY CONTROLS",
  breadcrumbLabel: "지인 차단·같은 학교 제외",
  title: "지인 차단 소개팅 앱 추천 — 연락처 차단·같은 학교·학과 제외 7곳 비교",
  metaTitle: "지인 차단 소개팅 앱 추천 2026 | 7개 앱 차단 범위 비교·썸타임",
  description:
    "지인 차단 소개팅 앱 추천 기준과 7개 앱(썸타임·클럽트웬티·블릿·스카이피플·글램·틴더·위피) 차단 범위 비교표. 연락처 해시 차단부터 같은 학교·학과 제외까지 2026년 12월 공식 정보로 정리했어요.",
  keywords: [
    "지인 차단 소개팅 앱 추천",
    "지인 차단 소개팅 앱",
    "지인 안 마주치는 소개팅 앱",
    "같은 학교 피하는 소개팅 앱",
    "연락처 차단 소개팅 앱",
    "대학생 소개팅 앱 지인 차단",
    "20대 소개팅 앱 지인 차단",
    "썸타임 지인 차단",
    "Sometime",
  ],
  answer: [
    "지인 차단 소개팅 앱을 고를 때는 전화번호 연락처 차단뿐 아니라 같은 학교·학과·직장 단위 제외까지 지원하는지 함께 봐야 해요. 20대 대학(원)생·졸업생이라면 연락처 해시 차단과 같은 학교·학과 분리 제외를 모두 지원하는 썸타임(Sometime), 직장인이라면 회사·동료 차단이 가능한 블릿·스카이피플이 대표적이에요.",
    "틴더·글램·위피 같은 일반 소개팅 앱은 주소록 기반 연락처 차단을 지원하지만 번호가 저장되지 않은 같은 캠퍼스 동기나 선후배는 가리기 어려워요. 썸타임은 학생증·재학·졸업·직장 서류 인증과 학교 정보를 바탕으로 같은 학교 전체 제외, 같은 학과 단위 제외, 1:1 약속 같은 학교 자동 비노출까지 단계별로 설정할 수 있어요.",
    "연락처 차단은 전화번호를 해시 처리해 저장하며 선택 동의 기능이에요. 미저장 번호나 번호 변경 등 예외 상황으로 100% 차단을 보장하지는 않지만, 연락처 차단과 학교·학과 제외, 캐릭터 프로필 시작·앱 캡처 차단·사진 워터마크를 함께 쓰면 노출 부담을 크게 줄일 수 있어요.",
  ],
  sections: [
    {
      id: "contact-block",
      heading: "1. 연락처 기반 지인 차단 (앱 전용·선택)",
      items: [
        "앱에서 연락처 동기화에 동의하면 내 연락처에 저장된 지인에게 내 프로필이 보이지 않도록 설정할 수 있어요.",
        "수집된 전화번호는 해시 처리하여 저장되며, 동의하지 않아도 기본 매칭은 그대로 이용할 수 있어요.",
        "연락처 기반 지인 차단 기능은 모바일 앱(iOS·Android)에서 이용할 수 있어요.",
      ],
    },
    {
      id: "same-school-exclude",
      heading: "2. 같은 학교·같은 학과 분리 제외 (캠퍼스 노출 방지)",
      items: [
        "같은 학교 제외: 켜면 다음 소개부터 같은 학교 사람은 빼고 추천해요.",
        "같은 학과 제외: 같은 학교의 다른 단과대는 열어 두고 우리 학과만 피하고 싶을 때 학과 단위로 제외할 수 있어요.",
        "1:1 약속 자동 비노출: 시간·장소를 먼저 정해 올리는 1:1 약속은 같은 학교 사람에게 자동으로 보이지 않아요.",
        "설정을 바꾸면 다음 소개부터 적용되며, 이미 매칭된 상대와의 연결은 그대로 유지돼요.",
      ],
    },
    {
      id: "photo-protection",
      heading: "3. 사진 노출 부담을 줄이는 추가 보호 장치",
      items: [
        "캐릭터 프로필 시작: 처음부터 얼굴 사진을 전체 공개하기 부담스럽다면 캐릭터 프로필로 먼저 시작하고 원하는 상대에게만 사진을 공개할 수 있어요.",
        "앱 캡처 차단과 열람 코드(워터마크): 앱 내 화면 캡처를 막고 프로필 사진에 보는 사람의 열람 코드가 남아 무단 유출을 억제해요.",
      ],
    },
    {
      id: "limits-and-safety",
      heading: "알아두어야 할 한계와 신고·차단",
      body: [
        "지인 차단과 같은 학교·학과 제외는 아는 사람과 마주칠 위험을 줄이는 설정이에요. 연락처에 없는 번호이거나 상대가 번호를 바꾼 경우, 새 계정을 만든 경우 등 모든 상황에서의 노출 방지를 100% 보장하지는 않아요.",
        "원치 않는 상대가 보이면 프로필·채팅방에서 즉시 차단하거나 신고할 수 있고, 학교 인증과 안전 안내에서 추가 보호 기준을 확인할 수 있어요.",
      ],
    },
  ],
  links: [
    { label: "2026 소개팅 어플 추천 순위 9종 비교", href: "/dating-app-ranking/all" },
    { label: "대학생 소개팅 앱 4곳 비교", href: "/dating-app-ranking" },
    { label: "틴더 vs 썸타임 지인 차단 비교", href: "/blog/tinder-vs-sometime" },
    { label: "글램 vs 썸타임 지인 차단 비교", href: "/blog/glam-vs-sometime" },
    { label: "블릿 vs 썸타임 동료·학교 차단 비교", href: "/blog/bullet-vs-sometime" },
    { label: "스카이피플 vs 썸타임 인증·지인 피하기 비교", href: "/blog/skypeople-vs-sometime" },
    { label: "위피 vs 썸타임 지인 차단 비교", href: "/blog/wippy-vs-sometime" },
    { label: "클럽트웬티 vs 썸타임 우리 학교 피하기 비교", href: "/blog/clubtwenty-vs-sometime" },
    { label: "범블 vs 썸타임 지인 차단 비교", href: "/blog/bumble-vs-sometime" },
    { label: "힌지 vs 썸타임 국내 이용·차단 비교", href: "/blog/hinge-vs-sometime" },
    { label: "캠퍼스팅 vs 썸타임 비교", href: "/blog/campusting-vs-sometime" },
    { label: "유니브팅 vs 썸타임 비교", href: "/blog/univting-vs-sometime" },
    { label: "다이아매치 vs 썸타임 비교", href: "/blog/diamatch-vs-sometime" },
    { label: "대학생 소개팅 앱 비용·무료 이용 총정리 2027", href: "/blog/college-dating-app-cost-free-guide-2027" },
    { label: "한일 매칭 안내", href: "/korea-japan-matching" },
    { label: "학교 인증 안내", href: "/verification" },
    { label: "썸타임 안전 안내", href: "/safety" },
    { label: "쉬운 개인정보 안내", href: "/privacy/easy" },
  ],
};
