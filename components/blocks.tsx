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
          height={
            p.slug === "auditlens"
              ? 1281
              : p.slug === "complaintiq"
                ? 1278
                : 1140
          }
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
      {Object.entries(data).map(([k, v]) => (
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
          profile.cumulative,
          profile.deansList,
        ]
          .filter(Boolean)
          .join(" · "),
      }}
    />
  );
}
export function Skills() {
  return <Rows title="Technical competencies" data={skills} />;
}
export function Membership() {
  return (
    <Rows
      title="Professional affiliations"
      data={Object.fromEntries(
        affiliations.map((a, i) => [["AICPA", "VSCPA", "NABA"][i] || a, a]),
      )}
    />
  );
}
export function Experience() {
  return (
    <>
      {visible(roles).map((r) => (
        <Rows
          key={r.employer + r.start}
          title={r.position}
          data={{
            [r.employer]: [r.kind, r.location, r.start, r.end].join(" · "),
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
            <div>{p.summary}</div>
          </div>
        ))}
      </section>
      <Rows
        title="Credentials"
        data={Object.fromEntries(credentials.map((c) => [c.name, c.status]))}
      />
    </>
  );
}
