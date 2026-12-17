import type { Metadata } from "next";
import Link from "next/link";
import { FundraiserPhotos } from "../../components/FundraiserPhotos";
import { MinistryTaxStatus } from "../../components/MinistryTaxStatus";
import { donationLink } from "../../lib/donation-links";
import { missionImpact } from "../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Support the ministry | Voice of Jesus Ministry",
  description: "Support Bible study, student education, and community outreach through secure Stripe donation links.",
  alternates: { canonical: "/donate" },
};

type GiftOption = {
  title: string;
  amount: string;
  cadence: string;
  description: string;
  variable: string;
};

const gifts: GiftOption[] = [
  {
    title: "Give any amount",
    amount: "Your choice",
    cadence: "one-time",
    description: "Choose a one-time gift to support the ministry's education and community outreach.",
    variable: "STRIPE_DONATION_LINK_CUSTOM_ONETIME",
  },
  {
    title: "Bible Study Student — Monthly",
    amount: "$25",
    cadence: "per month",
    description: "A recurring gift supporting Bible study lessons and essential student supplies. Renews monthly until canceled.",
    variable: "STRIPE_DONATION_LINK_STUDENT_MONTHLY",
  },
  {
    title: "Bible Study Student — One-Time",
    amount: "$25",
    cadence: "one-time",
    description: "A single gift for student Bible study materials and educational supplies.",
    variable: "STRIPE_DONATION_LINK_STUDENT_ONETIME",
  },
  {
    title: "Chromebook Education Sponsor",
    amount: "$500",
    cadence: "one-time",
    description: "Sponsor a student education package, including a refurbished Chromebook and support for shipping, connectivity, learning activities, and initial technical assistance.",
    variable: "STRIPE_DONATION_LINK_CHROMEBOOK",
  },
  {
    title: "Community Founder",
    amount: "$1,000",
    cadence: "per month",
    description: "A recurring monthly gift supporting education and community outreach. Includes recognition, ministry updates, and invitations to missions when available. Travel is not included. Renews monthly until canceled.",
    variable: "STRIPE_DONATION_LINK_FOUNDER_MONTHLY",
  },
];

const christmasCheckout = donationLink("https://buy.stripe.com/00waEWeIAbQkfcrg0I48002");

export default function Donate() {
  const options = gifts.map((gift) => ({ ...gift, href: donationLink(process.env[gift.variable]) }));
  const donorPortal = donationLink(process.env.STRIPE_DONATION_PORTAL, "portal");
  const anyCheckoutReady = options.some((gift) => Boolean(gift.href));

  return (
    <article className="container page narrow prose">
      <p className="eyebrow">GIVE WITH UNDERSTANDING</p>
      <h1>Support faith, education, and practical care.</h1>
      <p className="lede">
        Help Voice of Jesus Ministry provide Bible study, educational supplies,
        and practical assistance to communities we serve.
      </p>

      {christmasCheckout && (
        <section className="feature-card donation-feature christmas-feature" id="christmas-fundraiser" aria-labelledby="christmas-heading">
          <p className="eyebrow">CHRISTMAS 2026</p>
          <h2 id="christmas-heading">Christmas Fundraiser</h2>
          <p className="christmas-intro">
            Help provide meals, Bible study materials, and educational supplies for children and families
            in the coastal community we serve.
          </p>
          <a className="donation-action" href={christmasCheckout}>
            Give a one-time Christmas gift on Stripe
          </a>
          <p className="quiet christmas-checkout-note">
            Give directly to Voice of Jesus Ministry. Review your gift amount in Stripe before you pay.
          </p>
          <p><a className="text-link" href="#impact-heading">See what your support has helped make possible ↓</a></p>
          <FundraiserPhotos />
        </section>
      )}

      <section aria-labelledby="impact-heading">
        <h2 id="impact-heading">Impact updates</h2>
        <p>
          The Mission {missionImpact.year} letter reports what partnership has already supported in the coastal community:
        </p>
        <ul>
          <li><strong>{missionImpact.studentsReached} students</strong> reached</li>
          <li><strong>{missionImpact.mealsServed} meals</strong> served so far in {missionImpact.year}</li>
        </ul>
        <p>That same update names work still underway:</p>
        <ul>
          {missionImpact.ongoingNeeds.map((need) => <li key={need}>{need}</li>)}
        </ul>
        <p><Link className="text-link" href={missionImpact.href}>Read the Mission {missionImpact.year} update →</Link></p>
      </section>

      <h2 id="ways-to-give">Choose a way to give</h2>
      <p>
        {anyCheckoutReady
          ? "Available checkout options are hosted by Stripe. The amount and whether your gift repeats are shown before you confirm payment."
          : "The general checkout links below are still being set up. Contact the ministry to ask about other ways to give."}
      </p>
      <div className="card-grid two" aria-label="Donation options">
        {options.map((gift) => (
          <section className={`feature-card${gift.variable === "STRIPE_DONATION_LINK_CUSTOM_ONETIME" ? " donation-feature" : ""}`} key={gift.variable} aria-label={gift.title}>
            <h3>{gift.title}</h3>
            <p><strong>{gift.amount}</strong> {gift.cadence}</p>
            <p>{gift.description}</p>
            {gift.href ? (
              <a
                className={gift.variable === "STRIPE_DONATION_LINK_CUSTOM_ONETIME" ? "donation-action" : "text-link"}
                href={gift.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to secure Stripe checkout ↗
              </a>
            ) : (
              <p className="quiet" role="status">Stripe checkout link being finalized.</p>
            )}
          </section>
        ))}
      </div>
      {!anyCheckoutReady && (
        <p className="notice">
          The general checkout links are being finalized. No payment will be requested on this page.{' '}
          <a className="text-link" href="mailto:contact@voiceofjesusministry.net?subject=Supporting%20the%20ministry">Email the ministry about ways to help →</a>
        </p>
      )}
      {donorPortal ? (
        <p><a className="text-link" href={donorPortal}>Manage or cancel a recurring gift in Stripe →</a></p>
      ) : (
        <p>
          To change or cancel a recurring gift,{" "}
          <a className="text-link" href="mailto:contact@voiceofjesusministry.net?subject=Recurring%20gift%20help">
            contact the ministry
          </a>.
        </p>
      )}
      <section className="notice" aria-labelledby="tax-heading">
        <h2 id="tax-heading">Tax status and acknowledgments</h2>
        <p>VOICE OF JESUS MINISTRY INC · EIN 43-2759368</p>
        <MinistryTaxStatus donorPage />
      </section>
      <p><Link className="text-link" href="/about">About the ministry →</Link></p>
    </article>
  );
}
