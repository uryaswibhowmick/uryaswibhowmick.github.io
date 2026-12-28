import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { appliedExperience, links, profile, research, researchExperience } from "@/lib/profile";

// Newest first, mixing research and applied roles
const [assistant, apprentice, ...earlierResearch] = researchExperience;
const [practicum, ...earlierApplied] = appliedExperience;
const experience = [assistant, practicum, apprentice, ...earlierApplied, ...earlierResearch];

export default function HomePage() {
  const [opening, ...rest] = profile.intro;
  return (
    <main>
      <section className="intro">
        <div>
          <h1>{opening}</h1>
          {rest.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <p className="links">
            <a href={`mailto:${profile.email}`}>Email</a>
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
        </div>
        <Photo />
      </section>

      <section className="block" id="research">
        <h2>Research</h2>
        <ul className="list">
          {research.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p className="quiet">{item.status}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="papers">
        <h2>Papers</h2>
        <Publications />
      </section>

      <section className="block" id="experience">
        <h2>Experience</h2>
        <ul className="list">
          {experience.map((job) => (
            <li className="dated" key={job.role + job.org}>
              <div>
                <h3>{job.role}</h3>
                <p className="quiet">{job.org}</p>
                <p>{job.short}</p>
              </div>
              <span className="quiet">{job.dates}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" id="projects">
        <h2>Projects</h2>
        <Projects />
      </section>

      <section className="block" id="contact">
        <h2>Contact</h2>
        <div className="contact">
          <p>Working on something similar, or have a question about a paper? Write to me.</p>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <p>
            <Link href="/cv/">Read my full CV</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
