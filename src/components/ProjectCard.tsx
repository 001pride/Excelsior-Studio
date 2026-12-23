import { Link } from 'react-router-dom';
import type { Project } from '../data/projects';
import ProjectPreview from './ProjectPreview';

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative">
      <ProjectPreview kind={project.preview} label={`Interface concept: ${project.title}`} />
      <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate">
        {project.isDemo && <span className="rounded bg-gold px-2 py-0.5 font-semibold text-ink">Demonstration project</span>}
        {project.business}
      </p>
      <h3 className="mt-2 text-2xl font-bold">
        <Link to={`/portfolio/${project.slug}`} className="after:absolute after:inset-0 group-hover:text-cobalt">{project.title}</Link>
      </h3>
      <p className="mt-2 text-slate">{project.overview}</p>
    </article>
  );
}
