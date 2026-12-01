declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag: (...args: unknown[]) => void;
    // index.html: starts the deferred analytics scripts now (ORD-026)
    __loadThirdPartyScripts?: () => void;
  }
}

export {};
