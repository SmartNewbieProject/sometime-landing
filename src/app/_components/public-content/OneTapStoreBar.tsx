"use client";

import { useSyncExternalStore } from "react";
import { openStoreCtaInNewTab } from "@/app/_lib/store-cta-tracking";
import { buildStoreUrl, type Store, type StoreCtaSurface } from "@/app/_lib/store-links";

const noopSubscribe = () => () => {};

function getClientStore(): Store {
  if (typeof navigator !== "undefined" && /android/i.test(navigator.userAgent)) {
    return "android";
  }
  return "ios";
}

function getServerStore(): Store {
  return "ios";
}

type OneTapStoreBarProps = {
  eyebrow?: string;
  heading: string;
  description: string;
  surface: StoreCtaSurface;
  contentKey?: string;
  placement: string;
  tone?: "primary" | "dark";
  ariaLabel?: string;
};

/**
 * OS 감지 1탭 OneLink 스토어 CTA 바.
 * Android는 Google Play, iOS/데스크톱은 App Store 단축 링크(/go/store-*)로 연결한다.
 */
export function OneTapStoreBar({
  eyebrow = "SOMETIME OFFICIAL",
  heading,
  description,
  surface,
  contentKey,
  placement,
  tone = "primary",
  ariaLabel = "썸타임 공식 앱 1탭 시작",
}: OneTapStoreBarProps) {
  const store = useSyncExternalStore(noopSubscribe, getClientStore, getServerStore);
  const href = buildStoreUrl({ store, surface, contentKey });
  const ctaLabel = store === "android" ? "Google Play에서 시작" : "App Store에서 시작";
  const buttonClass =
    tone === "dark"
      ? "bg-[#191F28] text-white hover:bg-[#333D4B]"
      : "bg-[#7A4AE2] text-white hover:bg-[#5B35B5]";

  return (
    <aside
      data-onetap-cta={placement}
      aria-label={ariaLabel}
      className="flex flex-col gap-3 rounded-2xl border border-[#E5E8EB] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.12em] text-[#6B7684]">{eyebrow}</p>
        <p className="mt-1 text-[15px] font-extrabold leading-snug text-[#191F28]">{heading}</p>
        <p className="mt-1 text-xs leading-5 text-[#4E5968]">{description}</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => openStoreCtaInNewTab(event, { store, surface, contentKey })}
        className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl px-4 py-2.5 text-xs font-bold transition-colors ${buttonClass}`}
      >
        {ctaLabel}
      </a>
    </aside>
  );
}
