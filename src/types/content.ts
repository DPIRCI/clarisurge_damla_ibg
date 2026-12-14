export type PublicationType = 'Journal Article' | 'Conference Paper' | 'Review' | 'Patent' | 'Thesis & Preprint';

export interface ResearchArea {
  id: string;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  technicalOverview: string;
  opticalPrinciples: string[];
  keyMetrics: Array<{label: string; value: string; unit?: string}>;
  schematicType: 'oct' | 'holography' | 'endoscopy' | 'nerve' | 'computational';
  relatedProjectIds: string[];
  relatedPublicationIds: string[];
  usesAuthenticPhoto?: boolean;
}

export interface Publication {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PublicationType;
  doi: string;
  url: string;
  citations?: number;
  scholarUrl?: string;
  openAccess?: boolean;
  researchAreaId: string;
  projectId?: string;
  abstractNote?: string;
}

export type OrcidVerificationStatus = 'verified' | 'needs-verification' | 'unlinked';

export interface Person {
  id: string;
  slug: string;
  name: string;
  role: string;
  group:
    | 'Principal Investigator'
    | 'Faculty & Senior Researchers'
    | 'Graduate Researchers'
    | 'Undergraduate Researchers'
    | 'Open Positions';
  affiliation: string;
  researchInterests: string[];
  bio: string;
  education?: string[];
  awards?: string[];
  email?: string;
  orcid?: string;
  orcidStatus?: OrcidVerificationStatus;
  orcidCandidate?: string;
  googleScholarUrl?: string;
  linkedinUrl?: string;
  personalWebsite?: string;
  imageUrl?: string;
  isOpenPosition?: boolean;
  verifiedRecordNote?: string;
}

export interface ProjectMilestone {
  phase: string;
  title: string;
  description: string;
  status: 'Active' | 'Planned' | 'Completed';
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  fundingLabel: string;
  grantId?: string;
  grantAmount?: string;
  duration?: string;
  startDate?: string;
  endDate?: string;
  startYear?: number;
  endYear?: number;
  updatedAt?: string;
  projectStatus?: 'Ongoing' | 'Finished' | 'Planned';
  source?: string;
  hostInstitution: string;
  panel?: string;
  summary: string;
  motivation: string;
  objectives: string[];
  methodology: string[];
  externalLinks: Array<{label: string; url: string; kind: 'cordis' | 'instagram' | 'linkedin' | 'web'}>;
  milestones: ProjectMilestone[];
  relatedPublicationIds: string[];
  featured: boolean;
  isClariSurge?: boolean;
}

export interface InstitutionalGrant {
  id: string;
  funder: string;
  shortFunder: 'TÜBİTAK' | 'European Union' | 'TÜSEB';
  title: string;
  status: 'Ongoing' | 'Finished';
  startDate?: string;
  endDate?: string;
  startYear?: number;
  endYear?: number;
  updatedAt?: string;
  source?: string;
  grantId?: string;
}

export interface LabEvent {
  id: string;
  title: string;
  summary: string;
  description: string;
  category: 'Symposium' | 'Lab Seminar' | 'Conference' | 'Workshop' | 'Training' | 'Outreach';
  startDateTime: string | null;
  endDateTime: string | null;
  timezone: string;
  location: string;
  organizer?: string;
  registrationUrl?: string;
  sourcePostUrl?: string;
  relatedProjectId?: string;
  imageUrl?: string;
  extractedBy?: 'official-structured' | 'admin-verified' | 'ai-text-extraction';
  status: 'scheduled' | 'draft' | 'undated' | 'needs_review';
  publishedAt: string;
  isDemoRecord?: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  summary: string;
  category: 'Recruitment' | 'Grant' | 'Collaboration' | 'General';
  publishedAt: string;
  actionLabel?: string;
  actionRoute?: string;
  active: boolean;
}

export type SocialPlatform = 'linkedin' | 'instagram' | 'external' | 'manual';
export type SyncRecordStatus = 'verified-api' | 'manual-import' | 'public-snapshot' | 'editorial';

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  caption?: string;
  category: 'Lab News' | 'Publication Update' | 'Grant Milestone' | 'Media Coverage';
  publishedAt: string;
  updatedAt?: string;
  externalUrl?: string;
  internalRoute?: string;
  sourceLabel?: string;
  sourcePlatform?: SocialPlatform;
  sourcePostId?: string;
  sourceUrl?: string;
  authorName?: string;
  mediaType?: 'image' | 'video' | 'carousel' | 'none';
  mediaUrl?: string;
  thumbnailUrl?: string;
  imageUrl?: string;
  tags?: string[];
  relatedProjectId?: string;
  syncStatus?: SyncRecordStatus;
  lastSyncedAt?: string;
}

export type SyncReasonCode =
  | 'credentials_missing'
  | 'invalid_or_expired_token'
  | 'missing_permissions'
  | 'invalid_account_id'
  | 'api_unavailable'
  | 'connection_test_failed'
  | 'connected'
  | 'public_metadata_only';

export interface SyncSourceStatus {
  source:
    | 'linkedin-api'
    | 'instagram-api'
    | 'orcid-public'
    | 'cordis-api'
    | 'google-scholar'
    | 'youtube-oembed';
  label: string;
  state: 'connected' | 'not-connected' | 'public-api' | 'error';
  reasonCode?: SyncReasonCode;
  message: string;
  lastResult?: string | null;
  lastAttemptAt: string | null;
  lastSuccessAt: string | null;
  lastError?: string | null;
  itemCount: number;
}

export interface InstagramConfig {
  handle: string;
  accountUrl: string;
  igUserId?: string;
  connected: boolean;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  channel: string;
  category: 'Lab Research' | 'Academic Lecture' | 'Media & ERC' | 'Technical Visualization';
  publishedAt: string | null;
  uploadDate?: string | null;
  liveBroadcastAt?: string | null;
  isPremiere?: boolean;
  isFeatured?: boolean;
  year?: string;
  summary: string;
  url: string;
  embedUrl: string;
  thumbnailUrl: string;
  verified: boolean;
  metadataSource?: 'youtube-data-api-v3' | 'youtube-public-metadata' | 'verified-cache';
  lastVerifiedAt?: string;
}

export interface SiteSettings {
  labName: string;
  shortName: string;
  domain: string;
  taglineProvisional: string;
  heroIntro: string;
  piName: string;
  piTitle: string;
  institution: string;
  secondaryInstitution: string;
  addressLines: string[];
  addressLinesEnglish: string[];
  addressLinesTurkish: string[];
  mapUrl: string;
  mapEmbedUrl: string;
  emailPrimary: string;
  emailSecondary: string;
  emailApplication?: string;
  phone: string;
  orcidUrl: string;
  cordisClariSurgeUrl: string;
  instagramClariSurgeUrl: string;
  linkedinClariSurgeUrl: string;
  ibgProfileUrl: string;
  googleScholarUrl: string;
}
