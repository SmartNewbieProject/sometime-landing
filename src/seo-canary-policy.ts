export const APEX_CANONICAL_ORIGIN = "https://some-in-univ.com";
export const VERCEL_APP_RENDER_HOST = "sometime-landing.vercel.app";
const RETIRED_APEX_PROXY_PARAM = "__apex_proxy";

const INTERNAL_REWRITE_MARKER_HEADER = "x-vercel-is-internal-rewrite";
const INTERNAL_REWRITE_SIGNATURE_HEADER = "x-vercel-is-internal-rewrite-signature";

export const APEX_CANONICAL_STATIC_PATHS = [
  "/",
  "/about",
  "/block-acquaintances",
  "/blog",
  "/card-news",
  "/college-meeting",
  "/dating-lab",
  "/stories",
  "/community-guidelines",
  "/download",
  "/faq",
  "/korea-japan-matching",
  "/mbti-compatibility",
  "/press",
  "/privacy/easy",
  "/reviews",
  "/safety",
  "/university",
  "/verification",
] as const;

const APEX_CANONICAL_DYNAMIC_PREFIXES = [
  "/blog/",
  "/card-news/",
  "/community/",
  "/dating-lab/",
  "/mbti-compatibility/",
  "/university/",
] as const;

const UNIVERSITY_CANONICAL_ALIASES = new Map<string, string>([
  ["KYGKYU", "SELKGU"],
  ["KYGKHU", "SELKHU"],
  ["DKJU", "KNU"],
  ["KYGDGU", "SELDGU"],
  ["TU", "DMU"],
  ["KYGMJU", "SELMJU"],
  ["KYGEUL", "EJU"],
  ["KYGJBU", "JOBU"],
  ["KYGCAU", "SELCAU"],
  ["KYGCUK", "SELCUK"],
  ["KYGSKUW", "SELSKK"],
  ["GJUE", "DKJE"],
  ["0000393", "0000392"],
  ["0002747", "0002746"],
  ["KYGHUFS", "SELHFS"],
]);

const staticPaths = new Set<string>(APEX_CANONICAL_STATIC_PATHS);
const APP_ONLY_PATHS = new Set([
  "/card-news/grid",
  "/community",
  "/community/love-court",
  "/community/write",
  "/community/videos",
  "/community/questions",
]);
const APP_ONLY_PREFIXES = [
  "/community/article/",
  "/community/love-court/",
  "/community/my/",
  "/community/questions/",
  "/community/report/",
  "/community/update/",
] as const;

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/";
}

export function isApexCanonicalPath(pathname: string): boolean {
  const normalized = normalizePath(pathname);
  if (APP_ONLY_PATHS.has(normalized)) return false;
  if (APP_ONLY_PREFIXES.some((prefix) => normalized.startsWith(prefix))) return false;
  if (staticPaths.has(normalized)) return true;
  return APEX_CANONICAL_DYNAMIC_PREFIXES.some((prefix) =>
    normalized.startsWith(prefix),
  );
}

// Vercel edge stamps rewrite-proxied fetches (some-in-univ.com/blog/:slug ->
// this deployment) with `x-vercel-is-internal-rewrite: true:<unix-ts>` plus a
// signature companion. Direct visits never carry the pair unless forged — and
// forging only serves the same public page the redirect would point at, so
// presence is enough: it is a routing signal, not an auth boundary.
export function isInternalRenderRequest(
  headers: Pick<Headers, "get" | "has">,
): boolean {
  return (
    headers.get(INTERNAL_REWRITE_MARKER_HEADER)?.startsWith("true:") === true &&
    headers.has(INTERNAL_REWRITE_SIGNATURE_HEADER)
  );
}

export function getCanonicalRedirect(
  host: string | undefined,
  pathname: string,
  search: string,
  isInternalRender = false,
): string | null {
  const normalizedHost = host?.toLowerCase();
  const servesCanonicalElsewhere =
    normalizedHost === "info.some-in-univ.com" ||
    (normalizedHost === VERCEL_APP_RENDER_HOST && !isInternalRender);
  if (!normalizedHost || !servesCanonicalElsewhere) return null;

  const searchParams = new URLSearchParams(search);
  searchParams.delete(RETIRED_APEX_PROXY_PARAM);
  const normalized = normalizePath(pathname);
  if (normalized === "/community") {
    const listingSearch = searchParams.size > 0 ? `?${searchParams.toString()}` : "";
    return `${APEX_CANONICAL_ORIGIN}/stories${listingSearch}`;
  }
  if (normalized !== "/sitemap.xml" && !isApexCanonicalPath(normalized)) return null;

  const universityMatch = normalized.match(/^\/university\/([^/]+)$/);
  const requestedCode = universityMatch?.[1];
  const canonicalCode = requestedCode
    ? UNIVERSITY_CANONICAL_ALIASES.get(decodeURIComponent(requestedCode))
    : undefined;
  const canonicalPath = canonicalCode
    ? `/university/${encodeURIComponent(canonicalCode)}`
    : normalized;
  const canonicalSearch = searchParams.size > 0 ? `?${searchParams.toString()}` : "";
  return `${APEX_CANONICAL_ORIGIN}${canonicalPath}${canonicalSearch}`;
}
