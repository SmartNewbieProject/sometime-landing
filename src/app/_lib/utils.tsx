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
) {
  let didRedirect = false;
  const userAgent = navigator.userAgent.toLowerCase();
  const isAndroid = /android/.test(userAgent);
  const isIOS = /iphone|ipad|ipod/.test(userAgent);
  const isMobile = isAndroid || isIOS;
  const store = resolveDeeplinkStore(userAgent);

  if (!isMobile) {
    alert("모바일 기기에서만 실행 가능한 기능입니다. 모바일로 접속해주세요.");

    fireXDownloadEvent({ platform: "app_store", location: "Desktop" });
    window.location.href = trackStoreCtaClick({ store: "ios", surface });
    return;
  }

  const fallbackUrl = trackStoreCtaClick({ store, surface });

  // 앱으로 이동했는지 감지
  window.onblur = () => {
    didRedirect = true;
  };

  window.onfocus = () => {
    if (!didRedirect) {
      window.location.href = fallbackUrl;
    }
  };

  if (isAndroid) {
    track("Click_Download", {
      platform: "google_play",
      type: "Mobile",
      location: "Top_Sectoin",
    });
    fireXDownloadEvent({ platform: "google_play", location: "Top_Section" });
    setTimeout(() => {
      if (!didRedirect) {
        window.location.href = fallbackUrl;
      }
    }, 100);
  }

  if (isIOS) {
    track("Click_Download", {
      platform: "app_store",
      type: "Mobile",
      location: "Top_Sectoin",
    });
    fireXDownloadEvent({ platform: "app_store", location: "Top_Section" });
    const interval = setInterval(() => {
      if (!didRedirect) {
        window.location.href = fallbackUrl;
        clearInterval(interval);
      }
    }, 2000);
    // Universal link가 실패할 경우 fallback (iOS는 최소 2~3초 필요)
    setTimeout(() => {
      window.location.href = fallbackUrl;
    }, 3000);
  }
}
