import { CompanyLogo } from '@/components/company-logo';
import { Row } from '@/components/list';
import { type CaseStudyMetadata, type MDXPost } from '@/lib/blog';
import { groupByCompany } from '@/lib/companies';

type CaseStudyGroupsProps = {
  studies: MDXPost<CaseStudyMetadata>[];
  heading: 'h2' | 'h3'; // One level below the title above the list
  showRole?: boolean;
};

/** Case studies under the logo of the company they belong to, with the years spent there. */
export function CaseStudyGroups({ studies, heading: Heading, showRole }: CaseStudyGroupsProps) {
  return (
    <div className="space-y-10">
      {groupByCompany(studies).map(({ name, period, items }) => (
        <section key={name}>
          <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
            {/* The same box for every company, so that the names line up */}
            <span className="h-8 w-10 shrink-0">
              <CompanyLogo name={name} className="size-full" />
            </span>
            <Heading>{name}</Heading>
            <span className="ml-auto tabular-nums">{period}</span>
          </div>
          {/* Indented to the company's name */}
          <ul className="pl-14">
            {items.map((study) => (
              <Row
                key={study.slug}
                href={`/case-studies/${study.slug}`}
                title={study.metadata.title}
                meta={showRole ? study.metadata.role : undefined}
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
