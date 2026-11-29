import { neighborGuide } from "../../../lib/bible-study-guides";
import StudyGuideArticle, { studyGuideMetadata } from "../StudyGuideArticle";

export const metadata = studyGuideMetadata(neighborGuide);

export default function BecomingANeighborPage() {
  return <StudyGuideArticle guide={neighborGuide} />;
}
