import type { Metadata } from "next";
import { StudyWorkspace } from "../../components/StudyWorkspace";
export const metadata: Metadata = {
  title: "Study Notes | Voice of Jesus Ministry",
  description: "Keep Bible study notes in your browser and download a text backup.",

  alternates: { canonical: "/tools" },
};

export default function Tools() {
  return (
    <div className="container page narrow">
      <p className="eyebrow">YOUR WORKSPACE</p>
      <h1>Make room for your ideas.</h1>
      <p className="lede">
        A simple place to reflect, prepare for Bible study, and keep what you
        discover.
      </p>
      <StudyWorkspace />
    </div>
  );
}
