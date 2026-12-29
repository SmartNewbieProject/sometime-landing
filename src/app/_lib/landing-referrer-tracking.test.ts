import assert from "node:assert/strict";
import test from "node:test";
import { trackLandingPageView } from "./store-cta-tracking";

type SentEvent = { event_type: string; device_id: string; event_properties: Record<string, unknown> };
const sentEvents = (calls: { arguments: unknown[] }[]) =>
  calls.map((call) => JSON.parse(String((call.arguments[1] as RequestInit).body)).events[0] as SentEvent);

// 모듈 상태(첫 조회 여부)를 쓰므로 이 파일은 프로세스당 한 번만 첫 조회를 만든다.
test("only the first page view of a load carries the external referrer", (t) => {
  const previousToken = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
  const previousWindow = Object.getOwnPropertyDescriptor(globalThis, "window");
  const previousDocument = Object.getOwnPropertyDescriptor(globalThis, "document");
  t.after(() => {
    if (previousToken === undefined) delete process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY;
    else process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = previousToken;
    if (previousWindow) Object.defineProperty(globalThis, "window", previousWindow);
    else Reflect.deleteProperty(globalThis, "window");
    if (previousDocument) Object.defineProperty(globalThis, "document", previousDocument);
    else Reflect.deleteProperty(globalThis, "document");
  });

  process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY = "test-token";
  const stored = new Map<string, string>();
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: new URL("https://some-in-univ.com/blog/after-blind-date-contact"),
      localStorage: {
        getItem: (key: string) => stored.get(key) ?? null,
        setItem: (key: string, value: string) => { stored.set(key, value); },
      },
    },
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { referrer: "https://search.naver.com/search.naver?query=private" },
  });

  const track = t.mock.method(globalThis, "fetch", async () => new Response());

  trackLandingPageView({ pathname: "/blog/after-blind-date-contact", search: "" });
  trackLandingPageView({ pathname: "/blog/another", search: "" });

  const first = sentEvents(track.mock.calls)[0].event_properties;
  assert.equal(first?.source, "seo");
  assert.equal(first?.detail, "naver");

  const second = sentEvents(track.mock.calls)[1].event_properties;
  assert.equal(second?.source, undefined);
  assert.equal(second?.detail, undefined);

  for (const call of track.mock.calls) {
    assert.equal(JSON.stringify(call.arguments).includes("private"), false);
  }
});
