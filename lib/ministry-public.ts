export const siteUrl = "https://www.voiceofjesusministry.net";

export const weeklyBibleStudy = {
  name: "Weekly Bible Study",
  day: "Thursday",
  startTime: "20:00:00",
  timeLabel: "8:00 p.m. Eastern Time",
  timezone: "America/New_York",
  place: "Messenger",
  summary: "Scripture, prayer, and fellowship.",
  messengerUrl: "https://m.me/cm/AbYwya7_jv6a4Y_v/?send_source=cm%3Acopy_invite_link",
  emailHref: "mailto:contact@voiceofjesusministry.net?subject=Weekly%20Bible%20study",
  pastorFacebook: "https://www.facebook.com/allan.oprecina.2025?mibextid=wwXIfr",
} as const;

export const youtubeChannel = {
  name: "Voice of Jesus Ministry on YouTube",
  url: "https://www.youtube.com/@VoiceofJesusMinistry",
} as const;

/**
 * Individual YouTube video IDs published for this site.
 * The repository currently links only the channel, so this list stays empty
 * until a real watch or embed URL is added here.
 */
export const youtubeVideos: readonly { id: string; title: string }[] = [];

export const lessonVideo = {
  title: "Living According to God's Word",
  src: "/media/Bible Study/google_screen_recording_2025-02-03T12-51_47.803Z.webm",
  poster: "/ministry-media/living-according-to-gods-word-poster.webp",
  href: "/bible-study/living-according-to-gods-word",
} as const;

export const missionImpact = {
  studentsReached: 45,
  mealsServed: "100+",
  year: 2026,
  href: "/missions/2026",
  ongoingNeeds: [
    "A dependable water supply for daily community needs",
    "Classroom solar power to support teaching and learning",
    "A boat motor for transportation and community safety",
  ],
} as const;

export function ministryStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["NGO", "Church"],
        "@id": `${siteUrl}/#ministry`,
        name: "Voice of Jesus Ministry",
        legalName: "VOICE OF JESUS MINISTRY INC",
        url: `${siteUrl}/`,
        logo: `${siteUrl}/ministry-media/ministry-mark-144.png`,
        email: "contact@voiceofjesusministry.net",
        taxID: "43-2759368",
        sameAs: [youtubeChannel.url, weeklyBibleStudy.pastorFacebook],
      },
      {
        "@type": "Event",
        "@id": `${siteUrl}/bible-study/schedule#weekly`,
        name: weeklyBibleStudy.name,
        description: `${weeklyBibleStudy.summary} Every ${weeklyBibleStudy.day} at ${weeklyBibleStudy.timeLabel} on ${weeklyBibleStudy.place}.`,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
          "@type": "VirtualLocation",
          name: weeklyBibleStudy.place,
          url: weeklyBibleStudy.messengerUrl,
        },
        organizer: { "@id": `${siteUrl}/#ministry` },
        eventSchedule: {
          "@type": "Schedule",
          repeatFrequency: "P1W",
          byDay: "https://schema.org/Thursday",
          startTime: weeklyBibleStudy.startTime,
          scheduleTimezone: weeklyBibleStudy.timezone,
        },
      },
    ],
  };
}
