import type { Metadata } from "next";
import { PrintButton } from "@/components/PrintButton";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import {
  appliedExperience,
  community,
  education,
  type Job,
  links,
  profile,
  researchExperience,
  skills,
} from "@/lib/profile";

export const metadata: Metadata = { title: `CV – ${profile.name}` };

function Jobs({ items }: { items: Job[] }) {
  return (
    <ul className="list">
      {items.map((job) => (
        <li key={job.role + job.org}>
          <div className="dated">
            <h3>{job.role}</h3>
            <span className="quiet">{job.dates}</span>
          </div>
          <p className="quiet">{job.org}</p>
          <ul className="points">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default function CvPage() {
  return (
    <main className="cv">
      <section className="cv-head">
        <h1>{profile.name}</h1>
        <p>{profile.role}</p>
        <p className="links">
          {profile.emails.map((email) => (
            <a key={email} href={`mailto:${email}`}>
              {email}
            </a>
          ))}
          {links.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
        <PrintButton />
      </section>

      <section className="block">
        <h2>Education</h2>
        <ul className="list">
          {education.map((item) => (
            <li key={item.school}>
              <div className="dated">
                <h3>{item.degree}</h3>
                <span className="quiet">{item.dates}</span>
              </div>
              <p className="quiet">{item.school}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="block">
        <h2>Research</h2>
        <Jobs items={researchExperience} />
      </section>
      <section className="block">
        <h2>Papers</h2>
        <Publications />
      </section>
      <section className="block">
        <h2>Applied AI</h2>
        <Jobs items={appliedExperience} />
      </section>
      <section className="block">
        <h2>Projects</h2>
        <Projects />
      </section>
      <section className="block">
        <h2>Skills</h2>
        <ul className="list">
          {skills.map(([group, items]) => (
            <li key={group}>
              <h3>{group}</h3>
              <p>{items}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="block">
        <h2>Service and awards</h2>
        <ul className="points">
          {community.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
