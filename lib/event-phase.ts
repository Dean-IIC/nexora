import { siteConfig } from "@/lib/site-config";

/** True once the event has finished (see `siteConfig.postEventFrom`). Evaluated at render time. */
export function isEventOver(): boolean {
  return Date.now() >= new Date(siteConfig.postEventFrom).getTime();
}

/** The primary call-to-action: "Register" before the event, "See highlights" after it. */
export function registerAction(label: string, href = "/register"): { label: string; href: string } {
  return isEventOver() ? { label: "See highlights", href: "/#highlights" } : { label, href };
}
