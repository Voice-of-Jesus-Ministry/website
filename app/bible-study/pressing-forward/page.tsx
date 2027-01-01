import { newYearGuide } from "../../../lib/bible-study-guides";
import StudyGuideArticle, { studyGuideMetadata } from "../StudyGuideArticle";

export const metadata = studyGuideMetadata(newYearGuide);

export default function PressingForwardPage() {
  return <StudyGuideArticle guide={newYearGuide} />;
}
