import type { Metadata } from "next";
import Link from "next/link";
import { MinistryTaxStatus } from "../../../components/MinistryTaxStatus";

export const metadata: Metadata = {
  title: "The Rich Man and Lazarus | Voice of Jesus Ministry",
  description: "A Bible study on Luke 16:19–31, compassion, responsibility, and the cost of neglect.",
  alternates: { canonical: "/bible-study/rich-man-and-lazarus" },
};

export default function RichManAndLazarus() {
  return (
    <article className="container page study-article">
      <Link className="text-link study-back" href="/bible-study">← All Bible studies</Link>
      <header className="study-header">
        <p className="eyebrow">BIBLE STUDY · LUKE 16:19–31</p>
        <h1>The Rich Man and Lazarus</h1>
        <p className="lede">Compassion, Responsibility, and the Cost of Neglect</p>
      </header>
      <div className="prose study-prose">
        <h2>Core Takeaway</h2>
        <p>The parable shows that eternal consequences can hinge on simple acts of compassion. The rich man did not need to become a saint—he only needed to care. His torment is not because he was wealthy, but because he refused to use his wealth to help someone he clearly saw suffering outside his gate.</p>
        <h2>1. Reading the Story (Luke 16:19–31)</h2>
        <p>Jesus contrasts two men: the rich man, clothed in luxury and feasting daily, and Lazarus, starving, covered in sores, and lying at the rich man’s gate. After death, Lazarus is comforted at Abraham’s side. The rich man is in torment, begging for relief he never offered Lazarus.</p>
        <p>The story emphasizes awareness: the rich man knew Lazarus was suffering. He walked past him every day.</p>
        <p><a href="https://www.biblegateway.com/passage/?search=Luke%2016%3A19-31&amp;version=KJV">Read Luke 16:19–31</a></p>
        <h2>2. What the Rich Man Failed to Do</h2>
        <p>The text does not say Lazarus ever asked for help. But it does say he lay at the rich man’s gate, longed for scraps, and had dogs licking his sores. This means the rich man saw him, knew his condition, and chose not to act.</p>
        <p>He did not offer a drink of water, a scrap of food, a coin, a blanket, a servant to check on him, a doctor, a prayer, or a moment of human dignity. He did nothing.</p>
        <h2>3. How Easily His Fate Could Have Been Avoided</h2>
        <p>The rich man did not need to become a philanthropist. He did not need to sell everything or start a charity.</p>
        <p>He could have set up a small monthly donation through a synagogue or community charity, hired a servant to distribute a tenth of his wealth to the poor, given Lazarus leftovers from his daily feasts, provided basic medical care or shelter, or shown even minimal compassion. Any of these would have demonstrated a heart that cared.</p>
        <p>Jesus’ point is sharp: the rich man’s eternal torment was preventable through simple, ordinary generosity.</p>
        <h2>4. The Moral Weight of Greed</h2>
        <p>The parable places greed in a category of sins with devastating consequences. Jesus repeatedly warns that wealth can blind the heart: “You cannot serve God and money,” “Where your treasure is, there your heart will be also,” and “It is hard for the rich to enter the kingdom of God.”</p>
        <p>Greed is not merely selfishness—it is active refusal to love. In this story, greed becomes a rejection of compassion, responsibility, God’s commands, and human dignity. The rich man’s torment is not punishment for wealth—it is the natural result of a life lived without mercy.</p>
        <h2>5. The Irreversible Consequences</h2>
        <p>Abraham tells the rich man there is a great chasm that cannot be crossed and no one can help him now. He had Moses and the prophets—he already knew what God required. His brothers have the same warnings. The rich man’s regret comes too late.</p>
        <p>The story teaches that after death, the time for mercy is over. The time for mercy is now.</p>
        <h2>6. Application for Today</h2>
        <h3>A. Wealth is not evil—but indifference is</h3>
        <p>Many people today are not malicious; they are simply distracted. The rich man was not violent or cruel. He was busy, comfortable, and self-focused.</p>
        <h3>B. Compassion can be structured</h3>
        <p>Modern believers have tools the rich man did not: churches, nonprofits, automated giving, food banks, community programs, and online donations. Even small recurring generosity can transform lives.</p>
        <h3>C. The danger is not wealth—it is insulation</h3>
        <p>The rich man’s gate kept Lazarus out. It also kept compassion out. And eventually, it kept the rich man out of God’s presence.</p>
        <h2>7. Discussion Questions</h2>
        <ol>
          <li>What does this parable reveal about the dangers of ignoring suffering we can see?</li>
          <li>How does structured generosity (monthly giving, volunteering, tithing) help prevent spiritual blindness?</li>
          <li>Why does Jesus emphasize that the rich man knew Lazarus was suffering?</li>
          <li>What “gates” in our lives keep us from seeing the needs around us?</li>
          <li>How can we build habits of compassion that outlast our moods, schedules, and distractions?</li>
        </ol>
        <h2>8. Closing Reflection</h2>
        <p>The rich man’s tragedy is not that he was wealthy. It is that he never used his wealth to love anyone. His torment was not inevitable. It was preventable. It was the result of a lifetime of small refusals.</p>
        <p>The parable calls us to live differently: to notice, to care, to act, to share, to build systems of generosity, and to make compassion automatic, not optional. Because in Jesus’ teaching, the measure of a life is not wealth but mercy.</p>
        <aside className="notice">
          <h2>Our tax-exempt status</h2>
          <MinistryTaxStatus />
          <p>Thank you for supporting our Bible studies, education, and community outreach.</p>
          <p>Keep your donation receipt or bank record showing the organization’s name, the date, and the amount. For a gift of $250 or more, request a written acknowledgment that states whether you received goods or services in return. Obtain it before filing your return or the filing deadline, including extensions, whichever comes first.</p>
          <p>Eligibility and deduction limits depend on your circumstances and the tax year. Consult a tax professional and review the <a href="https://www.irs.gov/taxtopics/tc506">IRS guidance on charitable contributions</a>.</p>
          <p><a href="mailto:contact@voiceofjesusministry.net?subject=Donation%20acknowledgment">Request a donation acknowledgment</a> · <Link href="/donate">Support the ministry</Link></p>
        </aside>
      </div>
    </article>
  );
}
