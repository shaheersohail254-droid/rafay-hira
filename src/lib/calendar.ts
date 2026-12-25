import type { InviteConfig, InviteEvent } from "@/config/invite";

function formatUtcDate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildIcsContent(event: InviteEvent, config: InviteConfig): string {
  const start = new Date(event.date);
  const end = new Date(start.getTime() + (event.durationHours || 3) * 3600 * 1000);
  const coupleTitle = config.couple.bride.show
    ? `${config.couple.groom.fullName} & ${config.couple.bride.fullName}`
    : config.couple.groom.fullName;

  const summary = `${event.name} — ${coupleTitle}`;
  const description = `${config.families.groomParents} & ${config.families.brideParents} ${config.families.hostLine} ${coupleTitle}. Time: ${event.displayTime}.`;
  const location = event.venue.address
    ? `${event.venue.name}, ${event.venue.address}`
    : event.venue.name;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RafayHiraNikkah//Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${start.getTime()}@nikkah-invite`,
    `DTSTAMP:${formatUtcDate(new Date())}`,
    `DTSTART:${formatUtcDate(start)}`,
    `DTEND:${formatUtcDate(end)}`,
    `SUMMARY:${escapeIcs(summary)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    `URL:${escapeIcs(event.venue.mapsUrl)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcsFile(event: InviteEvent, config: InviteConfig): void {
  const content = buildIcsContent(event, config);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-${config.couple.groom.firstName.toLowerCase()}-nikkah.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function buildGoogleCalendarUrl(event: InviteEvent, config: InviteConfig): string {
  const start = new Date(event.date);
  const end = new Date(start.getTime() + (event.durationHours || 3) * 3600 * 1000);
  const coupleTitle = config.couple.bride.show
    ? `${config.couple.groom.fullName} & ${config.couple.bride.fullName}`
    : config.couple.groom.fullName;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.name} — ${coupleTitle}`,
    dates: `${formatUtcDate(start)}/${formatUtcDate(end)}`,
    details: `${config.families.groomParents} & ${config.families.brideParents} ${config.families.hostLine} ${coupleTitle}. Display time: ${event.displayTime}.`,
    location: event.venue.address
      ? `${event.venue.name}, ${event.venue.address}`
      : event.venue.name,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
