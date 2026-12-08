"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

/**
 * Loads the Botpress webchat only on public pages and after idle (`lazyOnload`)
 * so third-party chat JS never blocks initial paint/LCP or runs inside `/admin`.
 */
export function BotpressChat() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);

  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <Script
        src="https://cdn.botpress.cloud/webchat/v5.0/inject.js"
        strategy="lazyOnload"
        onLoad={() => setReady(true)}
      />
      {ready && (
        <Script
          src="https://files.bpcontent.cloud/2026/11/05/09/20261105093908-4L8VQJE6.js"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
