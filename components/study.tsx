import Link from "next/link";
import type { CSSProperties } from "react";
import { projects, visible, repository, type Project } from "../content/data";
import { Screenshot } from "./figure";

export function Study({ project: p }: { project: Project }) {
  const list = visible(projects);
  const index = list.indexOf(p);
  const [opening, ...sections] = Object.entries(p.sections);
  return (
    <div className="study" style={{ "--tint": p.color } as CSSProperties}>
      <div className="brief">
        <div>
          <small>{opening[0]}</small>
          <p>{opening[1]}</p>
        </div>
        <div>
          <small>Objective</small>
          <p>{p.objective}</p>
        </div>
      </div>
      {p.image && (
        <Screenshot
          height={p.imageHeight!}
          src={p.image}
          alt={p.alt!}
          caption={p.caption!}
        />
      )}
      <section className="flow">
        <small>
          {p.status !== "Concept"
            ? "System architecture"
            : "Concept only · no application"}
        </small>
        <h2>
          {p.status !== "Concept" ? "How the data moves" : "Proposed workflow"}
        </h2>
        <ol>
          {p.flow.map(([name, step], i) => (
            <li key={name}>
              <small>0{i + 1}</small>
              <strong>{name}</strong>
              {step}
            </li>
          ))}
        </ol>
      </section>
      {sections.map(([title, body]) => (
        <section className="analysis" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <a className="revision" href={repository(p) + "/tree/" + p.revision}>
        Reviewed source · {p.revision.slice(0, 8)} ↗
      </a>
      <div role="navigation" aria-label="Case studies" className="neighbours">
        {[-1, 1].map((offset) => {
          const next = list[(index + offset + list.length) % list.length];
          return (
            <Link key={offset} href={"/projects/" + next.slug}>
              <small>{offset < 0 ? "← Previous" : "Next →"}</small>
              {next.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
