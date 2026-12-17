import Link from "next/link";
import { ArrowUpRight, ArrowRight, FileText } from "lucide-react";
import { Engraving } from "../components/art";
import { Cards, Membership } from "../components/blocks";
import { profile, initiatives, visible } from "../content/data";
export const metadata = { alternates: { canonical: process.env.SITE_URL } };
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.name,
            sameAs: [profile.linkedin, profile.github],
          }),
        }}
      />
      <div className="hero">
        <div>
          <div className="tag">
            <span className="line" />
            Accounting, Analytics &amp; Advocacy
          </div>
          <h1>
            Efemena
            <br />
            <i>Johnson</i>
            <em>.</em>
          </h1>
          <p>
            Accounting student at Old Dominion University exploring the
            intersection of finance, technology and human impact.
          </p>
          <div className="actions">
            <Link className="btn" href="#work">
              Explore My Work <ArrowRight />
            </Link>
            <Link className="btn plain" href="/resume">
              <FileText />
              View Résumé
            </Link>
          </div>
        </div>
        <Engraving />
      </div>
      <section id="work">
        <div className="heading">
          <h2>
            Selected <i>work</i>
          </h2>
          <Link href="/projects">
            All projects <ArrowUpRight />
          </Link>
        </div>
        <Cards />
      </section>
      <section>
        <div className="tag">About me</div>
        <h2>
          Beyond the <i>balance sheet</i>
        </h2>
        <p className="lead">
          I use Python, SQL and accounting principles to trace how financial
          decisions take shape. At Old Dominion University, I’m pursuing a BSBA
          in Accounting, with graduation expected in {profile.graduation}.
        </p>
        <p>{profile.semester} · IRS VITA certified</p>
        <Link href="/about">More about me ↗</Link>
      </section>
      {visible(initiatives).map((i) => (
        <section key={i.slug}>
          <div className="tag">Community / {i.status}</div>
          <h2>{i.name}</h2>
          <p>{i.summary}</p>
          <Link href={"/community/" + i.slug}>Explore the initiative ↗</Link>
        </section>
      ))}
      <Membership />
    </>
  );
}
