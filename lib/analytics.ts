declare global {
  interface Window {
    umami?: {
      track: (name: string, data?: Record<string, string>) => void;
    };
  }
}

export function trackEvent(name: string, data?: Record<string, string>) {
  if (typeof window === "undefined") return;
  window.umami?.track(name, data);
}
