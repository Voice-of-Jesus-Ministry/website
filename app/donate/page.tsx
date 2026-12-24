import type { Metadata } from "next";
import Link from "next/link";
import { FundraiserPhotos } from "../../components/FundraiserPhotos";
import { MinistryTaxStatus } from "../../components/MinistryTaxStatus";
import { donationLink } from "../../lib/donation-links";
import { missionImpact } from "../../lib/ministry-public";

export const metadata: Metadata = {
  title: "Donate & Support Our Outreach | Voice of Jesus Ministry",
  description: "Support the ministry’s Bible study and community outreach. Explore giving options and current campaigns.",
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
  // Only tiers with a configured, validated Stripe link are shown. Unset tiers stay hidden
  // until their STRIPE_DONATION_LINK_* variable is added in Vercel and the site is redeployed.
  const options = gifts
    .map((gift) => ({ ...gift, href: donationLink(process.env[gift.variable]) }))
    .filter((gift): gift is GiftOption & { href: string } => Boolean(gift.href));
  const donorPortal = donationLink(process.env.STRIPE_DONATION_PORTAL, "portal");

  return (
    <article className="container page narrow prose">
      <p className="eyebrow">GIVE WITH UNDERSTANDING</p>
      <h1>Support faith, education, and practical care.</h1>
      <p className="lede">
        Help Voice of Jesus Ministry provide Bible study, educational supplies,
        and practical assistance to communities we serve.
      </p>

      {options.length > 0 && (
        <section aria-labelledby="ways-to-give">
          <h2 id="ways-to-give">Ways to give</h2>
          <p>
            Checkout is hosted by Stripe. The amount and whether your gift repeats are shown before you confirm payment.
          </p>
          <div className="card-grid two" aria-label="Donation options">
            {options.map((gift) => (
              <section className={`feature-card${gift.variable === "STRIPE_DONATION_LINK_CUSTOM_ONETIME" ? " donation-feature" : ""}`} key={gift.variable} aria-label={gift.title}>
                <h3>{gift.title}</h3>
                <p><strong>{gift.amount}</strong> {gift.cadence}</p>
                <p>{gift.description}</p>
                <a
                  className={gift.variable === "STRIPE_DONATION_LINK_CUSTOM_ONETIME" ? "donation-action" : "text-link"}
                  href={gift.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Continue to secure Stripe checkout ↗
                </a>
              </section>
            ))}
          </div>
        </section>
      )}

      <section className="feature-card donation-feature christmas-feature" id="christmas-fundraiser" aria-labelledby="christmas-heading">
        <p className="eyebrow">CHRISTMAS 2026</p>
        <h2 id="christmas-heading">Share hope and clean water this Christmas</h2>
        <p className="christmas-intro">
          Join Voice of Jesus Ministry in sharing God’s love with our neighbors this Christmas.
          Your gift helps support:
        </p>
        <ul>
          <li><strong>Community Christmas Party:</strong> food, fellowship, and gifts for local families.</li>
          <li><strong>Water Treatment Center:</strong> filtration supplies, equipment, and maintenance to help provide clean drinking water.</li>
          <li><strong>Weekly Bible Study:</strong> study materials and outreach for our Thursday gatherings at 8 p.m. Eastern with Pastor Allen and Sister Lea.</li>
        </ul>
        <p>Give what you can, or share this fundraiser with friends and family. Thank you for your prayers and support.</p>
        <a className="donation-action" href="https://www.paypal.com/ncp/payment/PLB-FP3CMEY565P6">
          Donate $5 with PayPal
        </a>
        {christmasCheckout && (
          <p><a className="text-link" href={christmasCheckout}>Choose a different gift amount on Stripe →</a></p>
        )}
        <p className="quiet christmas-checkout-note">
          PayPal gifts are $5 each. Change the quantity for a larger gift, and review your total before confirming.
        </p>
        <p><a className="text-link" href="#impact-heading">See what your support has helped make possible ↓</a></p>
        <FundraiserPhotos />
      </section>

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


      <p>
        Questions about giving or other ways to help?{" "}
        <a className="text-link" href="mailto:contact@voiceofjesusministry.net?subject=Supporting%20the%20ministry">Email the ministry →</a>
      </p>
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
