import { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { CTASection, PageHeader } from '../components/ui';
import { categories, projects, type Category } from '../data/projects';

export default function Portfolio() {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const shown = projects.filter((p) => filter === 'All' || p.categories.includes(filter));
  return (
    <>
      <PageHeader title="Ideas Into Digital Experiences.">
        <p>These demonstration projects show how we would approach common business problems. They are not client work, and they claim no results.</p>
      </PageHeader>
      <section className="section">
        <div className="wrap">
          <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
            {(['All', ...categories] as const).map((c) => (
              <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
                className="rounded-full border border-ink/25 px-4 py-2 text-[0.95rem] font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{c}</button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">{shown.length} projects shown</p>
          <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => <ProjectCard key={p.slug} project={p} />)}
          </div>
        </div>
      </section>
      <CTASection title="Have a project in mind?" text="Tell us what your business needs and we will outline an approach." label="Start a Project" />
    </>
  );
}
