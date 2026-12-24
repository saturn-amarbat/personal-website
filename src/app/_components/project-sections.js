import { GameplayPreview } from "./gameplay-preview";
import { ChevronDown } from "lucide-react";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { ExternalLink } from "./external-link";

function ProjectLinks({ project }) {
  return (
    <>
      {project.publicLink && (
        <ExternalLink
          href={project.publicLink.href}
          label={`${project.title}: ${project.publicLink.label}`}
        >
          {project.publicLink.label}
        </ExternalLink>
      )}
      {project.repoUrl && (
        <ExternalLink
          href={project.repoUrl}
          label={`${project.title} GitHub repository`}
          secondary={Boolean(project.publicLink)}
        >
          GitHub
        </ExternalLink>
      )}
    </>
  );
}

function EngineeringProject({ project, featured }) {
  const technologies = (
    <ul className="tags" aria-label={`${project.title} technologies`}>
      {project.stack.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  );
  return (
    <article
      className={`project ${featured ? "tile" : "secondary-project"} ${project.id}`}
      data-reveal="block"
      aria-labelledby={project.id}
    >
      <div className="project-name">
        {project.id === "stagecraft" && (
          <div className="stagecraft-artwork media-viewport" aria-hidden="true">
            <div className="media-content" />
          </div>
        )}
        <p className="eyebrow">{project.category}</p>
        <h3 id={project.id}>{project.title}</h3>
        {featured && <p className="project-context">{project.context}</p>}
      </div>
      {project.preview && <GameplayPreview preview={project.preview} />}
      <div className="project-body">
        <p className="project-summary">{project.summary}</p>
        {featured && (
          <>
            <p className="contribution">{project.contribution}</p>
            {technologies}
          </>
        )}
        {project.decisions && (
          <ul className="engineering-notes decisions">
            {project.decisions.map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        )}
        <div className="project-links">
          <ProjectLinks project={project} />
        </div>
        <details>
          <summary>
            Engineering notes
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="notes-body">
            {!featured && (
              <>
                <p className="project-context">{project.context}</p>
                {technologies}
                <p className="contribution">{project.contribution}</p>
              </>
            )}
            <ul className="engineering-notes">
              {project.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </article>
  );
}

export function EngineeringProjects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="section-heading" data-reveal>
        <h2 id="projects-title">Selected work</h2>
        <ExternalLink href={profile.githubUrl}>All repositories</ExternalLink>
      </div>
      <div className="work-grid">
        {projects.flagship.map((project, index) => (
          <EngineeringProject
            key={project.id}
            project={project}
            featured={index < 2}
          />
        ))}
      </div>
    </section>
  );
}
