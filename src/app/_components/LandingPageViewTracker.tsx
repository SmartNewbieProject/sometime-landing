"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackLandingPageView } from "../_lib/store-cta-tracking";

export function buildPageViewInput(
  pathname: string | null,
  searchParams: { toString(): string } | null,
) {
  return { pathname, search: searchParams?.toString() ?? "" };
}

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { pathname: trackedPathname, search } = buildPageViewInput(pathname, searchParams);

  useEffect(() => {
    trackLandingPageView({ pathname: trackedPathname, search });
  }, [trackedPathname, search]);

  return null;
}

export function LandingPageViewTracker() {
  return (
    <Suspense fallback={null}>
      <PageViewTracker />
    </Suspense>
  );
}
