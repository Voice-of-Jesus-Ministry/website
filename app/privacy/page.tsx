import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy | Voice of Jesus Ministry",
  description: "How the Voice of Jesus Ministry website handles practice results, notes, giving links, and visitor analytics.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <div className="container page narrow prose">
      <p className="eyebrow">PRIVACY</p>
      <h1>Your privacy on this site.</h1>
      <h2>Practice results and notes</h2>
      <p>
        The site saves practice results and workspace notes in this browser’s
        local storage. They are not synchronized to an account or sent to an AI
        service. Clearing browser data removes them. Workspace notes can be
        downloaded as text.
      </p>
      <h2>Data collected</h2>
      <p>
        This site does not collect passwords or payment details. Gifts are
        completed on Stripe or PayPal, which handle your payment information
        under their own privacy policies.
      </p>
      <h2>External services</h2>
      <p>
        Following a link to Stripe, PayPal, Blogger, YouTube, Messenger, Facebook,
        WhatsApp, or GitHub opens that service, which has its own privacy practices. The Videos page embeds
        selected ministry videos using YouTube’s privacy-enhanced mode
        (youtube-nocookie.com): YouTube does not set cookies until you press play,
        and playing a video is subject to Google’s privacy policy. The Facebook reel player connects to Facebook only after you select Load Facebook reel; Facebook may receive your IP address and use cookies under its own privacy policy. The home page loads its fonts from Google Fonts, so your browser sends Google an ordinary request that includes your IP address. The hosting service may process ordinary request information, such as IP addresses and access
        logs.
      </p>
      <h2>Visitor analytics</h2>
      <p>We use Vercel Web Analytics for aggregate page views and referrals without analytics cookies. Query strings and URL fragments are removed before page-view events are sent. We do not send workspace notes, quiz answers, uploaded documents, or account details as analytics events.</p>
      <h2>Questions</h2>
      <p>Email <a className="text-link" href="mailto:contact@voiceofjesusministry.net?subject=Privacy%20question">contact@voiceofjesusministry.net</a>.</p>
      <h2>Shared devices</h2>
      <p>
        Local storage is not a private vault. People using the same browser
        profile may see your results and notes. Avoid sensitive information and
        clear your notes after using a shared device.
      </p>
    </div>
  );
}
