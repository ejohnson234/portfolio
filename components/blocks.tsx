import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import {
  projects,
  skills,
  profile,
  affiliations,
  credentials,
  roles,
  visible,
  repository,
  type Project,
} from "../content/data";
export function Preview({ p }: { p: Project }) {
  return (
    <div className="preview" style={{ background: p.color }}>
      {p.image ? (
        <Image
          src={p.image}
          width={1440}
          height={p.imageHeight}
          sizes="(max-width:760px) 90vw, 44vw"
          alt={p.alt!}
        />
      ) : (
        <span>
          Tax<i>Bridge</i>
        </span>
      )}
    </div>
  );
}
export function Cards() {
  return (
    <div className="cards">
      {visible(projects).map((p) => (
        <article key={p.slug}>
          <Link href={"/projects/" + p.slug}>
            <Preview p={p} />
            <div className="tag">
              {p.domain} / {p.status}
            </div>
            <h3>
              {p.name} <ArrowUpRight />
            </h3>
          </Link>
          <p>{p.summary}</p>
          <small>{p.stack}</small>
          <div className="flex gap-6 mt-5">
            <Link href={"/projects/" + p.slug}>
              Case study <ArrowRight />
            </Link>
            <a href={repository(p)}>
              GitHub <ArrowUpRight />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Rows({
  title,
  data,
}: {
  title: string;
  data: Record<string, string>;
}) {
  return (
    <section>
      <h2>{title}</h2>
      {Object.entries(data)
        .filter(([, v]) => v)
        .map(([k, v]) => (
          <div className="row" key={k}>
            <strong>{k}</strong>
            <div>{v}</div>
          </div>
        ))}
    </section>
  );
}
export function Education() {
  return (
    <Rows
      title="Education"
      data={{
        [profile.school]:
          profile.degree + ". Expected " + profile.graduation + ".",
        "Academic highlights": [
          profile.semester,
          profile.cumulative &&
            "Cumulative institutional GPA " + profile.cumulative,
          profile.deansList,
          ...profile.honours,
        ]
          .filter(Boolean)
          .join(" · "),
      }}
    />
  );
}
export function Skills({ evidence = false }: { evidence?: boolean }) {
  return (
    <>
      <Rows title="Technical competencies" data={skills} />
      {evidence && (
        <section>
          <h2>Project evidence</h2>
          <p>
            These examples document tools used in independent work. They carry
            no professional proficiency rating.
          </p>
          {visible(projects).map((p) => (
            <div className="row" key={p.slug}>
              <Link href={"/projects/" + p.slug}>{p.name} ↗</Link>
              <div>
                {p.features.join(" · ")}
                <br />
                <small>{p.stack}</small>
              </div>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
export function Membership() {
  if (!visible(affiliations).length) return null;
  return (
    <Rows
      title="Professional affiliations"
      data={Object.fromEntries(
        visible(affiliations).map((a) => [a.organisation, a.classification]),
      )}
    />
  );
}
export function Experience() {
  return (
    <>
      <div className="timeline">
        {visible(roles).map((r) => (
          <Rows
            key={r.employer + r.start}
            title={r.position}
            data={{
              [r.employer]: [r.kind, r.start, r.end]
                .filter(Boolean)
                .join(" · "),
              Responsibilities: r.responsibilities,
              Accomplishments: r.accomplishments,
              Skills: r.skills,
            }}
          />
        ))}
        <section>
          <h2>Independent projects</h2>
          {visible(projects).map((p) => (
            <div key={p.slug} className="row">
              <Link href={"/projects/" + p.slug}>{p.name} ↗</Link>
              <div>
                <small>{p.domain}</small>
                <p>{p.summary}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
      <section>
        <h2>Credentials</h2>
        {credentials.map((c) => (
          <div className="row" key={c.name}>
            <strong className={c.status === "Completed" ? "" : "italic"}>
              {c.status}
            </strong>
            <div>{c.name}</div>
          </div>
        ))}
      </section>
    </>
  );
}
