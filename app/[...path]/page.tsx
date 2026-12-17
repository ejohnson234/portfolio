import { Study } from "../../components/study";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { pages } from "../../content/pages";
import {
  profile,
  articles,
  initiatives,
  projects,
  repository,
  visible,
  roles,
} from "../../content/data";
import {
  Cards,
  Education,
  Experience,
  Membership,
  Skills,
} from "../../components/blocks";
import { Reading } from "../../components/reading";
type Props = { params: Promise<{ path: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages).map((k) => ({ path: k.split("/") }));
}
export async function generateMetadata({ params }: Props) {
  const key = (await params).path.join("/");
  if (!Object.hasOwn(pages, key)) notFound();
  const [name, description] = pages[key],
    title = key === "resume" ? "Résumé" : name;
  return {
    title,
    description,
    openGraph: {
      title: title + " | Efemena Johnson",
      description,
      type: key.startsWith("insights/") ? "article" : "website",
      images: ["/opengraph-image"],
    },
    alternates: process.env.SITE_URL ? { canonical: "/" + key } : undefined,
  };
}
function Social() {
  return (
    <div className="actions">
      <a className="btn" href={profile.linkedin}>
        LinkedIn ↗
      </a>
      <a className="btn plain" href={profile.github}>
        GitHub ↗
      </a>
      {profile.email && (
        <a className="btn plain" href={"mailto:" + profile.email}>
          {profile.email}
        </a>
      )}
    </div>
  );
}
export default async function Page({ params }: Props) {
  const path = (await params).path,
    key = path.join("/");
  if (!Object.hasOwn(pages, key)) notFound();
  const [name, description] = pages[key];
  const p = visible(projects).find((x) => key === "projects/" + x.slug);
  const i = visible(initiatives).find((x) => key === "community/" + x.slug);
  const label = p
    ? p.domain + " / " + p.status
    : i
      ? i.status
      : key === "about"
        ? profile.pronouns
        : key === "resume"
          ? "Résumé"
          : profile.name;
  return (
    <>
      <div className={p ? "intro studyHero" : "intro"}>
        {p && (
          <aside style={{ borderColor: p.color }}>
            <small>Core features</small>
            <ol>
              {p.features.map((feature, i) => (
                <li key={feature}>
                  <i>0{i + 1}</i>
                  {feature}
                </li>
              ))}
            </ol>
          </aside>
        )}
        <div className="tag">{label}</div>
        <h1>{name}</h1>
        <p className="lead">{description}</p>
        {p && (
          <>
            <small>{p.stack}</small>
            <div className="actions">
              {p.demo && (
                <a className="btn plain" href={p.demo}>
                  Live demo ↗
                </a>
              )}
              <a className="btn" href={repository(p)}>
                GitHub repository ↗
              </a>
              <Link className="btn plain" href="/projects">
                All projects
              </Link>
            </div>
          </>
        )}
        {key === "resume" && (
          <>
            {profile.pdf && (
              <a className="btn" download href={profile.pdf}>
                Download PDF
              </a>
            )}
            <Social />
          </>
        )}
        {key === "contact" && <Social />}
      </div>
      {key === "projects" && (
        <div className="directory">
          <Cards />
        </div>
      )}
      {p && <Study project={p} />}
      {key === "about" && (
        <section className="profile">
          {profile.portrait && (
            <Image
              sizes="(max-width: 760px) 80vw, 360px"
              src={profile.portrait}
              width={360}
              height={450}
              alt={"Portrait of " + profile.name}
            />
          )}
          <small>Accounting, Analytics &amp; Advocacy</small>
          <h2>
            Following the <i>numbers</i>
          </h2>
          {profile.biography.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>
      )}
      {["resume", "about"].includes(key) && <Education />}
      {["resume", "experience"].includes(key) && <Experience />}
      {["resume", "experience", "about"].includes(key) && (
        <>
          <Skills evidence={key === "about"} />
          <Membership />
        </>
      )}
      {key === "community" && (
        <>
          <section>
            <h2>Tax assistance training</h2>
            <p>
              I completed IRS Volunteer Income Tax Assistance certification. My
              current focus is developing educational materials for new filers.
            </p>
          </section>
          {visible(roles)
            .filter((r) => r.kind === "Volunteering")
            .map((r) => (
              <section key={r.employer}>
                <small>
                  Volunteer service · {r.start} {r.end}
                </small>
                <h2>{r.employer}</h2>
                <strong>{r.position}</strong>
                {r.responsibilities}
              </section>
            ))}
          {visible(initiatives).map((x) => (
            <section key={x.slug}>
              <div className="tag">{x.status}</div>
              <h2>{x.name}</h2>
              <p>{x.summary}</p>
              <Link href={"/community/" + x.slug}>Explore {x.name} ↗</Link>
            </section>
          ))}
          <section>
            <h2>Future community work</h2>
            <p>
              I’m interested in financial education and immigration advocacy,
              especially how language and cost affect access to reliable tax
              information.
            </p>
          </section>
          <Membership />
        </>
      )}
      {i && (
        <section>
          <small>Mission · {i.status}</small>
          <h2>Learning where to start</h2>
          <p>
            First File aims to help anyone entering the workforce understand the
            tax obligations that come with a first paycheck. Students,
            immigrants and workers with limited access to financial education
            are among the intended readers.
          </p>
          <p>{i.body}</p>
          <h3>From a paycheck to a W-2</h3>
          <p>
            A proposed guided exercise would follow a fictional worker from a
            first pay stub to a year-end W-2. Readers could identify gross
            wages, find federal withholding and explain why take-home pay
            differs from taxable wages.
          </p>
          <h3>Access by design</h3>
          <p>
            The plan is to offer free, printable guides with a glossary for
            readers unfamiliar with US payroll terms. A first step would be to
            test the language with new workers and revise the examples around
            their questions.
          </p>
          <p>
            This initiative is for general education. For individual tax or
            legal advice, consult a qualified professional.
          </p>
          <Link href="/contact">Discuss the initiative ↗</Link>
        </section>
      )}
      {path[0] === "insights" && (
        <Reading items={visible(articles)} slug={path[1]} />
      )}
    </>
  );
}
