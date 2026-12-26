/**
 * MBTI 연애 궁합 공개 SSR 허브 데이터·규칙 모듈.
 *
 * 단일 원천: sometimes-app `src/features/mbti-compat/lib/compat-matrix.ts`,
 * `src/features/mbti-test/lib/pair-illustration.ts`, `src/shared/libs/locales/ko/widgets/mbti-card.json`.
 * 앱과 완전히 동일한 대칭 16×16 궁합표·3등급·4축 해석·S3 조합 일러스트(136장)를 사용한다.
 */

export const MBTI_TYPES = [
  "ISTJ",
  "ISFJ",
  "INFJ",
  "INTJ",
  "ISTP",
  "ISFP",
  "INFP",
  "INTP",
  "ESTP",
  "ESFP",
  "ENFP",
  "ENTP",
  "ESTJ",
  "ESFJ",
  "ENFJ",
  "ENTJ",
] as const;

export type MbtiType = (typeof MBTI_TYPES)[number];
export type CompatGrade = "perfect" | "good" | "explore";
export type MbtiAxis = "ei" | "sn" | "tf" | "jp";

export const MBTI_PAIR_BASE_URL =
  "https://sometimes-resources.s3.ap-northeast-2.amazonaws.com/resources/mbti-pair/v1";

const PERFECT_PAIRS: ReadonlyArray<readonly [MbtiType, MbtiType]> = [
  ["INFP", "ENFJ"],
  ["INFP", "ENTJ"],
  ["ENFP", "INFJ"],
  ["ENFP", "INTJ"],
  ["INFJ", "ENTP"],
  ["INTJ", "ENTP"],
  ["ENFJ", "ISFP"],
  ["ENTJ", "INTP"],
  ["INTP", "ESTJ"],
  ["ISFP", "ESFJ"],
  ["ISFP", "ESTJ"],
  ["ISTP", "ESFJ"],
  ["ISTP", "ESTJ"],
  ["ESFP", "ISFJ"],
  ["ESFP", "ISTJ"],
  ["ESTP", "ISFJ"],
  ["ESTP", "ISTJ"],
];

const MBTI_TYPE_SET = new Set<string>(MBTI_TYPES);
const pairKey = (a: MbtiType, b: MbtiType) => (a < b ? `${a}:${b}` : `${b}:${a}`);
const PERFECT_SET = new Set(PERFECT_PAIRS.map(([a, b]) => pairKey(a, b)));

function ruleGrade(a: MbtiType, b: MbtiType): CompatGrade {
  if (PERFECT_SET.has(pairKey(a, b))) return "perfect";
  if (a[1] === "N" && b[1] === "N") return "good";
  const temperament = (t: MbtiType) => (t[3] === "J" ? "SJ" : "SP");
  if (a[1] === "S" && b[1] === "S" && temperament(a) === temperament(b)) return "good";
  return "explore";
}

export const COMPAT_MATRIX: Readonly<
  Record<MbtiType, Readonly<Record<MbtiType, CompatGrade>>>
> = Object.fromEntries(
  MBTI_TYPES.map((row) => [
    row,
    Object.fromEntries(MBTI_TYPES.map((col) => [col, ruleGrade(row, col)])),
  ]),
) as Record<MbtiType, Record<MbtiType, CompatGrade>>;

export const GRADE_META: Record<
  CompatGrade,
  { label: string; shortLabel: string; description: string }
> = {
  perfect: {
    label: "찰떡",
    shortLabel: "찰떡",
    description: "서로의 빈자리를 채워 주는 조합",
  },
  good: {
    label: "잘 맞아요",
    shortLabel: "좋음",
    description: "대화 결이 비슷해 편한 조합",
  },
  explore: {
    label: "알아가는 재미",
    shortLabel: "탐색",
    description: "다른 점이 많아 알아가는 재미가 있는 조합",
  },
};

export interface MbtiProfileCopy {
  title: string;
  summary: string;
  datingTip: string;
}

export const MBTI_PROFILES: Record<MbtiType, MbtiProfileCopy> = {
  ISTJ: {
    title: "성실하고 한결같은",
    summary: "한 번 마음 주면 쉽게 흔들리지 않아요. 말보다 행동으로 사랑을 보여주는 타입이에요.",
    datingTip: "약속 시간과 일정이 분명한 편이라, 첫 만남 장소를 미리 깔끔하게 정해 두면 신뢰가 빨리 쌓여요.",
  },
  ISFJ: {
    title: "따뜻하게 챙겨주는",
    summary: "상대방의 기분과 필요를 세심하게 살펴줘요. 부드럽고 안정적인 사랑을 원해요.",
    datingTip: "작은 배려를 기억하고 고마움을 표현해 주면 마음을 훨씬 편하게 열어요.",
  },
  INFJ: {
    title: "깊고 의미 있는 사랑을 원하는",
    summary: "표현은 조용하지만 마음은 진심 그 자체. 가벼운 연애보단 영혼이 닿는 연애를 꿈꿔요.",
    datingTip: "가벼운 농담만 이어가기보다 요즘 생각하는 가치관이나 취향 이야기를 차분히 나누면 호감이 깊어져요.",
  },
  INTJ: {
    title: "진심을 알아보는 사람에게만",
    summary: "쉽게 마음을 주지 않지만, 주면 오래가요. '신뢰와 방향성'이 사랑의 기준이에요.",
    datingTip: "돌려 말하기보다 솔직하고 명확한 소통을 좋아해, 애프터 의사도 담백하게 전하는 편이 잘 통해요.",
  },
  ISTP: {
    title: "쿨하고 편안한",
    summary: "감정 기복 적고, 간섭 없는 관계를 선호해요. 무심한 듯 다정한 포인트가 있어요.",
    datingTip: "연락 빈도를 강요하지 않고 각자의 리듬을 존중할 때 오히려 자연스럽게 다가와요.",
  },
  ISFP: {
    title: "조용히 마음을 담는 감성",
    summary: "스킨십이나 작은 관심으로 사랑을 표현해요. 상대방의 진심을 느끼면 아주 깊이 사랑해요.",
    datingTip: "부담스러운 질문 공세보다 분위기 좋은 카페나 전시처럼 편안한 공간에서 대화가 잘 풀려요.",
  },
  INFP: {
    title: "이상적인 사랑을 꿈꾸는 순애보",
    summary: "사랑을 아주 진지하게 받아들여요. 감정의 결이 맞는 사람과 오래가는 스타일이에요.",
    datingTip: "내 이야기를 진심으로 들어주고 공감해 주는 태도에 크게 안심하고 마음을 열어요.",
  },
  INTP: {
    title: "연애도 생각 많은 관찰형",
    summary: "감정 표현은 서툴지만 관심은 확실하게 줘요. 자유롭고 대화가 통하는 관계가 좋아요.",
    datingTip: "흥미로운 주제나 취향 이야기를 편하게 주고받다 보면 어색함이 빠르게 사라져요.",
  },
  ESTP: {
    title: "재밌고 텐션 높은",
    summary: "연인과 다이나믹한 일상을 즐기고 싶어해요. 즉흥적인 데이트와 액티브한 경험을 좋아해요.",
    datingTip: "오래 앉아만 있는 자리보다 맛집·팝업·산책처럼 함께 움직이는 코스가 훨씬 잘 맞아요.",
  },
  ESFP: {
    title: "사랑도 즐겁게 하는",
    summary: "귀엽고 사랑스러운 표현이 많은 타입이에요. 말로 마음을 솔직하게 표현해 줘요.",
    datingTip: "상대의 리액션에 에너지를 크게 얻기 때문에, 웃으며 호응해 주는 것만으로 분위기가 확 살아나요.",
  },
  ENFP: {
    title: "감정과 에너지 넘치는",
    summary: "사랑하면 정말 행복하게 해주는 스타일이에요. 연인과 함께 성장하고 꿈을 공유하고 싶어해요.",
    datingTip: "대화 주제가 다양하게 뻗어 나가도 즐겁게 받아 주고, 다음 만남 약속을 구체적으로 잡아 주면 좋아요.",
  },
  ENTP: {
    title: "밀당과 대화로 사랑을 키우는",
    summary: "연애에서도 지루함은 절대 NO! 재치 있는 티키타카와 감정 교류가 모두 중요해요.",
    datingTip: "의견이 조금 달라도 유쾌하게 받아치며 대화를 주고받을 때 강한 매력을 느껴요.",
  },
  ESTJ: {
    title: "확실하고 직접적인",
    summary: "좋으면 좋다, 싫으면 싫다. 명확함이 매력 포인트이며 연인의 미래까지 함께 설계해요.",
    datingTip: "애매한 밀당보다 호감 표현과 약속 조율을 깔끔하게 하는 편이 훨씬 호감도를 높여요.",
  },
  ESFJ: {
    title: "정성과 관심으로 사랑을 만드는",
    summary: "작은 것도 기억하고 챙겨주는 사람이에요. 연인에게 헌신하고 함께하는 시간을 소중히 여겨요.",
    datingTip: "만남 뒤 안부 인사와 고마움 표현을 놓치지 않으면 관계가 안정적으로 이어져요.",
  },
  ENFJ: {
    title: "서로의 성장을 돕는",
    summary: "상대 감정에 깊이 공감해요. 연애를 하면서도 서로의 목표와 일상을 지켜 주는 사람이에요.",
    datingTip: "상대가 맞춰 주는 걸 당연하게 여기지 않고, 반대로 먼저 챙겨 주면 깊은 신뢰를 느껴요.",
  },
  ENTJ: {
    title: "선명하고 리드하는",
    summary: "주도적이고 추진력 있는 스타일이에요. 사랑도 전략적으로, 하지만 진심으로 대해요.",
    datingTip: "수동적으로 끌려가기보다 내 생각과 취향을 분명하게 이야기할 때 매력을 느껴요.",
  },
};

export const AXIS_LABELS: Record<MbtiAxis, string> = {
  ei: "에너지",
  sn: "정보",
  tf: "결정",
  jp: "생활",
};

const AXIS_COPY: Record<MbtiAxis, Record<string, string>> = {
  ei: {
    same_i:
      "둘 다 혼자 충전하는 편이라 함께 있어도 말이 적을 수 있어요. 먼저 약속을 잡아야 만남이 이어져요.",
    same_e:
      "둘 다 밖에서 에너지를 얻어요. 같이 사람을 만나기는 쉽지만, 쉴 타이밍을 비워 두지 않으면 서로 지칠 수 있어요.",
    different:
      "한 사람은 말하며 정리하고 한 사람은 생각한 뒤에 말해요. 답장이 늦거나 모임 빈도가 다르면 관심이 식은 것으로 읽히기 쉬워요.",
  },
  sn: {
    same_s:
      "둘 다 구체적인 일정·장소·취향 이야기에 편해요. 먼 미래보다 오늘 무엇을 할지가 대화의 중심이 돼요.",
    same_n:
      "둘 다 의미와 가능성을 먼저 봐요. 세부 일정을 누가 챙길지 비어 있으면 만남이 뜬구름이 되기 쉬워요.",
    different:
      "한 사람은 눈앞의 사실을, 다른 사람은 큰 그림을 말해요. 같은 대화를 하고도 요지를 다르게 집어 갈 수 있어요.",
  },
  tf: {
    same_t:
      "둘 다 문제부터 정리해요. 감정의 온도를 확인하는 말이 없으면 해결은 빠른데 서운함이 남을 수 있어요.",
    same_f:
      "둘 다 관계의 공기를 먼저 봐요. 불편한 말을 미루다 정작 필요한 결정이 늦어질 수 있어요.",
    different:
      "한 사람은 논리로, 다른 사람은 마음으로 풀어요. 조언이 잔소리로, 위로가 핵심 회피로 읽히기 쉬워요.",
  },
  jp: {
    same_j:
      "둘 다 약속과 계획을 지키려 해요. 즉흥이 필요할 때 누가 먼저 풀지가 숙제예요.",
    same_p:
      "둘 다 흐름에 맡겨요. 다음 약속을 누가 고정하지 않으면 관계가 느슨해지기 쉬워요.",
    different:
      "한 사람은 일정을 고정하고 한 사람은 그때 분위기를 봐요. 약속 확정 속도에서 답답함과 압박이 동시에 생겨요.",
  },
};

export interface AxisAnalysis {
  axis: MbtiAxis;
  label: string;
  code: string;
  shared: boolean;
  text: string;
}

export function parseMbti(value: string | null | undefined): MbtiType | null {
  if (!value) return null;
  const upper = value.trim().toUpperCase();
  return MBTI_TYPE_SET.has(upper) ? (upper as MbtiType) : null;
}

export function gradeOf(a: MbtiType, b: MbtiType): CompatGrade {
  return COMPAT_MATRIX[a][b];
}

export function matchesByGrade(type: MbtiType, grade: CompatGrade): MbtiType[] {
  return MBTI_TYPES.filter((other) => COMPAT_MATRIX[type][other] === grade);
}

export function bestMatches(type: MbtiType): MbtiType[] {
  return matchesByGrade(type, "perfect");
}

export function canonicalPairSlug(a: MbtiType, b: MbtiType): string {
  const [first, second] = a <= b ? [a, b] : [b, a];
  return `${first.toLowerCase()}-${second.toLowerCase()}`;
}

export function allCanonicalMbtiPairSlugs(): string[] {
  const slugs = new Set<string>();
  for (let i = 0; i < MBTI_TYPES.length; i += 1) {
    for (let j = i; j < MBTI_TYPES.length; j += 1) {
      slugs.add(canonicalPairSlug(MBTI_TYPES[i], MBTI_TYPES[j]));
    }
  }
  return [...slugs].sort();
}

export function pairIllustration(me: MbtiType, other: MbtiType): {
  url: string;
  flipped: boolean;
} {
  const [first, second] = me <= other ? [me, other] : [other, me];
  return {
    url: `${MBTI_PAIR_BASE_URL}/${first.toLowerCase()}-${second.toLowerCase()}.webp`,
    flipped: me > other,
  };
}

export function axisAnalysis(a: MbtiType, b: MbtiType): AxisAnalysis[] {
  const axes: readonly MbtiAxis[] = ["ei", "sn", "tf", "jp"];
  return axes.map((axis, index) => {
    const left = a[index];
    const right = b[index];
    const shared = left === right;
    const key = shared ? `same_${left.toLowerCase()}` : "different";
    return {
      axis,
      label: AXIS_LABELS[axis],
      code: shared ? left : `${left} / ${right}`,
      shared,
      text: AXIS_COPY[axis][key],
    };
  });
}

export type ParsedMbtiSlug =
  | { kind: "type"; type: MbtiType; canonicalSlug: string; needsRedirect: boolean }
  | {
      kind: "pair";
      a: MbtiType;
      b: MbtiType;
      canonicalSlug: string;
      needsRedirect: boolean;
    };

export function parseMbtiSlug(rawSlug: string): ParsedMbtiSlug | null {
  const trimmed = rawSlug.trim();
  const single = parseMbti(trimmed);
  if (single) {
    const canonicalSlug = single.toLowerCase();
    return {
      kind: "type",
      type: single,
      canonicalSlug,
      needsRedirect: trimmed !== canonicalSlug,
    };
  }
  const parts = trimmed.split("-");
  if (parts.length !== 2) return null;
  const left = parseMbti(parts[0]);
  const right = parseMbti(parts[1]);
  if (!left || !right) return null;
  const [first, second] = left <= right ? [left, right] : [right, left];
  const canonicalSlug = `${first.toLowerCase()}-${second.toLowerCase()}`;
  return {
    kind: "pair",
    a: first,
    b: second,
    canonicalSlug,
    needsRedirect: trimmed !== canonicalSlug,
  };
}

export interface MbtiFaq {
  question: string;
  answer: string;
}

export const HUB_FAQS: MbtiFaq[] = [
  {
    question: "MBTI 궁합표는 어떤 기준으로 나뉘나요?",
    answer:
      "썸타임 MBTI 궁합표는 16×16 조합을 찰떡(서로의 빈자리를 채워 주는 대칭 천생연분 17쌍), 잘 맞아요(같은 직관형 N 또는 같은 감각형 기질 SJ·SP), 알아가는 재미(다른 축이 많아 대화로 맞춰 가는 조합) 3단계로 정리했어요.",
  },
  {
    question: "가장 궁합이 좋은 MBTI 찰떡 조합은 어떤 게 있나요?",
    answer:
      "대표적으로 INFP-ENFJ, INFP-ENTJ, ENFP-INFJ, ENFP-INTJ, INFJ-ENTP, INTJ-ENTP, ENTJ-INTP, ISFP-ESFJ, ISTP-ESTJ, ESFP-ISFJ, ESTP-ISTJ 등 총 17개 대칭 쌍이 찰떡 등급에 해당해요.",
  },
  {
    question: "MBTI가 많이 다르면 연애하기 어려운가요?",
    answer:
      "그렇지 않아요. 에너지(E/I)·정보(S/N)·결정(T/F)·생활(J/P) 축이 다르면 처음에 오해할 지점이 분명히 보이기 때문에, 오히려 서로 다른 리듬을 미리 알고 조율할 때 더 오래가는 커플도 많아요.",
  },
  {
    question: "소개팅에서 MBTI 궁합을 어떻게 활용하면 좋을까요?",
    answer:
      "등급 자체로 상대를 거르기보다 4개 축 해석을 참고해 대화 방식을 맞추는 용도가 좋아요. 예를 들어 T와 F 조합이라면 해결책 전에 공감 한 줄을 먼저 건네고, J와 P 조합이라면 다음 약속 날짜를 한쪽이 가볍게 제안해 주면 훨씬 편해져요.",
  },
  {
    question: "썸타임 앱에서도 내 MBTI 궁합을 확인할 수 있나요?",
    answer:
      "네. 썸타임 앱에서 내 MBTI를 등록하면 추천받은 상대 프로필마다 찰떡·잘 맞아요·알아가는 재미 등급과 4축 궁합 메모를 바로 확인할 수 있어요.",
  },
];

export function buildTypeFaqs(type: MbtiType): MbtiFaq[] {
  const best = bestMatches(type);
  const good = matchesByGrade(type, "good");
  const profile = MBTI_PROFILES[type];
  return [
    {
      question: `${type}와 가장 잘 맞는 찰떡궁합 MBTI는 무엇인가요?`,
      answer: `${type}의 찰떡궁합 유형은 ${best.join(", ")}예요. 서로 부족한 축을 자연스럽게 보완해 주어 연애 초반에도 대화가 편하게 이어지는 조합이에요.`,
    },
    {
      question: `${type}의 연애 스타일 특징은 무엇인가요?`,
      answer: `${type}은 '${profile.title}' 성향으로, ${profile.summary}`,
    },
    {
      question: `${type}와 대화 결이 비슷한 '잘 맞아요' 유형은 누구인가요?`,
      answer: `${type}와 대화 결이 비슷해 편한 '잘 맞아요' 등급 유형은 ${good.join(", ")} 총 ${good.length}개예요.`,
    },
    {
      question: `${type}와 소개팅할 때 신경 쓰면 좋은 포인트가 있나요?`,
      answer: profile.datingTip,
    },
  ];
}

export function buildPairFaqs(a: MbtiType, b: MbtiType): MbtiFaq[] {
  const grade = gradeOf(a, b);
  const meta = GRADE_META[grade];
  const axes = axisAnalysis(a, b);
  const diffAxes = axes.filter((item) => !item.shared).map((item) => item.label);
  const sameAxes = axes.filter((item) => item.shared).map((item) => item.label);

  return [
    {
      question: `${a}와 ${b}의 연애 궁합 등급은 어떻게 되나요?`,
      answer: `${a} × ${b} 조합은 '${meta.label}' 등급으로, ${meta.description}이에요.`,
    },
    {
      question: `${a}와 ${b}가 잘 맞는 부분과 조율할 부분은 무엇인가요?`,
      answer:
        sameAxes.length > 0 && diffAxes.length > 0
          ? `${sameAxes.join("·")} 축이 같아 기본 리듬이 통하고, ${diffAxes.join("·")} 축이 달라 서로의 방식 차이를 이해하면 시너지가 커져요.`
          : sameAxes.length === 4
            ? "네 축이 모두 같아 서로의 생각을 빠르게 이해하지만, 비슷한 약점이 겹칠 수 있어 역할을 나누면 좋아요."
            : "네 축이 모두 달라 초반에는 낯설 수 있지만, 서로의 빈자리를 채워 주며 관점이 넓어지는 조합이에요.",
    },
    {
      question: `${a}와 ${b}가 첫 만남에서 대화를 잘 푸는 팁이 있나요?`,
      answer: `${a}에게는 "${MBTI_PROFILES[a].datingTip}" ${b}에게는 "${MBTI_PROFILES[b].datingTip}" 두 가지를 함께 기억해 두면 첫 자리에서 오해를 크게 줄일 수 있어요.`,
    },
  ];
}
