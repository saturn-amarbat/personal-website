import Image from "next/image";
import { ProjectIllustration } from "./project-illustration";
import { ProjectPreview } from "./project-preview";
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
        <p className="eyebrow">{project.category}</p>
        <h3 id={project.id}>{project.title}</h3>
        {featured && <p className="project-context">{project.context}</p>}
      </div>
      {project.preview ? (
        <ProjectPreview id={project.id} title={project.title} preview={project.preview} />
      ) : (
        <ProjectIllustration id={project.id} />
      )}
      {project.id === "trials-of-tempo-mobile" && (
        <div className="tempo-caption">
          Browser gameplay · p5.js
          <Image src="/media/tempo.webp" width={512} height={132} alt="Four character designs" unoptimized />
        </div>
      )}
      <div className="project-body">
        <p className="project-summary">{project.summary}</p>
        <p className="contribution">{project.contribution}</p>
        {technologies}
        <ul className="engineering-notes decisions">
          {project.decisions.map((decision) => (
            <li key={decision}>{decision}</li>
          ))}
        </ul>
        <div className="project-links">
          <ProjectLinks project={project} />
        </div>
        <details>
          <summary>
            Engineering notes
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <div className="notes-body">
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
        <h2 id="projects-title"><span aria-hidden="true">01</span>Selected Work</h2>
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

export function WebBuilds() {
  return (
    <section id="web-builds" className="section" aria-labelledby="web-title">
      <div className="section-heading" data-reveal>
        <h2 id="web-title"><span aria-hidden="true">02</span>Web &amp; Interactive Builds</h2>
      </div>
      <div className="web-grid">
        {projects.web.map((project) => {
          const poster = "/media/" + project.id + ".webp";
          return (
            <article className={`project tile ${project.id}`} key={project.id} aria-labelledby={project.id} data-reveal="block">
              <ProjectPreview id={project.id} title={project.title}
                preview={{src: "/media/" + project.id + "-preview.mp4", poster, alt: project.alt}} />
              <div className="project-body">
                <h3 id={project.id}>{project.title}</h3>
                <p className="project-summary">{project.summary}</p>
                <div className="project-links">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
