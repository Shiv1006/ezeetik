"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ADSENSE_CLIENT, isAdEligibleRoute } from "@/lib/adsense";

/**
 * CLS-safe, policy-compliant AdSense slot wrapper.
 * Only renders when the current route is explicitly AdSense-eligible AND a slot ID is configured.
 */
export default function AdSlot({ slot, minHeight = 120, format = "auto", className = "" }) {
  const pathname = usePathname();
  const pushed = useRef(false);
  const eligible = isAdEligibleRoute(pathname);

  useEffect(() => {
    if (!eligible || !slot || !ADSENSE_CLIENT || pushed.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {}
  }, [eligible, slot]);

  if (!eligible || !slot || !ADSENSE_CLIENT) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`ad-slot ${className}`}
      style={{ minHeight }}
    >
      <span className="tiny muted ad-lbl">Advertisement</span>
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight: minHeight - 24 }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
