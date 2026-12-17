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
      <div className="intro">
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
      {key === "projects" && <Cards />}
      {p && (
        <>
          {p.image && (
            <a
              className="caseimage"
              style={{ background: p.color }}
              href={p.image}
            >
              <Image
                className="mx-auto w-full max-w-5xl"
                src={p.image}
                width={1440}
                height={
                  p.slug === "auditlens"
                    ? 1281
                    : p.slug === "complaintiq"
                      ? 1278
                      : 1140
                }
                alt={p.alt!}
                sizes="(max-width:1024px) 95vw,1024px"
              />
            </a>
          )}
          <div className="story">
            {Object.entries(p.sections).map(([title, body]) => (
              <div key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </div>
            ))}
            <a href={repository(p)}>Review the source on GitHub ↗</a>
          </div>
        </>
      )}
      {key === "about" && (
        <section>
          {profile.portrait && (
            <Image
              src={profile.portrait}
              width={360}
              height={450}
              alt={profile.name}
            />
          )}
          <h2>
            Following the <i>numbers</i>
          </h2>
          <p>
            A balanced ledger answers one question. I want to know whether
            someone else can trace a number to its source and explain why it
            belongs there. That question guides how I approach financial
            reporting, audit and software testing.
          </p>
          <p>
            Taxation brings that same question closer to home. The difference
            between what someone earned and what reaches their bank account
            connects payroll systems, public policy and financial literacy. I’m
            exploring that connection through tax technology and community
            education.
          </p>
        </section>
      )}
      {["resume", "about"].includes(key) && <Education />}
      {["resume", "experience"].includes(key) && <Experience />}
      {["resume", "experience", "about"].includes(key) && (
        <>
          <Skills />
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
                <h2>{r.employer}</h2>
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
          <Membership />
        </>
      )}
      {i && (
        <section>
          <h2>Learning where to start</h2>
          <p>{i.body}</p>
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
