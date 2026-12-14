import {Publication} from '../types/content';

export function formatApaCitation(pub: Publication): string {
  const yearLabel = pub.year > 0 ? String(pub.year) : 'n.d.';
  if (pub.type === 'Patent') {
    const idPart = pub.doi ? ` (${pub.doi})` : '';
    return `${pub.authors} (${yearLabel}). ${pub.title}${idPart}. ${pub.venue}. ${pub.url}`;
  }
  const suffix = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
  return `${pub.authors} (${yearLabel}). ${pub.title}. ${pub.venue}. ${suffix}`;
}

export function formatBibtexCitation(pub: Publication): string {
  const firstAuthorLast = pub.authors.split(',')[0].trim().split(' ').pop()?.toLowerCase() ?? 'tozburun';
  const yearVal = pub.year > 0 ? pub.year : 'nd';
  const citeKey = `${firstAuthorLast.replace(/[^a-z0-9]/g, '')}${yearVal}${pub.id.replace(/[^a-zA-Z0-9]/g, '')}`;

  if (pub.type === 'Patent') {
    const howPublished = pub.doi ? `${pub.venue} (${pub.doi})` : pub.venue;
    return `@misc{${citeKey},
  title = {${pub.title}},
  author = {${pub.authors}},
  howpublished = {${howPublished}},
  year = {${yearVal}},
  url = {${pub.url}}
}`;
  }

  const entryType =
    pub.type === 'Conference Paper'
      ? 'inproceedings'
      : pub.type === 'Thesis & Preprint'
        ? 'misc'
        : 'article';
  const venueField = pub.type === 'Conference Paper' ? 'booktitle' : pub.type === 'Thesis & Preprint' ? 'howpublished' : 'journal';
  const doiLine = pub.doi ? `\n  doi = {${pub.doi}},` : '';

  return `@${entryType}{${citeKey},
  title = {${pub.title}},
  author = {${pub.authors}},
  ${venueField} = {${pub.venue}},
  year = {${yearVal}},${doiLine}
  url = {${pub.url}}
}`;
}

