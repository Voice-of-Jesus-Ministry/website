"use client";

import { useEffect, useState } from "react";
import { noticeIsCurrent, studyNotice } from "../lib/study-notice";

/** Shows the study notice only while it is current, even on a page left open. */
export function StudyNotice() {
  const [current, setCurrent] = useState(false);
  useEffect(() => {
    const check = () => setCurrent(noticeIsCurrent(Date.now()));
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  if (!current) return null;
  return <p className="notice study-notice" role="status">{studyNotice.text}</p>;
}
