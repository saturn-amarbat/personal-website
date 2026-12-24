import Image from "next/image";
import { ArrowDown, Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { experience, profile } from "@/content/profile";
import { ExternalLink } from "./external-link";

export function Hero() {
  const [role, focus] = profile.role.split(" — ");
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="introduction tile">
        <p className="eyebrow">Engineering portfolio</p>
        <h1 id="hero-title">
          {profile.name.split(" ")[0]}{" "}
          <em>{profile.name.split(" ").slice(1).join(" ")}</em>
        </h1>
        <p className="positioning">
          {role}{focus && <span> — {focus}</span>}
        </p>
        <p className="hero-summary">{profile.stack}</p>
        <div className="hero-actions">
          <a href={profile.resumeUrl} className="button primary" download>
            Download Résumé <Download size={16} aria-hidden="true" />
          </a>
          <a href="#projects" className="text-link">
            View projects <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
        <p className="hero-foot">{profile.availability}</p>
      </div>
      <div className="profile-tile tile">
        <div className="portrait">
          <Image
            src="/media/saturn.webp"
            alt="Saturn Amarbat"
            width={2048}
            height={2048}
            sizes="(max-width: 680px) 1024px, 1080px"
            preload
          />
        </div>
        <div className="profile-bar">
          <span className="location">
            {profile.location}
          </span>
          <div className="profile-links">
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
            <ExternalLink href={profile.linkedinUrl}>LinkedIn</ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <h2 id="about-title"><span>03</span> — About</h2>
      <div className="about-copy">
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="education">
        <p>{profile.school}</p>
        <p>
          {profile.degree} · Expected {profile.graduation}
        </p>
      </div>
    </section>
  );
}

function RoleEntry({ role, organization, dates, responsibilities }) {
  return (
    <li className="experience-entry">
      <div>
        <h3>{role}</h3>
        <p>{organization}</p>
        <p className="experience-dates">{dates}</p>
      </div>
      {responsibilities && (
        <ul className="responsibilities">
          {responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export function Experience() {
  const [currentRole] = experience;
  return (
    <section
      id="experience"
      className="section"
      aria-labelledby="experience-title"
    >
      <h2 id="experience-title"><span>04</span> — Experience</h2>
      <ul className="experience-list">
        <RoleEntry {...currentRole} />
      </ul>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="section contact"
      aria-labelledby="contact-title"
    >
      <h2 id="contact-title"><span>05</span> — Get in touch</h2>
      <div className="contact-actions">
        <a className="text-link contact-email" href={'mailto:' + profile.email}>
          <Mail size={18} aria-hidden="true" />
          {profile.email}
        </a>
        <ExternalLink href={profile.githubUrl} label="GitHub">
          <FaGithub size={18} aria-hidden="true" /> GitHub
        </ExternalLink>
        <ExternalLink href={profile.linkedinUrl} label="LinkedIn">
          <FaLinkedin size={18} aria-hidden="true" /> LinkedIn
        </ExternalLink>
      </div>
    </section>
  );
}
