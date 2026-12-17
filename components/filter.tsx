"use client";
import Link from "next/link";
import { useState } from "react";
import type { Article } from "../content/data";
export function Filter({
  items,
}: {
  items: Omit<Article, "mdx" | "references">[];
}) {
  const [category, set] = useState("All");
  return (
    <>
      <label>
        Topic{" "}
        <select
          className="border p-3 bg-inherit"
          value={category}
          onChange={(e) => set(e.target.value)}
        >
          {["All", ...new Set(items.map((x) => x.category))].map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      {items
        .filter((x) => category === "All" || x.category === category)
        .map((x) => (
          <article className="story" key={x.slug}>
            <Link href={"/insights/" + x.slug}>
              <h2>{x.title}</h2>
            </Link>
            <small>
              {x.date} · {x.minutes} min
            </small>
            <p>{x.summary}</p>
          </article>
        ))}
    </>
  );
}
