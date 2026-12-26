import { resolveContentStoreCta } from "@/app/_lib/content-store-cta";
import { StoreInstallCta } from "./StoreInstallCta";

export function ContextualStoreCta({
  title,
  category,
  keywords,
  description,
  contentKey,
  showMobileSticky = false,
}: {
  title: string;
  category?: string | null;
  keywords?: string[] | null;
  description?: string | null;
  contentKey?: string;
  showMobileSticky?: boolean;
}) {
  const copy = resolveContentStoreCta({ title, category, keywords, description, contentKey });

  return (
    <div className="not-prose my-10" data-cta-intent={copy.kind}>
      <StoreInstallCta
        surface="landing_content_detail"
        contentKey={contentKey}
        heading={copy.heading}
        action={copy.action}
        description={copy.description}
        compact
        showMobileSticky={showMobileSticky}
      />
    </div>
  );
}
