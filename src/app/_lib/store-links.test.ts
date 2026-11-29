import assert from "node:assert/strict";
import test from "node:test";
import {
  APP_STORE_URL,
  appendStoreClickIds,
  buildStoreUrl,
  createUuidV7,
  getOrCreateLandingAttributionId,
  GOOGLE_PLAY_URL,
} from "./store-links";

const UUID_V7 = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
test("store CTA URLs route through /go/store-* OneLink redirects and preserve the attribution contract", () => {
  for (const store of ["ios", "android"] as const) {
    const url = new URL(buildStoreUrl({ store, surface: "landing_home_hero" }));

    assert.equal(url.hostname, "api.some-in-univ.com");
    assert.equal(url.pathname, store === "ios" ? "/go/store-ios" : "/go/store-android");
    assert.equal(url.searchParams.get("store"), store);
    assert.equal(url.searchParams.get("surface"), "landing_home_hero");
    assert.equal(url.searchParams.get("utm_source"), "organic_web");
    assert.equal(url.searchParams.get("utm_medium"), "seo");
    assert.equal(url.searchParams.get("utm_campaign"), "seo_public_pages");
    assert.equal(url.searchParams.get("utm_content"), "landing_home_hero");
  }
});

test("click identifiers are forwarded on /go/store-* and still update Play referrer for direct store URLs", () => {
  const goUrl = new URL(
    appendStoreClickIds({
      href: buildStoreUrl({ store: "android", surface: "landing_content_detail" }),
      store: "android",
      attributionId: "018f0000-0000-7000-8000-000000000001",
      touchId: "018f0000-0000-7000-8000-000000000002",
    }),
  );
  assert.equal(goUrl.pathname, "/go/store-android");
  assert.equal(goUrl.searchParams.get("attribution_id"), "018f0000-0000-7000-8000-000000000001");
  assert.equal(goUrl.searchParams.get("touch_id"), "018f0000-0000-7000-8000-000000000002");

  const directPlayUrl = new URL(
    appendStoreClickIds({
      href: `${GOOGLE_PLAY_URL}&referrer=utm_source%3Dorganic_web`,
      store: "android",
      attributionId: "018f0000-0000-7000-8000-000000000001",
      touchId: "018f0000-0000-7000-8000-000000000002",
    }),
  );
  const referrer = new URLSearchParams(directPlayUrl.searchParams.get("referrer") ?? "");
  assert.equal(referrer.get("attribution_id"), "018f0000-0000-7000-8000-000000000001");
  assert.equal(referrer.get("touch_id"), "018f0000-0000-7000-8000-000000000002");
});

test("download hero and final CTA positions remain distinct in both store URLs", () => {
  for (const store of ["ios", "android"] as const) {
    for (const surface of ["landing_download_hub", "landing_download_final"] as const) {
      const url = new URL(buildStoreUrl({ store, surface }));
      assert.equal(url.pathname, store === "ios" ? "/go/store-ios" : "/go/store-android");
      assert.equal(url.searchParams.get("surface"), surface);
      assert.equal(url.searchParams.get("utm_source"), "organic_web");
      assert.equal(url.searchParams.get("utm_medium"), "seo");
      assert.equal(url.searchParams.get("utm_campaign"), "seo_public_pages");
      assert.equal(url.searchParams.get("utm_content"), surface);
    }
  }
});

test("canonical official store URLs stay stable for entity and schema signals", () => {
  assert.equal(APP_STORE_URL, "https://apps.apple.com/kr/app/id6746120889");
  assert.equal(GOOGLE_PLAY_URL, "https://play.google.com/store/apps/details?id=com.smartnewb.sometimes");
});

test("click identifiers are valid UUIDv7 values", () => {
  assert.match(createUuidV7(), UUID_V7);
  assert.notEqual(createUuidV7(), createUuidV7());
});

test("getOrCreateLandingAttributionId returns null on the SSR path (no window)", () => {
  assert.equal(typeof globalThis.window, "undefined");
  assert.equal(getOrCreateLandingAttributionId(), null);
});

test("store URL builder never sends users through the removed 404 redirect", (t) => {
  const prevApi = process.env.NEXT_PUBLIC_API_URL;
  const prevBase = process.env.NEXT_PUBLIC_STORE_REDIRECT_BASE;
  t.after(() => {
    if (prevApi === undefined) delete process.env.NEXT_PUBLIC_API_URL;
    else process.env.NEXT_PUBLIC_API_URL = prevApi;
    if (prevBase === undefined) delete process.env.NEXT_PUBLIC_STORE_REDIRECT_BASE;
    else process.env.NEXT_PUBLIC_STORE_REDIRECT_BASE = prevBase;
  });

  delete process.env.NEXT_PUBLIC_STORE_REDIRECT_BASE;
  process.env.NEXT_PUBLIC_API_URL = "https://api.some-in-univ.com/api";
  const built = buildStoreUrl({ store: "ios", surface: "landing_download_hub" });
  assert.doesNotMatch(built, /api\.some-in-univ\.com\/api\/go/);
  assert.match(built, /^https:\/\/api\.some-in-univ\.com\/go\/store-ios\?/);
});

test("contentKey scopes utm_content per article on both iOS and Android store URLs", () => {
  const iosUrl = new URL(
    buildStoreUrl({
      store: "ios",
      surface: "landing_content_detail",
      contentKey: "blog-blind-date-aepteo-guide",
    }),
  );
  assert.equal(
    iosUrl.searchParams.get("utm_content"),
    "landing_content_detail:blog-blind-date-aepteo-guide",
  );

  const androidUrl = new URL(
    buildStoreUrl({
      store: "android",
      surface: "landing_content_sticky",
      contentKey: "Blog / Guide #1",
    }),
  );
  assert.equal(androidUrl.pathname, "/go/store-android");
  assert.equal(androidUrl.searchParams.get("utm_content"), "landing_content_sticky:blog-guide-1");
});
