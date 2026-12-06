"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT, isAdEligibleRoute } from "@/lib/adsense";

const SCRIPT_ID = "ezeetik-adsense-script";

export default function AdSenseLoader({ enabled = true }) {
  const pathname = usePathname();
  const eligible = enabled && isAdEligibleRoute(pathname);

  useEffect(() => {
    if (!eligible || !ADSENSE_CLIENT) return;
    if (document.getElementById(SCRIPT_ID)) return;

    const existing = document.querySelector(
      `script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]`
    );
    if (existing) return;

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(
      ADSENSE_CLIENT
    )}`;
    document.head.appendChild(script);
  }, [eligible]);

  return null;
}
