"use client";

import { useId, type ReactNode } from "react";
import styles from "./StudyGamePlayer.module.css";

export default function BonusActivity({
  unlocked,
  title,
  lockedMessage,
  children,
}: {
  unlocked: boolean;
  title: string;
  lockedMessage: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section className={styles.bonus} aria-labelledby={headingId}>
      <h3 id={headingId}>{title}</h3>
      {unlocked ? children : <p>{lockedMessage}</p>}
    </section>
  );
}
