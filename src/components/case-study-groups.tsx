import { Row } from '@/components/list';
import { type CaseStudyMetadata, type MDXPost } from '@/lib/blog';
import { groupByCompany } from '@/lib/companies';

type CaseStudyGroupsProps = {
  studies: MDXPost<CaseStudyMetadata>[];
  heading: 'h2' | 'h3'; // One level below the title above the list
};

/** Case studies under the company they belong to, with the years spent there. */
export function CaseStudyGroups({ studies, heading: Heading }: CaseStudyGroupsProps) {
  return (
    <div className="space-y-8">
      {groupByCompany(studies).map(({ name, period, items }) => (
        <section key={name}>
          <div className="mb-1 flex justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400">
            <Heading>{name}</Heading>
            <div className="tabular-nums">{period}</div>
          </div>
          <ul>
            {items.map((study) => (
              <Row
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                title={study.metadata.title}
                meta={study.metadata.role}
                isNew={study.metadata.new === 'true'}
                stacked
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
