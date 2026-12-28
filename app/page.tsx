import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { links, profile, research, writing } from "@/lib/profile";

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
            <Link href="/cv/">CV</Link>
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
        <div>
          <p className="summary">{research.summary}</p>
          <ul className="interests">
            {research.interests.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="block" id="papers">
        <h2>Papers</h2>
        <Publications />
      </section>

      <section className="block" id="projects">
        <h2>Projects</h2>
        <Projects />
      </section>

      <section className="block" id="writing">
        <h2>Writing</h2>
        <p className="summary">
          {writing.text} <a href={writing.places[0].href}>{writing.places[0].label}</a> and{" "}
          <a href={writing.places[1].href}>{writing.places[1].label}</a>.
        </p>
      </section>

      <footer className="foot">
        Contact: <a href={`mailto:${profile.emails[0]}`}>{profile.emails[0]}</a> or{" "}
        <a href={`mailto:${profile.emails[1]}`}>{profile.emails[1]}</a>
      </footer>
    </main>
  );
}
