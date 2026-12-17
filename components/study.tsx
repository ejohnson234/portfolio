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
        <small>System architecture · {p.milestone}</small>
        <h2>How the data moves</h2>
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
      {p.reconciliation && (
        <section>
          <small>
            Harbor Ridge Supply Inc. · Synthetic demonstration · 2025
          </small>
          <h2>
            From books to <i>taxable income</i>
          </h2>
          <p>
            The 30 ledger rows balance at $6,985,000 on each side. Start with
            $4,215,000 of revenue less $3,850,000 of book expenses.
          </p>
          <figure className="bridge">
            <figcaption>
              Schedule M-1 · US dollars before special deductions
            </figcaption>
            {p.reconciliation.map(([label, value], i, rows) => {
              const total = i === 0 || i === rows.length - 1;
              const before = total
                ? 0
                : rows.slice(0, i).reduce((sum, row) => sum + row[1], 0);
              const scale = 100 / 460000;
              return (
                <div key={label}>
                  <span>{label}</span>
                  <span className="track" aria-hidden="true">
                    <span
                      style={{
                        marginLeft: (before + Math.min(0, value)) * scale + "%",
                        width: Math.abs(value) * scale + "%",
                        background: total ? "var(--green)" : "var(--accent)",
                      }}
                    />
                  </span>
                  <strong>
                    {value < 0 ? "−" : total ? "" : "+"}$
                    {Math.abs(value).toLocaleString("en-US")}
                  </strong>
                </div>
              );
            })}
          </figure>
          <h3>One asset, two elections</h3>
          <p>
            With zero line 29 deductions, the regular federal rate is 21% in
            both synthetic runs. These figures exclude credits, other taxes and
            payments and do not measure total tax liability.
          </p>
          <div className="row">
            <strong>40% transition bonus</strong>
            <div>
              $20,000 under Section 179 + $232,000 bonus + $69,600 MACRS =
              $321,600 depreciation. On $248,400 of income, regular tax is{" "}
              <strong>$52,164</strong>.
            </div>
          </div>
          <div className="row">
            <strong>Elect out of bonus</strong>
            <div>
              $20,000 under Section 179 + $116,000 MACRS = $136,000
              depreciation. On $434,000 of income, regular tax is{" "}
              <strong>$91,140</strong>.
            </div>
          </div>
          <a
            href={
              repository(p) + "/blob/" + p.revision + "/docs/TAX_RESEARCH.md"
            }
          >
            Review statutory sources ↗
          </a>
        </section>
      )}
      {sections.map(([title, body]) => (
        <section className="analysis" key={title}>
          <h2>{title}</h2>
          <p>{body}</p>
        </section>
      ))}
      <a className="revision" href={repository(p) + "/tree/" + p.revision}>
        Verified {p.verified} · Reviewed source · {p.revision.slice(0, 8)} ↗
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
