import {
  About,
  Contact,
  Experience,
  Hero,
} from "./_components/profile-sections";
import { EngineeringProjects, WebBuilds } from "./_components/project-sections";
import { SiteHeader } from "./_components/site-chrome";

export default function Home() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <EngineeringProjects />
        <WebBuilds />
        <div className="background-grid">
          <About />
          <Experience />
        </div>
        <Contact />
      </main>
    </div>
  );
}
