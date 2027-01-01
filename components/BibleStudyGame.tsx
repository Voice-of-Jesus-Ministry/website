import { studyGames, type StudyGameId } from "../lib/bible-study-games";
import StudyGamePlayer from "./StudyGamePlayer";

export default function BibleStudyGame({ lesson }: { lesson: StudyGameId }) {
  return <StudyGamePlayer game={studyGames[lesson]} lesson={lesson} />;
}
