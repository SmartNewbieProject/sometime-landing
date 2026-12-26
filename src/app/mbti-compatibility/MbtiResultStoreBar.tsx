"use client";

import { useSyncExternalStore } from "react";
import { openStoreCtaInNewTab } from "../_lib/store-cta-tracking";
import { buildStoreUrl, type Store } from "../_lib/store-links";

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

export function MbtiResultStoreBar({
  heading,
  description,
  contentKey,
  placement,
}: {
  heading: string;
  description: string;
  contentKey: string;
  placement: "interactive" | "type" | "pair";
}) {
  const store = useSyncExternalStore(noopSubscribe, getClientStore, getServerStore);
  const surface = "landing_content_detail" as const;
  const href = buildStoreUrl({ store, surface, contentKey });
  const ctaLabel = store === "android" ? "Google Play에서 시작" : "App Store에서 시작";

  return (
    <aside
      data-mbti-result-cta={placement}
      aria-label="MBTI 궁합 결과 썸타임 앱 안내"
      className="flex flex-col gap-3 rounded-2xl border border-[#E5E8EB] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
    >
      <div className="min-w-0">
        <p className="text-[11px] font-bold tracking-[0.12em] text-[#6B7684]">SOMETIME CAMPUS</p>
        <p className="mt-1 text-[15px] font-extrabold leading-snug text-[#191F28]">{heading}</p>
        <p className="mt-1 text-xs leading-5 text-[#4E5968]">{description}</p>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => openStoreCtaInNewTab(event, { store, surface, contentKey })}
        className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-[#191F28] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#333D4B]"
      >
        {ctaLabel}
      </a>
    </aside>
  );
}
