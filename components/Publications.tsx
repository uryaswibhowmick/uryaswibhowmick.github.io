import { publications } from "@/lib/profile";

export function Publications() {
  return (
    <ul className="list">
      {publications.map((paper) => (
        <li key={paper.title}>
          <h3>{paper.href ? <a href={paper.href}>{paper.title}</a> : paper.title}</h3>
          <p className="quiet">
            {paper.authors.replace(/\.$/, "")}. {paper.venue}, {paper.year}.
          </p>
        </li>
      ))}
    </ul>
  );
}
