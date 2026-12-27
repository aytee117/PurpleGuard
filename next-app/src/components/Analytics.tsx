"use client";

import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { TRACK_EVENT, contactEvent, track } from "@/lib/track";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function PageviewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || typeof window.gtag !== "function") return;
    // Read from the location: useSearchParams would drop this part of every page to client rendering.
    const page_path = pathname + window.location.search;
    window.gtag("event", "page_view", {
      page_path,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname]);

  return null;
}

// One listener covers every phone, WhatsApp, email, booking and datasheet link on the site.
function LinkTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const name = contactEvent(link.href);
      if (name) return track(name);
      const url = new URL(link.href, window.location.href);
      if (url.pathname === "/api/documents/instant-download") {
        track("document_download", { document: url.searchParams.get("slug") ?? "" });
      }
    };
    const onTrack = (event: Event) => track((event as CustomEvent<string>).detail);
    document.addEventListener("click", onClick, true);
    window.addEventListener(TRACK_EVENT, onTrack);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(TRACK_EVENT, onTrack);
    };
  }, []);
  return null;
}

function ConsentBridge() {
  useEffect(() => {
    const handler = (event: Event) => {
      if (typeof window.gtag !== "function") return;
      const detail = (event as CustomEvent<{ accepted: boolean }>).detail;
      const granted = detail?.accepted ? "granted" : "denied";
      // No Google ads: the banner asks about analytics only, so ad consent stays denied.
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: granted,
      });
      if (detail?.accepted) {
        window.gtag("event", "page_view", {
          page_path: window.location.pathname + window.location.search,
          page_location: window.location.href,
          page_title: document.title,
        });
      }
    };
    window.addEventListener("pg-consent-changed", handler as EventListener);
    return () =>
      window.removeEventListener("pg-consent-changed", handler as EventListener);
  }, []);
  return null;
}

export default function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script id="ga-consent-default" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var stored = null;
          try {
            stored = window.localStorage.getItem('pg_cookie_consent');
            if (stored !== 'accepted' && stored !== 'rejected') {
              var legacy = window.localStorage.getItem('pg_consent');
              if (legacy === 'accepted' || legacy === 'rejected') {
                stored = legacy;
                try {
                  window.localStorage.setItem('pg_cookie_consent', legacy);
                  window.localStorage.removeItem('pg_consent');
                } catch (e2) {}
              }
            }
          } catch (e) {}
          var granted = stored === 'accepted';
          gtag('consent', 'default', {
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
            analytics_storage: granted ? 'granted' : 'denied',
            wait_for_update: 500,
          });
          gtag('js', new Date());
          gtag('config', '${GA_ID}', { send_page_view: false });
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="lazyOnload"
      />
      <ConsentBridge />
      <PageviewTracker />
      <LinkTracker />
    </>
  );
}
