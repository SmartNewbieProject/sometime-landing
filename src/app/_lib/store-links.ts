export type Store = "ios" | "android";

export type StoreCtaSurface =
  | "landing_home_hero"
  | "landing_home_header"
  | "landing_home_mobile"
  | "landing_home_floating"
  | "landing_home_footer"
  | "landing_content_hub"
  | "landing_content_detail"
  | "landing_download_hub"
  | "landing_download_final"
  | "landing_public_guide"
  | "landing_university"
  | "landing_content_sticky"
  | "landing_content_footer"
  | "landing_event"
  | "landing_gift_message";

export const APP_STORE_URL =
  process.env.NEXT_PUBLIC_APP_STORE_URL ?? "https://apps.apple.com/kr/app/id6746120889";
export const GOOGLE_PLAY_URL =
  process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ??
  "https://play.google.com/store/apps/details?id=com.smartnewb.sometimes";

const DEFAULT_STORE_REDIRECT_BASE = "https://api.some-in-univ.com/go";
const STORE_SHORT_CODES: Record<Store, string> = {
  ios: process.env.NEXT_PUBLIC_STORE_CTA_IOS_SHORT_CODE ?? "store-ios",
  android: process.env.NEXT_PUBLIC_STORE_CTA_ANDROID_SHORT_CODE ?? "store-android",
};
const UTM_LINK_IDS: Record<Store, string | undefined> = {
  ios: process.env.NEXT_PUBLIC_STORE_CTA_IOS_UTM_LINK_ID,
  android: process.env.NEXT_PUBLIC_STORE_CTA_ANDROID_UTM_LINK_ID,
};

/** /go 는 Nest 전역 접두사 /api 밖에 있다(api.some-in-univ.com/go/:code). /api/go 는 404 다. */
export function getStoreRedirectBase(): string {
  const explicit = process.env.NEXT_PUBLIC_STORE_REDIRECT_BASE?.trim();
  if (explicit) return explicit.replace(/\/+$/, "").replace(/\/api\/go$/, "/go");
  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (apiUrl) return `${apiUrl.replace(/\/+$/, "").replace(/\/api$/, "")}/go`;
  return DEFAULT_STORE_REDIRECT_BASE;
}

function sanitizeContentKey(contentKey?: string): string | undefined {
  if (!contentKey) return undefined;
  const normalized = contentKey
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return normalized || undefined;
}

export const buildStoreAttribution = (surface: StoreCtaSurface, contentKey?: string) => {
  const safeKey = sanitizeContentKey(contentKey);
  return {
    utm_source: "organic_web",
    utm_medium: "seo",
    utm_campaign: "seo_public_pages",
    utm_content: safeKey ? `${surface}:${safeKey}` : surface,
  };
};

export function buildStoreUrl({
  store,
  surface,
  contentKey,
}: {
  store: Store;
  surface: StoreCtaSurface;
  contentKey?: string;
}): string {
  // /go/store-* 단축 링크가 kr.utm_events 클릭을 남기고 AppsFlyer OneLink(af_sub1=attribution_id)로 보내
  // iOS·Android 모두 설치→가입→결제까지 귀속된다(2026-11-27 운영 확인).
  const url = new URL(`${getStoreRedirectBase()}/${STORE_SHORT_CODES[store]}`);
  const attribution = buildStoreAttribution(surface, contentKey);

  url.searchParams.set("store", store);
  url.searchParams.set("surface", surface);
  for (const [key, value] of Object.entries(attribution)) url.searchParams.set(key, value);

  const utmLinkId = UTM_LINK_IDS[store];
  if (utmLinkId) url.searchParams.set("utm_link_id", utmLinkId);

  return url.toString();
}

export function appendStoreClickIds({
  href,
  store,
  attributionId,
  touchId,
}: {
  href: string;
  store: Store;
  attributionId: string;
  touchId: string;
}): string {
  const url = new URL(href);
  url.searchParams.set("attribution_id", attributionId);
  url.searchParams.set("touch_id", touchId);

  if (store === "android" && url.hostname === "play.google.com") {
    const referrer = new URLSearchParams(url.searchParams.get("referrer") ?? "");
    referrer.set("attribution_id", attributionId);
    referrer.set("touch_id", touchId);
    const utmLinkId = url.searchParams.get("utm_link_id");
    if (utmLinkId) referrer.set("utm_link_id", utmLinkId);
    url.searchParams.set("referrer", referrer.toString());
  }

  return url.toString();
}

export function createUuidV7(): string {
  const bytes = new Uint8Array(16);
  const randomUuid = globalThis.crypto?.randomUUID?.();

  if (randomUuid) {
    const hex = randomUuid.replaceAll("-", "");
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Number.parseInt(hex.slice(index * 2, index * 2 + 2), 16);
    }
  } else {
    for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
  }

  let timestamp = Date.now();
  for (let index = 5; index >= 0; index -= 1) {
    bytes[index] = timestamp % 256;
    timestamp = Math.floor(timestamp / 256);
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

const LANDING_ATTRIBUTION_KEY = "sometimes_landing_attribution_id";

/** URL attribution_id > localStorage 캐시 > 신규 발급 순. 발급값은 localStorage 영속. SSR 시 null. */
export function getOrCreateLandingAttributionId(urlAttributionId?: string | null): string | null {
  if (typeof window === "undefined") return null;
  try {
    // URL 로 넘어온 값(캠페인 링크) 최우선 — 저장 후 반환
    if (urlAttributionId) {
      window.localStorage.setItem(LANDING_ATTRIBUTION_KEY, urlAttributionId);
      return urlAttributionId;
    }
    const cached = window.localStorage.getItem(LANDING_ATTRIBUTION_KEY);
    if (cached) return cached;
    const fresh = createUuidV7();
    window.localStorage.setItem(LANDING_ATTRIBUTION_KEY, fresh);
    return fresh;
  } catch {
    return null; // localStorage 차단 환경 — 조용히 null (임의 대체 금지)
  }
}
