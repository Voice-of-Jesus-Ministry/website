import { listeningGuide } from "../../../lib/bible-study-guides";
import StudyGuideArticle, { studyGuideMetadata } from "../StudyGuideArticle";

export const metadata = studyGuideMetadata(listeningGuide);

export default function ListeningThatLeadsToActionPage() {
  return <StudyGuideArticle guide={listeningGuide} />;
}
