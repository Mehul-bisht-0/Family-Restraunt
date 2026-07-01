"use client";

import { useCallback } from "react";

export type TrackEvent =
  | "reserve_click"
  | "reserve_submit"
  | "whatsapp_click"
  | "call_click"
  | "order_platform_click"
  | "map_click"
  | "menu_section_view"
  | "gallery_interaction"
  | "event_enquiry_click"
  | "nav_click";

interface TrackPayload {
  [key: string]: string | number | boolean | undefined;
}

/**
 * Fire a GA4 event. Safe no-op when gtag isn't present (e.g. dev or when
 * NEXT_PUBLIC_GA_ID is unset). Avoids breaking CTAs if analytics is blocked.
 */
export function useTrack() {
  return useCallback((event: TrackEvent, payload: TrackPayload = {}) => {
    if (typeof window === "undefined") return;
    const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (typeof gtag !== "function") return;
    gtag("event", event, payload);
  }, []);
}
