import assert from "node:assert/strict";
import test from "node:test";
import {
  openStoreCtaInNewTab,
  resolveLandingEnvironment,
  trackLandingPageView,
  trackStoreCtaClick,
} from "./store-cta-tracking";
import { buildStoreUrl } from "./store-links";

type SentEvent = { event_type: string; device_id: string; event_properties: Record<string, unknown> };
const sentEvents = (calls: { arguments: unknown[] }[]) =>
  calls.map((call) => JSON.parse(String((call.arguments[1] as RequestInit).body)).events[0] as SentEvent);

const ATTRIBUTION_ID = "018f0000-0000-7000-8000-000000000001";

test("page views keep allowlisted incoming attribution without collecting the raw query", (t) => {
  const previousToken = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  const previousVercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  t.after(() => {
    if (previousToken === undefined) delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    else process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = previousToken;
    if (previousVercelEnv === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    else process.env.NEXT_PUBLIC_VERCEL_ENV = previousVercelEnv;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
  });

  process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = "test-token";
  process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";
  const stored = new Map<string, string>();
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: new URL("https://sometime-landing-feature.vercel.app/download"),
      localStorage: {
        getItem: (key: string) => stored.get(key) ?? null,
        setItem: (key: string, value: string) => { stored.set(key, value); },
      },
    },
  });

  const track = t.mock.method(globalThis, "fetch", async () => new Response());
  trackLandingPageView({
    pathname: "/download",
    search: `utm_source=newsletter&utm_medium=email&utm_campaign=fall&utm_content=hero&utm_term=dating&utm_id=launch&attribution_id=${ATTRIBUTION_ID}&email=private%40example.com&query=sensitive`,
  });

  assert.equal(sentEvents(track.mock.calls)[0].device_id, ATTRIBUTION_ID);
  const { event_type: eventName, event_properties: properties } = sentEvents(track.mock.calls)[0];
  assert.equal(eventName, "Landing_Page_Viewed");
  assert.equal(properties?.env, "preview");
  assert.equal(properties?.page_path, "/download");
  assert.equal(properties?.utm_source, "newsletter");
  assert.equal(properties?.utm_medium, "email");
  assert.equal(properties?.utm_campaign, "fall");
  assert.equal(properties?.utm_content, "hero");
  assert.equal(properties?.utm_term, "dating");
  assert.equal(properties?.utm_id, "launch");
  assert.equal(properties?.attribution_id, ATTRIBUTION_ID);
  assert.equal(properties?.query_string, undefined);
  assert.equal(properties?.path_with_query, undefined);
  assert.equal(properties?.email, undefined);
  assert.equal(properties?.query, undefined);
});

test("store clicks separate inbound campaign and outbound placement with a canonical destination", (t) => {
  const previousToken = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  const previousVercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  t.after(() => {
    if (previousToken === undefined) delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    else process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = previousToken;
    if (previousVercelEnv === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    else process.env.NEXT_PUBLIC_VERCEL_ENV = previousVercelEnv;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
  });

  process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = "test-token";
  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  const stored = new Map<string, string>([["sometimes_landing_attribution_id", ATTRIBUTION_ID]]);
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: new URL("https://info.some-in-univ.com/download?utm_source=newsletter&utm_medium=email&utm_campaign=fall&utm_content=top"),
      localStorage: {
        getItem: (key: string) => stored.get(key) ?? null,
        setItem: (key: string, value: string) => { stored.set(key, value); },
      },
    },
  });

  const track = t.mock.method(globalThis, "fetch", async () => new Response());
  const href = new URL(buildStoreUrl({ store: "ios", surface: "landing_download_hub" }));
  href.searchParams.set("utm_content", "x".repeat(500));
  const destination = trackStoreCtaClick({
    store: "ios",
    surface: "landing_download_hub",
    href: href.toString(),
  });

  const { event_type: eventName, event_properties: properties } = sentEvents(track.mock.calls)[0];
  assert.equal(eventName, "Store_CTA_Clicked");
  assert.equal(properties?.env, "production");
  assert.equal(properties?.page_path, "/download");
  assert.equal(properties?.position, "landing_download_hub");
  assert.equal(properties?.surface, "landing_download_hub");
  assert.equal(properties?.store, "ios");
  assert.equal(properties?.destination_path, "/go/store-ios");
  assert.equal(properties?.utm_source, "organic_web");
  assert.equal(properties?.utm_medium, "seo");
  assert.equal(properties?.utm_campaign, "seo_public_pages");
  assert.equal(properties?.utm_content, "x".repeat(255));
  assert.equal(properties?.destination_query, undefined);

  const url = new URL(destination);
  assert.equal(url.searchParams.get("attribution_id"), properties?.attribution_id);
  assert.equal(url.searchParams.get("touch_id"), properties?.touch_id);
  assert.equal(url.hostname, "api.some-in-univ.com");
  assert.equal(url.pathname, "/go/store-ios");

  const anchor = { href: destination };
  openStoreCtaInNewTab({ currentTarget: anchor, preventDefault: () => {} }, {
    store: "ios",
    surface: "landing_download_hub",
  });
  const repeat = new URL(anchor.href);
  assert.equal(repeat.searchParams.get("attribution_id"), properties?.attribution_id);
  assert.notEqual(repeat.searchParams.get("touch_id"), properties?.touch_id);
  assert.equal(repeat.searchParams.get("touch_id"), sentEvents(track.mock.calls)[1].event_properties.touch_id);
  assert.equal(repeat.searchParams.get("utm_content"), url.searchParams.get("utm_content"));
});

test("native anchor navigation is preserved while click identifiers are appended", (t) => {
  const previousToken = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  t.after(() => {
    if (previousToken === undefined) delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    else process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = previousToken;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
  });
  Reflect.deleteProperty(globalThis, "window");

  const track = t.mock.method(globalThis, "fetch", async () => new Response());
  for (const gesture of [{}, { metaKey: true }, { ctrlKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }]) {
    const preventDefault = t.mock.fn();
    const anchor = { href: buildStoreUrl({ store: "android", surface: "landing_content_detail" }) };
    openStoreCtaInNewTab({ currentTarget: anchor, preventDefault, ...gesture }, {
      store: "android",
      surface: "landing_content_detail",
    });
    assert.equal(preventDefault.mock.callCount(), 0);
    const clicked = new URL(anchor.href);
    assert.equal(clicked.hostname, "api.some-in-univ.com");
    assert.equal(clicked.pathname, "/go/store-android");
    assert.ok(clicked.searchParams.get("attribution_id"));
    assert.ok(clicked.searchParams.get("touch_id"));
  }
  assert.equal(track.mock.callCount(), 0);
});

test("environment classification prefers Vercel and safely falls back to the browser host", (t) => {
  const previousVercelEnv = process.env.NEXT_PUBLIC_VERCEL_ENV;
  t.after(() => {
    if (previousVercelEnv === undefined) delete process.env.NEXT_PUBLIC_VERCEL_ENV;
    else process.env.NEXT_PUBLIC_VERCEL_ENV = previousVercelEnv;
  });

  process.env.NEXT_PUBLIC_VERCEL_ENV = "production";
  assert.equal(resolveLandingEnvironment("localhost"), "production");
  process.env.NEXT_PUBLIC_VERCEL_ENV = "preview";
  assert.equal(resolveLandingEnvironment("info.some-in-univ.com"), "preview");
  process.env.NEXT_PUBLIC_VERCEL_ENV = "development";
  assert.equal(resolveLandingEnvironment("example.com"), "local");
  delete process.env.NEXT_PUBLIC_VERCEL_ENV;
  assert.equal(resolveLandingEnvironment("some-in-univ.com"), "production");
  assert.equal(resolveLandingEnvironment("www.some-in-univ.com"), "production");
  assert.equal(resolveLandingEnvironment("info.some-in-univ.com"), "production");
  assert.equal(resolveLandingEnvironment("branch.vercel.app"), "preview");
  assert.equal(resolveLandingEnvironment("localhost"), "local");
  assert.equal(resolveLandingEnvironment("unknown.example"), "local");
});

test("trackStoreCtaClick forwards per-content utm_content when contentKey is supplied", (t) => {
  const previousToken = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  t.after(() => {
    if (previousToken === undefined) delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    else process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = previousToken;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
  });

  process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = "test-token";
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: new URL("https://some-in-univ.com/blog/blind-date-aepteo-guide"),
      localStorage: {
        getItem: () => ATTRIBUTION_ID,
        setItem: () => {},
      },
    },
  });

  const track = t.mock.method(globalThis, "fetch", async () => new Response());
  const destination = trackStoreCtaClick({
    store: "ios",
    surface: "landing_content_detail",
    contentKey: "blog-blind-date-aepteo-guide",
  });

  const { event_type: eventName, event_properties: properties } = sentEvents(track.mock.calls)[0];
  assert.equal(eventName, "Store_CTA_Clicked");
  assert.equal(properties?.page_path, "/blog/blind-date-aepteo-guide");
  assert.equal(
    properties?.utm_content,
    "landing_content_detail:blog-blind-date-aepteo-guide",
  );
  assert.equal(
    new URL(destination).searchParams.get("utm_content"),
    "landing_content_detail:blog-blind-date-aepteo-guide",
  );
});
