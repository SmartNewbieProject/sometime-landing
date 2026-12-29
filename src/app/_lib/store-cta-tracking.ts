"use client";

import { classifyReferrer, type ReferrerClassification } from "./referrer-channel";
import {
  appendStoreClickIds,
  buildStoreAttribution,
  buildStoreUrl,
  createUuidV7,
  getOrCreateLandingAttributionId,
  type Store,
  type StoreCtaSurface,
} from "./store-links";

// document.referrer 는 클라이언트 라우팅으로 바뀌지 않는다. 첫 조회만 외부 유입으로 센다.
let entryViewPending = true;
let entryReferrer: ReferrerClassification | undefined;

const TRACKING_VALUE_LIMIT = 255;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type LandingEnvironment = "production" | "preview" | "local";

export function resolveLandingEnvironment(hostname?: string): LandingEnvironment {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return "production";
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "preview") return "preview";
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "development") return "local";

  if (
    hostname === "some-in-univ.com" ||
    hostname === "www.some-in-univ.com" ||
    hostname === "info.some-in-univ.com" ||
    hostname === "sometime-landing.vercel.app"
  ) {
    return "production";
  }
  if (hostname?.endsWith(".vercel.app")) return "preview";
  return "local";
}

function trackedQueryValue(searchParams: URLSearchParams, key: string): string | undefined {
  return searchParams.get(key)?.slice(0, TRACKING_VALUE_LIMIT) || undefined;
}

function incomingAttribution(searchParams: URLSearchParams) {
  return {
    utm_source: trackedQueryValue(searchParams, "utm_source"),
    utm_medium: trackedQueryValue(searchParams, "utm_medium"),
    utm_campaign: trackedQueryValue(searchParams, "utm_campaign"),
    utm_content: trackedQueryValue(searchParams, "utm_content"),
    utm_term: trackedQueryValue(searchParams, "utm_term"),
    utm_id: trackedQueryValue(searchParams, "utm_id"),
  };
}

function validClickId(value: string | null): string | undefined {
  return value && UUID.test(value) ? value : undefined;
}

const AMPLITUDE_ENDPOINT = "https://api2.amplitude.com/2/httpapi";

/**
 * 앱·캠퍼스와 같은 Amplitude 프로젝트로 보낸다(AmplitudeProvider 의 NEXT_PUBLIC_AMPLITUDE_KEY 는 다른 옛 프로젝트).
 * 이벤트 속성은 프로젝트당 2,000개 한도라 이미 등록된 이름만 쓴다. keepalive 라 스토어로 이동해도 전송된다.
 */
function sendLandingEvent(eventType: string, deviceId: string, props: Record<string, unknown>) {
  const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  if (!apiKey) return;
  void fetch(AMPLITUDE_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "*/*" },
    keepalive: true,
    body: JSON.stringify({
      api_key: apiKey,
      events: [
        {
          event_type: eventType,
          device_id: deviceId,
          time: Date.now(),
          insert_id: createUuidV7(),
          event_properties: { ...props, platform: "web" },
        },
      ],
    }),
  }).catch((error) => console.warn("[analytics] 전송 실패", error));
}

export function trackLandingPageView({
  pathname,
  search,
}: {
  pathname?: string | null;
  search?: string | null;
} = {}) {
  const normalizedPathname =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : undefined);
  const normalizedSearch =
    search ?? (typeof window !== "undefined" ? window.location.search : undefined) ?? "";
  const searchParams = new URLSearchParams(normalizedSearch.replace(/^\?/, ""));
  const urlAttributionId = validClickId(searchParams.get("attribution_id"));
  const attributionId = getOrCreateLandingAttributionId(urlAttributionId) ?? createUuidV7();

  const page = typeof window !== "undefined" ? window.location : undefined;
  const isEntryView = entryViewPending;
  entryViewPending = false;
  const referrer = isEntryView
    ? classifyReferrer(typeof document !== "undefined" ? document.referrer : undefined, page?.host)
    : undefined;
  if (isEntryView) entryReferrer = referrer;
  sendLandingEvent("Landing_Page_Viewed", attributionId, {
    env: resolveLandingEnvironment(page?.hostname),
    attribution_id: attributionId,
    page_path: normalizedPathname ?? undefined,
    surface: "landing",
    source: referrer?.channel,
    detail: referrer?.source,
    ...incomingAttribution(searchParams),
  });
}

export function trackStoreCtaClick(input: {
  store: Store;
  surface: StoreCtaSurface;
  contentKey?: string;
  href?: string;
  legacyLocation?: string;
  legacyType?: string;
}): string {
  const { store, surface, contentKey, href } = input;

  const clickUrl = new URL(href ?? buildStoreUrl({ store, surface, contentKey }));
  const attribution = buildStoreAttribution(surface, contentKey);
  const attributionId =
    validClickId(clickUrl.searchParams.get("attribution_id")) ??
    getOrCreateLandingAttributionId() ??
    createUuidV7();
  // The anchor retains its previous href. Each new click needs its own touch.
  const touchId = createUuidV7();

  const attributedClickUrl = new URL(
    appendStoreClickIds({ href: clickUrl.toString(), store, attributionId, touchId }),
  );

  const page = typeof window !== "undefined" ? window.location : undefined;
  // utm_* 는 캠퍼스·비교 페이지와 같이 스토어로 나가는 값이다. 들어온 utm 은 같은 attribution_id 의 조회 이벤트에 있다.
  sendLandingEvent("Store_CTA_Clicked", attributionId, {
    env: resolveLandingEnvironment(page?.hostname),
    attribution_id: attributionId,
    touch_id: touchId,
    utm_link_id: trackedQueryValue(attributedClickUrl.searchParams, "utm_link_id"),
    page_path: page?.pathname,
    position: surface,
    surface,
    store,
    destination_path: attributedClickUrl.pathname,
    utm_source:
      trackedQueryValue(attributedClickUrl.searchParams, "utm_source") ?? attribution.utm_source,
    utm_medium:
      trackedQueryValue(attributedClickUrl.searchParams, "utm_medium") ?? attribution.utm_medium,
    utm_campaign:
      trackedQueryValue(attributedClickUrl.searchParams, "utm_campaign") ?? attribution.utm_campaign,
    utm_content:
      trackedQueryValue(attributedClickUrl.searchParams, "utm_content") ?? attribution.utm_content,
    source: entryReferrer?.channel,
    detail: entryReferrer?.source,
  });
  return attributedClickUrl.toString();
}

type StoreAnchorClickEvent = {
  preventDefault: () => void;
  currentTarget: { href: string };
  button?: number;
  metaKey?: boolean;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
};

export function openStoreCtaInNewTab(
  event: StoreAnchorClickEvent,
  input: { store: Store; surface: StoreCtaSurface; contentKey?: string },
) {
  const href = trackStoreCtaClick({ ...input, href: event.currentTarget.href });
  event.currentTarget.href = href;
  // Let the anchor's target and the browser's modifier-key behavior navigate.
}
