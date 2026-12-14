import React, {useCallback, useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {CheckCircle2, KeyRound, Plus, RefreshCw, Search, ShieldAlert} from 'lucide-react';
import {
  InstitutionalGrant,
  InstagramConfig,
  LabEvent,
  NewsItem,
  Person,
  Project,
  SyncSourceStatus,
  YouTubeVideo,
} from '../types/content';
import {formatEventDateTime, formatYouTubePublishedDate} from '../utils/dateSorting';
import {useLanguage} from '../context/LanguageContext';

interface OrcidCandidate {
  orcid: string;
  givenNames: string;
  familyName: string;
  affiliations: string[];
  matchesTargetInstitution: boolean;
  autoVerifiable: boolean;
  reason: string;
}

interface AdminOverview {
  lastFullSyncAt: string | null;
  featuredVideoId: string;
  youtubeVideos: YouTubeVideo[];
  syncStatuses: SyncSourceStatus[];
  instagramConfig: InstagramConfig;
  newsItems: NewsItem[];
  events: LabEvent[];
  people: Person[];
  projects: Project[];
  ibgGrants: InstitutionalGrant[];
}

export const AdminPage: React.FC = () => {
  const {t} = useLanguage();
  const [tokenInput, setTokenInput] = useState<string>('');
  const [activeToken, setActiveToken] = useState<string>('');
  const [sessionExpiresAt, setSessionExpiresAt] = useState<string | null>(null);
  const [adminConfiguredOnServer, setAdminConfiguredOnServer] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);

  // Manual URL Import form
  const [importUrl, setImportUrl] = useState('');
  const [importTitle, setImportTitle] = useState('');
  const [importSummary, setImportSummary] = useState('');
  const [importImageUrl, setImportImageUrl] = useState('');
  const [importCategory, setImportCategory] = useState<NewsItem['category']>('Lab News');

  // Instagram config form
  const [igHandle, setIgHandle] = useState('@clarisurge');
  const [igUrl, setIgUrl] = useState('https://www.instagram.com/clarisurge');
  const [igUserId, setIgUserId] = useState('');

  // Event editor form
  const [eventEditId, setEventEditId] = useState<string>('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventSummary, setEventSummary] = useState('');
  const [eventStart, setEventStart] = useState('');
  const [eventEnd, setEventEnd] = useState('');
  const [eventTz, setEventTz] = useState('Europe/Istanbul');
  const [eventLocation, setEventLocation] = useState('İBG, Balçova, İzmir');
  const [eventRegUrl, setEventRegUrl] = useState('');

  // ORCID search state
  const [orcidResults, setOrcidResults] = useState<Record<string, OrcidCandidate[]>>({});
  const [orcidInputs, setOrcidInputs] = useState<Record<string, string>>({});

  // Project creation form
  const [projTitle, setProjTitle] = useState('');
  const [projFunder, setProjFunder] = useState('');
  const [projStartDate, setProjStartDate] = useState('2026-01-01');
  const [projEndDate, setProjEndDate] = useState('2026-12-31');
  const [projSummary, setProjSummary] = useState('');
  const [projSource, setProjSource] = useState('');

  useEffect(() => {
    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {adminConfigured?: boolean} | null) => {
        if (data && typeof data.adminConfigured === 'boolean') {
          setAdminConfiguredOnServer(data.adminConfigured);
        }
      })
      .catch(() => {});
  }, []);

  const loadOverview = useCallback(async (tokenToUse: string) => {
    if (!tokenToUse) return;
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/overview', {
        headers: {Authorization: `Bearer ${tokenToUse}`},
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || `Authentication failed (HTTP ${res.status})`);
        setOverview(null);
        return;
      }
      setOverview(data as AdminOverview);
      setIgHandle(data.instagramConfig?.handle || '@clarisurge');
      setIgUrl(data.instagramConfig?.accountUrl || 'https://www.instagram.com/clarisurge');
      setIgUserId(data.instagramConfig?.igUserId || '');
    } catch {
      setAuthError('Unable to reach server admin API.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeToken) {
      loadOverview(activeToken);
    }
  }, [activeToken, loadOverview]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tokenInput.trim();
    if (!cleaned) return;
    setLoading(true);
    setAuthError(null);
    try {
      const res = await fetch('/api/admin/session', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({token: cleaned}),
      });
      const data = await res.json();
      if (!res.ok || !data.sessionToken) {
        setAuthError(data.error || `Authentication failed (HTTP ${res.status})`);
        setLoading(false);
        return;
      }
      setTokenInput('');
      setSessionExpiresAt(data.expiresAt || null);
      setActiveToken(data.sessionToken);
    } catch {
      setAuthError('Unable to reach server admin session endpoint.');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setActiveToken('');
    setTokenInput('');
    setSessionExpiresAt(null);
    setOverview(null);
    setAuthError(null);
  };

  const handleSyncNow = async () => {
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/sync', {
        method: 'POST',
        headers: {Authorization: `Bearer ${activeToken}`},
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Sync failed');
      setFeedback(`Sync completed (${data.newsCount} news records, ${data.eventsCount} events).`);
      await loadOverview(activeToken);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Sync failed.');
    } finally {
      setSyncing(false);
    }
  };

  const handleTestConnections = async () => {
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/test-connections', {
        method: 'POST',
        headers: {Authorization: `Bearer ${activeToken}`},
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Connection test failed');
      const liState = data.linkedin?.reasonCode || data.linkedin?.state || 'checked';
      const igState = data.instagram?.reasonCode || data.instagram?.state || 'checked';
      setFeedback(`Connection test completed — LinkedIn: ${liState}, Instagram: ${igState}.`);
      await loadOverview(activeToken);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Connection test failed.');
    } finally {
      setSyncing(false);
    }
  };

  const handleSetFeaturedVideo = async (videoId: string) => {
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/featured-video', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeToken}`,
        },
        body: JSON.stringify({videoId}),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to update featured video.');
      setFeedback(`Main Featured Documentary pinned to ${videoId} across Homepage and News.`);
      await loadOverview(activeToken);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Unable to set featured video.');
    }
  };

  const handleImportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/import-url', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${activeToken}`,
        },
        body: JSON.stringify({
          url: importUrl,
          title: importTitle,
          summary: importSummary,
          imageUrl: importImageUrl,
          category: importCategory,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Import failed');
      setFeedback(`Imported post: "${data.item.title}"`);
      setImportUrl('');
      setImportTitle('');
      setImportSummary('');
      setImportImageUrl('');
      await loadOverview(activeToken);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Import failed.');
    }
  };

  const handleSaveInstagramConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/instagram-config', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${activeToken}`,
      },
      body: JSON.stringify({handle: igHandle, accountUrl: igUrl, igUserId}),
    });
    if (res.ok) {
      setFeedback('Instagram account configuration saved.');
      await loadOverview(activeToken);
    }
  };

  const handleSaveEvent = async (e: React.FormEvent, overrideStatus?: LabEvent['status']) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/events', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${activeToken}`,
      },
      body: JSON.stringify({
        id: eventEditId || undefined,
        title: eventTitle,
        summary: eventSummary,
        startDateTime: eventStart ? new Date(eventStart).toISOString() : null,
        endDateTime: eventEnd ? new Date(eventEnd).toISOString() : eventStart ? new Date(eventStart).toISOString() : null,
        timezone: eventTz,
        location: eventLocation,
        registrationUrl: eventRegUrl || undefined,
        status: overrideStatus || (eventStart ? 'scheduled' : 'needs_review'),
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'Unable to save event.');
      return;
    }
    setFeedback(`Saved event "${data.event.title}" (${data.event.status}).`);
    setEventEditId('');
    setEventTitle('');
    setEventSummary('');
    setEventStart('');
    setEventEnd('');
    setEventRegUrl('');
    await loadOverview(activeToken);
  };

  const handleLoadEventForEdit = (ev: LabEvent) => {
    setEventEditId(ev.id);
    setEventTitle(ev.title);
    setEventSummary(ev.summary);
    setEventStart(ev.startDateTime ? ev.startDateTime.slice(0, 16) : '');
    setEventEnd(ev.endDateTime ? ev.endDateTime.slice(0, 16) : '');
    setEventTz(ev.timezone || 'Europe/Istanbul');
    setEventLocation(ev.location || 'İBG, Balçova, İzmir');
    setEventRegUrl(ev.registrationUrl || '');
  };

  const handleOrcidSearch = async (person: Person) => {
    setFeedback(null);
    const res = await fetch('/api/admin/orcid-search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${activeToken}`,
      },
      body: JSON.stringify({name: person.name}),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'ORCID search failed.');
      return;
    }
    setOrcidResults((prev) => ({...prev, [person.id]: data.candidates || []}));
  };

  const handleAssignOrcid = async (personId: string, orcidId: string, action: 'verify' | 'clear' = 'verify') => {
    setFeedback(null);
    const res = await fetch(`/api/admin/people/${personId}/orcid`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${activeToken}`,
      },
      body: JSON.stringify({orcid: orcidId, action}),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'ORCID update failed.');
      return;
    }
    setFeedback(
      action === 'clear'
        ? `Cleared ORCID link for ${data.person.name}.`
        : `Verified and saved ORCID ${data.person.orcid} for ${data.person.name}.`
    );
    await loadOverview(activeToken);
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const res = await fetch('/api/admin/projects', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${activeToken}`,
      },
      body: JSON.stringify({
        kind: 'project',
        title: projTitle,
        fundingLabel: projFunder,
        startDate: projStartDate,
        endDate: projEndDate,
        summary: projSummary,
        source: projSource || 'Admin Verified Entry',
        projectStatus: 'Ongoing',
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback(data.error || 'Unable to save project.');
      return;
    }
    setFeedback(`Saved 2026 project: "${data.project.title}"`);
    setProjTitle('');
    setProjFunder('');
    setProjSummary('');
    setProjSource('');
    await loadOverview(activeToken);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
      <header className="space-y-3 border-b border-[#E3E6F0] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
            {t(
              'Protected Content Repository & Sync Administration',
              'Korumalı İçerik Arşivi ve Senkronizasyon Yönetimi'
            )}
          </p>
          <div className="flex items-center gap-3">
            <Link to="/news" className="text-xs font-mono text-[#4B556B] hover:text-[#080F3D]">
              {t('Public News & Events →', 'Haberler ve Etkinlikler →')}
            </Link>
            {overview && (
              <button
                type="button"
                onClick={handleLogout}
                className="btn-secondary-luxury px-3 py-1.5 rounded-md text-xs font-mono"
              >
                {t('Lock Admin Session', 'Yönetici Oturumunu Kilitle')}
              </button>
            )}
          </div>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-gradient-brand">
          {t('Repository Administration', 'Arşiv Yönetimi')}
        </h1>
        <p className="text-sm text-[#4B556B] max-w-3xl">
          {t(
            'Authenticate with your server `ADMIN_ACCESS_TOKEN` (exchanged server-side for a 2-hour signed memory-only session) to monitor connectors, trigger syncs, import LinkedIn/Instagram URLs, verify events, and manage ORCID/2026 project records.',
            'Bağlayıcıları izlemek, senkronizasyon başlatmak, LinkedIn/Instagram URL’leri içe aktarmak, etkinlikleri doğrulamak ve ORCID/2026 proje kayıtlarını yönetmek için sunucu `ADMIN_ACCESS_TOKEN` anahtarınızla doğrulama yapın.'
          )}
          {sessionExpiresAt && (
            <span className="block font-mono text-xs text-[#5B35D5] mt-1">
              {t('Ephemeral session active until', 'Geçici oturum bitiş zamanı:')}{' '}
              {formatEventDateTime(sessionExpiresAt, 'Europe/Istanbul')}
            </span>
          )}
        </p>
      </header>

      {!overview ? (
        <section className="surface-featured-light rounded-2xl p-6 sm:p-8 max-w-xl space-y-5">
          <div className="flex items-center gap-2.5 text-[#080F3D]">
            <KeyRound className="h-5 w-5 text-[#5B35D5]" aria-hidden="true" />
            <h2 className="font-display text-xl font-bold">
              {t('Administrator Token Required', 'Yönetici Anahtarı Gerekli')}
            </h2>
          </div>

          {adminConfiguredOnServer === false && (
            <div className="surface-editorial rounded-xl p-4 text-xs text-[#C2410C] flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {t(
                  '`ADMIN_ACCESS_TOKEN` is not yet configured in the server environment. Set `ADMIN_ACCESS_TOKEN` in your server environment variables and restart to unlock protected editing routes.',
                  'Sunucu ortamında `ADMIN_ACCESS_TOKEN` henüz yapılandırılmamıştır. Korumalı düzenleme yollarını açmak için sunucu ortam değişkenlerinde `ADMIN_ACCESS_TOKEN` değerini tanımlayıp yeniden başlatın.'
                )}
              </span>
            </div>
          )}

          {authError && (
            <div className="surface-editorial rounded-xl p-4 text-xs text-[#C2410C]">{authError}</div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-token" className="block text-xs font-mono uppercase tracking-wider text-[#4B556B]">
                {t('Bearer Access Token', 'Bearer Erişim Anahtarı')}
              </label>
              <input
                id="admin-token"
                type="password"
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                placeholder={t('Enter ADMIN_ACCESS_TOKEN', 'ADMIN_ACCESS_TOKEN değerini girin')}
                required
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3E6F0] bg-white text-sm text-[#080F3D] focus:outline-none focus:border-[#5B35D5]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary-luxury px-5 py-2.5 text-sm font-semibold rounded-lg disabled:opacity-60"
            >
              {loading
                ? t('Verifying...', 'Doğrulanıyor...')
                : t('Unlock Repository Admin', 'Arşiv Yönetimini Aç')}
            </button>
          </form>
        </section>
      ) : (
        <div className="space-y-10">
          {feedback && (
            <div className="surface-featured-light rounded-xl px-5 py-3.5 flex items-center justify-between gap-4 text-sm text-[#080F3D]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#5B35D5] shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
              <button
                type="button"
                onClick={() => setFeedback(null)}
                className="text-xs font-mono text-[#4B556B] hover:text-[#080F3D]"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 1. Sync Statuses & Manual Sync Trigger */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#080F3D]">
                  Connected Data Sources &amp; 6-Hour Sync Scheduler
                </h2>
                <p className="font-mono text-xs text-[#4B556B]">
                  Last full sync: {overview.lastFullSyncAt ? formatEventDateTime(overview.lastFullSyncAt, 'Europe/Istanbul') : 'Pending initial run'}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleTestConnections}
                  disabled={syncing}
                  className="btn-secondary-luxury inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg disabled:opacity-60"
                >
                  <span>Test Provider Connections</span>
                </button>
                <button
                  type="button"
                  onClick={handleSyncNow}
                  disabled={syncing}
                  className="btn-primary-luxury inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${syncing ? 'animate-spin' : ''}`} aria-hidden="true" />
                  <span>{syncing ? 'Synchronizing...' : 'Run Manual Sync Now'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {overview.syncStatuses.map((status) => (
                <div key={status.source} className="surface-editorial rounded-xl p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-[#080F3D]">
                      {status.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        status.state === 'connected' || status.state === 'public-api'
                          ? 'text-[#5B35D5]'
                          : status.state === 'error'
                            ? 'text-[#C2410C]'
                            : 'text-[#4B556B]'
                      }`}
                    >
                      {status.state}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B556B] leading-relaxed">{status.message}</p>
                  <p className="font-mono text-[11px] text-[#16234F] tabular-nums">
                    Records: {status.itemCount}
                    {status.reasonCode && ` · Reason: ${status.reasonCode}`}
                    {status.lastSuccessAt && ` · Verified: ${formatEventDateTime(status.lastSuccessAt, 'Europe/Istanbul')}`}
                  </p>
                </div>
              ))}
            </div>

            {/* Pinned Main Featured Documentary Configuration */}
            <div className="surface-editorial rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#080F3D]">
                  Main Featured Documentary (Homepage &amp; News)
                </h3>
                <p className="text-xs text-[#4B556B]">
                  Pinned video ID remains primary regardless of newer uploads. Default: `YTMEY64K1UQ` (Yurda Dönüş 6. Bölüm).
                </p>
              </div>
              <select
                value={overview.featuredVideoId || 'YTMEY64K1UQ'}
                onChange={(e) => handleSetFeaturedVideo(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-xs font-mono text-[#080F3D] max-w-sm"
              >
                {(overview.youtubeVideos ?? []).map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.id} — {v.title} ({formatYouTubePublishedDate(v.publishedAt)})
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* 2. Manual Post Import & Instagram Handle Config */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <section className="lg:col-span-7 surface-glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#080F3D]">
                Manual LinkedIn / Instagram Post URL Import
              </h2>
              <form onSubmit={handleImportSubmit} className="space-y-3">
                <input
                  type="url"
                  required
                  value={importUrl}
                  onChange={(e) => setImportUrl(e.target.value)}
                  placeholder="https://www.linkedin.com/feed/update/... or https://www.instagram.com/p/..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={importTitle}
                    onChange={(e) => setImportTitle(e.target.value)}
                    placeholder="Post title (recommended if auth wall blocks fetch)"
                    className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                  />
                  <select
                    value={importCategory}
                    onChange={(e) => setImportCategory(e.target.value as NewsItem['category'])}
                    className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                  >
                    <option value="Lab News">Lab News</option>
                    <option value="Publication Update">Publication Update</option>
                    <option value="Grant Milestone">Grant Milestone</option>
                    <option value="Media Coverage">Media Coverage</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  value={importSummary}
                  onChange={(e) => setImportSummary(e.target.value)}
                  placeholder="Post caption / summary..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <input
                  type="url"
                  value={importImageUrl}
                  onChange={(e) => setImportImageUrl(e.target.value)}
                  placeholder="Optional verified image URL"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <button type="submit" className="btn-primary-luxury px-4 py-2 text-xs font-semibold rounded-lg">
                  Import Post to News Hub
                </button>
              </form>
            </section>

            <section className="lg:col-span-5 surface-glass rounded-2xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#080F3D]">
                Official Instagram Account Setup (@clarisurge)
              </h2>
              <form onSubmit={handleSaveInstagramConfig} className="space-y-3">
                <input
                  type="text"
                  value={igHandle}
                  onChange={(e) => setIgHandle(e.target.value)}
                  placeholder="@clarisurge"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <input
                  type="url"
                  value={igUrl}
                  onChange={(e) => setIgUrl(e.target.value)}
                  placeholder="https://www.instagram.com/clarisurge"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <input
                  type="text"
                  value={igUserId}
                  onChange={(e) => setIgUserId(e.target.value)}
                  placeholder="Meta Instagram Business/Creator User ID"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <p className="text-xs text-[#4B556B]">
                  Pair with server env `INSTAGRAM_ACCESS_TOKEN` to activate automated Instagram Graph API v21.0 sync.
                </p>
                <button type="submit" className="btn-secondary-luxury px-4 py-2 text-xs font-semibold rounded-lg">
                  Save Instagram Account Config
                </button>
              </form>
            </section>
          </div>

          {/* 3. Upcoming Events & Needs-Review Verification Queue */}
          <section className="surface-glass rounded-2xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E6F0] pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#080F3D]">
                  Upcoming Events &amp; Verification Queue
                </h2>
                <p className="text-xs text-[#4B556B]">
                  Items flagged `needs_review` remain hidden from the public Upcoming Events panel until an administrator verifies their exact date/time and schedules them.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-3">
                {overview.events.map((ev) => (
                  <div key={ev.id} className="surface-editorial rounded-xl p-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] text-[#5B35D5]">
                        {ev.status.toUpperCase()} · {ev.startDateTime ? formatEventDateTime(ev.startDateTime, ev.timezone) : 'Date missing / needs review'}
                      </p>
                      <h3 className="font-display text-sm font-semibold text-[#080F3D]">{ev.title}</h3>
                      <p className="text-xs text-[#4B556B]">{ev.location}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleLoadEventForEdit(ev)}
                      className="text-xs font-mono text-[#5B35D5] hover:text-[#080F3D] shrink-0"
                    >
                      Edit / Verify
                    </button>
                  </div>
                ))}
              </div>

              <form onSubmit={(e) => handleSaveEvent(e, 'scheduled')} className="lg:col-span-6 surface-editorial rounded-xl p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-[#080F3D]">
                  {eventEditId ? 'Verify & Update Selected Event' : 'Add Verified Upcoming Event'}
                </h3>
                <input
                  type="text"
                  required
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Event title"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[11px] text-[#4B556B] mb-1">Start (local ISO)</label>
                    <input
                      type="datetime-local"
                      value={eventStart}
                      onChange={(e) => setEventStart(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-[#4B556B] mb-1">End (local ISO)</label>
                    <input
                      type="datetime-local"
                      value={eventEnd}
                      onChange={(e) => setEventEnd(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={eventTz}
                    onChange={(e) => setEventTz(e.target.value)}
                    placeholder="Europe/Istanbul"
                    className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                  />
                  <input
                    type="text"
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="Location"
                    className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                  />
                </div>
                <input
                  type="url"
                  value={eventRegUrl}
                  onChange={(e) => setEventRegUrl(e.target.value)}
                  placeholder="Registration URL (optional)"
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <textarea
                  rows={2}
                  value={eventSummary}
                  onChange={(e) => setEventSummary(e.target.value)}
                  placeholder="Summary..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
                />
                <div className="flex flex-wrap gap-3">
                  <button type="submit" className="btn-primary-luxury px-4 py-2 text-xs font-semibold rounded-lg">
                    Approve &amp; Schedule Event
                  </button>
                  {eventEditId && (
                    <button
                      type="button"
                      onClick={(e) => handleSaveEvent(e, 'draft')}
                      className="btn-secondary-luxury px-4 py-2 text-xs font-semibold rounded-lg"
                    >
                      Save as Draft (Hide)
                    </button>
                  )}
                </div>
              </form>
            </div>
          </section>

          {/* 4. ORCID Researcher Lookup & Verification */}
          <section className="surface-glass rounded-2xl p-6 space-y-5">
            <div className="border-b border-[#E3E6F0] pb-4">
              <h2 className="font-display text-xl font-bold text-[#080F3D]">
                Researcher ORCID Registry Verification
              </h2>
              <p className="text-xs text-[#4B556B]">
                Live lookup against `pub.orcid.org/v3.0/`. Records with duplicate names or missing institutional affiliations are never auto-assigned.
              </p>
            </div>

            <div className="divide-y divide-[#E3E6F0]">
              {overview.people
                .filter((p) => !p.isOpenPosition)
                .map((person) => {
                  const candidates = orcidResults[person.id];
                  const manualVal = orcidInputs[person.id] ?? person.orcidCandidate ?? person.orcid ?? '';
                  return (
                    <div key={person.id} className="py-4 space-y-3">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div>
                          <p className="font-display text-sm font-semibold text-[#080F3D]">{person.name}</p>
                          <p className="font-mono text-xs text-[#4B556B]">
                            Status: <strong className="text-[#5B35D5]">{person.orcidStatus || 'unlinked'}</strong>
                            {person.orcid && ` · Active ORCID: ${person.orcid}`}
                            {!person.orcid && person.orcidCandidate && ` · Unverified candidate: ${person.orcidCandidate}`}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            type="text"
                            value={manualVal}
                            onChange={(e) =>
                              setOrcidInputs((prev) => ({...prev, [person.id]: e.target.value}))
                            }
                            placeholder="0000-0000-0000-0000"
                            className="px-3 py-1.5 rounded-md border border-[#E3E6F0] bg-white font-mono text-xs w-48"
                          />
                          <button
                            type="button"
                            onClick={() => handleAssignOrcid(person.id, manualVal, 'verify')}
                            className="btn-primary-luxury px-3 py-1.5 text-xs font-semibold rounded-md"
                          >
                            Verify &amp; Save
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOrcidSearch(person)}
                            className="btn-secondary-luxury inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono rounded-md"
                          >
                            <Search className="h-3 w-3" aria-hidden="true" />
                            <span>Lookup Candidates</span>
                          </button>
                          {person.orcid && (
                            <button
                              type="button"
                              onClick={() => handleAssignOrcid(person.id, '', 'clear')}
                              className="text-xs font-mono text-[#C2410C] hover:underline px-2"
                            >
                              Unlink
                            </button>
                          )}
                        </div>
                      </div>

                      {candidates && (
                        <div className="surface-editorial rounded-lg p-3 space-y-2 text-xs">
                          {candidates.length === 0 ? (
                            <p className="text-[#4B556B]">No public ORCID records matched this name.</p>
                          ) : (
                            candidates.map((c) => (
                              <div key={c.orcid} className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                  <span className="font-mono font-semibold text-[#080F3D]">{c.orcid}</span>{' '}
                                  <span>
                                    ({c.givenNames} {c.familyName}) — {c.affiliations.join(', ') || 'No public affiliation'} ·{' '}
                                    <em className="text-[#5B35D5]">{c.reason}</em>
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOrcidInputs((prev) => ({...prev, [person.id]: c.orcid}))
                                  }
                                  className="font-mono text-[#5B35D5] hover:underline"
                                >
                                  Select Candidate
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </section>

          {/* 5. Add Verified 2026 Research Project */}
          <section className="surface-glass rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#080F3D]">
              Add Verified 2026 Project Record
            </h2>
            <form onSubmit={handleSaveProject} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Project title"
                className="px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <input
                type="text"
                required
                value={projFunder}
                onChange={(e) => setProjFunder(e.target.value)}
                placeholder="Funding agency / program (e.g. TÜBİTAK 1001)"
                className="px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <input
                type="date"
                required
                value={projStartDate}
                onChange={(e) => setProjStartDate(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <input
                type="date"
                required
                value={projEndDate}
                onChange={(e) => setProjEndDate(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <input
                type="text"
                value={projSource}
                onChange={(e) => setProjSource(e.target.value)}
                placeholder="Official source reference (e.g. CORDIS / TÜBİTAK ARDEB)"
                className="md:col-span-2 px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <textarea
                rows={2}
                required
                value={projSummary}
                onChange={(e) => setProjSummary(e.target.value)}
                placeholder="Verified project summary..."
                className="md:col-span-2 px-3 py-2 rounded-lg border border-[#E3E6F0] bg-white text-sm"
              />
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="btn-primary-luxury inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-lg"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save 2026 Project</span>
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
};
