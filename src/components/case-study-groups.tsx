import { CompanyLogo } from '@/components/company-logo';
import { Row } from '@/components/list';
import { type CaseStudyMetadata, type MDXPost } from '@/lib/blog';
import { groupByCompany } from '@/lib/companies';

/** Case studies under the logo of the company they belong to, with the years spent there. */
export function CaseStudyGroups({ studies }: { studies: MDXPost<CaseStudyMetadata>[] }) {
  return (
    <div className="space-y-10">
      {groupByCompany(studies).map(({ name, period, items }) => (
        <section key={name}>
          <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
            {/* The same box for every company, so that the names line up */}
            <span className="size-12 shrink-0">
              <CompanyLogo name={name} className="size-full" />
            </span>
            <h2>{name}</h2>
            <span className="ml-auto tabular-nums">{period}</span>
          </div>
          {/* Indented to the company's name */}
          <ul className="pl-16">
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
