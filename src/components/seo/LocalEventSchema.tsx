/* eslint-disable @typescript-eslint/no-explicit-any */
import Script from 'next/script';

export function LocalEventSchema({ events }: { events: any[] }) {
  const structuredData = events.map((event) => ({
    "@context": "https://schema.org",
    "@type": "BusinessEvent",
    "name": event.name,
    "startDate": event.dateISO,
    "endDate": event.dateISO,
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "eventStatus": "https://schema.org/EventScheduled",
    "location": {
      "@type": "Place",
      "name": event.venue || event.location,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": event.location.split(',')[0].trim(),
        "addressRegion": event.location.split(',')[1]?.trim() || '',
        "addressCountry": event.location.split(',')[1]?.trim() || ''
      }
    },
    "description": "Join elite AI architects and VPs of Engineering for a curated deep-dive into multi-agent infrastructure orchestration.",
    "keywords": "AI event near me, tech conference, AI orchestration, Google Antigravity, Claude 3.5, Fireworks AI",
    "url": `https://summit.stage-x.space/events/${event.location.split(',')[0].trim().toLowerCase()}`
  }));

  return (
    <Script
      id="local-event-schema"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
