import { type CaseStudyMetadata, type MDXPost } from '@/lib/blog';

// Where the work in the case studies happened, newest first, then my own projects.
// The lists follow this order.

export const COMPANIES = [
  {
    name: 'Pintu',
    period: '2023–now',
    about: 'A crypto app. I was in charge of Futures.',
  },
  {
    name: 'Ruangguru',
    period: '2021–2023',
    about: 'Online learning. I worked on the frontend its products share.',
  },
  {
    name: 'ReCharge',
    period: '2020–2021',
    about: 'Power bank rental. I led the move to Flutter.',
  },
  {
    name: 'Bahaso',
    period: '2019',
    about: 'A language learning app. I built its lessons.',
  },
  {
    name: 'Personal projects',
    period: '2018–now',
    about: 'Apps I build on my own.',
  },
];

const getCompany = (name: string) => COMPANIES.find((company) => company.name === name);

export const getPeriod = (name: string) => getCompany(name)?.period;

/**
 * Case studies under their company, the ones with a later period of their own first. A company
 * missing from the list comes after the others.
 */
export function groupByCompany(studies: MDXPost<CaseStudyMetadata>[]) {
  const names = new Set([
    ...COMPANIES.map((company) => company.name),
    ...studies.map((study) => study.metadata.company),
  ]);

  return [...names]
    .map((name) => ({
      name,
      period: getPeriod(name),
      about: getCompany(name)?.about,
      items: studies
        .filter((study) => study.metadata.company === name)
        .toSorted((a, b) => (b.metadata.period ?? '').localeCompare(a.metadata.period ?? '')),
    }))
    .filter((group) => group.items.length > 0);
}
