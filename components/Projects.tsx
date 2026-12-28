import { projects } from "@/lib/profile";

export function Projects() {
  return (
    <ul className="list">
      {projects.map((item) => (
        <li key={item.name}>
          <h3>{item.href ? <a href={item.href}>{item.name}</a> : item.name}</h3>
          <p>{item.text}</p>
          <p className="quiet">{item.note}</p>
        </li>
      ))}
    </ul>
  );
}
