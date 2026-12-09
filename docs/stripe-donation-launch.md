# Stripe donation checkout — Voice of Jesus Ministry

The donation page at `/donate` now offers the four agreed donation choices using
**Stripe-hosted Payment Links**, rather than the former third-party GoFundMe.
The repository **does not contain a verified Stripe checkout URL** yet. Until each
link is supplied, its card displays a non-clickable setup message; the page never
invents a payment destination or falls back to another charity's fundraiser.

## Publish the actual Stripe links

In the Voice of Jesus Ministry Stripe account, create or inspect Payment Links
and confirm the **legal recipient, price, payment mode, currency, billing cadence,
and cancellation flow** before copying the exact `https://buy.stripe.com/...` URL.

Configure these variables in the Vercel `website` project that deploys
`Voice-of-Jesus-Ministry/website`. Apply them to production and to only those
preview environments intentionally using live payment links.

| Variable | Stripe product / schedule |
| --- | --- |
| `STRIPE_DONATION_LINK_STUDENT_MONTHLY` | $25 monthly Bible Study Student |
| `STRIPE_DONATION_LINK_STUDENT_ONETIME` | $25 one-time Bible Study Student |
| `STRIPE_DONATION_LINK_CHROMEBOOK` | $500 one-time Chromebook Education Sponsor |
| `STRIPE_DONATION_LINK_FOUNDER_MONTHLY` | $1,000 monthly Community Founder |

Use exact, unmodified live `https://buy.stripe.com/…` Payment Links. The site rejects test links, transient Checkout Sessions, credentials, and query strings. For self-service changes or cancellation, set `STRIPE_DONATION_PORTAL` to the ministry’s verified live `https://billing.stripe.com/p/login/…` link.
Do not put secret Stripe API keys in source code or client-side configuration.

Redeploy after setting or updating links. Check the public `/donate` page and
**complete a test checkout in Stripe test mode**, then explicitly verify the live
product, mode, recurrence, receipt, refunds and cancellation behavior before a
public launch. A one-time payment must never accidentally be a subscription.

## Nonprofit disclosures and readiness

Set `MINISTRY_IRS_501C3_VERIFIED=true` only after matching an IRS determination letter or official IRS eligibility record to the ministry’s legal name and EIN. Do not publish the letter or state an effective date without checking it. Ensure Stripe account
payout ownership belongs to the organization and review applicable fundraising
registration, benefit disclosures and donor receipt requirements.

This is a hosted-link integration, not embedded card handling. Stripe is
responsible for the sensitive payment form. No Stripe webhook, signing secret,
payment processor SDK, or Lemon Squeezy integration is required for this page.

## Verify before considering it live

- All four payment links actually exist in the intended Stripe account.
- Donation amounts and recurring terms exactly match the page.
- Stripe Customer Portal can manage and cancel subscriptions.
- Legal organization name and payment statement description are correct.
- Donor receipts and any goods/services acknowledgments are accurate.
- GoFundMe is no longer linked from `/donate`.
