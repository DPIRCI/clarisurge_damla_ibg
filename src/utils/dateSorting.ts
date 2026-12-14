import {LabEvent, NewsItem, Announcement} from '../types/content';

export type EventClassification = 'UPCOMING' | 'ONGOING' | 'PAST' | 'NEEDS_REVIEW';

export function classifyEvent(event: LabEvent, referenceNow: Date = new Date()): EventClassification {
  if (
    event.status === 'draft' ||
    event.status === 'undated' ||
    event.status === 'needs_review' ||
    !event.startDateTime
  ) {
    return 'NEEDS_REVIEW';
  }

  const startMs = Date.parse(event.startDateTime);
  if (Number.isNaN(startMs)) {
    return 'NEEDS_REVIEW';
  }

  const endMs = event.endDateTime ? Date.parse(event.endDateTime) : startMs;
  if (event.endDateTime && Number.isNaN(endMs)) {
    return 'NEEDS_REVIEW';
  }

  const nowMs = referenceNow.getTime();

  if (nowMs < startMs) {
    return 'UPCOMING';
  }

  if (nowMs <= endMs) {
    return 'ONGOING';
  }

  return 'PAST';
}

export function partitionAndSortEvents(events: LabEvent[], referenceNow: Date = new Date()) {
  const upcomingOrOngoing: Array<LabEvent & {classification: 'UPCOMING' | 'ONGOING'}> = [];
  const past: LabEvent[] = [];
  const needsReview: LabEvent[] = [];

  for (const ev of events) {
    const cls = classifyEvent(ev, referenceNow);
    if (cls === 'UPCOMING' || cls === 'ONGOING') {
      upcomingOrOngoing.push({...ev, classification: cls});
    } else if (cls === 'PAST') {
      past.push(ev);
    } else {
      needsReview.push(ev);
    }
  }

  // Upcoming & ongoing events sorted ascending by startDateTime (nearest first)
  upcomingOrOngoing.sort((a, b) => {
    const aMs = Date.parse(a.startDateTime ?? '');
    const bMs = Date.parse(b.startDateTime ?? '');
    return aMs - bMs;
  });

  // Past events sorted descending by startDateTime (most recent first)
  past.sort((a, b) => {
    const aMs = Date.parse(a.startDateTime ?? '');
    const bMs = Date.parse(b.startDateTime ?? '');
    return bMs - aMs;
  });

  return {upcomingOrOngoing, past, needsReview};
}

export function isProjectActiveInYear(
  params: {
    startDate?: string;
    endDate?: string;
    startYear?: number;
    endYear?: number;
    status?: 'Ongoing' | 'Finished' | 'Planned';
  },
  targetYear: number
): boolean {
  const windowStart = Date.UTC(targetYear, 0, 1, 0, 0, 0, 0);
  const windowEndExclusive = Date.UTC(targetYear + 1, 0, 1, 0, 0, 0, 0);

  if (params.startDate) {
    const startMs = Date.parse(params.startDate);
    if (!Number.isNaN(startMs)) {
      let endExclusiveMs = Infinity;
      if (params.endDate) {
        const parsedEnd = Date.parse(params.endDate);
        if (!Number.isNaN(parsedEnd)) {
          // Treat explicit endDate day inclusively through 23:59:59.999 UTC
          endExclusiveMs = parsedEnd + 24 * 60 * 60 * 1000;
        }
      } else if (params.endYear) {
        endExclusiveMs = Date.UTC(params.endYear + 1, 0, 1);
      }
      return startMs < windowEndExclusive && endExclusiveMs > windowStart;
    }
  }

  if (typeof params.startYear === 'number') {
    const effectiveEndYear = params.endYear ?? (params.status === 'Ongoing' ? Math.max(targetYear, 2030) : params.startYear);
    return params.startYear <= targetYear && effectiveEndYear >= targetYear;
  }

  return false;
}

export function sortNewsDescending(items: NewsItem[]): NewsItem[] {
  return [...items].sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function sortAnnouncementsDescending(items: Announcement[]): Announcement[] {
  return [...items]
    .filter((item) => item.active)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export function formatEventDateTime(iso: string | null, timeZone?: string): string {
  if (!iso) return 'Date needs verification';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Date needs verification';

  const resolvedTz = timeZone && timeZone.trim() ? timeZone : 'Europe/Istanbul';

  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: resolvedTz,
      timeZoneName: 'short',
    }).format(parsed);
  } catch {
    return parsed.toISOString();
  }
}

export function formatPublicationDate(iso: string): string {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed);
}

export function formatYouTubePublishedDate(iso: string | null | undefined): string {
  if (!iso || typeof iso !== 'string' || !iso.trim()) {
    return 'Publication date unavailable';
  }
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return 'Publication date unavailable';
  }
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}
