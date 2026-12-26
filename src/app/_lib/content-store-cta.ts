export type ContentStoreCtaKind = "comparison" | "trust" | "campus" | "relationship";

export type ContentStoreCtaCopy = {
  kind: ContentStoreCtaKind;
  heading: string;
  description: string;
  action?: { href: string; label: string };
};

const comparisonKeywords = ["비교", "추천", "연픽", "캠퍼스팅", "유니브팅", "범블", "힌지", "다이아매치", "짝꿍", "소개팅 앱"];
const trustKeywords = ["학교 인증", "학생 인증", "안전", "지인 차단", "신고", "사기", "신원", "허위 프로필"];
const campusKeywords = ["캠퍼스", "대학교", "대학생", "과팅", "미팅", "학교", "학과"];

function containsAny(value: string, keywords: string[]) {
  return keywords.some((keyword) => value.includes(keyword));
}

export function resolveContentStoreCta(input: {
  title: string;
  contentKey?: string;
  category?: string | null;
  keywords?: string[] | null;
  description?: string | null;
}): ContentStoreCtaCopy {
  const key = input.contentKey;
  if (key === "blog-college-rotation-blind-date" || key === "blog-rotation-sogaeting") {
    return {
      kind: "campus",
      heading: "대전에서 로테이션 소개팅에 참여해 볼까요?",
      description: "만날 날짜를 먼저 확인해 보세요. 한 명씩 소개받고 싶다면 썸타임 앱에서 시작할 수 있어요.",
      action: { href: "/rotation/schedule", label: "대전 로테이션 소개팅 일정 보기" },
    };
  }
  if (key === "blog-gwating-guide") {
    return {
      kind: "campus",
      heading: "과팅에 나갈 친구를 모으기 어렵다면",
      description: "썸타임에서 가까운 대학에 다니는 사람을 한 명씩 소개받아 보세요.",
    };
  }
  if (key === "blog-sogaeting-no-contact" || key === "blog-sogaeting-reply-gap") {
    return {
      kind: "relationship",
      heading: "새로운 사람을 만나고 싶을 때",
      description: "썸타임에서 프로필을 둘러보고 마음에 드는 사람에게 먼저 좋아요를 보내 보세요.",
    };
  }
  if (key === "blog-blind-date-aepteo-guide") {
    return {
      kind: "relationship",
      heading: "두 번째 만남에 뭘 할지 고민된다면",
      description: "썸타임 프로필에서 상대의 관심사를 다시 살펴보세요. 둘 다 전시를 좋아한다면 이번 주말에 함께 가자고 제안해 봐요.",
    };
  }
  if (key === "blog-first-date-conversation" || key === "blog-sogaeting-question-list") {
    return {
      kind: "relationship",
      heading: "첫 대화의 힌트는 프로필에 있어요",
      description: "썸타임에서 서로 좋아하는 걸 찾아보세요. 둘 다 영화를 좋아한다면 최근에 본 영화부터 물어봐도 좋아요.",
    };
  }
  if (key?.startsWith("mbti-")) {
    return {
      kind: "relationship",
      heading: "둘 다 쉬는 날엔 뭘 하고 싶나요?",
      description: "썸타임에서 상대의 관심사를 살펴보세요. 같이 해 보고 싶은 일이 있다면 그 얘기로 말을 걸어 보세요.",
      action: {
        href: key === "mbti-compatibility-hub" ? "#mbti-interactive-heading" : "/mbti-compatibility#mbti-interactive-heading",
        label: "다른 두 유형의 궁합 비교하기",
      },
    };
  }
  if (key === "blog-2027-freshman-college-dating-guide") {
    return {
      kind: "campus",
      heading: "새내기·개강 첫 만남, 같은 과 노출 걱정 없이 시작해 볼까요?",
      description:
        "학생증·재학증명서 선택적 신뢰 배지와 같은 학교·학과 제외를 켜고 같은 생활권 20대 또래를 1:1로 만나 보세요.",
      action: { href: "/block-acquaintances#block-faq", label: "지인 차단과 같은 학교 제외 확인하기" },
    };
  }
  if (key === "blog-college-dating-app-cost-free-guide-2027") {
    return {
      kind: "comparison",
      heading: "구독 고정비 없이 무료로 먼저 써 보고 싶다면",
      description:
        "무료 가입과 기본 추천, 1:1 약속 올리기·신청 무료 구조로 시작하고 필요한 순간에만 앱 안내에 따라 이용해 보세요.",
      action: { href: "/college-meeting", label: "무료로 시작하는 1:1 약속 구조 보기" },
    };
  }
  if (key?.startsWith("blog-") && key.endsWith("-vs-sometime")) {
    return {
      kind: "comparison",
      heading: "같은 학교 사람을 피하고 싶다면",
      description: "썸타임에서 같은 학교를 제외하거나 연락처에 있는 지인을 차단하는 방법을 확인해 보세요.",
      action: { href: "/block-acquaintances#block-faq", label: "지인 차단과 학교 제외 질문 보기" },
    };
  }

  const searchable = [input.title, input.category, input.description, ...(input.keywords ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (containsAny(searchable, comparisonKeywords)) {
    return {
      kind: "comparison",
      heading: "대학생 소개팅 앱, 공식 앱에서 직접 확인해보세요",
      description: "학교 인증과 캠퍼스 매칭을 확인하고 내 기준에 맞는지 부담 없이 시작할 수 있어요.",
    };
  }

  if (containsAny(searchable, trustKeywords)) {
    return {
      kind: "trust",
      heading: "안전 기준을 확인했다면 공식 앱에서 시작하세요",
      description: "학교 인증과 신고·차단 기능을 바탕으로 대학생 인연을 안전하게 만나보세요.",
    };
  }

  if (containsAny(searchable, campusKeywords)) {
    return {
      kind: "campus",
      heading: "학교 인증하고 가까운 캠퍼스 인연을 만나보세요",
      description: "같은 지역과 인접 대학을 중심으로 연결되는 썸타임 공식 앱에서 시작할 수 있어요.",
    };
  }

  return {
    kind: "relationship",
    heading: "읽은 이야기를 새로운 인연으로 이어가세요",
    description: "취향과 관계의 속도를 존중하는 썸타임 공식 앱에서 나에게 맞는 인연을 만나보세요.",
  };
}
