import assert from 'node:assert/strict';
import {
  classifyEvent,
  formatEventDateTime,
  formatYouTubePublishedDate,
  isProjectActiveInYear,
  partitionAndSortEvents,
} from '../src/utils/dateSorting';
import {
  BASE_YOUTUBE_VIDEOS,
  deduplicateNewsItems,
  deduplicateYouTubeVideos,
  DEFAULT_FEATURED_VIDEO_ID,
  extractEventCandidateFromText,
  searchOrcidCandidatesStrict,
  syncInstagramSource,
  syncLinkedInSource,
  syncYouTubeMetadata,
  verifyOrcidIdLive,
  getCmsState,
} from '../server/cmsStore';
import {LabEvent, NewsItem, YouTubeVideo} from '../src/types/content';

async function runTests() {
  console.log('Running Tozburun Lab / CLARISURGE automation QA suite...');

  // 1. News deduplication & update merging
  const dupA: NewsItem = {
    id: 'li-100',
    title: 'CLARISURGE Team Milestone',
    summary: 'Short summary',
    category: 'Lab News',
    publishedAt: '2026-11-10T10:00:00Z',
    sourcePlatform: 'linkedin',
    sourcePostId: '100',
    syncStatus: 'public-snapshot',
  };
  const dupB: NewsItem = {
    id: 'li-100-api',
    title: 'CLARISURGE Team Milestone',
    summary: 'Full verified LinkedIn API dispatch summary with richer detail.',
    category: 'Lab News',
    publishedAt: '2026-11-10T10:00:00Z',
    sourcePlatform: 'linkedin',
    sourcePostId: '100',
    imageUrl: '/api/media-proxy?url=https%3A%2F%2Fmedia.licdn.com%2Fdms%2Fimage%2Fsample',
    syncStatus: 'verified-api',
  };
  const olderItem: NewsItem = {
    id: 'ext-1',
    title: 'Historical Grant Notice',
    summary: 'Preserved older entry.',
    category: 'Grant Milestone',
    publishedAt: '2024-12-03T12:00:00Z',
    sourcePlatform: 'external',
    sourcePostId: 'cordis-101171563',
  };
  const deduped = deduplicateNewsItems([dupA, olderItem, dupB]);
  assert.equal(deduped.length, 2, 'Deduplication must merge matching sourcePlatform+sourcePostId without losing history');
  assert.equal(deduped[0].imageUrl, dupB.imageUrl, 'Deduplication should keep richer media metadata');

  // 2. 2026 Project filtering boundaries [2026-01-01, 2027-01-01)
  assert.equal(
    isProjectActiveInYear({startDate: '2025-05-01', endDate: '2030-04-30', status: 'Ongoing'}, 2026),
    true,
    'CLARISURGE (2025-2030) must be active in 2026'
  );
  assert.equal(
    isProjectActiveInYear({startDate: '2025-01-01', endDate: '2025-12-31', status: 'Finished'}, 2026),
    false,
    'Project ending 2025-12-31 must NOT be active in 2026'
  );
  assert.equal(
    isProjectActiveInYear({startDate: '2026-01-01', endDate: '2026-06-30', status: 'Finished'}, 2026),
    true,
    'Project starting 2026-01-01 must be active in 2026'
  );
  assert.equal(
    isProjectActiveInYear({startDate: '2027-01-01', endDate: '2028-12-31', status: 'Planned'}, 2026),
    false,
    'Project starting 2027-01-01 must NOT be active in 2026'
  );

  // 3. Event classification, expiration, sorting, timezone fallback & conservative extraction
  const refNow = new Date('2026-11-20T12:00:00Z');
  const evtUpcomingFar: LabEvent = {
    id: 'e-far',
    title: 'Far Future Symposium',
    summary: 'Far future',
    description: 'Far future',
    category: 'Symposium',
    startDateTime: '2026-12-15T09:00:00+03:00',
    endDateTime: '2026-12-15T17:00:00+03:00',
    timezone: '',
    location: 'İBG',
    status: 'scheduled',
    publishedAt: '2026-11-01T09:00:00Z',
  };
  const evtOngoing: LabEvent = {
    id: 'e-now',
    title: 'Ongoing Workshop',
    summary: 'Ongoing',
    description: 'Ongoing',
    category: 'Workshop',
    startDateTime: '2026-11-20T08:00:00Z',
    endDateTime: '2026-11-20T18:00:00Z',
    timezone: 'Europe/Istanbul',
    location: 'İBG',
    status: 'scheduled',
    publishedAt: '2026-11-01T09:00:00Z',
  };
  const evtExpired: LabEvent = {
    id: 'e-past',
    title: 'Yesterday Seminar',
    summary: 'Past',
    description: 'Past',
    category: 'Lab Seminar',
    startDateTime: '2026-11-19T10:00:00Z',
    endDateTime: '2026-11-19T12:00:00Z',
    timezone: 'Europe/Istanbul',
    location: 'İBG',
    status: 'scheduled',
    publishedAt: '2026-11-01T09:00:00Z',
  };
  const evtAmbiguous: LabEvent = {
    id: 'e-ambig',
    title: 'Unverified Event',
    summary: 'Needs review',
    description: 'Needs review',
    category: 'Outreach',
    startDateTime: null,
    endDateTime: null,
    timezone: 'Europe/Istanbul',
    location: 'TBD',
    status: 'needs_review',
    publishedAt: '2026-11-19T09:00:00Z',
  };

  assert.equal(classifyEvent(evtOngoing, refNow), 'ONGOING');
  assert.equal(classifyEvent(evtUpcomingFar, refNow), 'UPCOMING');
  assert.equal(classifyEvent(evtExpired, refNow), 'PAST');
  assert.equal(classifyEvent(evtAmbiguous, refNow), 'NEEDS_REVIEW');

  const partitioned = partitionAndSortEvents([evtUpcomingFar, evtOngoing, evtExpired, evtAmbiguous], refNow);
  assert.equal(partitioned.upcomingOrOngoing.length, 2);
  assert.equal(partitioned.upcomingOrOngoing[0].id, 'e-now', 'Ongoing/nearest event must sort first');
  assert.equal(partitioned.past[0].id, 'e-past', 'Expired event must automatically move to past archive');
  assert.equal(partitioned.needsReview[0].id, 'e-ambig', 'Undated/needs_review event must stay out of public Upcoming');

  const tzFormatted = formatEventDateTime(evtUpcomingFar.startDateTime, evtUpcomingFar.timezone);
  assert.ok(tzFormatted.includes('2026'), 'Default Europe/Istanbul timezone formatting must succeed');

  const extractedFuture = extractEventCandidateFromText(
    'Join us for the upcoming CLARISURGE Optical Imaging Symposium on December 10, 2026 at İBG.',
    'https://www.linkedin.com/feed/update/urn:li:activity:999/'
  );
  assert.ok(extractedFuture, 'Explicit future event announcement should create review candidate');
  assert.equal(extractedFuture?.status, 'needs_review', 'Extracted event must ALWAYS require admin verification');

  const extractedAmbiguous = extractEventCandidateFromText(
    'We hosted a great seminar last week and look forward to future workshops.',
    'https://www.linkedin.com/feed/update/urn:li:activity:998/'
  );
  if (extractedAmbiguous) {
    assert.equal(extractedAmbiguous.status, 'needs_review');
  }

  // 4. YouTube publication date formatting, deduplication, and pinned documentary preservation
  assert.equal(
    formatYouTubePublishedDate('2025-11-09T04:01:05-08:00'),
    '09 November 2025',
    'YouTube ISO 8601 date must format accurately as 09 November 2025'
  );
  assert.equal(
    formatYouTubePublishedDate(null),
    'Publication date unavailable',
    'Missing YouTube publishedAt must return explicit unavailable message, never current date'
  );
  assert.equal(
    formatYouTubePublishedDate('not-a-date'),
    'Publication date unavailable',
    'Invalid YouTube publishedAt must return explicit unavailable message'
  );

  const duplicateVideo: YouTubeVideo = {
    ...BASE_YOUTUBE_VIDEOS[0],
    summary: 'Short duplicate summary',
  };
  const dedupedVideos = deduplicateYouTubeVideos(
    [...BASE_YOUTUBE_VIDEOS, duplicateVideo],
    DEFAULT_FEATURED_VIDEO_ID
  );
  assert.equal(
    dedupedVideos.length,
    BASE_YOUTUBE_VIDEOS.length,
    'YouTube deduplication must prevent duplicate video entries by ID'
  );
  assert.equal(
    dedupedVideos[0].id,
    'YTMEY64K1UQ',
    'Main Featured Documentary (YTMEY64K1UQ) must stay pinned first even when o35oZ4CJJmY (2026) is newer'
  );

  // 5. ORCID verification & collision guard (live checks against public ORCID v3.0 API)
  const invalidCheck = await verifyOrcidIdLive('0000-0002-4397-4011', 'Wrong Person Name');
  assert.equal(invalidCheck.valid, false, 'ORCID verification must reject mismatched researcher names');

  const validMuge = await verifyOrcidIdLive('0009-0007-9282-1082', 'Müge Topcu');
  assert.equal(validMuge.valid, true, 'Verified ORCID for Müge Topcu must pass live check');

  const cemCandidates = await searchOrcidCandidatesStrict('Cem Eren');
  assert.equal(
    cemCandidates.some((c) => c.autoVerifiable),
    false,
    'Common/duplicate name without matching affiliation must NEVER be marked autoVerifiable'
  );

  // 6. Missing credentials API failure handling + YouTube metadata sync
  const state = await getCmsState();
  const [liResult, igResult, ytUpdatedCount] = await Promise.all([
    syncLinkedInSource(state),
    syncInstagramSource(state),
    syncYouTubeMetadata(state),
  ]);
  assert.equal(typeof liResult.officialConnected, 'boolean');
  assert.equal(typeof igResult.officialConnected, 'boolean');
  assert.ok(ytUpdatedCount >= 1, 'YouTube live public metadata sync should verify curated records');
  assert.equal(state.featuredVideoId, 'YTMEY64K1UQ');
  assert.equal(state.youtubeVideos[0].id, 'YTMEY64K1UQ', 'Pinned documentary must stay pinned after YouTube sync');
  if (!process.env.LINKEDIN_ACCESS_TOKEN) {
    const liStatus = state.syncStatuses.find((s) => s.source === 'linkedin-api');
    assert.equal(liStatus?.state, 'not-connected');
    assert.equal(liStatus?.reasonCode, 'credentials_missing');
  }
  if (!process.env.INSTAGRAM_ACCESS_TOKEN || !process.env.INSTAGRAM_USER_ID) {
    const igStatus = state.syncStatuses.find((s) => s.source === 'instagram-api');
    assert.equal(igStatus?.state, 'not-connected');
    assert.equal(igStatus?.reasonCode, 'credentials_missing');
  }
  assert.ok(state.newsItems.length >= 10, 'Existing curated/synced posts must remain preserved');

  console.log('ALL QA TESTS PASSED.');
}

runTests().catch((err) => {
  console.error('QA TEST FAILURE:', err);
  process.exit(1);
});
