"use client";

import { track } from "@amplitude/analytics-browser";
import { trackStoreCtaClick } from "./store-cta-tracking";
import { type Store, type StoreCtaSurface } from "./store-links";
import { fireXDownloadEvent } from "./x-pixel";

export function resolveDeeplinkStore(userAgent: string): Store {
  return /android/i.test(userAgent) ? "android" : "ios";
}

export function deeplinkToApp(
  _deepLinkValue: string,
  surface: StoreCtaSurface = "landing_home_mobile",
  deps?: {
    userAgent?: string;
    navigate?: (url: string) => void;
    alertFn?: (message: string) => void;
    trackFn?: typeof track;
    fireXFn?: typeof fireXDownloadEvent;
    buildTrackedUrl?: typeof trackStoreCtaClick;
  },
) {
  const userAgent = (deps?.userAgent ?? navigator.userAgent).toLowerCase();
  const isAndroid = /android/.test(userAgent);
  const isIOS = /iphone|ipad|ipod/.test(userAgent);
  const isMobile = isAndroid || isIOS;
  const store = resolveDeeplinkStore(userAgent);
  const navigate = deps?.navigate ?? ((url: string) => {
    window.location.href = url;
  });
  const alertFn = deps?.alertFn ?? ((message: string) => alert(message));
  const trackFn = deps?.trackFn ?? track;
  const fireXFn = deps?.fireXFn ?? fireXDownloadEvent;
  const buildTrackedUrl = deps?.buildTrackedUrl ?? trackStoreCtaClick;

  if (!isMobile) {
    alertFn("모바일 기기에서만 실행 가능한 기능입니다. 모바일로 접속해주세요.");

    fireXFn({ platform: "app_store", location: "Desktop" });
    navigate(buildTrackedUrl({ store: "ios", surface }));
    return;
  }

  // /go/store-* redirects directly to AppsFlyer OneLink, which natively handles
  // Universal Link / App Link app launch and store fallback without client timers.
  const targetUrl = buildTrackedUrl({ store, surface });

  if (isAndroid) {
    trackFn("Click_Download", {
      platform: "google_play",
      type: "Mobile",
      location: "Top_Sectoin",
    });
    fireXFn({ platform: "google_play", location: "Top_Section" });
  } else {
    trackFn("Click_Download", {
      platform: "app_store",
      type: "Mobile",
      location: "Top_Sectoin",
    });
    fireXFn({ platform: "app_store", location: "Top_Section" });
  }

  navigate(targetUrl);
}
