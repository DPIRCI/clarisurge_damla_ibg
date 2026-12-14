import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ExternalLink, Mail, X} from 'lucide-react';
import {people as initialPeople} from '../data/people';
import {Person} from '../types/content';
import {LinkedInIcon, OrcidIcon} from '../components/layout/SocialIcons';
import {MemberAvatar} from '../components/people/MemberAvatar';
import {
  localizeGroupName,
  localizePerson,
  useLanguage,
} from '../context/LanguageContext';

const PersonProfileLinks: React.FC<{person: Person}> = ({person}) => {
  if (!person.orcid && !person.linkedinUrl) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-mono">
      {person.orcid && person.orcidStatus === 'verified' && (
        <a
          href={`https://orcid.org/${person.orcid}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#0889A6] hover:text-[#080F3D]"
        >
          <OrcidIcon className="h-3.5 w-3.5" />
          <span>ORCID</span>
        </a>
      )}
      {person.linkedinUrl && (
        <a
          href={person.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#52607A] hover:text-[#0889A6]"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span>LinkedIn Profile</span>
        </a>
      )}
    </div>
  );
};

export const PeoplePage: React.FC = () => {
  const [members, setMembers] = useState<Person[]>(initialPeople);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const {lang, t} = useLanguage();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/team')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {members?: Person[]} | null) => {
        if (!cancelled && data?.members && data.members.length > 0) {
          setMembers(
            data.members.map((member) => {
              const localMember = initialPeople.find((local) => local.id === member.id);
              return {
                ...member,
                ...(localMember?.imageUrl ? {imageUrl: localMember.imageUrl} : {}),
                ...(localMember?.linkedinUrl ? {linkedinUrl: localMember.linkedinUrl} : {}),
              };
            })
          );
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const localizedMembers = members.map((m) => localizePerson(m, lang));
  const pi = localizedMembers.find((p) => p.group === 'Principal Investigator');
  const faculty = localizedMembers.filter((p) => p.group === 'Faculty & Senior Researchers');
  const graduates = localizedMembers.filter((p) => p.group === 'Graduate Researchers');
  const undergraduates = localizedMembers.filter((p) => p.group === 'Undergraduate Researchers');
  const shouldShowFocus = (person: Person) => !['damla-pirci', 'cem-eren'].includes(person.id);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-14">
      <header className="space-y-4 pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
          {t(
            'Research Community · İBG & Dokuz Eylül University',
            'Araştırma Topluluğu · İBG & Dokuz Eylül Üniversitesi'
          )}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand pb-1">
          {t('People', 'Ekip')}
        </h1>
        <p className="text-base sm:text-lg text-[#52607A] leading-relaxed max-w-3xl">
          {t(
            'Tozburun Lab brings together faculty investigators and graduate researchers advancing experimental biophotonics, non-thermal electroporation, and computational imaging. Team records synchronize with official CLARISURGE ERC Project LinkedIn announcements.',
            'Tozburun Lab; deneysel biyofotonik, termal olmayan elektroporasyon ve hesaplamalı görüntüleme alanlarında çalışan öğretim üyeleri ile lisansüstü ve lisans araştırmacılarını bir araya getirmektedir. Ekip kayıtları resmî CLARISURGE ERC Projesi duyurularıyla uyumlu tutulmaktadır.'
          )}
        </p>
        <div className="divider-spectrum pt-0" aria-hidden="true" />
      </header>

      {/* Principal Investigator */}
      {pi && (
        <section aria-labelledby="pi-heading" className="space-y-6">
          <h2 id="pi-heading" className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
            {localizeGroupName('Principal Investigator', lang)}
          </h2>

          <div className="surface-featured-light rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 flex flex-col sm:flex-row gap-6 items-start">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <MemberAvatar
                  name={pi.name}
                  imageUrl={pi.imageUrl}
                  size="lg"
                  className="w-36 sm:w-44"
                />
                <PersonProfileLinks person={pi} />
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                    {pi.name}
                  </h3>
                  <p className="text-sm font-medium text-[#5B35D5]">{pi.role}</p>
                </div>

                <p className="text-sm sm:text-base text-[#16234F] leading-relaxed">{pi.bio}</p>

                <div className="pt-2 flex flex-wrap items-center gap-5 text-xs font-mono">
                  {pi.email && (
                    <a
                      href={`mailto:${pi.email}`}
                      className="inline-flex items-center gap-1.5 text-[#080F3D] hover:text-[#0889A6]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{pi.email}</span>
                    </a>
                  )}
                  {pi.orcid && (
                    <a
                      href={`https://orcid.org/${pi.orcid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0889A6] hover:text-[#080F3D]"
                    >
                      <OrcidIcon className="h-3.5 w-3.5" />
                      <span>ORCID {pi.orcid}</span>
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  )}
                  {pi.googleScholarUrl && (
                    <a
                      href={pi.googleScholarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#0889A6] hover:text-[#080F3D]"
                    >
                      <span>Google Scholar</span>
                      <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[#DDE4EF] lg:pl-8">
              {pi.education && (
                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                    {t('Academic Background', 'Akademik Geçmiş')}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#16234F]">
                    {pi.education.map((edu) => (
                      <li key={edu} className="leading-snug">
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {pi.awards && (
                <div className="space-y-2">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                    {t('Selected Honors & Fellowships', 'Seçili Ödüller ve Burslar')}
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#16234F]">
                    {pi.awards.map((award) => (
                      <li key={award} className="flex items-start gap-2 leading-snug">
                        <span className="font-mono text-[#0889A6]">—</span>
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Faculty & Senior Researchers */}
      {faculty.length > 0 && (
        <section aria-labelledby="faculty-heading" className="space-y-6">
          <div className="space-y-1">
            <h2 id="faculty-heading" className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
              {localizeGroupName('Faculty & Senior Researchers', lang)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faculty.map((person) => (
              <article
                key={person.id}
                className="surface-editorial-interactive rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <MemberAvatar
                      name={person.name}
                      imageUrl={person.imageUrl}
                      size="md"
                      className="w-32 sm:w-36"
                    />
                    <PersonProfileLinks person={person} />
                  </div>
                  <div className="space-y-3 min-w-0">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl font-bold text-[#080F3D]">{person.name}</h3>
                      <p className="text-sm font-medium text-[#16234F]">{person.role}</p>
                    </div>
                    <p className="text-sm text-[#52607A] leading-relaxed">{person.bio}</p>
                    {shouldShowFocus(person) && <div className="pt-1 text-xs text-[#52607A]">
                      <span className="font-mono text-[11px] text-[#080F3D]">{t('Focus:', 'Odak:')} </span>
                      <span>{person.researchInterests.join(' · ')}</span>
                    </div>}
                  </div>
                </div>

                <div className="hidden">
                  <div className="hidden">
                    {person.orcid && person.orcidStatus === 'verified' ? (
                      <a
                        href={`https://orcid.org/${person.orcid}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0889A6] hover:text-[#080F3D]"
                      >
                        <OrcidIcon className="h-3.5 w-3.5" />
                        <span>ORCID {person.orcid}</span>
                      </a>
                    ) : person.orcidStatus === 'needs-verification' ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#52607A]">
                        <OrcidIcon className="h-3.5 w-3.5 opacity-60" />
                        <span>{t('ORCID verification pending', 'ORCID doğrulaması bekleniyor')}</span>
                      </span>
                    ) : null}
                    {person.linkedinUrl && (
                      <a
                        href={person.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#52607A] hover:text-[#0889A6]"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" />
                        <span>{t('LinkedIn Profile', 'LinkedIn Profili')}</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Graduate Researchers */}
      <section aria-labelledby="graduates-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="graduates-heading" className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
            {localizeGroupName('Graduate Researchers', lang)}
          </h2>
          <p className="text-sm text-[#52607A]">
            {t(
              'Ph.D. candidates, doctoral researchers, and M.Sc. students contributing to biophotonics, computational modeling, AI image analysis, prototyping, and biological validation.',
              'Biyofotonik, hesaplamalı modelleme, yapay zekâ destekli görüntü analizi, prototipleme ve biyolojik doğrulama çalışmalarına katkı sağlayan doktora ve yüksek lisans araştırmacıları.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {graduates.map((person) => (
            <article
              key={person.id}
              className="surface-editorial-interactive rounded-xl p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <MemberAvatar
                    name={person.name}
                    imageUrl={person.imageUrl}
                    size="md"
                    className="w-32 sm:w-36"
                  />
                  <PersonProfileLinks person={person} />
                </div>
                <div className="space-y-3 min-w-0">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-semibold text-[#080F3D]">
                      {person.name}
                    </h3>
                    <p className="text-xs font-medium text-[#16234F]">{person.role}</p>
                  </div>

                  <p className="text-sm text-[#52607A] leading-relaxed">{person.bio}</p>

                  {shouldShowFocus(person) && <div className="pt-1 text-xs text-[#52607A]">
                    <span className="font-mono text-[11px] text-[#080F3D]">{t('Focus:', 'Odak:')} </span>
                    <span>{person.researchInterests.join(' · ')}</span>
                  </div>}
                </div>
              </div>

              <div className="hidden">
                <div className="hidden">
                  {person.orcid && person.orcidStatus === 'verified' ? (
                    <a
                      href={`https://orcid.org/${person.orcid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0889A6] hover:text-[#080F3D]"
                    >
                      <OrcidIcon className="h-3.5 w-3.5" />
                      <span>ORCID {person.orcid}</span>
                    </a>
                  ) : person.orcidStatus === 'needs-verification' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#52607A]">
                      <OrcidIcon className="h-3.5 w-3.5 opacity-60" />
                      <span>{t('ORCID verification pending', 'ORCID doğrulaması bekleniyor')}</span>
                    </span>
                  ) : null}
                  {person.linkedinUrl && (
                    <a
                      href={person.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#52607A] hover:text-[#0889A6]"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      <span>{t('LinkedIn Profile', 'LinkedIn Profili')}</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Undergraduate Researchers */}
      <section aria-labelledby="undergraduates-heading" className="space-y-6">
        <div className="space-y-1">
          <h2 id="undergraduates-heading" className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
            {localizeGroupName('Undergraduate Researchers', lang)}
          </h2>
          <p className="text-sm text-[#4B556B]">
            {t(
              'B.Sc. research trainees and student collaborators supporting experimental biophotonics, medical device prototyping, and computational modeling.',
              'Deneysel biyofotonik, tıbbi cihaz prototipleme ve hesaplamalı modelleme çalışmalarını destekleyen lisans araştırmacıları ve stajyer öğrenciler.'
            )}
          </p>
        </div>

        {undergraduates.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {undergraduates.map((person) => (
              <article
                key={person.id}
                className="surface-editorial-interactive rounded-2xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <MemberAvatar
                      name={person.name}
                      imageUrl={person.imageUrl}
                      size="md"
                      className="w-28 sm:w-32"
                    />
                    <PersonProfileLinks person={person} />
                  </div>
                  <div className="space-y-3 min-w-0">
                    <div className="space-y-1">
                      <h3 className="font-display text-lg font-semibold text-[#080F3D]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-medium text-[#16234F]">{person.role}</p>
                    </div>
                    <p className="text-sm text-[#4B556B] leading-relaxed">{person.bio}</p>
                    {shouldShowFocus(person) && <div className="pt-1 text-xs text-[#4B556B]">
                      <span className="font-mono text-[11px] text-[#080F3D]">{t('Focus:', 'Odak:')} </span>
                      <span>{person.researchInterests.join(' · ')}</span>
                    </div>}
                  </div>
                </div>

                <div className="hidden">
                  {person.linkedinUrl && (
                    <a
                      href={person.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden"
                    >
                      <LinkedInIcon className="h-3.5 w-3.5" />
                      <span>{t('LinkedIn Profile', 'LinkedIn Profili')}</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="surface-editorial rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0889A6]">
                {t('Upcoming Cohort · Announcement Pending', 'Yaklaşan Dönem · Duyuru Bekleniyor')}
              </p>
              <h3 className="font-display text-xl font-bold text-[#080F3D]">
                {t('Undergraduate Researchers To Be Announced Soon', 'Lisans Araştırmacıları Yakında Duyurulacaktır')}
              </h3>
              <p className="text-sm text-[#52607A] leading-relaxed">
                {t(
                  'Undergraduate researchers joining Tozburun Lab and the CLARISURGE ERC project will be announced here shortly. Profiles and project assignments will synchronize automatically once published on official laboratory and CLARISURGE channels.',
                  'Tozburun Lab ve CLARISURGE ERC projesine katılan lisans araştırmacıları yakında burada duyurulacaktır.'
                )}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#F6F8FC] border border-[#DDE4EF] text-[#080F3D] text-sm font-medium rounded-md hover:border-[#080F3D] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('Undergraduate Inquiries', 'Lisans Başvuruları')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </section>

      {/* Member Record Modal */}
      {selectedPerson && (
        <div
          className="fixed inset-0 z-50 bg-[#080F3D]/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="person-modal-title"
        >
          <div className="bg-white border border-[#DDE4EF] rounded-lg max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-lg">
            <div className="flex items-start justify-between gap-4 border-b border-[#DDE4EF] pb-4">
              <div className="flex items-start gap-4">
                <MemberAvatar
                  name={selectedPerson.name}
                  imageUrl={selectedPerson.imageUrl}
                  size="sm"
                  className="w-20 sm:w-24 shrink-0"
                />
                <div>
                  <p className="font-mono text-xs text-[#0889A6]">
                    {localizeGroupName(selectedPerson.group, lang)}
                  </p>
                  <h3 id="person-modal-title" className="font-display text-2xl font-bold text-[#080F3D] mt-1">
                    {selectedPerson.name}
                  </h3>
                  <p className="text-sm text-[#52607A] mt-0.5">{selectedPerson.role}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPerson(null)}
                className="h-9 w-9 inline-flex items-center justify-center rounded border border-[#DDE4EF] text-[#52607A] hover:text-[#080F3D] shrink-0"
                aria-label={t('Close profile dialog', 'Profil penceresini kapat')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                  {t('Research Profile', 'Araştırma Profili')}
                </p>
                <p className="text-[#52607A] leading-relaxed mt-1">{selectedPerson.bio}</p>
              </div>
              {selectedPerson.education && selectedPerson.education.length > 0 && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                    {t('Academic Background', 'Akademik Geçmiş')}
                  </p>
                  <ul className="space-y-1 text-[#16234F] mt-1">
                    {selectedPerson.education.map((edu) => (
                      <li key={edu} className="leading-snug">
                        {edu}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {shouldShowFocus(selectedPerson) && <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                  {t('Focus Areas', 'Çalışma Alanları')}
                </p>
                <p className="text-[#16234F] mt-1">{selectedPerson.researchInterests.join(' · ')}</p>
              </div>}
              {selectedPerson.verifiedRecordNote && (
                <div className="pt-3 border-t border-[#DDE4EF] font-mono text-xs text-[#0889A6]">
                  {selectedPerson.verifiedRecordNote}
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-wrap justify-end gap-3">
              {selectedPerson.orcid && selectedPerson.orcidStatus === 'verified' && (
                <a
                  href={`https://orcid.org/${selectedPerson.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#DDE4EF] text-[#080F3D] rounded-md hover:border-[#080F3D]"
                >
                  <OrcidIcon className="h-3.5 w-3.5 text-[#0889A6]" />
                  <span>ORCID {selectedPerson.orcid}</span>
                </a>
              )}
              {selectedPerson.linkedinUrl && (
                <a
                  href={selectedPerson.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-[#DDE4EF] text-[#080F3D] rounded-md hover:border-[#080F3D]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5 text-[#0889A6]" />
                  <span>CLARISURGE LinkedIn</span>
                </a>
              )}
              <Link
                to="/publications"
                className="px-4 py-2 text-xs font-semibold bg-[#080F3D] text-white rounded-md hover:bg-[#16234F]"
              >
                {t('View Lab Publications', 'Lab Yayınlarını Görüntüle')}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
