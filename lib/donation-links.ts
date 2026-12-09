/** Published pages accept only stable live Stripe-hosted links. */
export function donationLink(value: string | undefined, kind: "payment" | "portal" = "payment"): string | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.port || url.username || url.password || url.search || url.hash) {
      return null;
    }
    const [host, path] = kind === "portal"
      ? ["billing.stripe.com", /^\/p\/login\/(?!test_)[a-zA-Z0-9]+\/?$/] as const
      : ["buy.stripe.com", /^\/(?!test_)[a-zA-Z0-9]+\/?$/] as const;

    return url.hostname === host && path.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}
