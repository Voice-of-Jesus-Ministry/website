/** One-time schedule notice. It stops showing by itself at `until` (midnight Eastern Time). */
export const studyNotice = {
  text: "No Bible study tonight, December 31. We meet again Thursday, January 7, at 8 PM Eastern.",
  until: "2027-01-01T05:00:00Z",
} as const;

export function noticeIsCurrent(now: number, until: string = studyNotice.until) {
  return now < Date.parse(until);
}
