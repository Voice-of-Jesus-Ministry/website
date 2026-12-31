export const siteUrl = "https://www.voiceofjesusministry.net";

/** Picture shown when a page is shared on Facebook, Messenger, or WhatsApp. */
export const shareImage = {
  url: "/ministry-media/outreach-hero-1600.webp",
  width: 1600,
  height: 1200,
  alt: "Children sharing a meal during a Voice of Jesus Ministry feeding outreach in Iloilo",
} as const;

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
 * YouTube videos from the ministry channel featured on /videos.
 * Chosen by the ministry in December 2026. IDs are the part after watch?v=.
 */
export type YoutubeVideo = {
  id: string;
  title: string;
  category: "bible-study" | "outreach";
};

export const youtubeVideos: readonly YoutubeVideo[] = [
  { id: "STS1U18Gls4", title: "Bible Study: Galatians 5 (March 17, 2024)", category: "bible-study" },
  { id: "EmgZH4LAAmY", title: "Bible Study: Matthew 6:24", category: "bible-study" },
  { id: "bsVI3Q6Wg_w", title: "Voice of Jesus Bible Study (April 28, 2024)", category: "bible-study" },
  { id: "Gi4or6Xs6dU", title: "Voice of Jesus Bible Study (March 3, 2024)", category: "bible-study" },
  { id: "YCeyrWqWXjo", title: "Voice of Jesus Mission 2019", category: "outreach" },
  { id: "4ujrCg_5FN8", title: "On the Way to Iloilo: Mission 2023", category: "outreach" },
];

export const lessonAudio = {
  title: "Living According to God's Word",
  src: "/ministry-media/living-according-to-gods-word.mp3",
  artwork: "/ministry-media/living-according-to-gods-word-poster.webp",
  length: "about 15 minutes",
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
